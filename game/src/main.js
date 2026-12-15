// Boot, URL params (?shot= ?seed= ?selftest=1), input wiring and the requestAnimationFrame loop.
import { CANVAS, BUTTONS, DEFAULT_SEED, LEVELS, SHOT_FROZEN_TIME, TIMING } from './config.js';
import { createGame, startLevel, clickScene, useHint, tick, advanceLevel, restartLevel, pruneEffects } from './state.js';
import { locatePanel, inRect } from './hit.js';
import { drawFrame } from './render.js';
import { createAudio } from './audio.js';
import { createInput } from './input.js';
import { stageShot, isShotName } from './shots.js';
import { runSelftest } from './selftest.js';
import { SRC_MODULES } from './manifest.js';

const params = new URLSearchParams(window.location.search);
const statusEl = document.getElementById('status');
window.onerror = (message) => {
  if (statusEl) statusEl.textContent = `ERROR: ${message}`;
};

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS.width;
canvas.height = CANVAS.height;

const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : DEFAULT_SEED;
const shotName = params.get('shot');
const shotMode = Boolean(shotName && isShotName(shotName)) && params.get('selftest') !== '1';

const game = createGame(0);
const audio = createAudio();
if (shotMode) stageShot(game, shotName, SHOT_FROZEN_TIME);
if (params.get('selftest') === '1') {
  const report = runSelftest(game, SRC_MODULES.length);
  if (statusEl) statusEl.textContent = report;
}

const startMs = performance.now();
let lastMs = startMs;
const clock = () => (shotMode ? SHOT_FROZEN_TIME : (performance.now() - startMs) / 1000);

function switchLevel(delta) {
  startLevel(game, game.levelIndex + delta);
}

function doHint() {
  const picked = useHint(game, clock());
  if (picked) audio.playHint();
}

function confirmOverlay() {
  if (game.status === 'win') advanceLevel(game);
  else if (game.status === 'timeup') restartLevel(game);
}

function handlePoint(x, y) {
  const now = clock();
  if (game.status === 'win' || game.status === 'timeup') {
    if (inRect(x, y, BUTTONS.winNext)) confirmOverlay();
    return;
  }
  if (inRect(x, y, BUTTONS.hint)) return doHint();
  if (inRect(x, y, BUTTONS.restart)) return restartLevel(game);
  if (inRect(x, y, BUTTONS.prev)) return switchLevel(-1);
  if (inRect(x, y, BUTTONS.nextLevel)) return switchLevel(1);
  const loc = locatePanel(x, y);
  if (!loc) return;
  const result = clickScene(game, loc.panel, loc.x, loc.y, now);
  if (result.type === 'found') {
    audio.playFound(game.found.size - 1);
    if (result.complete) audio.playWin(game.stars);
  } else if (result.type === 'wrong') {
    audio.playWrong();
    if (game.status === 'timeup') audio.playTimeout();
  }
}

function handleKey(key) {
  if (key === 'h') doHint();
  else if (key === 'r') restartLevel(game);
  else if (key === 'Enter') confirmOverlay();
  else if (key === 'ArrowLeft') switchLevel(-1);
  else if (key === 'ArrowRight' || key === 'Tab') switchLevel(1);
  else if (/^[1-9]$/.test(key)) {
    const n = Number(key) - 1;
    if (n < LEVELS.length) startLevel(game, n);
  }
}

function hoverTarget(x, y) {
  if (inRect(x, y, BUTTONS.hint) || inRect(x, y, BUTTONS.restart) || inRect(x, y, BUTTONS.prev) || inRect(x, y, BUTTONS.nextLevel)) return true;
  if ((game.status === 'win' || game.status === 'timeup') && inRect(x, y, BUTTONS.winNext)) return true;
  return Boolean(locatePanel(x, y)) && game.status === 'play';
}

if (!shotMode) {
  createInput(canvas, {
    onUnlock: () => audio.unlock(),
    onPoint: handlePoint,
    onKey: handleKey,
    onHover: hoverTarget,
  });
}

function frame(ts) {
  const now = shotMode ? SHOT_FROZEN_TIME : (ts - startMs) / 1000;
  if (!shotMode) {
    const dt = Math.min(TIMING.maxFrame, Math.max(0, (ts - lastMs) / 1000));
    lastMs = ts;
    if (game.status === 'play') tick(game, dt);
    pruneEffects(game, now);
  }
  drawFrame(ctx, game, now, { seed });
  requestAnimationFrame(frame);
}

window.__spotdiff = { game, seed, shot: shotName || null };
requestAnimationFrame(frame);
