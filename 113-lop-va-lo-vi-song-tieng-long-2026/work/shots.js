const TOTAL = 3039;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 136); if (l2) ctx.fillText(l2, 44, 196); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZRAYS = (f, cx, cy, a = .13, n = 9, sp = .004) => { for (let i = 0; i < n; i++) { const t = i * TAU / n + f * sp, w = .5 * TAU / n; poly([[cx, cy], [cx + Math.cos(t) * 1500, cy + Math.sin(t) * 1500], [cx + Math.cos(t + w) * 1500, cy + Math.sin(t + w) * 1500]], `rgba(255,246,200,${a})`, 0); } };
const ZDOTS = (f, n = 14, col = 'rgba(255,255,255,.28)', top = 120, bot = 1300) => { for (let i = 0; i < n; i++) { const sp = 1.1 + (i % 4) * .5, y = bot - ((f * sp + i * 97) % (bot - top)), x = 60 + (i * 211) % 960 + Math.sin(f * .04 + i) * 24; ell(x, y, 9 + (i % 3) * 5, 9 + (i % 3) * 5, col, 0); } };
const ZRD = (f, sp = 6, top = '#8fd0f0', bot = '#e8f4d8') => {
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  ell(900, 420, 70, 70, '#fff1a6', 0);
  for (const [x, y, s] of [[200, 560, 1], [720, 700, .8]]) at(((x - f * .3) % 1500 + 1500) % 1500 - 200, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); });
  for (let i = 0; i < 4; i++) ell(((i * 480 - f * sp * .25) % 1920 + 1920) % 1920 - 300, 1190, 300, 150, i % 2 ? '#9fcb80' : '#aed68e', 0);
  box(-300, 1180, 1700, 900, 0, '#b9d98a', 0); box(-300, 1220, 1700, 170, 0, '#5a5668', 0);
  for (let i = 0; i < 9; i++) box(((i * 200 - f * sp) % 1800 + 1800) % 1800 - 300, 1298, 110, 14, 6, '#fff6e6', 0);
};
const ZFACE = (x, y, r, sad = 0) => at(x, y, 1, () => { ell(0, 0, r, r, SKIN, 6); ell(0, -r * .5, r * 1.02, r * .6, '#2f2430', 0); for (const d of [-1, 1]) ell(d * r * .36, r * .1, r * .1, r * .13, INK, 0); limb(sad ? [[-r * .3, r * .55], [0, r * .4], [r * .3, r * .55]] : [[-r * .3, r * .4], [0, r * .55], [r * .3, r * .4]], INK, 4); });
const ZTIRE = (x, y, r, f, o = {}) => at(x, y, 1, () => {
  if (o.flat) { ell(0, r * .35, r * 1.18, r * .62, '#3a3340', 9); ell(0, r * .3, r * .62, r * .3, '#cfc6d8', 6); return; }
  ell(0, 0, r, r, '#3a3340', 9); ell(0, 0, r * .6, r * .6, '#cfc6d8', 7);
  const sp = o.spin ? f * (o.rate || .25) : (o.rot || 0);
  for (let i = 0; i < 5; i++) { const t = sp + i * TAU / 5; limb([[Math.cos(t) * r * .12, Math.sin(t) * r * .12], [Math.cos(t) * r * .5, Math.sin(t) * r * .5]], '#8a909c', r * .09); }
  ell(0, 0, r * .14, r * .14, INK, 0);
  if (o.face) { for (const d of [-1, 1]) { ell(d * r * .22, -r * .1, r * .07, r * .09, '#fff6e6', 0); } limb(o.face === 'sad' ? [[-r * .2, r * .32], [0, r * .2], [r * .2, r * .32]] : [[-r * .2, r * .2], [0, r * .34], [r * .2, r * .2]], '#fff6e6', r * .05); }
});
const ZCAR = (x, y, s, f, o = {}) => at(x, y, s, () => {
  const col = o.col || '#e8484c', bob = o.drive ? Math.sin(f * .5) * 3 : 0;
  at(0, bob, 1, () => {
    box(-340, -150, 610, 110, 34, col, 10);
    poly([[-150, -150], [-110, -250], [110, -250], [190, -150]], col, 10);
    poly([[-122, -158], [-94, -236], [-8, -236], [-8, -158]], '#cfeaff', 7);
    poly([[12, -158], [12, -236], [104, -236], [160, -158]], '#cfeaff', 7);
    if (o.face) ZFACE(60, -200, 30, o.sad);
    ell(262, -104, 16, 22, '#ffe45e', 6); ell(-332, -104, 12, 20, '#c23b3f', 6);
    if (o.trunk) {
      box(-332, -148, 128, 108, 10, '#2a2230', 0);
      ZTIRE(-268, -92 - (o.hop || 0), 42, f, { face: o.sface, rot: o.rot || 0 });
      limb([[-338, -150], [-418, -262]], col, 20);
    } else { box(-340, -150, 20, 110, 8, 'rgba(0,0,0,.14)', 0); }
  });
  ZTIRE(-160, -52, 56, f, { spin: o.drive });
  if (!o.nofront) ZTIRE(160, -52, 56, f, { spin: o.drive && !o.flat, flat: o.flat }); else ell(160, -52, 14, 14, '#8a909c', 6);
}, o.tilt || 0);
const ZHEART = (x, y, s, col = '#e8484c', cr = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 46); ctx.bezierCurveTo(-110, -20, -60, -90, 0, -38); ctx.bezierCurveTo(60, -90, 110, -20, 0, 46); paint(col, 8); ell(-34, -26, 14, 10, 'rgba(255,255,255,.45)', 0, -.5); if (cr) limb([[-4, -40], [14, -10], [-10, 14], [6, 44]], INK, 7); });
const ZMICRO = (x, y, s, f, o = {}) => at(x, y, s, () => {
  box(-190, -130, 380, 260, 22, '#dcd6e4', 10);
  box(-160, -100, 230, 200, 14, o.on ? '#ffe9a0' : '#2f3560', 8);
  if (o.on) { ctx.save(); ctx.globalAlpha = .5; box(-150, -90, 210, 180, 10, '#fff6e6', 0); ctx.restore(); }
  if (o.inner) o.inner();
  box(96, -100, 74, 200, 12, '#b9b2c6', 7); ell(133, -52, 18, 18, '#8a909c', 5); ell(133, -4, 18, 18, '#8a909c', 5);
  box(106, 40, 54, 36, 6, '#0f1030', 4); if (o.t) words(o.t, 133, 61, 26, '#7dffb0');
});
const ZFOOD = (x, y, s, t, f, o = {}) => at(x, y, s, () => {
  ell(0, 12, 130, 36, '#fff6e6', 9);
  const c = o.mush ? '#a8a58a' : t < .3 ? '#9ab8e0' : t < .7 ? '#f2a24a' : '#e8484c';
  ell(0, -14, 88, 50, c, 8); ell(-28, -26, 22, 12, 'rgba(255,255,255,.35)', 0); ell(30, -8, 14, 9, 'rgba(255,255,255,.25)', 0);
  if (t > .4 && !o.mush) for (let i = 0; i < 3; i++) { const q = ((f * 1.2 + i * 17) % 50) / 50; limb([[-30 + i * 30 + Math.sin(q * 6 + i) * 6, -60 - q * 70], [-30 + i * 30 + Math.sin(q * 6 + i + 1) * 6, -86 - q * 70]], 'rgba(255,255,255,.7)', 8); }
  if (t < .3 && !o.mush) { for (const [dx, dy] of [[-40, -50], [30, -64]]) star(dx, dy, 12, '#e8f4ff', 3); }
});
const ZCLOCK = (x, y, s, f, rate = .08) => at(x, y, s, () => { ell(0, 0, 130, 130, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.cos(a) * 100, Math.sin(a) * 100], [Math.cos(a) * 116, Math.sin(a) * 116]], INK, 6); } limb([[0, 0], [Math.cos(f * rate) * 90, Math.sin(f * rate) * 90]], '#c23b3f', 8); limb([[0, 0], [Math.cos(f * rate / 12) * 60, Math.sin(f * rate / 12) * 60]], INK, 12); ell(0, 0, 10, 10, INK, 0); });
const ZPAGES = (x, y, s, f, rate = 22) => at(x, y, s, () => {
  box(-200, -220, 400, 440, 24, '#fff6e6', 12); box(-200, -220, 400, 100, 24, '#c23b3f', 12);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) box(-160 + c * 84, -90 + r * 90, 68, 68, 8, '#efe8f3', 5);
  const q = (f % rate) / rate; at(q * 330, -40 + q * 300, 1 - q * .2, () => { box(-200, -220, 400, 440, 24, '#fff6e6', 10); box(-200, -220, 400, 100, 24, '#e0707f', 10); }, q * .9);
});
const ZBOARD = (f, a, hi = -1, crown = 0) => at(540, 640, pop(f, a), () => {
  box(-430, -360, 860, 720, 34, '#fff6e6', 12); box(-430, -360, 860, 130, 34, '#3f74b5', 12); words('TỪ VỰNG GEN Z', 0, -292, 76, '#fff6e6');
  for (let i = 0; i < 4; i++) { box(-370, -190 + i * 130, 740, 96, 22, i === 0 && hi >= 0 ? '#ffe45e' : '#efe8f3', 7); if (!(i === 0 && hi > 0)) box(-330, -162 + i * 130, 300 + (i % 2) * 120, 20, 10, '#cfc6d8', 0); }
  if (crown) at(-310, -142 + Math.sin(f * .2) * 6, .8, () => { poly([[-50, 40], [-50, -20], [-25, 10], [0, -40], [25, 10], [50, -20], [50, 40]], '#ffd24a', 8); });
});
const ZPOT = (x, y, s, f) => at(x, y, s, () => {
  box(-250, -30, 500, 230, 22, '#8a909c', 10); for (const d of [-130, 130]) { ell(d, 40, 70, 70, '#3a3340', 8); ell(d, 40, 40, 40, '#e8484c', 5); }
  box(-130, -190, 260, 170, 18, '#c9cdd6', 10); box(-160, -210, 320, 36, 14, '#aeb3be', 8); limb([[130, -140], [230, -150]], INK, 18);
  for (let i = 0; i < 4; i++) { const q = ((f * 1.3 + i * 21) % 80) / 80; limb([[-90 + i * 60 + Math.sin(q * 6 + i) * 10, -220 - q * 120], [-90 + i * 60 + Math.sin(q * 6 + i + 1) * 10, -250 - q * 120]], 'rgba(255,255,255,.8)', 10); }
});
const ZGLOW = (f, cx, cy, r = 260) => { for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = .22; ell(cx, cy, r * (1 - i * .22) * (1 + .04 * Math.sin(f * .2)), r * (1 - i * .22) * (1 + .04 * Math.sin(f * .2)), '#fff1a6', 0); ctx.restore(); } };

// ---------- cảnh ----------
// 0. móc: xe chạy, lốp dự phòng nhảy trong cốp, tim hiện
V(0, f => {
  ZRD(f, 9);
  for (let i = 0; i < 6; i++) { const x = ((i * 230 - f * 20) % 1500 + 1500) % 1500 - 200; limb([[x, 1000 + i * 55], [x + 130, 1000 + i * 55]], 'rgba(255,255,255,.6)', 8); }
  const hop = Math.abs(Math.sin(f * .28)) * 36;
  ZCAR(640, 1340, 1.45, f, { drive: 1, trunk: 1, hop, face: 1 });
  const h = pop(f, 52, 12); if (h > 0) ZHEART(250, 1010 - hop * .5, h * 1.25);
  const s = 1 + .03 * Math.sin(f * .3);
  big('LỐP LÀ', 540, 300, s, 190, '#fff6e6', -.03); big('GÌ?', 540, 500, s, 230, '#ffe45e', .02);
});
// 1. bảng Google, lịch 10/12/2026
V(99, f => {
  const a = 99;
  ZROOM('#dfe9f6', '#9fb4d0', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  ZBOARD(f, a);
  const c = K(f, 164); if (c > 0) at(300, 1190, c * .72, () => { box(-190, -190, 380, 380, 24, '#fff6e6', 12); box(-190, -190, 380, 110, 24, '#c23b3f', 12); words('10/12', 0, 70, 130, INK); });
  const y = K(f, 196); if (y > 0) at(780, 1190, y * .72, () => { box(-210, -150, 420, 300, 24, '#ffe45e', 12); words('2026', 0, 20, 170, INK); });
  ZSRC(f, a, 336, 'Nguồn: Google Year in Search 2026');
});
// 2. từ đứng đầu: lốp
V(243, f => {
  const a = 243;
  ZROOM('#dfe9f6', '#9fb4d0', 1340); ZRAYS(f, 540, 700, .12, 9, .007);
  ZBOARD(f, 0, f >= 310 ? 1 : 0, 1);
  if (f >= 310) { at(540, 498, K(f, 310), () => { words('LỐP', 0, 10, 80, INK); }); const k = prog(f, 310, 330); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; limb([[540 + Math.cos(t) * (300 + k * 40), 498 + Math.sin(t) * (90 + k * 30)], [540 + Math.cos(t) * (350 + k * 80), 498 + Math.sin(t) * (120 + k * 50)]], '#ffe45e', 10); } }
  big('LỐP', 540, 1170, f >= 310 ? K(f, 310) : 0, 300, '#ffe45e', -.03);
  big('ĐỨNG ĐẦU', 540, 1170, f < 310 ? 1 + .02 * Math.sin(f * .3) : 0, 150, '#fff6e6', -.02);
  ZSRC(f, a, 336, 'Nguồn: Google Year in Search 2026');
});
// 3. báo Soha, 2sao
V(336, f => {
  const a = 336;
  ZROOM('#f3e3c3', '#c9a077', 1340); ZDOTS(f, 10);
  for (const [x, t, d] of [[230, 'SOHA', 0], [850, '2SAO', 12]]) { const s = K(f, a, d); if (s > 0) at(x, 600, s * .78, () => { box(-210, -300, 420, 600, 18, '#fff6e6', 12); box(-210, -300, 420, 120, 18, '#3f74b5', 12); words(t, 0, -234, 80, '#fff6e6'); box(-160, -140, 320, 150, 10, '#e5ddc8', 6); for (let i = 0; i < 4; i++) box(-160, 40 + i * 52, i % 2 ? 220 : 320, 20, 8, '#cfc6d8', 0); }, x < 500 ? -.04 : .04); }
  const m = K(f, a, 24); if (m > 0) at(540, 600, m, () => { box(-110, -70, 220, 140, 30, '#c9f0c0', 10); words('LỐP', 0, 10, 80, '#1f7a43'); });
  TI(540, 1330, .85, { expr: 'happy', arms: 'point', f });
  ZSRC(f, a, 411, 'Nguồn: báo Soha, báo 2sao');
});
// 4. hình dung một chiếc xe
V(411, f => {
  const a = 411;
  ZRD(f, 5);
  ZCAR(540, 1340, 1.4, f, { drive: 1, face: 1 });
  big('HÌNH DUNG', 540, 330, K(f, a), 140, '#fff6e6', -.03); big('MỘT CHIẾC XE', 540, 490, K(f, a, 8), 120, '#ffe45e', .02);
});
// 5. bốn lốp chạy đường
V(480, f => {
  const a = 480;
  box(-300, -300, 1700, 2600, 0, '#5a5668', 0);
  for (let i = 0; i < 9; i++) box(520, ((i * 260 + f * 14) % 2340) - 340, 40, 140, 8, '#fff6e6', 0);
  box(-300, -300, 160, 2600, 0, '#b9d98a', 0); box(940, -300, 500, 2600, 0, '#b9d98a', 0);
  at(540, 860, 1.7, () => {
    for (const [dx, dy] of [[-125, -140], [125, -140], [-125, 140], [125, 140]]) box(dx - 24, dy - 50, 48, 100, 12, '#3a3340', 8);
    box(-105, -235, 210, 470, 70, '#e8484c', 10); poly([[-80, -120], [80, -120], [70, -30], [-70, -30]], '#cfeaff', 6); poly([[-80, 130], [80, 130], [70, 70], [-70, 70]], '#cfeaff', 6);
  });
  [[-125, -140, 510], [125, -140, 518], [-125, 140, 526], [125, 140, 534]].forEach(([dx, dy, t]) => { const k = pop(f, t, 8); if (k > 0) { ctx.save(); ctx.translate(540 + dx * 1.7, 860 + dy * 1.7); ctx.lineWidth = 14; ctx.strokeStyle = '#ffe45e'; ctx.beginPath(); ctx.ellipse(0, 0, 70 * k, 110 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); } });
  big('BỐN LỐP', 540, 300, K(f, a), 160, '#fff6e6', -.03);
  const e = K(f, 530); if (e > 0) at(880, 520, e, () => { ell(0, 0, 90, 56, '#fff6e6', 9); ell(10 * Math.sin(f * .2), 0, 28, 28, '#3f74b5', 5); ell(10 * Math.sin(f * .2), 0, 11, 11, INK, 0); });
});
// 6. lốp trong cốp
V(566, f => {
  const a = 566;
  ZROOM('#c9d3e8', '#8a909c', 1340); ZRAYS(f, 540, 800, .08, 9, .004);
  ZCAR(660, 1340, 1.5, f, { trunk: 1 });
  big('TRONG CỐP', 540, 320, K(f, a), 150, '#fff6e6', -.03);
  if (f >= 617) for (let i = 0; i < 3; i++) { const q = ((f - 617 + i * 14) % 42) / 42; words('z', 380 + q * 80 + i * 10, 950 - q * 220 - i * 30, 70 + i * 24, '#fff6e6'); }
  if (f >= 628) for (const [dx, dy, i] of [[180, 1090, 0], [330, 1010, 1], [250, 1200, 2]]) { const sp = pop(f, 628 + i * 4); if (sp > 0) star(dx, dy, 24 * sp, '#fff1a6', 3); }
  const g = K(f, 639); if (g > 0) at(260, 760, g, () => { ell(0, 0, 100, 100, '#fff6e6', 10); for (let i = 0; i < 7; i++) { const t = Math.PI * (1 + i / 6); limb([[Math.cos(t) * 76, Math.sin(t) * 76 + 0], [Math.cos(t) * 90, Math.sin(t) * 90]], INK, 5); } const ang = Math.PI * (1 + .9 * prog(f, 639, 655)); limb([[0, 0], [Math.cos(ang) * 70, Math.sin(ang) * 70]], '#e8484c', 9); ell(0, 0, 10, 10, INK, 0); });
});
// 7. lốp dự phòng
V(673, f => {
  const a = 673;
  ZROOM('#f6c47a', '#c99d78', 1340); ZRAYS(f, 540, 900, .16, 11, .007);
  ZTIRE(540, 930, 270 * (1 + .02 * Math.sin(f * .2)), f, { face: 1 });
  big('LỐP DỰ', 540, 300, K(f, a), 170, '#fff6e6', -.03); big('PHÒNG', 540, 480, K(f, a, 8), 170, '#ffe45e', .02);
  ZDOTS(f, 10);
});
// 8. lốp là người luôn quan tâm, lắng nghe
V(724, f => {
  const a = 724;
  ZROOM('#d9c9f0', '#9a8ab8', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  NA(220, 1330, .85, { expr: 'sad', arms: 'flail', f });
  TI(820, 1330, .85, { expr: 'happy', arms: 'hold', f });
  at(280, 560, K(f, a, 6), () => { box(-250, -120, 500, 240, 50, '#fff6e6', 10); big('...', 0, 0, 1, 140, '#8a909c'); });
  G(820, 640, K(f, a, 4), 'LỐP', '#ffe45e', 80);
  const h = pop(f, 747, 12); if (h > 0) ZHEART(820, 520 + Math.sin(f * .2) * 6, h * .9);
  if (f >= 792) for (let i = 0; i < 3; i++) { ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#fff6e6'; ctx.lineCap = 'round'; ctx.globalAlpha = Math.max(0, 1 - ((f * .05 + i * .33) % 1)); ctx.beginPath(); ctx.arc(560, 820, 40 + ((f * .05 + i * .33) % 1) * 110, -.7, .7); ctx.stroke(); ctx.restore(); }
  big('TIẾNG LÓNG', 540, 330, K(f, a), 135, '#fff6e6', -.03);
});
// 9. không được công nhận là người yêu chính thức
V(825, f => {
  const a = 825;
  ZROOM('#f6d0d6', '#c999a2', 1340); ZRAYS(f, 540, 640, .1, 9, .005);
  at(540, 520, K(f, a), () => { box(-420, -230, 840, 460, 36, '#fff6e6', 12); box(-420, -230, 840, 100, 36, '#e0707f', 12); words('NGƯỜI YÊU', 0, -170, 66, '#fff6e6'); words('CHÍNH', 0, -18, 110, INK); words('THỨC', 0, 120, 110, INK); });
  cross(f, 851, 900, 300, 90);
  TI(540, 1330, .85, { expr: 'sad', arms: 'hang', f });
});
// 10. lốp trưởng
V(895, f => {
  const a = 895;
  ZROOM('#cfe3ea', '#8fa7b8', 1340); ZRAYS(f, 540, 900, .14, 10, -.006);
  ZTIRE(540, 960, 250, f, { face: 1 });
  const c = K(f, 929); if (c > 0) at(540, 640, c, () => { poly([[-130, 60], [-130, -80], [-65, -10], [0, -110], [65, -10], [130, -80], [130, 60]], '#ffd24a', 10); for (const dx of [-130, 0, 130]) ell(dx, dx ? -80 : -110, 16, 16, '#e8484c', 5); box(-130, 40, 260, 40, 10, '#f2b632', 8); });
  big('BIẾN THỂ', 540, 330, K(f, a), 130, '#fff6e6', -.03);
  big('LỐP TRƯỞNG', 540, 1230, K(f, 929), 140, '#ffe45e', .02);
});
// 11. nghe như một chức vụ, không ai trả lương
V(962, f => {
  const a = 962;
  ZROOM('#e9d9b8', '#a8663c', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  at(540, 600, K(f, a), () => { ell(0, 0, 120, 120, '#ffd24a', 12); ell(0, 0, 84, 84, '#f2b632', 7); star(0, 0, 50, '#fff1a6', 4); poly([[-70, 100], [-110, 260], [-50, 220], [-10, 270], [20, 110]], '#e8484c', 8); poly([[70, 100], [110, 260], [50, 220], [10, 270], [-20, 110]], '#3f74b5', 8); });
  big('CHỨC VỤ', 540, 330, K(f, a), 150, '#fff6e6', -.03);
  const w = K(f, 1001); if (w > 0) at(540, 1040, w, () => { box(-230, -120, 460, 240, 32, '#8a5233', 12); box(-230, -120, 460, 80, 32, '#a8663c', 10); ell(150, 0, 30, 30, '#ffd24a', 6); limb([[-130, 40], [-30, 40]], '#6d4226', 10); });
  if (f >= 1001) { at(540, 1040, 1, () => words('0', 0, 10, 10, INK)); cross(f, 1008, 540, 1040, 150); }
  TI(190, 1330, .8, { expr: 'flat', arms: 'shrug', f });
});
// 12. xe chạy mấy tháng, lốp nằm cốp mấy tháng
V(1045, f => {
  const a = 1045;
  ZRD(f, 7);
  ZCAR(560, 1340, 1.45, f, { drive: 1, face: 1 });
  at(210, 1000, K(f, a, 6), () => { ell(0, 0, 100, 100, 'rgba(255,255,255,.65)', 7); ZTIRE(0, 0, 54, f, { face: 'sad', rot: .3 }); });
  for (let i = 0; i < 3; i++) { const q = ((f + i * 14) % 42) / 42; words('z', 240 + q * 70, 900 - q * 160, 56 + i * 12, '#fff6e6'); }
  ZPAGES(800, 700, .9, f, 20);
  big('MẤY THÁNG', 540, 330, K(f, a), 120, '#fff6e6', -.03);
});
// 13. chỉ nhớ đến nó khi có chuyện
V(1138, f => {
  const a = 1138;
  ZRD(f, 0);
  ZGLOW(f, 700 - 268 * 1.2, 1340 - 92 * 1.2, 220);
  ZCAR(700, 1340, 1.2, f, { trunk: 1, flat: 1, face: 1, sad: 1, tilt: -.02 });
  at(800, 800, K(f, a), () => { poly([[0, -150], [150, 100], [-150, 100]], '#ffd24a', 12); words('!', 0, 40, 130, INK); });
  TI(130, 1330, .85, { expr: 'shock', arms: 'point', f });
  big('CÓ CHUYỆN', 540, 330, K(f, a), 150, '#fff6e6', -.03);
});
// 14. danh sách còn một từ nữa
V(1212, f => {
  const a = 1212;
  ZROOM('#dfe9f6', '#9fb4d0', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  at(540, 740, pop(f, a), () => {
    box(-400, -300, 800, 560, 30, '#fff6e6', 12); box(-400, -300, 800, 100, 30, '#3f74b5', 12); words('DANH SÁCH', 0, -236, 64, '#fff6e6');
    box(-340, -170, 680, 110, 22, '#c9f0c0', 8); words('LỐP', -40, -102, 70, '#1f7a43'); words('✔', 260, -100, 70, '#1f7a43');
    box(-340, -30, 680, 110, 22, f >= 1297 ? '#ffe45e' : '#efe8f3', 8); if (f >= 1297) words('LÒ VI SÓNG', 0, 40, 70, INK); else words('?', 0, 44, 90, '#8a909c');
    box(-340, 110, 680, 110, 22, '#efe8f3', 8); box(-290, 150, 400, 20, 10, '#cfc6d8', 0);
  });
  big('MỘT TỪ NỮA', 540, 330, K(f, 1247), 130, '#fff6e6', -.03);
  const m = K(f, 1297); if (m > 0) ZMICRO(780, 1170, .85 * m, f, {});
  TI(210, 1330, .7, { expr: f >= 1297 ? 'happy' : 'think' === 'x' ? 'flat' : 'flat', arms: 'think', f });
});
// 15. cặp đôi chia tay rồi quay lại
V(1339, f => {
  const a = 1339;
  ZROOM('#f6d0d6', '#c999a2', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  const d = f < 1399 ? 140 : f < 1425 ? 140 + 330 * easeOut(prog(f, 1399, 1425)) : 140 + 330 * (1 - easeOut(prog(f, 1425, 1448)));
  NA(540 - d, 1330, .85, { expr: d > 250 ? 'sad' : 'happy', arms: 'hang', f }); TI(540 + d, 1330, .85, { expr: d > 250 ? 'sad' : 'happy', arms: 'hang', f });
  if (f >= 1369) { const hh = pop(f, 1369); if (d < 250) ZHEART(540, 1000 + Math.sin(f * .2) * 6, hh * 1.2); else { at(540 - 50, 1000, 1, () => ZHEART(0, 0, 1, '#e8484c', 1)); } }
  const lp = f * .12; at(540, 640, 1, () => { ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = '#e8484c'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 120, lp, lp + 4.2); ctx.stroke(); ctx.restore(); poly([[Math.cos(lp + 4.2) * 120 - 24, Math.sin(lp + 4.2) * 120 - 24], [Math.cos(lp + 4.2) * 120 + 40, Math.sin(lp + 4.2) * 120], [Math.cos(lp + 4.2) * 120, Math.sin(lp + 4.2) * 120 + 40]], '#e8484c', 5); });
  if (f < 1420) big('CHIA TAY', 540, 400, K(f, 1369), 140, '#fff6e6', -.03); else big('QUAY LẠI', 540, 400, K(f, 1420), 140, '#ffe45e', .02);
  ZSRC(f, a, 1449, 'Nguồn: báo Soha');
});
// 16. món nguội đem hâm lại
V(1449, f => {
  const a = 1449;
  ZROOM('#cfe3ea', '#8fa7b8', 1340); ZDOTS(f, 10, 'rgba(255,255,255,.4)');
  ZMICRO(780, 940, 1.2, f, {});
  const p = easeOut(prog(f, 1470, 1500));
  ZFOOD(420 + 360 * p, 1080 - 130 * p, 1.1 - .3 * p, 0, f);
  TI(220, 1330, .85, { expr: 'flat', arms: 'hold', f });
  big('MÓN NGUỘI', 540, 330, K(f, a), 140, '#9ab8e0', -.03);
});
// 17. hâm một lần, ấm lại tình cảm
V(1510, f => {
  const a = 1510;
  ZROOM('#f6c47a', '#c99d78', 1340); ZRAYS(f, 540, 800, .16, 11, .008);
  ZMICRO(540, 950, 1.5, f, { on: 1, t: '0:30', inner: () => { ZFOOD(-45, 40, .6, .8, f); } });
  at(540, 460, K(f, a), () => { box(-250, -80, 500, 160, 34, '#fff6e6', 12); words('LẦN 1', 0, 12, 110, INK); });
  const h = pop(f, 1530, 12); if (h > 0) ZHEART(540, 1340 - 120, h * 1.1);
  TI(180, 1330, .7, { expr: 'happy', arms: 'thumb', f });
});
// 18. hâm năm lần
V(1586, f => {
  const a = 1586;
  ZROOM('#e9c2a0', '#a8663c', 1340); ZRAYS(f, 540, 800, .12, 9, .006);
  const n = Math.min(5, 1 + Math.floor((f - a) / 7));
  at(540, 400, 1 + .03 * Math.sin(f * .6), () => { box(-250, -80, 500, 160, 34, '#fff6e6', 12); words('LẦN ' + n, 0, 12, 110, '#c23b3f'); });
  const m = f >= 1611 ? 1 : 0;
  ZFOOD(300, 1030, 1.3, .8, f);
  if (m) { ZFOOD(790, 1030, 1.3, 0, f, { mush: 1 }); words('?', 790, 820, 150, '#ffe45e', 14); big('≠', 540, 1030, K(f, 1635), 170, '#e8484c'); }
  G(300, 1200, K(f, a, 6), 'BAN ĐẦU', '#fff0c9', 60); if (m) G(790, 1200, K(f, 1620), 'CÒN LẠI', '#cfc6d8', 60);
});
// 19. nhanh, nóng ngoài, nguội trong
V(1679, f => {
  const a = 1679;
  ZROOM('#f3c6b0', '#c99d78', 1340); ZRAYS(f, 540, 820, .12, 9, .006);
  at(540, 800, K(f, a), () => { ell(0, 0, 270, 270, '#e8484c', 12); const k = f >= 1762 ? 1 : .0; ell(0, 0, 150, 150, '#9ab8e0', 9); for (const [dx, dy] of [[-60, -40], [50, 30]]) star(dx, dy, 18, '#e8f4ff', 3); });
  ZCLOCK(850, 330, .7, f, .6); G(380, 330, K(f, 1723), 'HÂM NHANH', '#fff6e6', 66);
  G(270, 1230, K(f, 1747), 'NÓNG NGOÀI', '#fde3e3', 54); G(810, 1230, K(f, 1762), 'NGUỘI TRONG', '#d4e6fb', 54);
});
// 20. món vẫn ăn được, chuyện tình thì tùy
V(1794, f => {
  const a = 1794;
  ZROOM('#dcd0f0', '#9a8ab8', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  ZFOOD(790, 1010, 1.1, 0, f); box(500, 1050, 560, 36, 14, '#a8663c', 9);
  if (f < 1833) { big('ĂN ĐƯỢC', 540, 420, K(f, a), 160, '#fff6e6', -.03); TI(300, 1330, .85, { expr: 'happy', arms: 'cheek', f }); }
  else { at(790, 860, 1, () => ZHEART(0, Math.sin(f * .25) * 8, K(f, 1833) * 1.2)); big('TÙY', 540, 420, K(f, 1833), 220, '#ffe45e', .02); TI(300, 1330, .85, { expr: 'smug', arms: 'shrug', f }); }
});
// 21. điều mình thấy hay nhất
V(1880, f => {
  const a = 1880;
  box(-300, -300, 1700, 2600, 0, '#2f3560', 0);
  poly([[540 - 60, -100], [540 + 60, -100], [540 + 420, 1330], [540 - 420, 1330]], 'rgba(255,240,170,.28)', 0);
  ZRAYS(f, 540, 300, .05, 10, .01);
  TI(540, 1330, .95, { expr: 'smug', arms: 'point', f });
  const b = K(f, 1900); if (b > 0) at(540, 560, b, () => { ell(0, 0, 90, 90, '#fff1a6', 10); box(-36, 80, 72, 50, 8, '#8a909c', 8); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; limb([[Math.cos(t) * 120, Math.sin(t) * 120], [Math.cos(t) * 160, Math.sin(t) * 160]], '#f2b632', 10); } });
  big('HAY NHẤT', 540, 330, K(f, a), 160, '#fff6e6', -.03);
});
// 22. xe thủng lốp giữa đường, nhớ bốn lốp tốt?
V(1934, f => {
  const a = 1934, b = 1950;
  ZRD(f, f < b ? 8 : Math.max(0, 8 - (f - b) * .3));
  const p = prog(f, b, b + 10);
  ZCAR(620, 1340, 1.4, f, { drive: f < b + 20, flat: f >= b, tilt: -.05 * p, face: 1, sad: f >= b });
  if (f >= b) { const k = prog(f, b, b + 22); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; limb([[780 + Math.cos(t) * (60 + k * 40), 1350 + Math.sin(t) * (50 + k * 30)], [780 + Math.cos(t) * (100 + k * 90), 1350 + Math.sin(t) * (80 + k * 60)]], '#ffe45e', 12); } }
  big('THỦNG LỐP!', 540, 330, f < b ? 0 : K(f, b), 150, '#ffe45e', -.03);
  if (f >= 1976) at(540, 700, K(f, 1976), () => { ell(0, 0, 330, 150, '#fff6e6', 10); for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = .4; ZTIRE(-200 + i * 133, 0, 42, f); ctx.restore(); } cross(f, 2000, 0, 0, 100); });
});
// 23. nhớ cái lốp trong cốp
V(2050, f => {
  const a = 2050;
  ZROOM('#3a3560', '#2a2848', 1340); ZRAYS(f, 330, 1000, .16, 11, .008);
  ZGLOW(f, 650 - 268 * 1.5, 1340 - 92 * 1.5, 260);
  ZCAR(650, 1340, 1.5, f, { trunk: 1 });
  big('BẠN NHỚ', 540, 320, K(f, a), 150, '#fff6e6', -.03); big('LỐP TRONG CỐP', 540, 480, K(f, a, 8), 100, '#ffe45e', .02);
});
// 24. lốp dự phòng giữ chuyến đi
V(2101, f => {
  const a = 2101;
  ZRD(f, f < 2147 ? 0 : 10);
  const p = easeOut(prog(f, 2105, 2145));
  const sx = 620 - 268 * 1.4, sy = 1340 - 92 * 1.4, tx = 620 + 160 * 1.4, ty = 1340 - 52 * 1.4;
  ZCAR(620, 1340, 1.4, f, { trunk: 1, nofront: f < 2145, drive: f >= 2147, face: 1, hop: 0 });
  if (f < 2145) { const x = sx + (tx - sx) * p, y = sy + (ty - sy) * p - Math.sin(p * Math.PI) * 200; ZTIRE(x, y, 42 + 14 * p, f, { spin: 1, rate: .4 }); }
  G(540, 330, K(f, a), 'LỐP DỰ PHÒNG', '#ffe45e', 76);
  if (f >= 2147) { big('KHÔNG DỪNG', 540, 500, K(f, 2147), 130, '#fff6e6', -.03); for (let i = 0; i < 5; i++) { const x = ((i * 260 - f * 24) % 1500 + 1500) % 1500 - 200; limb([[x, 900 + i * 70], [x + 150, 900 + i * 70]], 'rgba(255,255,255,.7)', 8); } }
});
// 25. không sinh ra để nằm cốp mãi
V(2216, f => {
  const a = 2216;
  ZROOM('#aeb3be', '#6d7280', 1340);
  ZCAR(660, 1340, 1.5, f, { trunk: 1, sface: 'sad' });
  for (const [x1, y1, x2, y2] of [[300, 1190, 420, 1090], [330, 1250, 440, 1120], [300, 1190, 360, 1280]]) limb([[x1, y1], [x2, y2]], 'rgba(255,255,255,.75)', 5);
  ZCLOCK(850, 540, .75, f, .3);
  big('NẰM CỐP MÃI?', 540, 330, K(f, a), 120, '#fff6e6', -.02);
  cross(f, 2290, 540, 470, 70);
});
// 26. xứng đáng lăn trên đường
V(2329, f => {
  const a = 2329;
  ZRD(f, 0);
  ZCAR(680, 1340, 1.3, f, { nofront: f < 2432, face: 1 });
  const p = easeOut(prog(f, 2329, 2432));
  const tx = 680 + 160 * 1.3, ty = 1340 - 52 * 1.3;
  ZTIRE(60 + (tx - 60) * p, ty - 4 * (1 - p) * Math.abs(Math.sin(f * .3)) * 4, 56 * (1 - .07 * p), f, { spin: 1, rate: .3, face: 1 });
  if (f >= 2434) { const h = pop(f, 2434, 12); ZHEART(680, 1000, h * 1.3); }
  big('XỨNG ĐÁNG', 540, 330, K(f, a), 150, '#fff6e6', -.03); big('ĐƯỢC LĂN', 540, 500, K(f, a, 8), 140, '#ffe45e', .02);
});
// 27. lò vi sóng: hâm lại để làm gì?
V(2451, f => {
  const a = 2451;
  ZROOM('#dcd0f0', '#9a8ab8', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  ZMICRO(780, 960, 1.2, f, { on: 1, t: '0:30', inner: () => { ZFOOD(-45, 40, .6, .6, f); } });
  TI(240, 1330, .85, { expr: 'flat', arms: 'think', f });
  big('HÂM LẠI', 540, 330, K(f, a), 150, '#fff6e6', -.03); big('ĐỂ LÀM GÌ?', 540, 500, K(f, 2515), 130, '#ffe45e', .02);
  words('?', 960, 700 + Math.sin(f * .2) * 8, 130, '#ffe45e', 14);
});
// 28. nấu món mới còn ngon hơn
V(2561, f => {
  const a = 2561;
  ZROOM('#f6c47a', '#c99d78', 1340); ZRAYS(f, 540, 800, .14, 10, .007);
  ZPOT(700, 1130, 1.0, f);
  ZFOOD(210, 1290, .7, 0, f); cross(f, 2570, 210, 1260, 80);
  const s = K(f, 2585); if (s > 0) for (const [dx, dy, i] of [[420, 800, 0], [840, 760, 1], [640, 700, 2]]) star(dx, dy + Math.sin(f * .2 + i) * 8, 30 * s, '#fff1a6', 4);
  big('NẤU MÓN MỚI', 540, 330, K(f, 2585), 125, '#fff6e6', -.03);
});
// 29. từ lóng cũ dần theo năm tháng
V(2646, f => {
  const a = 2646;
  ZROOM('#cfe3ea', '#8fa7b8', 1340); ZRAYS(f, 540, 800, .1, 9, .005);
  ZPAGES(540, 900, 1.5, f, 24);
  const q = prog(f, a, 2718);
  at(540, 560, 1, () => { ctx.save(); ctx.globalAlpha = 1 - .7 * q; box(-260, -70, 520, 140, 30, '#ffe45e', 10); words('TỪ LÓNG', 0, 12, 90, INK); ctx.restore(); });
  big('CŨ DẦN', 540, 330, K(f, a), 150, '#fff6e6', -.03);
});
// 30. cảm giác được quan tâm thật lòng
V(2719, f => {
  const a = 2719;
  ZROOM('#f6d0d6', '#c999a2', 1340); ZRAYS(f, 540, 800, .18, 11, .008); ZGLOW(f, 540, 820, 330);
  ZHEART(540, 820, K(f, a) * (2.2 + .05 * Math.sin(f * .3)));
  ZDOTS(f, 12, 'rgba(255,255,255,.4)');
  big('QUAN TÂM', 540, 330, K(f, a), 150, '#fff6e6', -.03); big('THẬT LÒNG', 540, 1230, K(f, a, 10), 120, '#ffe45e', .02);
});
// 31. bị hâm đi hâm lại
V(2771, f => {
  const a = 2771;
  ZROOM('#e9c2a0', '#a8663c', 1340); ZRAYS(f, 540, 800, .12, 9, .006);
  ZMICRO(540, 880, 1.6, f, { on: 1, t: '0:30', inner: () => { ZHEART(-45, 8 + Math.sin(f * .5) * 10, .8); } });
  const lp = -f * .2; at(540, 380, 1, () => { ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = '#fff6e6'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 90, lp, lp + 4.4); ctx.stroke(); ctx.restore(); });
  big('HÂM ĐI HÂM LẠI', 540, 1230, K(f, a), 100, '#fff6e6', -.02);
});
// 32. không bao giờ cũ
V(2810, f => {
  const a = 2810;
  ZROOM('#f6c47a', '#c99d78', 1340); ZRAYS(f, 540, 800, .2, 12, .01); ZGLOW(f, 540, 800, 360);
  ZPAGES(300, 1000, .8, f, 18); ZPAGES(780, 1000, .8, f + 9, 18);
  ZHEART(540, 760, 2.4 + .05 * Math.sin(f * .3));
  big('KHÔNG BAO GIỜ', 540, 330, K(f, a), 105, '#fff6e6', -.03); big('CŨ', 540, 560, K(f, a, 8), 170, '#ffe45e', .02);
});
// 33. kết: bạn đang ở chỗ nào
V(2854, f => {
  const a = 2854;
  ZROOM('#3a3560', '#2a2848', 1340); ZRAYS(f, 540, 800, .08, 9, .005); ZDOTS(f, 12);
  big('BẠN Ở ĐÂU?', 540, 330, 1 + .02 * Math.sin(f * .2), 150, '#ffe45e', -.02);
  const cards = [[2929, 'BÁNH CHÍNH', '#fff0c9', 0], [2952, 'LỐP DỰ PHÒNG', '#c9f0c0', 1], [2985, 'LÒ VI SÓNG', '#fde3e3', 2]];
  cards.forEach(([t, name, col, i]) => { const s = pop(f, t - 14, 12); if (s > 0) at(400, 640 + i * 230, s, () => { box(-350, -100, 700, 200, 36, col, 12); words(name, 70, 14, 62, INK); if (i === 0) ZTIRE(-240, 0, 62, f, { spin: 1 }); if (i === 1) { ZTIRE(-240, 0, 62, f, {}); } if (i === 2) { ZMICRO(-240, 0, .5, f, {}); } }); });
  TI(930, 1330, .6, { expr: 'flat', arms: 'think', f });
  const q = pop(f, 2985 - 8); if (q > 0) words('?', 930, 830 + Math.sin(f * .15) * 8, 150 * q, '#ffe45e', 14);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [99, 411, 724, 1212, 1679, 2050, 2854]);
