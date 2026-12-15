// Level 1 scene: a cluttered study desk at dusk. Drawn in a 590x500 scene space.
// `patch` holds the active difference mutations for the right panel ({} for the left).
import { roundRectPath, fillRound, circle, ellipse, poly, line, linear, glow } from '../paint.js';

export function drawDesk(ctx, w, h, patch, rng) {
  const mugColor = patch.mugColor ?? '#d9584a';
  const lampOn = patch.lampOn ?? true;
  const missingBook = patch.missingBook ?? false;
  const flower = patch.flower ?? false;
  const clockMin = patch.clockMin ?? 10;
  const clockHour = patch.clockHour ?? 8;
  const ruler = patch.ruler ?? true;
  const moon = patch.moon ?? true;
  const boatFlip = patch.boatFlip ?? false;

  // Dusk wall with soft vertical paper streaks.
  ctx.fillStyle = linear(ctx, 0, 0, 0, 340, [[0, '#252b4d'], [0.55, '#4a4269'], [1, '#8d6168']]);
  ctx.fillRect(0, 0, w, 340);
  for (let i = 0; i < 26; i += 1) {
    ctx.fillStyle = `rgba(255,235,220,${0.015 + rng() * 0.03})`;
    ctx.fillRect(rng() * w, 0, 1 + rng() * 2, 340);
  }
  ctx.fillStyle = 'rgba(20,18,34,0.35)';
  ctx.fillRect(0, 316, w, 20);

  drawWindow(ctx, rng, moon);
  drawPicture(ctx, boatFlip);
  drawClock(ctx, clockHour, clockMin);

  // Warm pool of lamp light on the wall, behind the desk objects.
  if (lampOn) glow(ctx, 210, 250, 260, 'rgba(255,206,120,0.55)', 0.5);

  drawLamp(ctx, lampOn);
  drawPlant(ctx, flower);
  drawPencilCup(ctx, ruler);

  // Wooden desktop with grain and a front lip.
  ctx.fillStyle = linear(ctx, 0, 336, 0, 500, [[0, '#9c6a3e'], [0.5, '#7c502b'], [1, '#5a361b']]);
  ctx.fillRect(0, 336, w, h - 336);
  for (let i = 0; i < 26; i += 1) {
    const y = 344 + rng() * 150;
    ctx.strokeStyle = `rgba(60,32,12,${0.08 + rng() * 0.14})`;
    ctx.lineWidth = 1 + rng() * 1.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    const amp = 3 + rng() * 5;
    for (let x = 0; x <= w; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * amp);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,210,150,0.16)';
  ctx.fillRect(0, 336, w, 5);
  ctx.fillStyle = 'rgba(30,16,8,0.45)';
  ctx.fillRect(0, 486, w, 14);

  drawMug(ctx, mugColor);
  drawBooks(ctx, missingBook);
  drawNotebookAndBits(ctx, rng);
}

function drawWindow(ctx, rng, moon) {
  const fx = 372, fy = 30, fw = 176, fh = 166;
  ctx.save();
  fillRound(ctx, fx - 10, fy - 10, fw + 20, fh + 20, 6, '#3a2820');
  fillRound(ctx, fx - 5, fy - 5, fw + 10, fh + 10, 4, '#5a3e30');
  ctx.beginPath();
  ctx.rect(fx, fy, fw, fh);
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, fy, 0, fy + fh, [[0, '#101a3d'], [0.45, '#3b3466'], [0.8, '#c96f5e'], [1, '#f0a468']]);
  ctx.fillRect(fx, fy, fw, fh);
  for (let i = 0; i < 22; i += 1) {
    circle(ctx, fx + rng() * fw, fy + rng() * fh * 0.55, rng() * 1.3 + 0.4, `rgba(255,245,225,${0.4 + rng() * 0.5})`);
  }
  // distant roofline
  poly(ctx, [[fx, fy + fh - 34], [fx + 40, fy + fh - 52], [fx + 80, fy + fh - 40], [fx + 120, fy + fh - 62], [fx + fw, fy + fh - 44], [fx + fw, fy + fh], [fx, fy + fh]], '#221a36');
  if (moon) {
    glow(ctx, 452, 88, 44, 'rgba(255,240,200,0.6)', 0.7);
    circle(ctx, 452, 88, 17, '#fff1cc');
    circle(ctx, 446, 82, 4, 'rgba(220,200,160,0.5)');
    circle(ctx, 458, 94, 3, 'rgba(220,200,160,0.45)');
  }
  // mullions
  line(ctx, fx + fw / 2, fy, fx + fw / 2, fy + fh, '#4a3328', 7);
  line(ctx, fx, fy + 82, fx + fw, fy + 82, '#4a3328', 7);
  ctx.restore();
  // curtains
  poly(ctx, [[354, 24], [392, 24], [382, 208], [352, 208]], '#7c3946');
  poly(ctx, [[528, 24], [566, 24], [568, 208], [538, 208]], '#7c3946');
  ctx.strokeStyle = 'rgba(20,8,12,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    line(ctx, 360 + i * 8, 30, 358 + i * 7, 200, 'rgba(20,8,12,0.3)', 2);
    line(ctx, 534 + i * 8, 30, 538 + i * 6, 200, 'rgba(20,8,12,0.3)', 2);
  }
  line(ctx, 340, 24, 580, 24, '#2a1a16', 7);
  fillRound(ctx, 356, 200, 206, 12, 3, '#4a2e22');
}

function drawPicture(ctx, boatFlip) {
  fillRound(ctx, 56, 42, 120, 88, 4, '#6e4a30');
  fillRound(ctx, 64, 50, 104, 72, 2, '#f1e3c2');
  ctx.save();
  ctx.beginPath();
  ctx.rect(64, 50, 104, 72);
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, 50, 0, 122, [[0, '#bddfe0'], [0.65, '#e9d6a8'], [1, '#3c6f8f']]);
  ctx.fillRect(64, 50, 104, 72);
  circle(ctx, 150, 68, 10, '#f0b24a');
  // sails: mirrored when boatFlip toggles
  const dir = boatFlip ? -1 : 1;
  ctx.fillStyle = '#f4efe2';
  poly(ctx, [[108, 104], [108, 74], [108 + 22 * dir, 104]], '#f5efe0');
  ctx.fillStyle = '#cc4438';
  poly(ctx, [[108 - 2 * dir, 104], [108 - 2 * dir, 84], [108 - 18 * dir, 104]], '#c8443a');
  line(ctx, 108, 68, 108, 108, '#4a3524', 2.5);
  ctx.fillStyle = '#5a3a25';
  poly(ctx, [[88, 106], [126, 106], [120, 115], [94, 115]], '#5a3a25');
  ctx.restore();
}

function drawClock(ctx, hour, minute) {
  circle(ctx, 266, 96, 40, '#2e2026');
  circle(ctx, 266, 96, 35, '#43303a');
  circle(ctx, 266, 96, 31, '#f5ead0');
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    const r0 = i % 3 === 0 ? 22 : 25;
    line(ctx, 266 + Math.cos(a) * r0, 96 + Math.sin(a) * r0, 266 + Math.cos(a) * 28, 96 + Math.sin(a) * 28, '#5c4a3c', i % 3 === 0 ? 3 : 1.5);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, 266, 96, 266 + Math.cos(ha) * 15, 96 + Math.sin(ha) * 15, '#33241e', 4.5);
  line(ctx, 266, 96, 266 + Math.cos(ma) * 23, 96 + Math.sin(ma) * 23, '#b8322c', 3);
  circle(ctx, 266, 96, 3.4, '#b8322c');
}

function drawLamp(ctx, on) {
  // base and articulated arm
  ellipse(ctx, 114, 338, 36, 11, 'rgba(0,0,0,0.28)');
  ellipse(ctx, 112, 330, 30, 12, '#2b3138');
  ellipse(ctx, 112, 322, 22, 9, '#3d454e');
  line(ctx, 112, 322, 140, 228, '#3c444d', 7);
  line(ctx, 140, 228, 196, 186, '#4a535d', 7);
  circle(ctx, 140, 228, 8, '#6d7883');
  ctx.save();
  ctx.translate(208, 182);
  ctx.rotate(0.65);
  // cone of light
  if (on) {
    const cone = ctx.createLinearGradient(0, 0, -40, 190);
    cone.addColorStop(0, 'rgba(255,220,150,0.42)');
    cone.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = cone;
    poly(ctx, [[-34, 18], [34, 18], [120, 220], [-150, 220]], cone);
  }
  fillRound(ctx, -14, -34, 28, 24, 6, on ? '#e8b04a' : '#6d6656');
  poly(ctx, [[-38, 14], [-18, -14], [18, -14], [38, 14]], on ? '#f0c05a' : '#7a7361');
  ellipse(ctx, 0, 14, 38, 8, on ? '#ffe9a8' : '#4c4638');
  if (on) glow(ctx, 0, 18, 34, 'rgba(255,235,170,0.95)', 0.9);
  ctx.restore();
}

function drawPlant(ctx, flower) {
  ellipse(ctx, 518, 384, 32, 9, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = '#2e6b3f';
  const leaves = [[-22, 290, -0.7], [18, 286, 0.6], [-10, 268, -0.25], [12, 260, 0.3], [0, 244, 0]];
  leaves.forEach(([dx, y, rot]) => {
    ellipse(ctx, 518 + dx, y, 9, 30, '#357a49', rot);
    ellipse(ctx, 518 + dx - 1, y, 4, 22, 'rgba(120,190,120,0.35)', rot);
  });
  if (flower) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, 526 + Math.cos(a) * 8, 238 + Math.sin(a) * 8, 7, '#ef5a72');
    }
    circle(ctx, 526, 238, 5, '#ffd85e');
  }
  poly(ctx, [[496, 344], [540, 344], [532, 382], [504, 382]], '#b25a3c');
  fillRound(ctx, 492, 336, 52, 14, 5, '#c96b48');
  line(ctx, 503, 362, 533, 362, 'rgba(80,30,15,0.4)', 3);
}

function drawPencilCup(ctx, ruler) {
  ellipse(ctx, 66, 344, 26, 7, 'rgba(0,0,0,0.25)');
  fillRound(ctx, 46, 288, 42, 54, 5, '#2f5d63');
  fillRound(ctx, 50, 292, 10, 46, 4, 'rgba(255,255,255,0.12)');
  ellipse(ctx, 67, 288, 21, 6, '#1f4045');
  line(ctx, 58, 288, 44, 246, '#e8b93f', 6);
  line(ctx, 70, 288, 72, 240, '#d4533f', 6);
  line(ctx, 80, 288, 96, 252, '#3f79c7', 6);
  circle(ctx, 44, 244, 3.5, '#f0dcc0');
  if (ruler) {
    ctx.save();
    ctx.translate(38, 270);
    ctx.rotate(-0.22);
    fillRound(ctx, -5, -34, 10, 62, 2, '#f2c33d');
    ctx.strokeStyle = 'rgba(90,60,10,0.65)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 8; i += 1) line(ctx, -5, -28 + i * 7, i % 2 === 0 ? 1 : -1, -28 + i * 7, 'rgba(90,60,10,0.65)', 1.4);
    ctx.restore();
  }
}

function drawMug(ctx, color) {
  ellipse(ctx, 304, 404, 34, 9, 'rgba(0,0,0,0.28)');
  ctx.beginPath();
  ctx.arc(334, 378, 17, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.stroke();
  fillRound(ctx, 276, 352, 52, 52, 7, color);
  fillRound(ctx, 282, 358, 9, 40, 4, 'rgba(255,255,255,0.18)');
  ellipse(ctx, 302, 353, 26, 7, '#3a2018');
  ellipse(ctx, 302, 353, 22, 5, '#6b3d28');
  ctx.strokeStyle = 'rgba(255,255,255,0.32)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  [[292, 340, 286, 318], [308, 336, 313, 312]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(x1 - 8, y1 - 8, x2 + 8, y2 + 8, x2, y2);
    ctx.stroke();
  });
  ctx.lineCap = 'butt';
  fillRound(ctx, 290, 370, 24, 10, 3, 'rgba(255,255,255,0.22)');
}

function drawBooks(ctx, missing) {
  ellipse(ctx, 402, 404, 74, 12, 'rgba(0,0,0,0.3)');
  const book = (x, y, bw, bh, color, label) => {
    fillRound(ctx, x, y, bw, bh, 3, color);
    fillRound(ctx, x + 5, y + 4, bw - 10, 4, 2, 'rgba(255,255,255,0.22)');
    fillRound(ctx, x + bw - 15, y + 5, 8, bh - 10, 2, '#efe3c6');
    line(ctx, x + 14, y + bh / 2, x + 60, y + bh / 2, 'rgba(255,255,255,0.35)', 3);
    if (label) fillRound(ctx, x + 26, y + bh - 10, 28, 5, 2, 'rgba(0,0,0,0.25)');
  };
  book(340, 378, 128, 22, '#35648f', true);
  book(350, 354, 106, 24, '#4a8560', true);
  if (!missing) book(362, 330, 86, 24, '#cf8a3d', true);
}

function drawNotebookAndBits(ctx, rng) {
  // open notebook with lines and pen
  ctx.save();
  ctx.translate(190, 436);
  ctx.rotate(-0.06);
  fillRound(ctx, -68, -34, 136, 70, 4, '#f4ecd8');
  fillRound(ctx, -68, -34, 66, 70, 4, '#efe4cc');
  line(ctx, -2, -32, -2, 34, '#b9a888', 2);
  ctx.strokeStyle = 'rgba(70,80,110,0.4)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i += 1) {
    line(ctx, -58, -22 + i * 11, -10, -22 + i * 11, 'rgba(70,80,110,0.4)', 1.6);
    line(ctx, 8, -22 + i * 11, 58, -22 + i * 11, 'rgba(70,80,110,0.33)', 1.6);
  }
  line(ctx, 32, -26, 66, 18, '#d8b23c', 6);
  circle(ctx, 66, 18, 3, '#2a2a33');
  ctx.restore();
  // sticky note, coins and a coffee ring
  ctx.save();
  ctx.translate(462, 442);
  ctx.rotate(0.08);
  fillRound(ctx, -24, -24, 50, 48, 2, '#f2d768');
  fillRound(ctx, -16, -14, 32, 4, 2, 'rgba(110,80,20,0.45)');
  fillRound(ctx, -16, -4, 22, 4, 2, 'rgba(110,80,20,0.35)');
  ctx.restore();
  [[252, 476], [270, 484], [240, 482]].forEach(([x, y]) => circle(ctx, x, y, 8, '#c79a3a'));
  [[252, 476], [270, 484], [240, 482]].forEach(([x, y]) => circle(ctx, x, y, 5, '#e5be59'));
  ellipse(ctx, 118, 480, 26, 9, 'rgba(60,32,12,0.16)');
  ctx.strokeStyle = 'rgba(60,32,12,0.24)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(118, 480, 22, 7, 0, 0, Math.PI * 2);
  ctx.stroke();
  fillRound(ctx, 550, 430, 20, 12, 3, '#d76b7a');
  for (let i = 0; i < 3; i += 1) {
    circle(ctx, 300 + rng() * 120, 468 + rng() * 16, 2, 'rgba(255,220,170,0.45)');
  }
}
