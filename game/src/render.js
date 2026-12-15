// Canvas renderer: backdrop, header HUD, two framed panels, footer controls and overlays.
import { CANVAS, STAGE, BUTTONS, TIMING, LEVELS, fmtTime } from './config.js';
import { mergePatches } from './differences.js';
import { drawScene } from './scenes.js';
import { fillRound, strokeRound, roundRectPath, circle, poly, line, linear } from './paint.js';
import { drawFoundMarkers, drawHintPulse, drawToast, drawStarRow, shakeOffset, wrongFlashAlpha } from './effects.js';
import { remaining } from './state.js';

const FONT = '"DejaVu Sans", "Segoe UI", Helvetica, Arial, sans-serif';
const font = (weight, size) => `${weight} ${size}px ${FONT}`;

export function drawFrame(ctx, game, now, opts = {}) {
  const seed = opts.seed ?? 7;
  drawBackdrop(ctx);
  drawHeader(ctx, game, now);
  drawPanels(ctx, game, now, seed);
  drawFooter(ctx, game, now);
  drawToast(ctx, game.toast, now);
  drawOverlay(ctx, game, now);
  drawScanlineSheen(ctx);
}

function drawBackdrop(ctx) {
  const { width: w, height: h } = CANVAS;
  ctx.fillStyle = linear(ctx, 0, 0, 0, h, [[0, '#1a2030'], [0.5, '#111621'], [1, '#0a0d14']]);
  ctx.fillRect(0, 0, w, h);
  // warm and cool ambience glows
  let g = ctx.createRadialGradient(140, 0, 0, 140, 0, 520);
  g.addColorStop(0, 'rgba(255,170,90,0.16)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  g = ctx.createRadialGradient(1160, 40, 0, 1160, 40, 520);
  g.addColorStop(0, 'rgba(90,150,255,0.14)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // faint dot grid
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let y = 12; y < h; y += 24) {
    for (let x = 12; x < w; x += 24) ctx.fillRect(x, y, 2, 2);
  }
}

function drawHeader(ctx, game, now) {
  const level = LEVELS[game.levelIndex];
  // emblem: two tiny frames with a magnifier
  circle(ctx, 55, 44, 24, '#141a28');
  ctx.strokeStyle = '#d9a94c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(55, 44, 24, 0, Math.PI * 2);
  ctx.stroke();
  fillRound(ctx, 42, 35, 12, 17, 2, '#3f7fd0');
  fillRound(ctx, 56, 35, 12, 17, 2, '#3f7fd0');
  circle(ctx, 64, 52, 5, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#ffd54a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(63, 50, 5, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, 67, 54, 71, 58, '#ffd54a', 2.2);

  trackedText(ctx, 'SPOT THE DIFFERENCE', 90, 25, 2.2, font(700, 11), '#c9a35c');
  ctx.fillStyle = '#f5f2e8';
  ctx.font = font(700, 25);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(`${game.levelIndex + 1}. ${level.title}`, 90, 52);
  ctx.fillStyle = '#8592ab';
  ctx.font = font(400, 12);
  ctx.fillText('Find every change between the two panels', 90, 71);

  // found counter pill
  const total = game.diffs.length;
  const found = game.found.size;
  const done = found === total;
  fillRound(ctx, 440, 12, 214, 60, 16, '#141a28');
  strokeRound(ctx, 440, 12, 214, 60, 16, done ? '#ffd54a' : '#2c3650', 2);
  ctx.font = font(700, 28);
  const a = `${found}`;
  const b = ` / ${total}`;
  const wa = ctx.measureText(a).width;
  const wb = ctx.measureText(b).width;
  const sx = 440 + 107 - (wa + wb) / 2;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = found > 0 ? '#ffd54a' : '#dbe3f2';
  ctx.fillText(a, sx, 44);
  ctx.fillStyle = '#8d9ab5';
  ctx.fillText(b, sx + wa, 44);
  trackedTextCentered(ctx, 'FOUND', 547, 60, 1.8, font(700, 9.5), done ? '#e8c161' : '#7f8ba3');

  // remaining pill
  const rem = remaining(game);
  fillRound(ctx, 668, 16, 150, 52, 26, rem === 0 ? '#123326' : '#2b1e13');
  strokeRound(ctx, 668, 16, 150, 52, 26, rem === 0 ? '#3ddc84' : '#ff9f4a', 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = rem === 0 ? '#5ee89c' : '#ffb566';
  ctx.font = font(700, rem === 0 ? 18 : 23);
  ctx.fillText(rem === 0 ? 'ALL FOUND' : `${rem} LEFT`, 743, 43);

  // timer top right
  const low = game.timeLeft <= TIMING.timeWarn && game.status === 'play';
  const pulse = low ? 0.72 + 0.28 * Math.sin(now * 9) : 1;
  const tc = low ? `rgba(255,96,96,${pulse})` : '#f5f2e8';
  circle(ctx, 1112, 40, 17, '#141a28');
  ctx.strokeStyle = low ? '#ff6060' : '#d9a94c';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(1112, 40, 17, 0, Math.PI * 2);
  ctx.stroke();
  const minAng = (Math.ceil(game.timeLeft) / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, 1112, 40, 1112 + Math.cos(minAng) * 9, 40 + Math.sin(minAng) * 9, low ? '#ff6060' : '#e8c161', 2.2);
  line(ctx, 1112, 40, 1112, 30, low ? '#ff6060' : '#e8c161', 2.2);
  circle(ctx, 1112, 40, 2.2, low ? '#ff6060' : '#e8c161');
  ctx.font = font(700, 40);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = tc;
  ctx.fillText(fmtTime(game.timeLeft), 1140, 52);
  trackedTextRight(ctx, 'TIME LEFT', 1246, 71, 1.4, font(700, 10), low ? '#ff8a8a' : '#7f8ba3');
}

function drawPanels(ctx, game, now, seed) {
  const { panelW, panelH, panelY, leftX, rightX } = STAGE;
  const sceneKey = LEVELS[game.levelIndex].scene;
  const rightPatch = mergePatches(game.diffs);
  const sides = [['left', leftX], ['right', rightX]];
  for (const [side, px] of sides) {
    const dx = shakeOffset(game.shake, side, now);
    const flash = wrongFlashAlpha(game.shake, side, now);
    ctx.save();
    ctx.translate(dx, 0);
    fillRound(ctx, px - 10, panelY - 10, panelW + 20, panelH + 20, 18, 'rgba(0,0,0,0.38)');
    fillRound(ctx, px - 6, panelY - 6, panelW + 12, panelH + 12, 14, '#20283a');
    strokeRound(ctx, px - 6, panelY - 6, panelW + 12, panelH + 12, 14, '#3b4660', 2);
    ctx.save();
    roundRectPath(ctx, px, panelY, panelW, panelH, 9);
    ctx.clip();
    ctx.translate(px, panelY);
    drawScene(ctx, sceneKey, panelW, panelH, side === 'right' ? rightPatch : {}, seed, game.levelIndex);
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,80,80,${flash})`;
      ctx.fillRect(0, 0, panelW, panelH);
    }
    drawFoundMarkers(ctx, game, now);
    if (game.hint && now < game.hint.until) drawHintPulse(ctx, game.hint, now);
    if (game.status === 'play') drawHintGlowEdge(ctx, panelW, panelH);
    ctx.restore();
    // panel tag
    fillRound(ctx, px + 12, panelY + 12, 50, 24, 12, 'rgba(8,10,16,0.62)');
    ctx.fillStyle = '#e8e2d0';
    ctx.font = font(700, 10);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(side === 'left' ? 'A' : 'B', px + 37, panelY + 25);
    ctx.restore();
  }
  // central divider ornament
  const mx = 640;
  line(ctx, mx, panelY + 40, mx, panelY + panelH - 40, 'rgba(255,255,255,0.07)', 2);
}

function drawHintGlowEdge(ctx, w, h) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, 1);
  ctx.lineTo(w - 10, 1);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.moveTo(0, h - 1);
  ctx.lineTo(w, h - 1);
  ctx.stroke();
  ctx.restore();
}

function drawFooter(ctx, game, now) {
  const { timerBar, buttonY, buttonH } = STAGE;
  const total = game.totalTime || 1;
  const frac = Math.max(0, Math.min(1, game.timeLeft / total));
  const low = game.timeLeft <= TIMING.timeWarn && game.status === 'play';
  const { x, y, w, h } = timerBar;
  // bar track
  fillRound(ctx, x, y, w, h, 8, '#0d1220');
  strokeRound(ctx, x, y, w, h, 8, '#26304a', 1.5);
  const fillW = Math.max(0, (w - 4) * frac);
  if (fillW > 3) {
    const stops = low
      ? [[0, '#ff6a5e'], [1, '#c92727']]
      : frac > 0.5
        ? [[0, '#2fd18a'], [1, '#8ee8b6']]
        : [[0, '#ffb347'], [1, '#ff8355']];
    const g = linear(ctx, x + 2, 0, x + 2 + fillW, 0, stops);
    fillRound(ctx, x + 2, y + 2, fillW, h - 4, 6, g);
    fillRound(ctx, x + 6, y + 4, Math.max(0, fillW - 8), 3, 2, 'rgba(255,255,255,0.32)');
    circle(ctx, x + 2 + fillW - 2, y + h / 2, low ? 6 + Math.sin(now * 10) * 1.5 : 5, low ? '#ff8a80' : '#ffffff');
  }
  // quarter ticks and the 10-second danger mark
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 4; i += 1) line(ctx, x + (w * i) / 4, y + 2, x + (w * i) / 4, y + h - 2, 'rgba(255,255,255,0.14)', 1.5);
  const warnX = x + (w - 4) * (1 - TIMING.timeWarn / total);
  line(ctx, warnX, y - 4, warnX, y + h + 4, 'rgba(255,120,110,0.7)', 2);

  // hint button
  const hintDisabled = game.hintsLeft <= 0 || game.status !== 'play';
  drawButton(ctx, BUTTONS.hint, 'HINT  (H)', `${game.hintsLeft} left · −${TIMING.hintPenalty}s`, {
    disabled: hintDisabled,
    accent: game.hint ? '#ffd166' : null,
    icon: 'bulb',
  });
  // restart button
  drawButton(ctx, BUTTONS.restart, 'RESTART  (R)', 'replay this level', { icon: 'reset' });

  // centered hints text
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#c3cddf';
  ctx.font = font(600, 14);
  ctx.fillText('Click a difference on either panel', 698, 656);
  ctx.fillStyle = '#77839b';
  ctx.font = font(400, 12);
  ctx.fillText('H hint   ·   R restart   ·   ← → or Tab to switch level', 698, 678);

  // level switcher
  drawArrowButton(ctx, BUTTONS.prev, -1);
  drawArrowButton(ctx, BUTTONS.nextLevel, 1);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  trackedTextCentered(ctx, 'LEVEL', 1121, 652, 1.6, font(700, 9.5), '#7f8ba3');
  ctx.fillStyle = '#f0ede4';
  ctx.font = font(700, 19);
  ctx.fillText(`${game.levelIndex + 1} / ${LEVELS.length}`, 1121, 674);
}

function drawButton(ctx, r, title, sub, opts = {}) {
  const { disabled = false, accent = null, icon = null } = opts;
  fillRound(ctx, r.x, r.y + 3, r.w, r.h, 12, 'rgba(0,0,0,0.45)');
  const bg = disabled
    ? linear(ctx, 0, r.y, 0, r.y + r.h, [[0, '#20242f'], [1, '#171a22']])
    : linear(ctx, 0, r.y, 0, r.y + r.h, [[0, '#2c3550'], [1, '#1d2438']]);
  fillRound(ctx, r.x, r.y, r.w, r.h, 12, bg);
  strokeRound(ctx, r.x, r.y, r.w, r.h, 12, disabled ? '#2c3140' : accent || '#46537a', accent ? 2.5 : 1.8);
  fillRound(ctx, r.x + 3, r.y + 3, r.w - 6, r.h * 0.42, 9, 'rgba(255,255,255,0.06)');
  let textX = r.x + r.w / 2;
  if (icon) {
    const ix = r.x + 30, iy = r.y + r.h / 2;
    drawIcon(ctx, icon, ix, iy, disabled ? '#59637a' : accent || '#ffd166');
    textX = r.x + r.w / 2 + 12;
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = disabled ? '#5d677c' : '#f2efe6';
  ctx.font = font(700, 14);
  ctx.fillText(title, textX, r.y + 19);
  ctx.fillStyle = disabled ? '#4c5568' : '#8b98b3';
  ctx.font = font(400, 10.5);
  ctx.fillText(sub, textX, r.y + 36);
}

function drawIcon(ctx, kind, x, y, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.2;
  if (kind === 'bulb') {
    ctx.beginPath();
    ctx.arc(x, y - 3, 7, Math.PI * 0.85, Math.PI * 2.15);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 4, y + 4);
    ctx.lineTo(x + 4, y + 4);
    ctx.moveTo(x - 3, y + 7);
    ctx.lineTo(x + 3, y + 7);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,209,102,0.5)';
    ctx.beginPath();
    ctx.arc(x, y - 3, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'reset') {
    ctx.beginPath();
    ctx.arc(x, y, 8, Math.PI * 0.35, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 8, y - 6);
    ctx.lineTo(x - 8, y + 1);
    ctx.lineTo(x - 1, y - 1);
    ctx.stroke();
  }
  ctx.restore();
}

function drawArrowButton(ctx, r, dir) {
  fillRound(ctx, r.x, r.y + 3, r.w, r.h, 12, 'rgba(0,0,0,0.45)');
  fillRound(ctx, r.x, r.y, r.w, r.h, 12, linear(ctx, 0, r.y, 0, r.y + r.h, [[0, '#2c3550'], [1, '#1d2438']]));
  strokeRound(ctx, r.x, r.y, r.w, r.h, 12, '#46537a', 1.8);
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  poly(ctx, dir < 0 ? [[cx + 6, cy - 9], [cx + 6, cy + 9], [cx - 7, cy]] : [[cx - 6, cy - 9], [cx - 6, cy + 9], [cx + 7, cy]], '#e8eefc');
}

function drawOverlay(ctx, game, now) {
  if (game.status !== 'win' && game.status !== 'timeup') return;
  const win = game.status === 'win';
  const { width: w, height: h } = CANVAS;
  ctx.fillStyle = 'rgba(6,8,14,0.66)';
  ctx.fillRect(0, 0, w, h);
  const cx = 640, cardX = 300, cardY = 126, cardW = 680, cardH = 466;
  fillRound(ctx, cardX + 4, cardY + 10, cardW, cardH, 24, 'rgba(0,0,0,0.5)');
  fillRound(ctx, cardX, cardY, cardW, cardH, 24, linear(ctx, 0, cardY, 0, cardY + cardH, [[0, '#1e2639'], [1, '#121724']]));
  strokeRound(ctx, cardX, cardY, cardW, cardH, 24, win ? '#e8c161' : '#d95c5c', 3);
  strokeRound(ctx, cardX + 8, cardY + 8, cardW - 16, cardH - 16, 18, win ? 'rgba(232,193,97,0.25)' : 'rgba(217,92,92,0.25)', 1.2);

  const level = LEVELS[game.levelIndex];
  trackedTextCentered(ctx, win ? `LEVEL ${game.levelIndex + 1} COMPLETE` : "TIME'S UP", cx, cardY + 44, 2.6, font(700, 12), win ? '#e8c161' : '#ff8a8a');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#f7f4ea';
  ctx.font = font(700, 36);
  ctx.fillText(win ? 'All differences found!' : "The clock ran out", cx, cardY + 92);
  ctx.fillStyle = '#93a0b8';
  ctx.font = font(400, 13);
  ctx.fillText(`${level.title}  ·  ${game.found.size} / ${game.diffs.length} spotted`, cx, cardY + 118);

  drawStarRow(ctx, cx, cardY + 186, win ? game.stars : 0, 3);

  // stat columns
  const stats = win
    ? [[fmtTime(game.timeLeft), 'TIME LEFT'], [`${game.hintsUsed}`, 'HINTS USED'], [`${game.wrongClicks}`, 'MISSES']]
    : [[`${game.found.size}/${game.diffs.length}`, 'FOUND'], [`${game.hintsUsed}`, 'HINTS USED'], [`${game.wrongClicks}`, 'MISSES']];
  stats.forEach(([value, label], i) => {
    const sx = cx + (i - 1) * 160;
    fillRound(ctx, sx - 68, cardY + 232, 136, 58, 12, 'rgba(255,255,255,0.045)');
    strokeRound(ctx, sx - 68, cardY + 232, 136, 58, 12, 'rgba(255,255,255,0.08)', 1);
    ctx.fillStyle = '#f3f1e8';
    ctx.font = font(700, 22);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(value, sx, cardY + 254);
    trackedTextCentered(ctx, label, sx, cardY + 275, 1.2, font(700, 8.5), '#7f8ba3');
  });

  const msg = win
    ? game.stars === 3
      ? 'Flawless eye — not a single hint needed!'
      : game.stars === 2
        ? 'Sharp eyes! Try the next scene for three stars.'
        : 'Got them all. Replay for a higher star rating.'
    : `You spotted ${game.found.size} of ${game.diffs.length} differences. Ready to try again?`;
  ctx.fillStyle = '#bcc6d8';
  ctx.font = font(400, 13.5);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(msg, cx, cardY + 316);

  const lastLevel = game.levelIndex === LEVELS.length - 1;
  const label = win ? (lastLevel ? 'PLAY AGAIN  (Enter)' : 'NEXT LEVEL  (Enter)  →') : 'TRY AGAIN  (Enter)';
  drawPrimaryButton(ctx, BUTTONS.winNext, label, win ? '#ffd166' : '#ff8a8a');
  ctx.fillStyle = '#7f8ba3';
  ctx.font = font(400, 11.5);
  ctx.fillText('Press R to replay this level', cx, cardY + cardH - 24);
}

function drawPrimaryButton(ctx, r, label, accent) {
  fillRound(ctx, r.x, r.y + 4, r.w, r.h, 14, 'rgba(0,0,0,0.5)');
  const g = linear(ctx, 0, r.y, 0, r.y + r.h, [[0, accent], [1, '#e0a23a']]);
  fillRound(ctx, r.x, r.y, r.w, r.h, 14, accent === '#ffd166' ? g : linear(ctx, 0, r.y, 0, r.y + r.h, [[0, '#e86a6a'], [1, '#b83a3a']]));
  fillRound(ctx, r.x + 3, r.y + 3, r.w - 6, r.h * 0.42, 11, 'rgba(255,255,255,0.22)');
  strokeRound(ctx, r.x, r.y, r.w, r.h, 14, 'rgba(255,255,255,0.35)', 1.5);
  ctx.fillStyle = '#201607';
  ctx.font = font(700, 19);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + 1);
}

function drawScanlineSheen(ctx) {
  // soft top highlight for a finished, framed look
  const g = ctx.createLinearGradient(0, 0, 0, 140);
  g.addColorStop(0, 'rgba(255,255,255,0.055)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS.width, 140);
}

function trackedText(ctx, text, x, y, spacing, f, color) {
  ctx.font = f;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  let cx = x;
  for (const ch of text) {
    ctx.fillText(ch, cx, y);
    cx += ctx.measureText(ch).width + spacing;
  }
}

function trackedTextCentered(ctx, text, cx, y, spacing, f, color) {
  ctx.font = f;
  let total = 0;
  for (const ch of text) total += ctx.measureText(ch).width + spacing;
  trackedText(ctx, text, cx - (total - spacing) / 2, y, spacing, f, color);
}

function trackedTextRight(ctx, text, rightX, y, spacing, f, color) {
  ctx.font = f;
  let total = 0;
  for (const ch of text) total += ctx.measureText(ch).width + spacing;
  trackedText(ctx, text, rightX - (total - spacing), y, spacing, f, color);
}
