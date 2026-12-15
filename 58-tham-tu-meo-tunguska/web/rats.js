// Rats, Hanoi scenery and story props. Same flat style as art.js.
const FUR = '#9a8f9e', PINK = '#f59ba8';

function words(t, x, y, size, color = INK, outline = 0) {
  ctx.font = `900 ${size}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (outline) { ctx.lineWidth = outline; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.strokeText(t, x, y); }
  ctx.fillStyle = color; ctx.fillText(t, x, y);
}
// A loose tail, root at (0,0).
function tail(x, y, s, f, seed = 0, rot = 0) {
  at(x, y, s, () => {
    const w = Math.sin(f * .16 + seed) * 22;
    limb([[0, 0], [-90, 40 + w], [-175, -45 - w]], PINK, 15);
  }, rot);
}
function plaster(x, y, rot = -.5) {
  at(x, y, 1, () => { box(-30, -13, 60, 26, 13, '#fff3d6', 5); poly([[-8, -6], [8, 6]], null, 4, true); poly([[8, -6], [-8, 6]], null, 4, true); }, rot);
}
// Side view, feet at (0,0), facing +x.
function rat(x, y, s, { run = null, f = 0, seed = 0, dir = 1, noTail = false, expr = 'happy' } = {}) {
  at(x, y, s, () => {
    shadow(0, 0, 100);
    const bob = run === null ? Math.sin(f * .17 + seed) * 4 : -Math.abs(Math.sin(run)) * 18;
    const step = k => run === null ? 0 : Math.sin(run + k) * 26;
    ell(-45 + step(0), -12, 26, 14, PINK, 6); ell(40 + step(Math.PI), -12, 26, 14, PINK, 6);
    ctx.save(); ctx.translate(0, bob);
    if (noTail) { ell(-102, -66, 20, 18, PINK, 6); plaster(-108, -70); }
    else tail(-100, -55, 1, f, seed);
    ell(-8, -72, 108, 66, FUR, 7);
    ell(10, -48, 62, 34, '#c9bfcc', 0);
    ctx.beginPath(); ctx.moveTo(40, -150); ctx.quadraticCurveTo(125, -175, 185, -92); ctx.quadraticCurveTo(110, -55, 55, -75); ctx.closePath(); paint(FUR, 7);
    ell(186, -94, 15, 14, PINK, 6);
    ell(54, -160, 36, 40, FUR, 7); ell(54, -160, 20, 24, PINK, 0);
    if (blink(f, seed) || expr === 'smug') { ctx.beginPath(); ctx.arc(112, -116, 15, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 7); }
    else { ell(112, -118, 13, 15, INK, 0); ell(116, -123, 4, 4, '#fff', 0); }
    for (const d of [-12, 6, 22]) poly([[158, -90], [212, -90 + d]], null, 3, true);
    box(158, -76, 14, 18, 3, '#fff', 4);
    ctx.restore();
  }, 0, dir);
}
// Upright front view for close-ups, feet at (0,0).
function ratBig(x, y, s, { f = 0, seed = 0, expr = 'smug', coin = 0, noTail = true } = {}) {
  at(x, y, s, () => {
    shadow(0, 0, 230);
    const br = Math.sin(f * .12 + seed) * 7;
    if (noTail) { const w = Math.sin(f * .45) * 14; limb([[170, -130], [235 + w * .4, -160 + w]], PINK, 40); plaster(240 + w * .4, -163 + w, 1.0); }
    else tail(-160, -90, 1.8, f, seed);
    ell(-100, -22, 80, 34, PINK, 8); ell(100, -22, 80, 34, PINK, 8);
    ell(0, -210 - br * .4, 195, 205 + br * .5, FUR, 9);
    ell(0, -180, 128, 150, '#d2c8d4', 0);
    ctx.save(); ctx.translate(0, -490 + br); ctx.rotate(Math.sin(f * .07 + seed) * .05);
    for (const d of [-1, 1]) { ell(d * 150, -135, 100, 108, FUR, 9); ell(d * 150, -135, 62, 70, PINK, 0); }
    ell(0, 0, 192, 160, FUR, 9);
    for (const d of [-1, 1]) {
      const ex = d * 76;
      if (blink(f, seed)) poly([[ex - 36, -30], [ex + 36, -30]], null, 11, true);
      else if (expr === 'happy') { ctx.beginPath(); ctx.arc(ex, -22, 34, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 12); }
      else {
        ell(ex, -34, 42, 46, '#fff', 7); ell(ex, -28, 20, 23, INK, 0); ell(ex + 7, -38, 7, 7, '#fff', 0);
        if (expr === 'smug') { ctx.beginPath(); ctx.ellipse(ex, -34, 44, 48, 0, Math.PI * 1.04, Math.PI * 1.96); ctx.closePath(); paint('#857a8b', 7); }
      }
      for (const dy of [-12, 14, 40]) poly([[d * 70, 48], [d * 235, 40 + dy + Math.sin(f * .2 + dy) * 5]], null, 5, true);
    }
    ell(0, 62, 98, 66, '#d2c8d4', 7); ell(0, 36, 34, 24, PINK, 7);
    ctx.beginPath(); ctx.moveTo(-48, 76); ctx.quadraticCurveTo(0, 122, 52, 70); paint(null, 8);
    box(-26, 94, 25, 40, 5, '#fff', 6); box(1, 94, 25, 40, 5, '#fff', 6);
    ctx.restore();
    if (coin > 0) at(0, -190 + br, back(clamp(coin)), () => coinArt(0, 0, 128, f));
    for (const d of [-1, 1]) ell(d * (coin > 0 ? 128 : 165), -190 + br, 44, 36, PINK, 8);
  });
}
function coinArt(x, y, r, f, label = '1 XU') {
  ell(x, y, r, r, '#e7a92b', 9); ell(x, y, r * .76, r * .76, '#ffd24a', 5);
  words(label, x, y + 3, r * .46, '#7a4a12');
  const g = (f % 40) / 40; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 6, 0, TAU); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.translate(x - r * 2 + g * r * 4, y); ctx.rotate(.5); ctx.fillRect(-16, -r * 1.5, 32, r * 3); ctx.restore();
}
// ---------- Hanoi scenery ----------
// Row of tube houses standing on y = base.
function houses(base, s = 1, x0 = -200, n = 7) {
  const walls = ['#f2b64a', '#e98f63', '#f6cf6a', '#d9a25f', '#8fc1a9'];
  let x = x0;
  for (let i = 0; i < n; i++) {
    const w = (200 + rnd(i + 11) * 90) * s, h = (300 + rnd(i + 21) * 180) * s;
    box(x, base - h, w, h, 4, walls[i % 5], 7);
    poly([[x - 18 * s, base - h + 6], [x + w * .22, base - h - 90 * s], [x + w * .78, base - h - 90 * s], [x + w + 18 * s, base - h + 6]], '#b9503f', 7);
    for (let k = 1; k < 6; k++) poly([[x + w * k / 6, base - h - 84 * s], [x + w * (k * 1.2 - .6) / 6, base - h]], null, 3, true);
    for (const wx of [.14, .56]) {
      box(x + w * wx, base - h + 55 * s, w * .3, 100 * s, 40 * s, '#3f7f6b', 6);
      poly([[x + w * (wx + .15), base - h + 62 * s], [x + w * (wx + .15), base - h + 150 * s]], null, 4, true);
    }
    box(x + w * .3, base - 140 * s, w * .4, 140 * s, 6, '#7a4a2c', 6);
    if (i % 2) box(x + w * .08, base - h + 180 * s, w * .84, 20 * s, 5, '#5d6470', 5);
    x += w;
  }
}
function lantern(x, y, f, seed) {
  at(x, y, 1, () => { poly([[0, -60], [0, -26]], null, 5, true); ell(0, 10, 34, 40, '#e8484c', 6); box(-16, -34, 32, 14, 4, '#ffd24a', 4); box(-16, 44, 32, 14, 4, '#ffd24a', 4); poly([[0, 58], [0, 90]], null, 6, true); }, Math.sin(f * .07 + seed) * .12);
}
function street(hz) {
  ctx.fillStyle = '#c99d78'; ctx.fillRect(-1500, hz, 4100, 2600);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-1500, hz); ctx.lineTo(2600, hz); ctx.stroke();
  ctx.strokeStyle = 'rgba(59,31,63,.28)'; ctx.lineWidth = 5;
  for (let r = 0, y = hz + 60; y < 2150; r++, y += 55 + r * 14) {
    ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(1700, y); ctx.stroke();
    for (let x = -600 + (r % 2) * 90; x < 1700; x += 180 + r * 12) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 55 + r * 14); ctx.stroke(); }
  }
}
function bricks(x, y, w, h, col) {
  ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(30,12,35,.42)'; ctx.lineWidth = 6;
  for (let r = 0; r * 70 < h; r++) {
    ctx.beginPath(); ctx.moveTo(x, y + r * 70); ctx.lineTo(x + w, y + r * 70); ctx.stroke();
    for (let c = x + (r % 2) * 75; c < x + w; c += 150) { ctx.beginPath(); ctx.moveTo(c, y + r * 70); ctx.lineTo(c, Math.min(y + h, y + r * 70 + 70)); ctx.stroke(); }
  }
}
function water(y, f, h = 600) {
  ctx.beginPath(); ctx.moveTo(-600, y + h);
  for (let x = -600; x <= 1700; x += 40) ctx.lineTo(x, y + Math.sin(x * .02 + f * .15) * 9);
  ctx.lineTo(1700, y + h); ctx.closePath(); paint('#4f9c98', 7);
  ctx.strokeStyle = '#8fd0c6'; ctx.lineWidth = 7;
  for (let i = 0; i < 14; i++) { const x = ((rnd(i) * 1800 + f * 5) % 1800) - 350, yy = y + 35 + rnd(i + 4) * 150; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 80, yy); ctx.stroke(); }
}
function manhole(x, y, s, open = 1) {
  at(x, y, s, () => {
    ell(0, 0, 230, 70, '#8a909c', 9); ell(0, 2, 185, 52, '#241526', 7);
    if (open) { ell(310, 14, 150, 45, '#6c7482', 9); for (const d of [-60, 0, 60]) poly([[310 + d, -14], [310 + d, 42]], null, 6, true); }
  });
}
function scissors(x, y, s, open, rot = 0) {
  at(x, y, s, () => {
    for (const d of [-1, 1]) {
      ctx.save(); ctx.rotate(d * open);
      poly([[-10, -14 * d], [230, 0], [-10, 16 * d]], '#d5d9e2', 8);
      limb([[0, 0], [-90, d * 45]], '#d9534a', 20);
      ctx.beginPath(); ctx.ellipse(-130, d * 62, 52, 40, d * .4, 0, TAU); ctx.lineWidth = 36; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 22; ctx.strokeStyle = '#d9534a'; ctx.stroke();
      ctx.restore();
    }
    ell(0, 0, 16, 16, '#ffd24a', 6);
  }, rot);
}
function cage(x, y, s, f, seed) {
  at(x, y, s, () => {
    box(-170, -220, 340, 220, 18, '#7a5236', 8);
    box(-150, -200, 300, 180, 10, '#4a3040', 5);
    rat(-62, -24, .6, { f, seed }); rat(70, -24, .55, { f, seed: seed + 5, dir: -1 });
    for (let i = -3; i <= 3; i++) limb([[i * 46, -204], [i * 46, -18]], '#d9b36a', 10);
    box(-180, -240, 360, 34, 10, '#c98b4a', 7);
  });
}
function confetti(f, from, n = 60) {
  const cols = ['#e8484c', '#ffd24a', '#3b7fd4', '#6cc48a', '#f59ba8'];
  for (let i = 0; i < n; i++) {
    const t = f - from - rnd(i) * 18; if (t < 0) continue;
    const x = rnd(i + 1) * 1080 + Math.sin(t * .15 + i) * 40, y = -60 + t * (13 + rnd(i + 2) * 12);
    if (y < 2000) at(x, y, 1, () => box(-14, -9, 28, 18, 4, cols[i % 5], 4), t * .2 + i, Math.cos(t * .2 + i));
  }
}
function burst(x, y, r, p, color = '#fff6a0') {
  if (p <= 0 || p >= 1) return;
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; limb([[x + Math.cos(a) * r * p, y + Math.sin(a) * r * p], [x + Math.cos(a) * r * (p + .35 * (1 - p)), y + Math.sin(a) * r * (p + .35 * (1 - p))]], color, 12); }
}
