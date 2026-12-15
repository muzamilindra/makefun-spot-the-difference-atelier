// Game state: current level, found set, hint, timer, score and transitions.
import { LEVELS, TIMING } from './config.js';
import { DIFFS_BY_LEVEL } from './differences.js';
import { findHit, toleranceForLevel } from './hit.js';

export function createGame(levelIndex = 0) {
  const game = {
    levelIndex,
    diffs: [],
    found: new Set(),
    foundAt: new Map(),
    totalTime: 1,
    timeLeft: 1,
    hintsLeft: TIMING.hintLimit,
    hintsUsed: 0,
    wrongClicks: 0,
    status: 'play',
    hint: null,
    toast: null,
    shake: null,
    stars: 0,
  };
  startLevel(game, levelIndex);
  return game;
}

export function startLevel(game, levelIndex) {
  const idx = ((levelIndex % LEVELS.length) + LEVELS.length) % LEVELS.length;
  game.levelIndex = idx;
  game.diffs = DIFFS_BY_LEVEL[idx];
  game.found = new Set();
  game.foundAt = new Map();
  game.totalTime = LEVELS[idx].time;
  game.timeLeft = LEVELS[idx].time;
  game.hintsLeft = TIMING.hintLimit;
  game.hintsUsed = 0;
  game.wrongClicks = 0;
  game.status = 'play';
  game.hint = null;
  game.toast = null;
  game.shake = null;
  game.stars = 0;
}

export function remaining(game) {
  return game.diffs.length - game.found.size;
}

export function unfoundDiffs(game) {
  return game.diffs.filter((d) => !game.found.has(d.id));
}

/** Handle a click at scene coordinates on either panel. */
export function clickScene(game, panel, x, y, now) {
  if (game.status !== 'play') return { type: 'idle' };
  const diff = findHit(game.diffs, game.found, x, y, toleranceForLevel(game.levelIndex));
  if (diff) {
    game.found.add(diff.id);
    game.foundAt.set(diff.id, now);
    if (remaining(game) === 0) finishLevel(game);
    return { type: 'found', diff, complete: game.status === 'win' };
  }
  game.wrongClicks += 1;
  game.timeLeft = Math.max(0, game.timeLeft - TIMING.wrongPenalty);
  game.shake = { panel, start: now, until: now + TIMING.shakeSeconds };
  game.toast = {
    text: `Not a difference  −${TIMING.wrongPenalty}s`,
    kind: 'bad',
    start: now,
    until: now + TIMING.toastSeconds,
  };
  if (game.timeLeft <= 0) game.status = 'timeup';
  return { type: 'wrong', penalized: TIMING.wrongPenalty };
}

/** Spend time to pulse one unresolved region. */
export function useHint(game, now) {
  if (game.status !== 'play' || game.hintsLeft <= 0) return null;
  const pool = unfoundDiffs(game);
  if (pool.length === 0) return null;
  const pick = pool[Math.floor(now * 7) % pool.length] || pool[0];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.timeLeft = Math.max(0, game.timeLeft - TIMING.hintPenalty);
  game.hint = { id: pick.id, x: pick.x, y: pick.y, r: pick.r, label: pick.label, start: now, until: now + TIMING.hintSeconds };
  game.toast = {
    text: `Hint: look at ${pick.label}  −${TIMING.hintPenalty}s`,
    kind: 'hint',
    start: now,
    until: now + TIMING.toastSeconds,
  };
  if (game.timeLeft <= 0) game.status = 'timeup';
  return pick;
}

export function finishLevel(game) {
  game.status = 'win';
  game.hint = null;
  const ratio = game.timeLeft / game.totalTime;
  if (ratio >= 0.3 && game.hintsUsed === 0) game.stars = 3;
  else if (ratio >= 0.12 || game.hintsUsed <= 1) game.stars = 2;
  else game.stars = 1;
}

export function advanceLevel(game) {
  const next = (game.levelIndex + 1) % LEVELS.length;
  startLevel(game, next);
}

export function restartLevel(game) {
  startLevel(game, game.levelIndex);
}

export function tick(game, dt) {
  if (game.status === 'play') {
    game.timeLeft = Math.max(0, game.timeLeft - dt);
    if (game.timeLeft <= 0) game.status = 'timeup';
  }
}

/** Remove expired transient effects (hint pulse, toast, shake) against a clock value. */
export function pruneEffects(game, now) {
  if (game.hint && now >= game.hint.until) game.hint = null;
  if (game.toast && now >= game.toast.until) game.toast = null;
  if (game.shake && now >= game.shake.until) game.shake = null;
}
