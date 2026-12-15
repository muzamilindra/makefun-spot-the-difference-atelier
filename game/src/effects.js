// In-panel effects: found markers (ring + tick), hint pulse, wrong-click toast and shake.
import { TIMING } from './config.js';
import { circle, fillRound, roundRectPath, starPath } from './paint.js';

const GOLD = '#ffd54a';

/** Draw persistent found markers for every resolved difference in the current panel space. */
export function drawFoundMarkers(ctx, game, now) {
  for (const d of game.diffs) {
    if (!game.found.has(d.id)) continue;
    const t0 = game.foundAt.has(d.id) ? game.foundAt.get(d.id) : now - 10;
    const age = Math.max(0, now - t0);
    const p = Math.min(1, age / TIMING.foundAnim);
    drawFoundMarker(ctx, d, p);
  }
}

export function drawFoundMarker(ctx, d, p) {
  const ease = 1 - Math.pow(1 - p, 3);
  const R = Math.max(21, Math.min(40, d.r * 0.8));
  const pop = 0.72 + 0.28 * ease + Math.sin(p * Math.PI) * 0.1;
  const radius = R * pop;

  // soft gold wash inside the ring
  ctx.save();
  ctx.globalAlpha = 0.14 + 0.1 * ease;
  circle(ctx, d.x, d.y, radius, GOLD);
  ctx.restore();

  // expanding ring + radial particle ticks during the mark animation
  if (p < 1) {
    const expand = R * (1 + 1.15 * p);
    ctx.save();
    ctx.globalAlpha = (1 - p) * 0.85;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4 * (1 - p) + 1;
    ctx.beginPath();
    ctx.arc(d.x, d.y, expand, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      const r0 = R * (0.9 + 0.75 * p);
      const len = (i % 2 === 0 ? 11 : 7) * (1 - p * 0.4);
      ctx.strokeStyle = i % 2 === 0 ? '#fff1c2' : GOLD;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(d.x + Math.cos(a) * r0, d.y + Math.sin(a) * r0);
      ctx.lineTo(d.x + Math.cos(a) * (r0 + len), d.y + Math.sin(a) * (r0 + len));
      ctx.stroke();
    }
    ctx.restore();
  }

  // persistent ring with a dark backing so it reads on any artwork
  ctx.save();
  ctx.strokeStyle = 'rgba(8,10,16,0.6)';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(d.x, d.y, radius - 5.5, 0, Math.PI * 2);
  ctx.stroke();
  // settled sparkle ticks around the ring
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    circle(ctx, d.x + Math.cos(a) * (radius + 8), d.y + Math.sin(a) * (radius + 8), 1.9, 'rgba(255,225,140,0.9)');
  }
  ctx.restore();

  // green check badge at the upper right of the ring
  const bx = d.x + radius * 0.74;
  const by = d.y - radius * 0.74;
  const bs = 0.55 + 0.45 * ease + Math.sin(p * Math.PI) * 0.22;
  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(bs, bs);
  circle(ctx, 0, 0, 13.5, 'rgba(8,12,18,0.85)');
  const badge = ctx.createLinearGradient(0, -11, 0, 11);
  badge.addColorStop(0, '#4fe08c');
  badge.addColorStop(1, '#21a85a');
  circle(ctx, 0, 0, 11, badge);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, 0.5);
  ctx.lineTo(-1.4, 4.2);
  ctx.lineTo(5.6, -4);
  ctx.stroke();
  ctx.restore();
}

/** Pulsing target rings over an unresolved difference (drawn on both panels). */
export function drawHintPulse(ctx, hint, now) {
  if (!hint) return;
  const R = Math.max(26, hint.r * 0.92);
  const elapsed = Math.max(0, now - hint.start);
  const phase = (elapsed % 0.85) / 0.85;
  ctx.save();
  // warm wash
  const wash = ctx.createRadialGradient(hint.x, hint.y, 0, hint.x, hint.y, R * 1.5);
  wash.addColorStop(0, 'rgba(255,214,110,0.35)');
  wash.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.fillStyle = wash;
  ctx.beginPath();
  ctx.arc(hint.x, hint.y, R * 1.5, 0, Math.PI * 2);
  ctx.fill();
  // two expanding rings
  for (let k = 0; k < 2; k += 1) {
    const ph = (phase + k * 0.5) % 1;
    const rad = R * (0.8 + 0.95 * ph);
    ctx.globalAlpha = (1 - ph) * 0.95;
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 5 * (1 - ph * 0.5);
    ctx.beginPath();
    ctx.arc(hint.x, hint.y, rad, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // corner brackets on the region
  ctx.strokeStyle = 'rgba(12,14,20,0.6)';
  ctx.lineWidth = 6;
  ctx.strokeRect(hint.x - R - 1, hint.y - R - 1, R * 2 + 2, R * 2 + 2);
  ctx.strokeStyle = '#ffe08a';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([10, 7]);
  ctx.strokeRect(hint.x - R, hint.y - R, R * 2, R * 2);
  ctx.setLineDash([]);
  // HINT chip above the region
  const chipY = Math.max(16, hint.y - R - 20);
  fillRound(ctx, hint.x - 26, chipY - 11, 52, 22, 11, 'rgba(12,14,20,0.85)');
  fillRound(ctx, hint.x - 24, chipY - 9, 48, 18, 9, '#ffd166');
  ctx.fillStyle = '#241a06';
  ctx.font = 'bold 11px "DejaVu Sans", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HINT', hint.x, chipY + 0.5);
  ctx.restore();
}

/** Floating toast near the bottom of the playfield (wrong click, hint cost). */
export function drawToast(ctx, toast, now) {
  if (!toast || now >= toast.until) return;
  const life = toast.until - toast.start;
  const age = Math.max(0, now - toast.start);
  const fade = Math.min(1, age / 0.14) * Math.min(1, (life - age) / 0.3);
  const rise = (1 - Math.min(1, age / 0.18)) * 12;
  ctx.save();
  ctx.globalAlpha = Math.max(0, fade);
  ctx.font = 'bold 17px "DejaVu Sans", "Segoe UI", sans-serif';
  const w = ctx.measureText(toast.text).width + 60;
  const x = 640 - w / 2;
  const y = 530 + rise;
  fillRound(ctx, x, y, w, 44, 22, 'rgba(10,12,18,0.55)');
  const bad = toast.kind === 'bad';
  fillRound(ctx, x + 2, y + 2, w - 4, 40, 20, 'rgba(18,21,31,0.94)');
  ctx.strokeStyle = bad ? '#ff6b6b' : '#ffd166';
  ctx.lineWidth = 2;
  roundRectPath(ctx, x + 2, y + 2, w - 4, 40, 20);
  ctx.stroke();
  circle(ctx, x + 28, y + 22, 6, bad ? '#ff6b6b' : '#ffd166');
  ctx.fillStyle = '#f4f2ea';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(toast.text, x + 44, y + 23);
  ctx.restore();
}

/** Horizontal shake offset for the panel that was clicked wrongly. */
export function shakeOffset(shake, panel, now) {
  if (!shake || shake.panel !== panel || now < shake.start || now >= shake.until) return 0;
  const t = (now - shake.start) / (shake.until - shake.start);
  return Math.sin(t * Math.PI * 7) * (1 - t) * 10;
}

export function wrongFlashAlpha(shake, panel, now) {
  if (!shake || shake.panel !== panel || now < shake.start || now >= shake.until) return 0;
  const t = (now - shake.start) / (shake.until - shake.start);
  return (1 - t) * 0.22;
}

/** Big celebratory stars for the win card. */
export function drawStarRow(ctx, cx, cy, earned, total = 3) {
  const gap = 78;
  for (let i = 0; i < total; i += 1) {
    const x = cx + (i - (total - 1) / 2) * gap;
    const filled = i < earned;
    ctx.save();
    ctx.translate(x, cy);
    if (filled) {
      const g = ctx.createLinearGradient(0, -32, 0, 32);
      g.addColorStop(0, '#fff3b0');
      g.addColorStop(0.5, '#ffd24a');
      g.addColorStop(1, '#e8a01f');
      ctx.shadowColor = 'rgba(255,190,60,0.65)';
      ctx.shadowBlur = 22;
      starPath(ctx, 0, 0, 5, 34 + (i === 1 ? 4 : 0), 15);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(120,70,10,0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
      starPath(ctx, 0, -2, 5, 24, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fill();
    } else {
      starPath(ctx, 0, 0, 5, 32, 14);
      ctx.fillStyle = '#2a3143';
      ctx.fill();
      ctx.strokeStyle = '#3e4860';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  }
}
