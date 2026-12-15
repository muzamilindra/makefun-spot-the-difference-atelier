// Level 2 scene: a lantern-lit night market stall with steamed buns and skewers.
import { fillRound, circle, ellipse, poly, line, linear, glow } from '../paint.js';

export function drawMarket(ctx, w, h, patch, rng) {
  const lanternColor = patch.lanternColor ?? '#e0453a';
  const signStar = patch.signStar ?? true;
  const noSteam = patch.noSteam ?? false;
  const kettleBig = patch.kettleBig ?? false;
  const bottleMissing = patch.bottleMissing ?? false;
  const catTailLeft = patch.catTailLeft ?? false;
  const stripeTeal = patch.stripeTeal ?? false;
  const extraSkewer = patch.extraSkewer ?? false;
  const tagText = patch.tagText ?? '5';

  // night sky
  ctx.fillStyle = linear(ctx, 0, 0, 0, 240, [[0, '#070b1e'], [0.55, '#1a1638'], [1, '#3a2252']]);
  ctx.fillRect(0, 0, w, 240);
  for (let i = 0; i < 70; i += 1) {
    circle(ctx, rng() * w, rng() * 150, rng() * 1.4 + 0.4, `rgba(255,244,220,${0.25 + rng() * 0.6})`);
  }
  glow(ctx, 470, 108, 150, 'rgba(255,160,80,0.35)', 0.6);

  // distant city silhouette with lit windows
  const skyline = [[0, 176], [46, 176], [46, 142], [92, 142], [92, 164], [140, 164], [140, 118], [196, 118], [196, 156], [262, 156], [262, 132], [318, 132], [318, 168], [384, 168], [384, 104], [430, 104], [430, 148], [500, 148], [500, 126], [546, 126], [546, 160], [590, 160]];
  ctx.fillStyle = '#120f26';
  ctx.beginPath();
  skyline.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.lineTo(w, 250);
  ctx.lineTo(0, 250);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 34; i += 1) {
    ctx.fillStyle = `rgba(255,196,110,${0.3 + rng() * 0.55})`;
    ctx.fillRect(8 + Math.floor(rng() * 55) * 10, 130 + rng() * 50, 3, 4);
  }

  // string of bulbs across the top
  ctx.strokeStyle = '#0b0b14';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.quadraticCurveTo(295, 86, 590, 46);
  ctx.stroke();
  for (let i = 0; i < 11; i += 1) {
    const t = (i + 0.5) / 11;
    const x = t * w;
    const y = 40 + Math.sin(t * Math.PI) * 30;
    glow(ctx, x, y + 10, 24, 'rgba(255,214,130,0.5)', 0.6);
    circle(ctx, x, y + 10, 7, i % 2 === 0 ? '#ffd77a' : '#ff9b6b');
    fillRound(ctx, x - 3, y + 1, 6, 4, 1, '#2b2b36');
  }

  drawAwning(ctx, stripeTeal);
  drawLantern(ctx, 300, 152, 24, 28, lanternColor, rng);
  drawSign(ctx, signStar);

  // price tag hanging from the awning edge
  line(ctx, 390, 112, 390, 196, '#20141c', 2);
  poly(ctx, [[376, 196], [404, 196], [404, 228], [390, 240], [376, 228]], '#f4e6c8');
  ctx.fillStyle = '#33211a';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tagText, 390, 217);
  circle(ctx, 390, 202, 2.5, '#6b4a35');

  // stall interior shadow and back cloth
  ctx.fillStyle = linear(ctx, 0, 190, 0, 390, [[0, '#241a2c'], [1, '#3d2a33']]);
  ctx.fillRect(24, 190, 542, 196);
  for (let i = 0; i < 9; i += 1) {
    line(ctx, 40 + i * 64, 195, 40 + i * 64, 384, 'rgba(255,255,255,0.035)', 3);
  }

  // skewer rack hanging on the left pole
  drawSkewers(ctx, extraSkewer);
  // bamboo steamers with optional steam
  drawSteamers(ctx, noSteam);
  // bottles at back right
  drawBottles(ctx, bottleMissing);
  // kettle
  drawKettle(ctx, kettleBig);

  // wooden counter front and top
  ctx.fillStyle = linear(ctx, 0, 380, 0, 500, [[0, '#7b5230'], [0.5, '#5b3820'], [1, '#3a2414']]);
  ctx.fillRect(14, 380, 562, 120);
  ctx.fillStyle = '#8f6338';
  poly(ctx, [[10, 368], [580, 368], [576, 392], [14, 392]], '#8f6338');
  for (let i = 0; i < 7; i += 1) {
    line(ctx, 0, 402 + i * 15, 590, 402 + i * 15, 'rgba(24,12,6,0.35)', 2);
  }
  line(ctx, 20, 368, 570, 368, 'rgba(255,220,170,0.35)', 3);
  for (let i = 0; i < 5; i += 1) circle(ctx, 60 + i * 116, 386, 3, 'rgba(30,18,8,0.5)');

  drawBowls(ctx);
  drawCat(ctx, catTailLeft);
  // steam from the big soup bowl bottom right
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  [[368, 412, 360, 386], [386, 408, 394, 382]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(x1 + 10, (y1 + y2) / 2, x2, y2);
    ctx.stroke();
  });
  ctx.lineCap = 'butt';
}

function drawAwning(ctx, stripeTeal) {
  const x0 = 28, x1 = 562, top = 26, bot = 108;
  const stripes = 12;
  const sw = (x1 - x0) / stripes;
  for (let i = 0; i < stripes; i += 1) {
    const isRed = i % 2 === 1;
    let color = isRed ? '#b8382f' : '#f1e0c0';
    if (stripeTeal && i === 5) color = '#2f8f9e';
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x0 + i * sw + 6, top);
    ctx.lineTo(x0 + (i + 1) * sw + 6, top);
    ctx.lineTo(x0 + (i + 1) * sw + 14, bot);
    ctx.lineTo(x0 + i * sw + 14, bot);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x0 + i * sw + 14 + sw / 2, bot, sw / 2, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(x0 + i * sw + 14, bot - 10, 2, 9);
  }
  poly(ctx, [[34, top], [568, top], [576, top + 14], [28, top + 14]], 'rgba(0,0,0,0.25)');
  line(ctx, 38, top + 2, 564, top + 2, 'rgba(255,255,255,0.2)', 3);
  // support poles
  fillRound(ctx, 34, 14, 14, 400, 3, '#3a2a22');
  fillRound(ctx, 546, 14, 14, 400, 3, '#3a2a22');
  fillRound(ctx, 37, 18, 4, 388, 2, 'rgba(255,220,180,0.14)');
}

function drawLantern(ctx, cx, cy, rx, ry, color, rng) {
  line(ctx, cx, 108, cx, cy - ry, '#2a1c20', 2.5);
  glow(ctx, cx, cy, rx * 2.6, 'rgba(255,170,100,0.6)', 0.65);
  fillRound(ctx, cx - 12, cy - ry - 5, 24, 8, 3, '#c99a44');
  fillRound(ctx, cx - 12, cy + ry - 3, 24, 8, 3, '#c99a44');
  ellipse(ctx, cx, cy, rx, ry, color);
  ctx.strokeStyle = 'rgba(60,15,10,0.3)';
  ctx.lineWidth = 1.6;
  for (let i = -2; i <= 2; i += 1) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.abs(i) * rx * 0.32 + 2, ry, 0, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  }
  ellipse(ctx, cx - rx * 0.35, cy - ry * 0.25, rx * 0.35, ry * 0.42, 'rgba(255,255,255,0.22)', -0.4);
  line(ctx, cx, cy + ry + 4, cx, cy + ry + 20, '#d9a94a', 2.5);
  circle(ctx, cx, cy + ry + 22, 4, '#e8c56a');
  // a second, decorative lantern further left
  if (cx > 400) {
    for (let i = 0; i < 3; i += 1) rng();
  }
}

function drawSign(ctx, star) {
  line(ctx, 440, 106, 440, 122, '#2a2018', 3);
  line(ctx, 540, 106, 540, 122, '#2a2018', 3);
  fillRound(ctx, 424, 120, 134, 70, 6, '#2c1e16');
  fillRound(ctx, 428, 124, 126, 62, 4, '#3e2a1d');
  ctx.strokeStyle = '#c89a4c';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(433, 129, 116, 52);
  if (star) {
    ctx.save();
    ctx.translate(447, 143);
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? 10 : 4.4;
      const a = (Math.PI * i) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#f2c65a';
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#ffe6ae';
  ctx.font = 'bold 25px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('HOT BAO', 497, 168);
}

function drawSkewers(ctx, extra) {
  line(ctx, 40, 188, 112, 196, '#3a2a22', 5);
  line(ctx, 40, 220, 112, 206, '#3a2a22', 3);
  const xs = extra ? [48, 66, 84, 102] : [66, 84, 102];
  xs.forEach((x, idx) => {
    const len = idx === 0 && extra ? 58 : 70;
    line(ctx, x, 190, x + 2, 190 + len, '#d9c08f', 2.5);
    for (let b = 0; b < 3; b += 1) {
      circle(ctx, x + 2 * (b + 1) * 0.35, 206 + b * 17, 7, b === 1 ? '#c4523a' : '#9c3f2c');
      circle(ctx, x + 1, 204 + b * 17, 2.2, 'rgba(255,200,150,0.45)');
    }
  });
}

function drawSteamers(ctx, noSteam) {
  ellipse(ctx, 150, 392, 62, 10, 'rgba(0,0,0,0.3)');
  const stack = [[92, 362, 116, 30], [94, 336, 112, 28], [96, 312, 108, 26]];
  stack.forEach(([x, y, sw, sh], i) => {
    fillRound(ctx, x, y, sw, sh, 6, i === 2 ? '#d8b170' : '#c79a55');
    fillRound(ctx, x, y, sw, 6, 3, 'rgba(255,240,200,0.35)');
    line(ctx, x + 4, y + sh - 6, x + sw - 4, y + sh - 6, 'rgba(90,50,20,0.4)', 2.5);
  });
  ctx.beginPath();
  ctx.ellipse(150, 312, 54, 11, 0, Math.PI, Math.PI * 2);
  ctx.fillStyle = '#e3c184';
  ctx.fill();
  ellipse(ctx, 150, 312, 54, 8, '#c9a160');
  fillRound(ctx, 142, 293, 16, 10, 4, '#a87f45');
  if (!noSteam) {
    ctx.strokeStyle = 'rgba(255,255,255,0.36)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    [[124, 284, 112, 236], [154, 280, 164, 228], [184, 284, 198, 244]].forEach(([x1, y1, x2, y2], i) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.bezierCurveTo(x1 - 18, y1 - 20, x2 + 18, y2 + 16, x2, y2);
      ctx.stroke();
    });
    ctx.lineCap = 'butt';
  }
}

function drawBottles(ctx, missing) {
  const bottle = (x, color, baseY, bw, bh) => {
    fillRound(ctx, x - bw / 2, baseY - bh, bw, bh, 5, color);
    fillRound(ctx, x - bw / 4, baseY - bh - 12, bw / 2, 16, 3, color);
    fillRound(ctx, x - 4, baseY - bh - 18, 8, 8, 2, '#d9c8a0');
    fillRound(ctx, x - bw / 2 + 3, baseY - bh + 6, 4, bh - 14, 2, 'rgba(255,255,255,0.25)');
    fillRound(ctx, x - bw / 2 + 2, baseY - bh * 0.6, bw - 4, 12, 2, 'rgba(250,238,210,0.85)');
  };
  bottle(432, '#3f7f52', 376, 24, 52);
  if (!missing) bottle(470, '#b0702f', 376, 24, 58);
  bottle(510, '#4c6f9c', 376, 24, 46);
}

function drawKettle(ctx, big) {
  ctx.save();
  ctx.translate(304, 388);
  if (big) ctx.scale(1.3, 1.3);
  ellipse(ctx, 0, 4, 40, 9, 'rgba(0,0,0,0.32)');
  ctx.beginPath();
  ctx.arc(0, -36, 26, Math.PI * 1.05, Math.PI * 1.95);
  ctx.strokeStyle = '#3a3f48';
  ctx.lineWidth = 6;
  ctx.stroke();
  // spout
  ctx.beginPath();
  ctx.moveTo(-28, -30);
  ctx.quadraticCurveTo(-50, -34, -46, -54);
  ctx.lineTo(-38, -52);
  ctx.quadraticCurveTo(-40, -38, -26, -18);
  ctx.closePath();
  ctx.fillStyle = '#9aa6b5';
  ctx.fill();
  fillRound(ctx, -32, -42, 64, 44, 14, '#8b96a5');
  fillRound(ctx, -26, -38, 12, 34, 6, 'rgba(255,255,255,0.25)');
  fillRound(ctx, -32, -18, 64, 8, 4, 'rgba(40,48,60,0.35)');
  ctx.beginPath();
  ctx.ellipse(0, -42, 20, 6, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#6f7a88';
  ctx.fill();
  circle(ctx, 0, -50, 5, '#454d59');
  ctx.restore();
  // little cups beside the kettle
  [[398, 380], [418, 378]].forEach(([x, y]) => {
    fillRound(ctx, x - 10, y - 18, 20, 18, 4, '#efe6d4');
    ellipse(ctx, x, y - 18, 10, 3.5, '#7d5a3c');
  });
}

function drawBowls(ctx) {
  ellipse(ctx, 86, 432, 44, 8, 'rgba(0,0,0,0.3)');
  const bowl = (cx, cy, r) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.72, 0, 0, Math.PI);
    ctx.fillStyle = '#eef0ea';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#d5dde0';
    ctx.fill();
    ctx.strokeStyle = '#41618f';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.18, r * 0.72, r * 0.2, 0, 0, Math.PI);
    ctx.stroke();
  };
  bowl(86, 428, 30);
  bowl(86, 410, 30);
  bowl(148, 434, 22);
  // chopsticks resting on a bowl
  line(ctx, 70, 404, 130, 388, '#c99a5a', 3);
  line(ctx, 76, 408, 136, 394, '#b3854a', 3);
}

function drawCat(ctx, tailLeft) {
  fillRound(ctx, 476, 416, 92, 74, 4, '#6b4a2e');
  fillRound(ctx, 482, 422, 80, 62, 3, '#7d5837');
  for (let i = 0; i < 4; i += 1) line(ctx, 482, 436 + i * 15, 562, 436 + i * 15, 'rgba(40,22,10,0.35)', 2);
  // sitting cat
  ellipse(ctx, 520, 404, 26, 22, '#2c2633');
  ellipse(ctx, 520, 380, 17, 16, '#342d3c');
  poly(ctx, [[506, 372], [508, 356], [518, 367]], '#342d3c');
  poly(ctx, [[534, 372], [532, 356], [522, 367]], '#342d3c');
  circle(ctx, 513, 380, 3, '#ffd76a');
  circle(ctx, 527, 380, 3, '#ffd76a');
  circle(ctx, 520, 387, 2, '#d98a8a');
  ctx.strokeStyle = '#2c2633';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (tailLeft) {
    ctx.moveTo(536, 412);
    ctx.quadraticCurveTo(570, 408, 556, 380);
  } else {
    ctx.moveTo(504, 412);
    ctx.quadraticCurveTo(470, 408, 484, 380);
  }
  ctx.stroke();
  ctx.lineCap = 'butt';
  // tiny stall price slate on the crate
  fillRound(ctx, 490, 460, 64, 22, 3, '#2b2b33');
  ctx.fillStyle = '#f0e6cf';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('3 for 5', 522, 472);
}
