// Level 3 scene: a sunlit greenhouse shelf crowded with potted plants and tools.
import { fillRound, circle, ellipse, poly, line, linear, glow } from '../paint.js';

export function drawGreenhouse(ctx, w, h, patch, rng) {
  const cactusFlower = patch.cactusFlower ?? true;
  const potColor = patch.potColor ?? '#b9693f';
  const butterfly = patch.butterfly ?? true;
  const labelTag = patch.labelTag ?? true;
  const canBig = patch.canBig ?? false;
  const packetColor = patch.packetColor ?? '#e08a3d';
  const paneCrack = patch.paneCrack ?? false;
  const hangingRight = patch.hangingRight ?? false;
  const thermoHigh = patch.thermoHigh ?? true;
  const trowel = patch.trowel ?? true;

  // Glasshouse backdrop
  ctx.fillStyle = linear(ctx, 0, 0, 0, 500, [[0, '#d3ebdf'], [0.45, '#b7dbc8'], [0.75, '#a9cbb2'], [1, '#7e9a86']]);
  ctx.fillRect(0, 0, w, h);
  // sun haze and diagonal rays
  glow(ctx, 90, 40, 260, 'rgba(255,248,200,0.8)', 0.75);
  for (let i = 0; i < 5; i += 1) {
    const x = 20 + i * 120;
    ctx.fillStyle = `rgba(255,250,220,${0.07 + (i % 2) * 0.04})`;
    poly(ctx, [[x, 0], [x + 70, 0], [x - 140, 500], [x - 230, 500]], ctx.fillStyle);
  }
  // iron glazing bars
  ctx.strokeStyle = '#587a6e';
  ctx.lineWidth = 8;
  [0, 148, 296, 444, 592].forEach((x) => line(ctx, x, 0, x, 470, '#587a6e', 8));
  [0, 128, 258].forEach((y) => line(ctx, 0, y, w, y, '#587a6e', 7));
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2;
  [148, 296, 444].forEach((x) => line(ctx, x - 4, 0, x - 4, 470, 'rgba(255,255,255,0.3)', 2));
  [128, 258].forEach((y) => line(ctx, 0, y - 3, w, y - 3, 'rgba(255,255,255,0.28)', 2));
  // pane glints
  for (let i = 0; i < 14; i += 1) {
    const x = rng() * w, y = rng() * 240;
    line(ctx, x, y, x + 24, y - 30, `rgba(255,255,255,${0.12 + rng() * 0.18})`, 2);
  }
  if (paneCrack) {
    ctx.strokeStyle = 'rgba(40,55,60,0.75)';
    ctx.lineWidth = 1.6;
    const crack = [[430, 26], [438, 44], [424, 58], [440, 74], [430, 96], [446, 110]];
    ctx.beginPath();
    crack.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.moveTo(438, 44);
    ctx.lineTo(458, 40);
    ctx.moveTo(424, 58);
    ctx.lineTo(408, 52);
    ctx.moveTo(440, 74);
    ctx.lineTo(454, 84);
    ctx.stroke();
  }

  // lush background foliage
  drawBackFoliage(ctx, rng);

  // bench shelves
  ctx.fillStyle = '#8b6a45';
  ctx.fillRect(20, 286, 550, 12);
  ctx.fillStyle = 'rgba(255,235,190,0.35)';
  ctx.fillRect(20, 286, 550, 3);
  ctx.fillStyle = '#5e452b';
  ctx.fillRect(20, 298, 550, 8);
  ctx.fillStyle = '#8b6a45';
  ctx.fillRect(26, 404, 540, 12);
  ctx.fillRect(26, 404, 540, 3);
  ctx.fillStyle = '#5e452b';
  ctx.fillRect(26, 416, 540, 8);
  // shelf brackets
  [80, 296, 512].forEach((x) => poly(ctx, [[x - 8, 306], [x + 8, 306], [x + 8, 330], [x - 2, 318]], '#4a3620'));

  // floor
  ctx.fillStyle = linear(ctx, 0, 460, 0, 500, [[0, '#6f8574'], [1, '#455247']]);
  ctx.fillRect(0, 462, w, 38);
  line(ctx, 0, 462, w, 462, 'rgba(30,40,36,0.5)', 3);

  drawHangingPot(ctx, hangingRight);
  if (butterfly) drawButterfly(ctx, 322, 92);

  // upper shelf pots
  drawCactus(ctx, cactusFlower);
  drawFern(ctx, potColor);
  drawOrchid(ctx);
  drawTomato(ctx);
  drawHerb(ctx);

  // thermometer on the right glazing bar
  drawThermometer(ctx, thermoHigh);

  // lower shelf items
  drawWateringCan(ctx, canBig);
  drawSeedPackets(ctx, packetColor);
  drawSprayAndPots(ctx);
  drawLabel(ctx, labelTag);
  if (trowel) drawTrowel(ctx);
  drawSacks(ctx, rng);
}

function drawBackFoliage(ctx, rng) {
  const shades = ['rgba(46,94,66,0.55)', 'rgba(64,118,80,0.6)', 'rgba(38,78,60,0.5)'];
  for (let i = 0; i < 24; i += 1) {
    const x = 20 + rng() * 550;
    const y = 150 + rng() * 140;
    ellipse(ctx, x, y, 26 + rng() * 34, 40 + rng() * 40, shades[i % 3], (rng() - 0.5) * 1.2);
  }
  // big monstera-like leaves on both sides
  [[34, 220, -0.5], [120, 240, 0.35], [560, 210, 0.5], [520, 250, -0.35]].forEach(([x, y, rot]) => {
    ellipse(ctx, x, y, 30, 54, '#2f6b4c', rot);
    ellipse(ctx, x, y, 18, 40, 'rgba(120,190,140,0.25)', rot);
    ctx.strokeStyle = 'rgba(20,50,36,0.5)';
    ctx.lineWidth = 2;
    line(ctx, x, y + 44, x, y - 44, 'rgba(20,50,36,0.5)', 2);
  });
}

function drawHangingPot(ctx, toRight) {
  const cx = 476;
  line(ctx, cx, 0, cx, 58, '#7d6a4a', 3);
  for (let i = -1; i <= 1; i += 1) line(ctx, cx + i * 12, 58, cx + i * 20, 112, '#7d6a4a', 2);
  // trailing vine and leaves (hangs left or right depending on the patch)
  ctx.strokeStyle = '#3f7d4c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, 120);
  ctx.bezierCurveTo(toRight ? cx + 40 : cx - 40, 150, toRight ? cx + 36 : cx - 34, 196, toRight ? cx + 28 : cx - 28, 236);
  ctx.stroke();
  for (let i = 0; i < 6; i += 1) {
    const y = 134 + i * 17;
    const x = cx + (toRight ? 1 : -1) * (i * 4.2);
    ellipse(ctx, x + (i % 2 === 0 ? 12 : -12), y, 11, 6, '#4f9560', i % 2 === 0 ? 0.5 : -0.5);
  }
  // pot
  ctx.beginPath();
  ctx.moveTo(cx - 26, 108);
  ctx.lineTo(cx + 26, 108);
  ctx.quadraticCurveTo(cx + 22, 146, cx, 148);
  ctx.quadraticCurveTo(cx - 22, 146, cx - 26, 108);
  ctx.closePath();
  ctx.fillStyle = '#a6674b';
  ctx.fill();
  fillRound(ctx, cx - 30, 102, 60, 12, 5, '#c07e5d');
  ellipse(ctx, cx, 104, 26, 6, '#3d3a2a');
}

function drawButterfly(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.35);
  ctx.fillStyle = '#f08a3c';
  ellipse(ctx, -13, -8, 14, 11, '#f08a3c', -0.5);
  ellipse(ctx, 13, -8, 14, 11, '#f08a3c', 0.5);
  ctx.fillStyle = '#f7c548';
  ellipse(ctx, -10, 8, 10, 8, '#f7c548', 0.4);
  ellipse(ctx, 10, 8, 10, 8, '#f7c548', -0.4);
  circle(ctx, -16, -9, 4, '#3a4c8a');
  circle(ctx, 16, -9, 4, '#3a4c8a');
  ellipse(ctx, 0, 0, 3, 12, '#2b2530');
  line(ctx, 0, -11, -4, -20, '#2b2530', 2);
  line(ctx, 0, -11, 4, -20, '#2b2530', 2);
  ctx.restore();
}

function drawCactus(ctx, flower) {
  ellipse(ctx, 72, 290, 24, 6, 'rgba(0,0,0,0.22)');
  fillRound(ctx, 54, 254, 36, 36, 4, '#b9693f');
  fillRound(ctx, 50, 248, 44, 12, 5, '#cf7d55');
  fillRound(ctx, 64, 210, 16, 42, 8, '#4d8a55');
  fillRound(ctx, 52, 224, 12, 26, 6, '#437b4b');
  fillRound(ctx, 80, 220, 12, 28, 6, '#5a9660');
  ctx.strokeStyle = 'rgba(230,240,210,0.75)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 9; i += 1) {
    const y = 220 + i * 4;
    line(ctx, 72 - 5, y, 72 - 9, y - 3, 'rgba(230,240,210,0.75)', 1.4);
    line(ctx, 72 + 5, y, 72 + 9, y - 3, 'rgba(230,240,210,0.75)', 1.4);
  }
  if (flower) {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, 72 + Math.cos(a) * 6, 207 + Math.sin(a) * 6, 5.5, '#f05f8a');
    }
    circle(ctx, 72, 207, 4, '#ffe06a');
  }
}

function drawFern(ctx, potColor) {
  ellipse(ctx, 164, 290, 30, 7, 'rgba(0,0,0,0.22)');
  for (let i = 0; i < 7; i += 1) {
    const a = -Math.PI + (i / 6) * Math.PI;
    const ex = 164 + Math.cos(a) * 48;
    const ey = 252 + Math.sin(a) * 44;
    ctx.strokeStyle = i % 2 === 0 ? '#3d8452' : '#4f9b62';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(164, 252);
    ctx.quadraticCurveTo((164 + ex) / 2, Math.min(ey, 240) - 14, ex, ey);
    ctx.stroke();
    for (let k = 1; k <= 4; k += 1) {
      const t = k / 5;
      const lx = 164 + (ex - 164) * t;
      const ly = 252 + (ey - 252) * t - Math.sin(t * Math.PI) * 10;
      ellipse(ctx, lx, ly, 8, 3.5, '#62ad70', a + Math.PI / 2);
    }
  }
  poly(ctx, [[142, 252], [186, 252], [180, 290], [148, 290]], potColor);
  fillRound(ctx, 138, 244, 52, 14, 5, potColor);
  line(ctx, 148, 270, 180, 270, 'rgba(0,0,0,0.2)', 3);
}

function drawOrchid(ctx) {
  ellipse(ctx, 260, 290, 26, 7, 'rgba(0,0,0,0.22)');
  const potFill = '#e8e4d8';
  ctx.strokeStyle = '#3f7d4c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(260, 250);
  ctx.quadraticCurveTo(238, 206, 246, 168);
  ctx.moveTo(260, 250);
  ctx.quadraticCurveTo(282, 212, 286, 182);
  ctx.stroke();
  ellipse(ctx, 250, 244, 20, 10, '#4d8a55', -0.5);
  ellipse(ctx, 272, 240, 20, 10, '#4d8a55', 0.5);
  [[244, 170], [288, 184], [262, 200]].forEach(([x, y]) => {
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 9, y + Math.sin(a) * 9, 7, '#c47ad6');
    }
    circle(ctx, x, y, 5, '#ffe06a');
  });
  poly(ctx, [[240, 252], [280, 252], [276, 290], [244, 290]], potFill);
  fillRound(ctx, 236, 244, 48, 14, 5, '#f4f0e4');
  line(ctx, 248, 270, 272, 270, '#d67a8a', 3);
}

function drawTomato(ctx) {
  ellipse(ctx, 366, 290, 32, 8, 'rgba(0,0,0,0.22)');
  ctx.strokeStyle = '#4a7a45';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(366, 252);
  ctx.lineTo(356, 200);
  ctx.moveTo(366, 252);
  ctx.lineTo(384, 210);
  ctx.stroke();
  [[338, 226, 22, 16], [394, 232, 22, 16], [366, 196, 26, 18], [342, 204, 18, 14], [390, 208, 18, 14]].forEach(([x, y, rx, ry]) => {
    ellipse(ctx, x, y, rx, ry, '#4f8f4f', x % 2 ? 0.4 : -0.4);
    ellipse(ctx, x - 3, y - 3, rx * 0.6, ry * 0.45, 'rgba(150,210,130,0.3)', 0);
  });
  circle(ctx, 352, 226, 9, '#d63b32');
  circle(ctx, 382, 250, 8, '#d63b32');
  circle(ctx, 372, 238, 8, '#e85b43');
  circle(ctx, 370, 236, 2.5, 'rgba(255,220,200,0.7)');
  poly(ctx, [[344, 252], [388, 252], [382, 290], [350, 290]], '#b9693f');
  fillRound(ctx, 340, 244, 52, 14, 5, '#cf7d55');
  line(ctx, 350, 270, 382, 270, 'rgba(0,0,0,0.2)', 3);
}

function drawHerb(ctx) {
  ellipse(ctx, 470, 290, 28, 7, 'rgba(0,0,0,0.22)');
  for (let i = 0; i < 12; i += 1) {
    const a = -Math.PI * 0.95 + (i / 11) * Math.PI * 0.9;
    ellipse(ctx, 470 + Math.cos(a) * 22, 250 + Math.sin(a) * 34, 6, 14, i % 2 ? '#5aa268' : '#3f8452', a + Math.PI / 2);
  }
  poly(ctx, [[450, 252], [490, 252], [486, 290], [454, 290]], '#3f6f8f');
  fillRound(ctx, 446, 244, 48, 14, 5, '#5487a8');
}

function drawThermometer(ctx, high) {
  fillRound(ctx, 548, 146, 18, 86, 9, '#f3f1e8');
  fillRound(ctx, 548, 146, 18, 86, 9, 'rgba(0,0,0,0.12)');
  fillRound(ctx, 552, 152, 10, 74, 5, '#e4e0d2');
  const level = high ? 158 : 192;
  fillRound(ctx, 555, level, 4, 226 - level, 2, '#d8453a');
  circle(ctx, 557, 224, 7, '#d8453a');
  ctx.strokeStyle = '#7d7a6c';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 7; i += 1) line(ctx, 558, 158 + i * 10, i % 2 === 0 ? 565 : 562, 158 + i * 10, '#7d7a6c', 1.5);
}

function drawWateringCan(ctx, big) {
  ctx.save();
  ctx.translate(112, 402);
  if (big) ctx.scale(1.32, 1.32);
  ellipse(ctx, 0, 2, 40, 8, 'rgba(0,0,0,0.25)');
  ctx.beginPath();
  ctx.arc(-6, -40, 22, Math.PI * 1.05, Math.PI * 1.75);
  ctx.strokeStyle = '#3f6e5c';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(32, -34);
  ctx.lineTo(66, -52);
  ctx.lineTo(70, -44);
  ctx.lineTo(34, -16);
  ctx.closePath();
  ctx.fillStyle = '#55886f';
  ctx.fill();
  ellipse(ctx, 70, -48, 9, 7, '#a8bfae', -0.5);
  fillRound(ctx, -38, -48, 72, 50, 10, '#4f7f6b');
  fillRound(ctx, -32, -44, 12, 40, 5, 'rgba(255,255,255,0.18)');
  fillRound(ctx, -38, -24, 72, 6, 3, 'rgba(20,50,40,0.3)');
  ellipse(ctx, -2, -48, 24, 6, '#3d6857');
  ctx.restore();
}

function drawSeedPackets(ctx, color) {
  const pack = (x, y, rot, fill, title) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    fillRound(ctx, -18, -28, 36, 56, 3, fill);
    fillRound(ctx, -18, -28, 36, 10, 3, 'rgba(255,255,255,0.35)');
    ellipse(ctx, 0, -4, 8, 11, 'rgba(255,255,255,0.55)');
    circle(ctx, 0, -14, 3, 'rgba(255,255,255,0.55)');
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 0, 22);
    ctx.restore();
  };
  pack(212, 368, -0.16, '#7d9c5c', 'BASIL');
  pack(232, 372, 0.02, color, 'SEED');
  pack(250, 366, 0.18, '#c9a24a', 'MINT');
}

function drawSprayAndPots(ctx) {
  // spray bottle
  fillRound(ctx, 300, 340, 22, 64, 5, '#ddd8c2');
  fillRound(ctx, 304, 344, 6, 50, 3, 'rgba(255,255,255,0.5)');
  fillRound(ctx, 307, 322, 8, 20, 2, '#b7b29c');
  fillRound(ctx, 292, 314, 30, 10, 3, '#7b6f5a');
  poly(ctx, [[306, 320], [294, 306], [312, 318]], '#c84f3f');
  // stack of clay pots
  const pot = (cx, baseY, s) => {
    poly(ctx, [[cx - 22 * s, baseY - 26 * s], [cx + 22 * s, baseY - 26 * s], [cx + 16 * s, baseY], [cx - 16 * s, baseY]], '#bd7c58');
    fillRound(ctx, cx - 25 * s, baseY - 32 * s, 50 * s, 9 * s, 3, '#d08f6c');
  };
  pot(356, 402, 1);
  pot(356, 380, 0.9);
}

function drawLabel(ctx, present) {
  if (!present) return;
  line(ctx, 312, 302, 312, 282, '#7a5a3a', 3);
  fillRound(ctx, 296, 254, 32, 34, 3, '#f7f3e4');
  line(ctx, 300, 254, 300, 250, '#b9b3a0', 1.5);
  ctx.fillStyle = '#3d5a3f';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A7', 312, 272);
  circle(ctx, 312, 252, 2, '#8d8776');
}

function drawTrowel(ctx) {
  ctx.save();
  ctx.translate(420, 386);
  ctx.rotate(-0.15);
  fillRound(ctx, -34, -6, 30, 12, 5, '#c6513f');
  line(ctx, -4, 0, 22, 0, '#8b939c', 4);
  poly(ctx, [[22, -11], [52, -6], [52, 6], [22, 11]], '#b4bcc6');
  line(ctx, 26, -2, 48, -1, 'rgba(255,255,255,0.5)', 2);
  ctx.restore();
}

function drawSacks(ctx, rng) {
  ctx.save();
  ctx.translate(492, 446);
  ctx.rotate(0.04);
  fillRound(ctx, -46, -32, 92, 72, 10, '#b59a6a');
  fillRound(ctx, -46, -20, 92, 8, 4, 'rgba(80,60,30,0.25)');
  fillRound(ctx, -30, -14, 60, 32, 4, '#d9c79c');
  ctx.fillStyle = '#5c4a2c';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SOIL', 0, 3);
  for (let i = 0; i < 4; i += 1) circle(ctx, -40 + rng() * 80, 28 + rng() * 8, 2, 'rgba(70,50,25,0.4)');
  ctx.restore();
}
