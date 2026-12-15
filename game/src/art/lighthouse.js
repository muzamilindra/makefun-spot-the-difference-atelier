// Level 4 scene: the keeper's room inside a lighthouse at night.
import { fillRound, circle, ellipse, poly, line, linear, glow } from '../paint.js';

export function drawLighthouse(ctx, w, h, patch, rng) {
  const beamDown = patch.beamDown ?? false;
  const seagull = patch.seagull ?? true;
  const crescent = patch.crescent ?? false;
  const hat = patch.hat ?? true;
  const bottleColor = patch.bottleColor ?? '#4f8a5a';
  const bottleMissing = patch.bottleMissing ?? false;
  const needleDeg = patch.needleDeg ?? -38;
  const knob = patch.knob ?? true;
  const lanternColor = patch.lanternColor ?? '#ffb347';
  const scopeRight = patch.scopeRight ?? false;
  const ropeBig = patch.ropeBig ?? false;
  const mugColor = patch.mugColor ?? '#d8cfbd';

  // curved stone wall
  ctx.fillStyle = linear(ctx, 0, 0, 0, 460, [[0, '#232c3a'], [0.5, '#2f3b4c'], [1, '#1c232e']]);
  ctx.fillRect(0, 0, w, 460);
  ctx.strokeStyle = 'rgba(10,14,20,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 8; row += 1) {
    const y = 34 + row * 54;
    line(ctx, 0, y, w, y, 'rgba(10,14,20,0.35)', 2);
    for (let col = 0; col < 9; col += 1) {
      const x = (col + (row % 2) * 0.5) * 72 + rng() * 8;
      line(ctx, x, y, x, y + 54, 'rgba(10,14,20,0.3)', 2);
    }
  }
  for (let i = 0; i < 40; i += 1) {
    ctx.fillStyle = `rgba(255,255,255,${0.015 + rng() * 0.03})`;
    ctx.fillRect(rng() * w, rng() * 450, 3 + rng() * 5, 2 + rng() * 3);
  }

  drawWindow(ctx, rng, beamDown, seagull, crescent);
  drawCoatHook(ctx, hat);
  drawShelf(ctx, bottleColor, bottleMissing);
  drawBarometer(ctx, needleDeg);

  // floor and warm reflection
  ctx.fillStyle = linear(ctx, 0, 448, 0, 500, [[0, '#4a382b'], [1, '#231a14']]);
  ctx.fillRect(0, 448, w, 52);
  line(ctx, 0, 448, w, 448, 'rgba(255,220,160,0.2)', 2);
  for (let i = 0; i < 8; i += 1) line(ctx, i * 80 + 20, 450, i * 80 + 12, 500, 'rgba(18,10,6,0.4)', 2);

  glow(ctx, 315, 318, 220, 'rgba(255,196,104,0.85)', 0.45);
  drawStairs(ctx, lanternColor);
  drawLampApparatus(ctx, knob);
  drawRopeCoil(ctx, ropeBig);
  drawTelescope(ctx, scopeRight);
  drawDeskCorner(ctx, mugColor);
}

function drawWindow(ctx, rng, beamDown, seagull, crescent) {
  const arch = () => {
    ctx.beginPath();
    ctx.moveTo(44, 276);
    ctx.lineTo(44, 150);
    ctx.arc(138, 150, 94, Math.PI, Math.PI * 2);
    ctx.lineTo(232, 276);
    ctx.closePath();
  };
  arch();
  ctx.strokeStyle = '#56483a';
  ctx.lineWidth = 16;
  ctx.stroke();
  ctx.save();
  arch();
  ctx.clip();
  ctx.fillStyle = linear(ctx, 0, 50, 0, 276, [[0, '#081226'], [0.5, '#16304f'], [0.78, '#2b4b66'], [1, '#0d2237']]);
  ctx.fillRect(40, 40, 200, 240);
  for (let i = 0; i < 30; i += 1) {
    circle(ctx, 46 + rng() * 186, 60 + rng() * 140, rng() * 1.3 + 0.4, `rgba(255,246,224,${0.3 + rng() * 0.6})`);
  }
  // moon: full disc or a crescent
  glow(ctx, 94, 90, 44, 'rgba(255,244,206,0.55)', 0.7);
  circle(ctx, 94, 90, 19, '#fdf2d0');
  if (crescent) circle(ctx, 103, 84, 17, '#0f2240');
  // sea
  ctx.fillStyle = linear(ctx, 0, 220, 0, 280, [[0, '#1d425e'], [1, '#08192a']]);
  ctx.fillRect(40, 222, 200, 60);
  line(ctx, 40, 222, 240, 222, 'rgba(180,215,235,0.35)', 2);
  for (let i = 0; i < 9; i += 1) {
    ctx.strokeStyle = `rgba(170,210,235,${0.12 + rng() * 0.15})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(46 + rng() * 140, 232 + rng() * 34);
    ctx.quadraticCurveTo(70, 228 + rng() * 8, 100 + rng() * 60, 234 + rng() * 12);
    ctx.stroke();
  }
  // sweeping beam through the glass
  const beamPts = beamDown ? [[232, 150], [40, 196], [40, 276]] : [[232, 150], [40, 84], [40, 168]];
  ctx.fillStyle = 'rgba(255,236,160,0.34)';
  poly(ctx, beamPts, 'rgba(255,236,160,0.34)');
  ctx.fillStyle = 'rgba(255,246,200,0.35)';
  poly(ctx, beamPts.map(([x, y], i) => [i === 0 ? x : x + 6, i === 0 ? y : 136 + (y - 136) * 0.45]), 'rgba(255,246,200,0.35)');
  if (seagull) {
    ctx.strokeStyle = '#e9eef2';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(140, 112);
    ctx.quadraticCurveTo(147, 104, 154, 112);
    ctx.quadraticCurveTo(161, 104, 168, 111);
    ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.fillStyle = '#e9eef2';
    ellipse(ctx, 154, 116, 5, 3.4, '#e9eef2');
    poly(ctx, [[158, 116], [166, 118], [158, 119]], '#f0b04a');
  }
  // window mullions
  line(ctx, 138, 46, 138, 276, '#3c3328', 6);
  line(ctx, 40, 210, 240, 210, '#3c3328', 6);
  ctx.restore();
  // sill
  fillRound(ctx, 22, 270, 212, 14, 4, '#4a3c2f');
  fillRound(ctx, 30, 268, 196, 5, 2, 'rgba(255,220,170,0.22)');
}

function drawCoatHook(ctx, hat) {
  circle(ctx, 272, 130, 7, '#b98f45');
  fillRound(ctx, 266, 142, 12, 20, 4, '#b98f45');
  // coat
  poly(ctx, [[252, 160], [292, 160], [300, 250], [246, 250]], '#5c4136');
  poly(ctx, [[272, 158], [256, 170], [272, 196], [288, 170]], '#49332b');
  circle(ctx, 272, 186, 3, '#c9a24a');
  circle(ctx, 272, 208, 3, '#c9a24a');
  circle(ctx, 272, 230, 3, '#c9a24a');
  line(ctx, 258, 214, 258, 246, 'rgba(20,10,8,0.4)', 3);
  if (hat) {
    fillRound(ctx, 256, 104, 32, 24, 8, '#2f3b52');
    ellipse(ctx, 272, 128, 28, 7, '#26324a');
    fillRound(ctx, 256, 116, 32, 6, 2, '#c9a24a');
  }
}

function drawShelf(ctx, bottleColor, missing) {
  fillRound(ctx, 356, 130, 206, 12, 3, '#4d3a29');
  fillRound(ctx, 360, 131, 198, 4, 2, 'rgba(255,220,170,0.22)');
  poly(ctx, [[372, 142], [384, 142], [384, 164], [376, 154]], '#34261a');
  poly(ctx, [[542, 142], [554, 142], [542, 164], [534, 154]], '#34261a');
  const bottle = (x, color, bw, bh) => {
    fillRound(ctx, x - bw / 2, 130 - bh, bw, bh, 5, color);
    fillRound(ctx, x - bw / 4, 130 - bh - 10, bw / 2, 14, 3, color);
    fillRound(ctx, x - 4, 130 - bh - 15, 8, 7, 2, '#cbb68f');
    fillRound(ctx, x - bw / 2 + 3, 130 - bh + 6, 4, bh - 14, 2, 'rgba(255,255,255,0.22)');
    fillRound(ctx, x - bw / 2 + 3, 130 - bh * 0.52, bw - 6, 11, 2, 'rgba(245,235,210,0.85)');
  };
  bottle(384, bottleColor, 22, 50);
  bottle(424, '#8a5a9c', 20, 40);
  if (!missing) bottle(482, '#4a7fa5', 24, 58);
  bottle(528, '#a3683a', 20, 34);
}

function drawBarometer(ctx, needleDeg) {
  circle(ctx, 480, 232, 37, '#6b5326');
  circle(ctx, 480, 232, 33, '#c39a4c');
  circle(ctx, 480, 232, 28, '#f1e8d2');
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2 - Math.PI;
    line(ctx, 480 + Math.cos(a) * 21, 232 + Math.sin(a) * 21, 480 + Math.cos(a) * 26, 232 + Math.sin(a) * 26, '#6d5a3e', i % 3 === 0 ? 2.4 : 1.4);
  }
  const a = (needleDeg * Math.PI) / 180 - Math.PI / 2;
  line(ctx, 480, 232, 480 + Math.cos(a) * 22, 232 + Math.sin(a) * 22, '#a83a2c', 3.4);
  circle(ctx, 480, 232, 4, '#6b5326');
  ctx.fillStyle = '#7d6a4a';
  ctx.font = 'bold 8px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BARO', 480, 254);
}

function drawStairs(ctx, lanternColor) {
  for (let i = 0; i < 5; i += 1) {
    const top = 452 - i * 44;
    const x = 512 + i * 14;
    ctx.fillStyle = '#3f2f24';
    ctx.fillRect(x, top, 590 - x, 44);
    ctx.fillStyle = '#5a4433';
    ctx.fillRect(x, top, 590 - x, 8);
    ctx.fillStyle = 'rgba(10,6,4,0.4)';
    ctx.fillRect(x, top + 8, 590 - x, 4);
  }
  // handrail
  line(ctx, 520, 300, 590, 210, '#6d5238', 6);
  line(ctx, 556, 344, 556, 440, '#6d5238', 5);
  // storm lantern resting on a step
  const cx = 560, base = 364;
  ctx.beginPath();
  ctx.arc(cx, base - 46, 16, Math.PI * 1.1, Math.PI * 1.9);
  ctx.strokeStyle = '#8f7a52';
  ctx.lineWidth = 4;
  ctx.stroke();
  glow(ctx, cx, base - 28, 40, 'rgba(255,200,120,0.6)', 0.6);
  fillRound(ctx, cx - 13, base - 14, 26, 10, 3, '#3e3a34');
  fillRound(ctx, cx - 12, base - 42, 24, 28, 5, lanternColor);
  fillRound(ctx, cx - 8, base - 39, 6, 22, 3, 'rgba(255,255,255,0.35)');
  fillRound(ctx, cx - 14, base - 48, 28, 8, 3, '#3e3a34');
  circle(ctx, cx, base - 28, 5, 'rgba(255,255,230,0.85)');
}

function drawLampApparatus(ctx, knob) {
  // pedestal
  fillRound(ctx, 294, 378, 42, 70, 5, '#8a6a34');
  fillRound(ctx, 298, 382, 10, 60, 4, 'rgba(255,235,170,0.3)');
  ellipse(ctx, 315, 448, 52, 12, '#6b5326');
  ellipse(ctx, 315, 444, 46, 9, '#a5823e');
  // lens halo and glass
  glow(ctx, 315, 318, 105, 'rgba(255,214,130,0.85)', 0.6);
  const lens = ctx.createRadialGradient(308, 300, 4, 315, 318, 58);
  lens.addColorStop(0, '#fffbe6');
  lens.addColorStop(0.45, '#ffe08a');
  lens.addColorStop(1, '#c78a35');
  circle(ctx, 315, 318, 58, lens);
  // Fresnel rings and prisms
  ctx.strokeStyle = 'rgba(120,80,25,0.45)';
  ctx.lineWidth = 3;
  [46, 34, 21].forEach((r) => {
    ctx.beginPath();
    ctx.arc(315, 318, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, 315 + Math.cos(a) * 22, 318 + Math.sin(a) * 22, 315 + Math.cos(a) * 57, 318 + Math.sin(a) * 57, 'rgba(130,85,25,0.32)', 2);
  }
  ctx.strokeStyle = '#d9a94c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(315, 318, 60, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,240,190,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(315, 318, 63, -2.2, -0.6);
  ctx.stroke();
  // top cap and core
  fillRound(ctx, 299, 248, 32, 14, 5, '#b98f45');
  circle(ctx, 315, 318, 13, '#fffbe0');
  glow(ctx, 315, 318, 26, 'rgba(255,255,235,0.9)', 0.9);
  // side frame arcs
  ctx.strokeStyle = '#a57f3a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(315, 318, 72, Math.PI * 0.82, Math.PI * 1.18);
  ctx.stroke();
  if (knob) {
    line(ctx, 372, 346, 388, 352, '#8a6a34', 6);
    circle(ctx, 392, 354, 10, '#d9a94c');
    circle(ctx, 392, 354, 5, '#8a6a34');
  }
  // small gear train on the left of the pedestal
  circle(ctx, 282, 404, 12, '#a5823e');
  circle(ctx, 282, 404, 5, '#3c2c16');
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    circle(ctx, 282 + Math.cos(a) * 13, 404 + Math.sin(a) * 13, 3, '#a5823e');
  }
  // dust motes in the glow
  [[258, 250], [366, 270], [345, 380], [240, 300]].forEach(([x, y]) => circle(ctx, x, y, 2, 'rgba(255,230,170,0.5)'));
}

function drawRopeCoil(ctx, big) {
  ctx.save();
  ctx.translate(425, 468);
  if (big) ctx.scale(1.28, 1.28);
  ellipse(ctx, 0, 4, 44, 12, 'rgba(0,0,0,0.3)');
  ctx.lineWidth = 9;
  [[38, 26, '#b08a54'], [27, 19, '#c39a60'], [16, 11, '#a67e4c']].forEach(([rx, ry, color]) => {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, -4, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(70,45,20,0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -4, rx, ry, 0, 0.2, Math.PI * 0.9);
    ctx.stroke();
    ctx.lineWidth = 9;
  });
  line(ctx, 30, -12, 54, -2, '#c39a60', 7);
  ctx.restore();
}

function drawTelescope(ctx, right) {
  // tripod
  line(ctx, 238, 372, 210, 438, '#5b4230', 7);
  line(ctx, 238, 372, 238, 440, '#6d5238', 7);
  line(ctx, 238, 372, 266, 436, '#5b4230', 7);
  line(ctx, 214, 418, 262, 418, '#7a5a3a', 4);
  circle(ctx, 238, 372, 9, '#c9a24a');
  ctx.save();
  ctx.translate(238, 372);
  ctx.rotate(right ? -0.72 : -2.34);
  fillRound(ctx, 0, -11, 74, 22, 9, '#b98f45');
  fillRound(ctx, 4, -8, 62, 6, 3, 'rgba(255,240,200,0.28)');
  fillRound(ctx, 68, -15, 16, 30, 5, '#7d5c2c');
  fillRound(ctx, 80, -12, 8, 24, 3, '#3c5a66');
  fillRound(ctx, -12, -8, 16, 16, 4, '#6d5026');
  ctx.restore();
}

function drawDeskCorner(ctx, mugColor) {
  // keeper's desk edge in the foreground
  ctx.fillStyle = linear(ctx, 0, 446, 0, 500, [[0, '#6b4a2f'], [1, '#3e2919']]);
  poly(ctx, [[18, 446], [206, 446], [220, 500], [10, 500]], '#5d3f28');
  line(ctx, 18, 448, 206, 448, 'rgba(255,220,170,0.3)', 3);
  // logbook
  ctx.save();
  ctx.translate(118, 470);
  ctx.rotate(-0.04);
  fillRound(ctx, -62, -26, 124, 54, 4, '#efe3c6');
  fillRound(ctx, -62, -26, 54, 54, 4, '#e4d5b3');
  line(ctx, -4, -24, -2, 26, '#a8936f', 2);
  for (let i = 0; i < 4; i += 1) {
    line(ctx, -52, -16 + i * 10, -10, -16 + i * 10, 'rgba(60,70,100,0.45)', 1.6);
    line(ctx, 8, -16 + i * 10, 52, -16 + i * 10, 'rgba(60,70,100,0.35)', 1.6);
  }
  line(ctx, 30, -22, 58, 8, '#e6e0d0', 4);
  ctx.restore();
  // stoneware mug
  ellipse(ctx, 46, 486, 22, 6, 'rgba(0,0,0,0.3)');
  ctx.beginPath();
  ctx.arc(68, 466, 11, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = mugColor;
  ctx.lineWidth = 6;
  ctx.stroke();
  fillRound(ctx, 28, 448, 36, 38, 6, mugColor);
  fillRound(ctx, 32, 452, 7, 28, 3, 'rgba(255,255,255,0.28)');
  ellipse(ctx, 46, 449, 18, 5, '#2c1d14');
  ellipse(ctx, 46, 449, 14, 3.4, '#5a3a26');
}
