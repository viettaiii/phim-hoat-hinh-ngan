const TOTAL = 3092;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 46px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 130 : 72, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 132); if (l2) ctx.fillText(l2, 44, 190); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZSKY = (f, a = '#8fd0f0', b = '#e8f4d8', gr = '#b9d98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 560, 1], [760, 700, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, gr, 8); box(-300, 1250, 1700, 60, 0, 'rgba(0,0,0,.08)', 0); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = o.tired ? Math.sin(f * .12) * 5 : 0; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); limb([[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); });
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
// ---------- đồ nghề riêng video 126 ----------
const ZCAT = (x, y, s, o = {}) => at(x, y, s, () => {
  const f = o.f || 0, m = o.mouth || 0, fur = '#b9b6c8', cream = '#f4ead8', br = Math.sin(f * .13) * 4;
  limb([[90, -50], [215, -70], [190 + Math.sin(f * .2) * 30, -205]], fur, 46);
  ell(0, -125, 115, 130, fur, 8); ell(0, -105, 64, 88, cream, 0);
  for (const d of [-1, 1]) { limb([[d * 46, -130], [d * 50, -26]], fur, 40); ell(d * 52, -18, 38, 24, cream, 7); }
  ctx.save(); ctx.translate(o.shake ? Math.sin(f * 1.9) * o.shake : 0, -310 + br);
  for (const d of [-1, 1]) {
    poly([[d * 40, -100], [d * 150, -190], [d * 142, -35]], fur, 8); poly([[d * 70, -100], [d * 128, -150], [d * 126, -65]], '#f59ba8', 0);
    if (o.marks) for (let k = 0; k < 3; k++) limb([[d * (150 + k * 22), -150 + k * 26], [d * (186 + k * 22), -122 + k * 26]], '#ffe45e', 9);
  }
  ell(0, 0, 155, 125, fur, 8);
  for (const d of [-1, 1]) poly([[d * 140, -6], [d * 190, 22], [d * 150, 40], [d * 192, 72], [d * 128, 84]], fur, 6);
  ell(0, 44, 72, 58, cream, 0);
  for (const dx of [-30, 0, 30]) limb([[dx, -108], [dx * .8, -78]], '#8a87a0', 12);
  for (const d of [-1, 1]) {
    const ex = d * 62;
    if (m > .3 || o.expr === 'happy') { ctx.beginPath(); ctx.arc(ex, 0, 27, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 10); }
    else { ell(ex, -8, 32, 34, '#9ee07a', 7); ell(ex, -8, 9, 26, INK, 0); ell(ex + 9, -19, 7, 7, '#fff', 0); }
  }
  poly([[-18, 24], [18, 24], [0, 44]], '#f06d85', 6);
  if (m > .05) { ell(0, 76, 44 + m * 22, 14 + m * 56, '#7a2a3a', 8); ell(0, 76 + m * 38, 26 + m * 8, 8 + m * 14, '#f06d85', 0); }
  else { ctx.beginPath(); ctx.moveTo(-34, 60); ctx.quadraticCurveTo(-14, 80, 0, 48); ctx.quadraticCurveTo(14, 80, 34, 60); paint(null, 7); }
  for (const d of [-1, 1]) for (const dy of [-6, 20]) poly([[d * 80, 42], [d * 205, 34 + dy + Math.sin(f * .2 + dy) * 4]], null, 5, true);
  ctx.restore();
});
const ZRAYS = (x, y, f, r0 = 230, n = 12, col = '#ffe45e', skipDown = true) => { for (let i = 0; i < n; i++) { const a = i * TAU / n + .26; if (skipDown && Math.sin(a) > .55) continue; const k = ((f * 3 + i * 17) % 50) / 50, r1 = r0 + k * 70; limb([[x + Math.cos(a) * r1, y + Math.sin(a) * r1], [x + Math.cos(a) * (r1 + 56 * (1 - k * .5)), y + Math.sin(a) * (r1 + 56 * (1 - k * .5))]], col, 14); } };
const ZMETER = (x, y, s, v, f, mark = true) => at(x, y, s, () => {
  box(-340, -350, 680, 450, 44, '#fff6e6', 11);
  ctx.save(); ctx.lineCap = 'butt';
  for (const [a, b, c] of [[0, 60, '#7cc47a'], [60, 80, '#ffe45e'], [80, 100, '#e0484c']]) { ctx.beginPath(); ctx.arc(0, 0, 250, Math.PI * (1 + a / 100), Math.PI * (1 + b / 100)); ctx.lineWidth = 46; ctx.strokeStyle = c; ctx.stroke(); }
  ctx.restore();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 + i / 10); limb([[Math.cos(a) * 205, Math.sin(a) * 205], [Math.cos(a) * 185, Math.sin(a) * 185]], INK, 6); }
  if (mark) { const a = Math.PI * 1.8; limb([[Math.cos(a) * 190, Math.sin(a) * 190], [Math.cos(a) * 300, Math.sin(a) * 300]], '#c23b3f', 12); words('80', Math.cos(a) * 292 + 14, Math.sin(a) * 300 - 34, 54, '#c23b3f'); }
  const a = Math.PI * (1 + v / 100) + Math.sin(f * 2.2) * .012;
  limb([[0, 0], [Math.cos(a) * 225, Math.sin(a) * 225]], INK, 12); ell(0, 0, 24, 24, '#c23b3f', 7);
  words('dB', 0, 62, 54, INK);
});
const ZVAC = (x, y, s, f, o = {}) => at(x, y, s, () => {
  const bob = o.roll ? Math.sin(f * .5) * 4 : 0;
  limb([[130, -130 + bob], [250, -190], [290, -70]], '#6a6a7a', 24); box(250, -90, 120, 56, 14, '#8a8aa0', 8);
  ell(0, -105 + bob, 150, 96, '#c9553a', 9); box(-70, -190 + bob, 140, 36, 14, '#a8402c', 7);
  for (const dx of [-95, 95]) { ell(dx, -34, 42, 42, '#4a4a5a', 8); for (let k = 0; k < 3; k++) { const a = f * .4 + k * 2.1; limb([[dx, -34], [dx + Math.cos(a) * 30, -34 + Math.sin(a) * 30]], '#9a9ab0', 6); } }
  if (o.cat) { for (const d of [-1, 1]) poly([[d * 40, -190 + bob], [d * 100, -270 + bob], [d * 110, -170 + bob]], '#c9553a', 8); for (const d of [-1, 1]) ell(d * 48, -120 + bob, 20, 22, '#fff6e6', 6); ell(-48, -118 + bob, 7, 11, INK, 0); ell(48, -118 + bob, 7, 11, INK, 0); poly([[-12, -92 + bob], [12, -92 + bob], [0, -76 + bob]], '#f06d85', 5); limb([[-150, -100], [-240, -160 + Math.sin(f * .3) * 24], [-210, -240]], '#c9553a', 22); }
});
const ZHOUSE = (x, y, s, col, f = 0, win = true) => at(x, y, s, () => { box(-120, -230, 240, 230, 8, col, 9); poly([[-150, -226], [0, -340], [150, -226]], '#8a3b34', 9); box(60, -330, 36, 70, 4, '#6d2c2a', 7); box(-70, -160, 80, 90, 8, win ? '#ffe9a0' : '#cfeaff', 7); box(36, -140, 50, 140, 8, '#6d4226', 7); });
const ZHEART = (x, y, s, rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 26); ctx.bezierCurveTo(-70, -22, -40, -64, 0, -30); ctx.bezierCurveTo(40, -64, 70, -22, 0, 26); paint('#e0484c', 7); }, rot);
const ZTROPHY = (x, y, s, rot = 0) => at(x, y, s, () => { box(-50, -30, 100, 30, 8, '#c9904a', 8); box(-12, -90, 24, 64, 4, '#e0b040', 7); ctx.beginPath(); ctx.moveTo(-70, -200); ctx.lineTo(70, -200); ctx.quadraticCurveTo(70, -90, 0, -90); ctx.quadraticCurveTo(-70, -90, -70, -200); paint('#ffd24a', 9); limb([[-70, -180], [-110, -170], [-70, -130]], '#ffd24a', 10); limb([[70, -180], [110, -170], [70, -130]], '#ffd24a', 10); star(0, -150, 28, '#fff6e6', 4); }, rot);
const ZDOORX = (x, y, s) => at(x, y, s, () => { box(-120, -400, 240, 400, 14, '#6d4226', 10); box(-92, -372, 184, 372, 8, '#a8663c', 7); ell(60, -190, 12, 12, '#ffd24a', 4); });
const ZSPEAK = (x, y, s, f, col = '#fff6e6') => at(x, y, s, () => { poly([[-60, -26], [-20, -26], [30, -70], [30, 70], [-20, 26], [-60, 26]], col, 8); for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(30, 0, 40 + i * 34, -.8, .8); ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke(); } });
const ZXMARK = (x, y, s, p = 1) => at(x, y, s * p, () => { limb([[-70, -70], [70, 70]], '#e0484c', 26); limb([[70, -70], [-70, 70]], '#e0484c', 26); });
const ZGLOBE2 = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 300, 300, '#6fb0d8', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); for (let k = 0; k < 6; k++) { const px = ((k * 190 + f * 2.2) % 1140) - 520; ell(px, -120 + (k % 3) * 120, 100 + (k % 2) * 40, 60 + (k % 3) * 20, '#7cc47a', 6); } ctx.restore(); ell(-110, -110, 50, 36, 'rgba(255,255,255,.35)', 0, -.6); });

const ZCURT = (f) => { box(-300, -300, 1700, 2600, 0, '#3a1f4a', 0); for (let i = 0; i < 12; i++) box(-60 + i * 110, -300, 60, 1700, 0, i % 2 ? '#8e2a3f' : '#a8344a', 0); poly([[40, 0], [540, 1300], [1040, 0]], 'rgba(255,240,170,.20)', 0); box(-300, 1250, 1700, 900, 0, '#6d4226', 8); };

// ---------- cảnh ----------
// 1. móc: mèo gào, tai có vạch
V(0, f => {
  ZCITY(f, '#3a2f6a', '#7a5a8c', .5, .3);
  const m = .65 + .35 * Math.sin(f * .55);
  ZRAYS(540, 930, f, 250);
  ZCAT(540, 1330, 1.3, { f, mouth: m, marks: true, shake: 5 });
  const s = 1 + .03 * Math.sin(f * .3);
  big('ĐIẾC MÀ', 540, 330, s, 190, '#fff6e6', -.03);
  big('KÊU TO NHẤT', 540, 520, s, 130, '#ffe45e', .02);
  TI(150, 1330, .8, { expr: 'shock', arms: 'up', f });
});
// 2. ngày 18 tháng 12
V(121, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const p = pop(f, 125);
  at(540, 800, p, () => { box(-290, -330, 580, 660, 22, '#fff6e6', 11); box(-290, -330, 580, 130, 22, '#c23b3f', 11); words('THÁNG 12', 0, -265, 76, '#fff6e6'); words('18', 0, 40, 330, INK); }, -.03);
  G(540, 410, K(f, 125, 6), 'TỪ NGÀY…', '#ffe45e', 62);
  ZCAT(880, 1330, .8, { f, expr: 'happy' });
});
V(171, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  ZGLOBE2(540, 900, 1.3 + .02 * Math.sin(f * .1), f);
  for (let i = 0; i < 4; i++) { const a = f * .02 + i * TAU / 4, r = 460, x = 540 + Math.cos(a) * r * .95, y = 900 + Math.sin(a) * r * .55; ZSPEAK(x, y, .9 + .1 * Math.sin(f * .3 + i), f); }
  ZRAYS(540, 900, f, 400, 14, '#ffe45e', false);
  G(540, 410, K(f, 171, 8), 'CẢ THẾ GIỚI BIẾT', '#fff6e6', 66);
});
// 3. thẻ tên Donut
V(240, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAT(290, 1330, .95, { f, expr: 'happy' });
  const p = pop(f, 244);
  at(730, 800, p, () => { box(-260, -300, 520, 600, 30, '#fff6e6', 11); box(-260, -300, 520, 100, 30, '#3f74b5', 11); words('DONUT', 0, -250, 76, '#fff6e6'); words('MÈO', 0, -90, 74, INK); words('SIBERIA', 0, 0, 74, INK); const q = pop(f, 273); if (q > 0) at(0, 150, q, () => words('4 TUỔI', 0, 0, 100, '#c23b3f')); }, .03);
});
V(323, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a');
  [[150, '#f0c898'], [400, '#e8b8a0'], [660, '#f6d9a0'], [920, '#d9c0a0']].forEach(([x, c], i) => ZHOUSE(x, 1300, 1.0, c, f, i !== 1));
  const q = pop(f, 328), z = 1 + .03 * Math.sin(f * .2);
  ZCAT(660, 1230, .5, { f, expr: 'happy' });
  G(540, 420, q, 'NOTTINGHAM', '#fff6e6', 76);
  const q2 = pop(f, 368); if (q2 > 0) G(540, 560, q2, 'NƯỚC ANH', '#ffe45e', 66);
});
// 4. Guinness công nhận
V(397, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const p = pop(f, 402);
  at(540, 780, p, () => { box(-330, -250, 660, 500, 26, '#fff6e6', 11); box(-290, -210, 580, 420, 14, null, 5); words('MÈO NHÀ', 0, -110, 84, INK); words('KÊU TO NHẤT', 0, 0, 84, '#c23b3f'); words('THẾ GIỚI', 0, 110, 84, INK); for (const d of [-1, 1]) star(d * 250, -200, 40, '#ffd24a', 5); }, -.02);
  ZCAT(300, 1330, .9, { f, expr: 'happy' }); ZTROPHY(800, 1310, 1.1, .05);
  G(540, 410, K(f, 455, 6), 'GUINNESS', '#ffe45e', 76);
  ZSRC(f, 397, 581, 'VnExpress (theo BBC)');
});
// 5. 82,7 dB
V(581, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .4, .2);
  const v = 82.7 * back(prog(f, 584, 640)) * Math.min(1, prog(f, 584, 604) * 3);
  ZMETER(540, 780, 1.4, Math.max(0, Math.min(100, v)), f, true);
  const q = pop(f, 612); if (q > 0) { at(540, 1060, q, () => { box(-260, -70, 520, 140, 28, '#1f2250', 9); words('82,7 dB', 0, 4, 100, '#ffe45e'); }); }
  const vx = lerp(1300, 760, prog(f, 654, 680)); if (f >= 654) { ZVAC(vx, 1330, .8, f, { roll: true }); }
});
// 6. máy hút bụi biết đi, lăn, đòi ăn
V(704, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const w = f < 769 ? Math.sin(f * .6) * 12 : 0, X = f < 769 ? 540 : lerp(300, 780, prog(f, 769, 800));
  ZVAC(X, 1330 + Math.abs(w) * -.5, 1.15, f, { cat: true, roll: f >= 734 });
  const lab = f < 734 ? 'MÁY HÚT BỤI?' : f < 769 ? 'BIẾT ĐI' : f < 788 ? 'BIẾT LĂN' : 'ĐÒI ĂN!';
  G(540, 410, pop(f, f < 734 ? 704 : f < 769 ? 734 : f < 788 ? 769 : 788), lab, f < 788 ? '#fff6e6' : '#ffe45e', 70);
  if (f >= 788) { at(250, 1300, 1, () => { ctx.beginPath(); ctx.moveTo(-90, -50); ctx.quadraticCurveTo(-90, 40, 0, 40); ctx.quadraticCurveTo(90, 40, 90, -50); ctx.closePath(); paint('#a8663c', 9); ell(0, -50, 90, 22, '#8a5233', 7); }); big('MEOW!', 760, 760, pop(f, 790), 120, '#ffe45e', -.05); }
});
// 7. điếc
V(825, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .3, .1);
  ZCAT(540, 1330, 1.25, { f, mouth: .15, marks: true });
  const q = pop(f, 830); at(240, 820, q, () => { ZSPEAK(0, 0, 1.6, f); ZXMARK(0, 0, 1.2, 1); });
  big('ĐIẾC', 700, 520, q, 200, '#ffe45e', -.04);
});
V(885, f => {
  ZROOM('#e0f0e8', '#8fc4a8', 1300);
  at(300, 1330, 1, () => { box(-210, -230, 420, 40, 14, '#c9b08a', 9); box(-170, -190, 30, 190, 4, '#8a6a4a', 7); box(140, -190, 30, 190, 4, '#8a6a4a', 7); });
  ZCAT(300, 1100, .75, { f, expr: 'flat', marks: true });
  NA(790, 1330, .85, { expr: 'smug', arms: 'hold', f });
  box(640, 880, 170, 130, 10, '#fff6e6', 8); words('✔', 725, 944, 90, '#1f7a43');
  G(540, 410, K(f, 885, 6), 'BÁC SĨ THÚ Y', '#fff6e6', 66);
});
V(928, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(330, 1330, .9, { expr: 'happy', arms: 'hold', f }); ZCAT(470, 1060, .55, { f, expr: 'happy' });
  at(790, 800, pop(f, 934), () => { box(-210, -230, 420, 460, 22, '#fff6e6', 11); box(-210, -230, 420, 90, 22, '#c23b3f', 11); for (let i = 0; i < 6; i++) box(-150 + (i % 3) * 110, -90 + Math.floor(i / 3) * 120, 90, 90, 12, i < Math.floor(prog(f, 944, 975) * 6) + 1 ? '#ffe45e' : '#ece0cc', 6); }, .04);
  G(540, 410, K(f, 930, 6), 'VÀI THÁNG SAU', '#ffe45e', 66);
});
// 8. Instagram: 1,1 triệu theo dõi
V(997, f => {
  ZCITY(f, '#3a2f6a', '#7a5a8c', .5, .2);
  const p = pop(f, 1000);
  at(540, 800, p, () => { box(-190, -340, 380, 640, 50, '#2f2430', 10); box(-160, -290, 320, 540, 22, '#fff6e6', 0); ZCAT(0, -60, .5, { f, expr: 'happy' }); box(-130, 90, 260, 110, 20, '#ffe45e', 6); words('1,1 triệu', 0, 148, 56, INK); });
  for (let i = 0; i < 6; i++) { const q = ((f * 2 + i * 23) % 140) / 140; ZHEART(250 + (i % 3) * 270 + Math.sin(f * .1 + i) * 20, 1150 - q * 650, .9 * (1 - q * .4), Math.sin(i) * .3); }
  G(540, 410, K(f, 997, 6), '2 THÁNG TRƯỚC', '#fff6e6', 62);
});
// 9. vì sao
V(1198, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  ZRAYS(540, 940, f, 250); ZCAT(540, 1330, 1.25, { f, mouth: .6 + .4 * Math.sin(f * .6), marks: true, shake: 4 });
  big('VÌ SAO?', 540, 420, pop(f, 1200), 200, '#ffe45e', -.03);
});
// 10. mèo con gào, chủ chạy đến
V(1250, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAT(760, 1330, .6, { f, mouth: .7 + .3 * Math.sin(f * .6) });
  ZRAYS(760, 1130, f, 120, 10, '#ffe45e');
  const tx = lerp(100, 400, prog(f, 1300, 1400));
  TI(tx, 1330, .85, { expr: 'happy', arms: 'up', f, walk: f > 1300 && f < 1400 ? f : null });
  G(540, 410, K(f, 1250, 6), 'GÀO TO = CÓ NGƯỜI ĐẾN', '#fff6e6', 56);
});
// 11. không biết chủ ở đâu
V(1422, f => {
  ZROOM('#9a8ab8', '#6d5470', 1300);
  box(430, 200, 28, 1100, 0, '#4a3a58', 8);
  ZCAT(250, 1330, 1.0, { f, expr: 'flat' });
  at(250, 900, 1, () => words('?', 0, 0, 220, '#ffe45e', 20));
  TI(780, 1330, .8, { expr: 'flat', arms: 'hang', f });
  G(540, 410, K(f, 1422, 6), 'CHỦ Ở ĐÂU?', '#fff6e6', 66);
  const q = pop(f, 1464); if (q > 0) { at(250, 1180, q, () => { for (let i = 0; i < 3; i++) ell(-60 + i * 60, 0, 20, 12, '#fff6e6', 5); ZXMARK(0, 0, 1.4, 1); }); }
});
V(1518, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZRAYS(300, 960, f, 260); ZCAT(300, 1330, 1.1, { f, mouth: .7 + .3 * Math.sin(f * .6), marks: true });
  at(850, 1330, 1, () => { box(-110, -400, 220, 400, 14, '#6d4226', 10); box(-84, -374, 168, 374, 8, '#a8663c', 7); });
  const o = pop(f, 1526); TI(850, 1330, .85 * Math.max(.001, o), { expr: 'shock', arms: 'up', f });
  big('CHỈ CẦN KÊU', 540, 410, pop(f, 1518), 120, '#ffe45e', -.03);
});
// 12. "mẹ ơi" từ phòng bên
V(1563, f => {
  box(-300, -300, 1700, 2600, 0, '#e6dcf5', 0); box(-300, 1300, 1700, 900, 0, '#a899c8', 8); box(526, -300, 28, 1600, 0, '#4a3a58', 8);
  box(-300, -300, 826, 2600, 0, '#e0f0e8', 0); box(-300, 1300, 826, 900, 0, '#8fc4a8', 8);
  NA(260, 1330, .85, { expr: 'shock', arms: 'up', f });
  TI(820, 1330, .85, { expr: 'smug', arms: 'think', f });
  const q = pop(f, 1604); ZBUB(300, 610, 340, ['MẸ ƠI!'], '#fff6e6', q, 90);
  ZBUB(820, 640, 340, ['…'], '#fff6e6', pop(f, 1650), 90);
  G(540, 410, K(f, 1563, 6), 'CHIẾN LƯỢC HIỆU QUẢ', '#ffe45e', 56);
});
// 13. chi tiết ít người để ý
V(1706, f => {
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  const s = pop(f, 1710);
  at(540, 860, s, () => { box(-290, -310, 580, 620, 18, '#fff6e6', 10); for (let i = 0; i < 7; i++) limb([[-230, -230 + i * 70], [-230 + (i % 3 === 2 ? 280 : 460), -230 + i * 70]], '#8a909c', 12); });
  at(600 + Math.sin(f * .1) * 20, 860, 1, () => { ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.stroke(); limb([[106, 106], [250, 250]], '#8a5233', 30); });
  G(540, 410, K(f, 1706, 6), 'CHI TIẾT ÍT AI Ý', '#ffe45e', 62);
});
// 14. tối thiểu 80 dB
V(1768, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .4, .2);
  ZMETER(540, 780, 1.4, 80 * back(prog(f, 1775, 1835)), f, true);
  G(540, 410, K(f, 1768, 6), 'TỐI THIỂU 80 dB', '#fff6e6', 66);
  if (f >= 1840) big('ĐỦ MỚI ĐƯỢC', 540, 1180, pop(f, 1840), 100, '#ffe45e', -.03);
});
// 15. ngày kiểm tra: chưa đủ to
V(1875, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAT(300, 1330, 1.0, { f, mouth: .25 + .1 * Math.sin(f * .6), expr: 'flat' });
  NA(800, 1330, .85, { expr: 'strain', arms: 'hold', f });
  ZMETER(780, 690, .6, 45 + Math.sin(f * .3) * 4, f, true);
  if (f < 1980) G(540, 410, K(f, 1875, 6), 'NGÀY KIỂM TRA', '#fff6e6', 66);
  if (f >= 1980) { big('CHƯA ĐỦ TO', 540, 410, pop(f, 1980), 130, '#e0484c', -.03); }
});
// 16. người kiểm tra ra về, chủ thu âm
V(2036, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const o = prog(f, 2036, 2085), nx = lerp(700, 1100, o);
  at(900, 1330, 1, () => box(-110, -400, 220, 400, 14, '#6d4226', 10));
  NA(nx, 1330, .85, { expr: 'flat', arms: 'hang', f, walk: o < 1 ? f : null });
  ZCAT(250, 1330, .95, { f, mouth: .5 + .3 * Math.sin(f * .6), marks: true });
  const q = pop(f, 2090); TI(520, 1330, .85, { expr: 'smug', arms: 'hold', f });
  if (q > 0) { at(600, 1000, q, () => { box(-70, -110, 140, 220, 30, '#2f2430', 8); ell(0, -50, 14, 14, '#e0484c', 3); }); }
  G(540, 410, K(f, 2036, 6), 'NGƯỜI KIỂM TRA RA VỀ', '#fff6e6', 56);
});
// 17. lần này đủ: 82,7
V(2145, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZMETER(540, 780, 1.4, 82.7 * back(prog(f, 2148, 2185)), f, true);
  at(540, 1130, pop(f, 2175), () => { box(-260, -70, 520, 140, 28, '#1f2250', 9); words('82,7 dB', 0, 4, 100, '#ffe45e'); });
  big('LẦN NÀY!', 540, 410, pop(f, 2147), 150, '#ffe45e', -.03);
  if (f >= 2190) for (let i = 0; i < 6; i++) ZSTAR(130 + i * 164, 1290 + (i % 2) * 20, 30, f, i);
});
// 18. xác nhận
V(2244, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 2248);
  at(540, 800, s, () => { box(-290, -330, 580, 660, 22, '#fff6e6', 11); for (let i = 0; i < 6; i++) limb([[-230, -240 + i * 62], [-230 + (i % 3 === 2 ? 270 : 460), -240 + i * 62]], '#8a909c', 14); });
  const st = pop(f, 2275, 8); if (st > 0) at(560, 900, st * 1.1, () => { ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = '#c23b3f'; ctx.beginPath(); ctx.roundRect(-230, -90, 460, 180, 20); ctx.stroke(); ctx.restore(); words('XÁC NHẬN', 0, 4, 90, '#c23b3f'); }, -.12);
  ZSRC(f, 2244, 2343, 'VnExpress (theo BBC)');
  G(540, 410, K(f, 2271, 6), 'GUINNESS', '#ffe45e', 76);
});
// 19. kỷ lục tại nhà
V(2343, f => {
  ZROOM('#c9a888', '#8a6a4a', 1300);
  box(60, 380, 340, 440, 10, '#ffb36b', 9); box(80, 400, 300, 400, 6, '#ff9a5a', 0);
  ZTROPHY(800, 1010, 1.3, .03); box(560, 1010, 480, 50, 12, '#a8663c', 9); box(600, 1060, 40, 240, 4, '#8a5233', 8); box(960, 1060, 40, 240, 4, '#8a5233', 8);
  ZCAT(260, 1330, 1.05, { f, expr: 'happy' });
  G(540, 410, K(f, 2343, 6), 'KỶ LỤC TẠI NHÀ', '#fff6e6', 66);
  big('SAU GIỜ LÀM', 540, 560, pop(f, 2400), 100, '#ffe45e', -.03);
});
// 20. giám khảo
V(2460, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  NA(540, 1230, .85, { expr: 'smug', arms: 'hold', f });
  box(160, 1040, 760, 60, 14, '#a8663c', 10); box(220, 1100, 640, 240, 8, '#8a5233', 8);
  at(540, 560, pop(f, 2466), () => { box(-250, -60, 500, 120, 20, '#3f74b5', 10); words('GIÁM KHẢO', 0, 4, 76, '#fff6e6'); });
  const q = pop(f, 2575); if (q > 0) { at(880, 640, q, () => { box(-190, -140, 380, 280, 40, '#fff6e6', 9); words('ĐỘC ĐÁO', 0, 4, 66, INK); }); ZSTAR(160, 600, 40, f, 1); ZSTAR(960, 940, 34, f, 3); }
});
// 21. đêm Giáng sinh
V(2635, f => {
  ZCITY(f, '#141a3c', '#2a2a5c', .8, .1);
  for (let i = 0; i < 24; i++) ell((i * 97 + f * 1.4) % 1180 - 50, (i * 131 + f * 3) % 1300, 6, 6, '#fff6e6', 0);
  at(820, 1300, 1, () => { for (const [w, y] of [[260, -80], [200, -200], [140, -320], [80, -420]]) poly([[-w / 2, y], [0, y - 130], [w / 2, y]], '#2f7a52', 8); box(-24, -90, 48, 90, 4, '#6d4226', 7); star(0, -560, 44, '#ffd24a', 6); for (const [dx, dy] of [[-50, -150], [40, -250], [-30, -350], [30, -90]]) ell(dx, dy, 18, 18, '#e0484c', 5); });
  ZCAT(190, 1330, .9, { f, mouth: .5 + .4 * Math.sin(f * .6), marks: true, shake: 3 });
  TI(520, 1330, .8, { expr: 'strain', arms: 'up', f }); sweat(540 + 130, 1330 - 440, f, 1);
  G(540, 410, K(f, 2635, 6), 'ĐÊM GIÁNG SINH', '#fff6e6', 66);
  const q = pop(f, 2703); if (q > 0) G(540, 540, q, 'YÊN TĨNH?', '#ffe45e', 66);
});
// 22. nút tắt tiếng
V(2773, f => {
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  at(790, 860, pop(f, 2776), () => { box(-170, -330, 340, 660, 50, '#2f2430', 10); ell(0, -170, 70, 70, '#e0484c', 9); ZSPEAK(0, -170, .55, f); ZXMARK(0, -170, .55, 1); for (let i = 0; i < 6; i++) ell((i % 3) * 90 - 90, 0 + Math.floor(i / 3) * 120, 34, 34, '#4a4a5a', 6); }, .05);
  ZCAT(260, 1330, .95, { f, mouth: f > 2800 ? .1 : .6 + .3 * Math.sin(f * .6) });
  big('NÚT TẮT TIẾNG', 540, 410, pop(f, 2776), 110, '#ffe45e', -.03);
});
// 23. cả thế giới lắng nghe
V(2843, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  ZGLOBE2(540, 760, 1.2, f);
  ZRAYS(540, 760, f, 430, 14, '#ffe45e', false);
  ZCAT(540, 1330, 1.1, { f, mouth: .45 + .2 * Math.sin(f * .4), marks: true });
  G(540, 410, K(f, 2902, 6), 'CẢ THẾ GIỚI LẮNG NGHE', '#fff6e6', 58);
});
// 24. câu hỏi kết
V(2968, f => {
  ZCURT(f);
  ZRAYS(540, 780, f, 220, 12, '#ffe45e', false);
  at(540, 820, 1 + .02 * Math.sin(f * .2), () => { box(-24, -200, 48, 400, 8, '#4a4a5a', 8); ell(0, -250, 90, 110, '#6a6a7a', 9); for (let i = -2; i <= 2; i++) limb([[i * 26, -300], [i * 26, -200]], '#9a9ab0', 5); });
  ZCAT(220, 1330, .9, { f, mouth: .5 + .3 * Math.sin(f * .5), marks: true });
  TI(860, 1330, .8, { expr: 'smug', arms: 'think', f });
  big('BẠN SẼ KÊU', 540, 330, pop(f, 2970), 140, '#fff6e6', -.02);
  big('VỀ CHUYỆN GÌ?', 540, 500, pop(f, 3028), 110, '#ffe45e', .02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [171, 240, 397, 581, 825, 997, 1198, 1563, 1768, 2145, 2460, 2843, 2968]);
