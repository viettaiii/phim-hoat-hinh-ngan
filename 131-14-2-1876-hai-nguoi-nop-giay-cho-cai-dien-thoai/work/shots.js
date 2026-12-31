const TOTALX = 2935;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 150 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 134 : 137); if (l2) ctx.fillText(l2, 44, 198); ctx.restore(); } };
const ZWALL = (wall = '#d8c8a4', floor = '#7b5b3d', fy = 1300) => {
  box(-300, -300, 1700, 2600, 0, wall, 0);
  for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0);
  box(-300, fy - 260, 1700, 260, 0, 'rgba(90,60,30,.22)', 0);
  box(-300, fy, 1700, 900, 0, floor, 8);
  for (let i = 1; i < 6; i++) limb([[-300, fy + i * i * 12 + i * 30], [1400, fy + i * i * 12 + i * 30]], 'rgba(0,0,0,.14)', 4);
};
const ZWINDOW = (x, y, s, f) => at(x, y, s, () => {
  box(-120, -170, 240, 340, 10, '#9ec9e0', 10);
  for (let i = 0; i < 3; i++) { const q = ((f * .6 + i * 40) % 120) / 120; poly([[-110, -150 + i * 100], [-110 + 220 * q, -150 + i * 100 + 30]], null, 4, true); }
  limb([[0, -170], [0, 170]], '#7a4a2c', 14); limb([[-120, 0], [120, 0]], '#7a4a2c', 14);
});
const ZSKYB = (f, a = '#a8d4ec', b = '#f2e8cc', gr = '#b9a888') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (const [x, y, s] of [[200, 560, 1], [800, 680, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, gr, 8); box(-300, 1250, 1700, 60, 0, 'rgba(0,0,0,.08)', 0); };
// bóng người: ngực, vai, mũ; o.hand = tọa độ bàn tay phải, o.item = hàm vẽ vật cầm
const ZSIL = (x, y, s, o = {}) => at(x, y, s, () => {
  const c = o.col || '#34405a', bob = o.walk ? Math.abs(Math.sin(o.walk)) * 10 : 0, sw = o.walk ? Math.sin(o.walk) * 26 : 0;
  box(-52 + sw * .4, -190, 42, 190, 14, c, 6); box(10 - sw * .4, -190, 42, 190, 14, c, 6);
  poly([[-68, -170 - bob], [-52, -410 - bob], [52, -410 - bob], [68, -170 - bob]], c, 6);
  limb([[-52, -385 - bob], [-88, -280 - bob], [-80, -190 - bob]], c, 30);
  const h = o.hand || [96, -200 - bob], el = [(52 + h[0]) / 2 + 22, (-385 + h[1]) / 2 + 18];
  limb([[52, -385 - bob], el, h], c, 30);
  if (o.item) at(h[0], h[1], 1, o.item);
  if (o.scarf) limb([[-34, -408 - bob], [34, -408 - bob]], o.scarf, 20);
  ell(0, -454 - bob, 46, 52, c, 6);
  if (o.beard) ell(0, -420 - bob, 40, 34, c, 0);
  const t = o.hat || 'none';
  if (t === 'top') { box(-38, -588 - bob, 76, 96, 6, c, 6); box(-66, -500 - bob, 132, 20, 8, c, 6); }
  else if (t === 'bowler') { ell(0, -510 - bob, 50, 40, c, 6); box(-68, -500 - bob, 136, 18, 8, c, 6); }
  else if (t === 'visor') { box(-52, -496 - bob, 104, 22, 8, '#4c9a52', 5); poly([[-52, -480 - bob], [-96, -462 - bob], [-52, -466 - bob]], '#4c9a52', 5); }
  else if (t === 'cap') { box(-50, -520 - bob, 100, 44, 18, c, 6); box(-6, -490 - bob, 90, 14, 6, c, 6); }
}, 0, o.dir || 1);
const ZPAPER = (x, y, s, rot, tl, col, o = {}) => at(x, y, s, () => {
  const tsz = o.tsz || 60, bh = tl.length ? tl.length * tsz * 1.2 + 24 : 0, h = o.h || 560;
  box(-210, -h / 2, 420, h, 16, '#fff6e6', 10);
  if (tl.length) { box(-190, -h / 2 + 20, 380, bh, 10, col, 7); tl.forEach((t, i) => words(t, 0, -h / 2 + 20 + 12 + tsz * .6 + i * tsz * 1.2, tsz, '#fff6e6')); }
  const y0 = -h / 2 + bh + 60;
  if (o.draw) o.draw(y0);
  else for (let i = 0; y0 + i * 52 < h / 2 - 30; i++) limb([[-160, y0 + i * 52], [150 - ((i * 37) % 90), y0 + i * 52]], '#9aa0ac', 11);
}, rot);
const ZCAL = (x, y, s, day, mon, yr, rot = 0) => at(x, y, s, () => {
  box(-180, -200, 360, 400, 22, '#fff6e6', 11); box(-180, -200, 360, 96, 22, '#c23b3f', 11);
  words('THÁNG ' + mon, 0, -150, 60, '#fff6e6'); words(String(day), 0, yr ? -20 : 14, yr ? 170 : 200, INK);
  if (yr) words(yr, 0, 118, 86, '#c23b3f');
  for (const d of [-90, 0, 90]) box(d - 9, -224, 18, 52, 8, '#6b7280', 5);
}, rot);
const ZCLK = (x, y, s, hand, sector = 0) => at(x, y, s, () => {
  ell(0, 0, 160, 160, '#fff6e6', 12);
  if (sector > 0) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 140, -Math.PI / 2, -Math.PI / 2 + sector); ctx.closePath(); paint('#ffd24a', 0); }
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(a) * 120, Math.sin(a) * 120], [Math.cos(a) * 144, Math.sin(a) * 144]], INK, 7); }
  const a = hand - Math.PI / 2; limb([[0, 0], [Math.cos(a) * 112, Math.sin(a) * 112]], '#c23b3f', 10); limb([[0, 0], [0, -76]], INK, 13); ell(0, 0, 12, 12, INK, 0);
});
const ZCOUNTER = (x0, w, top = 1090) => {
  box(x0, top, w, 1345 - top, 14, '#8a5a36', 10); box(x0 - 24, top - 34, w + 48, 46, 12, '#a8733f', 9);
  for (let i = 1; i < 4; i++) limb([[x0 + i * w / 4, top + 34], [x0 + i * w / 4, 1318]], 'rgba(0,0,0,.2)', 6);
  box(x0 + w * .62, top - 70, 70, 36, 18, '#d9a93a', 6); ell(x0 + w * .62 + 35, top - 74, 8, 8, '#8a6a22', 4);
};
const ZDOORO = (x, y, s, ajar = 0, f = 0) => at(x, y, s, () => {
  box(-190, -560, 380, 560, 16, '#6d4226', 10);
  box(-150, -520, 300, 520, 10, '#a8663c', 8);
  box(-110, -470, 220, 200, 10, '#d8ecf2', 7); limb([[-110, -370], [110, -370]], '#6d4226', 8); limb([[0, -470], [0, -270]], '#6d4226', 8);
  for (const k of [-1, 1]) box(k * 60 - 46, -230, 92, 170, 8, 'rgba(0,0,0,.14)', 5);
  ell(110, -210, 14, 14, '#ffd24a', 5);
  if (ajar > 0) { poly([[-150, -520], [-150 + 120 * ajar, -500], [-150 + 120 * ajar, -20], [-150, 0]], '#7a4a2c', 8); }
});
const ZPHDIA = (x, y, s, p, col = '#2b4a8a') => at(x, y, s, () => {
  const part = (a, b) => clamp((p - a) / (b - a));
  const k1 = part(0, .34), k2 = part(.34, .67), k3 = part(.67, 1);
  if (k1 > 0) { at(-150, 0, k1, () => { poly([[-60, -70], [30, -34], [30, 34], [-60, 70]], '#e9dcc3', 8); limb([[30, -40], [30, 40]], col, 10); }); }
  if (k2 > 0) { const pts = [[-110, 0], [-60, -50], [-10, 40], [40, -50], [90, 40], [140, 0]]; const n = 1 + Math.floor(k2 * (pts.length - 1)); limb(pts.slice(0, Math.max(2, n)), col, 10); }
  if (k3 > 0) { at(190, 0, k3, () => { box(-30, -50, 60, 100, 14, '#e9dcc3', 8); ell(30, 0, 40, 60, '#b9a888', 8); limb([[-30, -20], [-30, 20]], col, 10); }); }
});
const ZTAG = (x, y, s, t, col, size = 56, rot = 0) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 60; box(-w / 2, -size * .8, w, size * 1.6, 16, col, 8); words(t, 0, 3, size, '#fff6e6'); }, rot); };
const ZMAG = (x, y, s, rot = 0) => at(x, y, s, () => { limb([[64, 64], [170, 170]], '#6d4226', 26); ell(0, 0, 100, 100, 'rgba(255,255,255,.35)', 12); ell(-30, -34, 20, 12, 'rgba(255,255,255,.7)', 0, -.6); }, rot);
const ZSEAL = (x, y, s) => at(x, y, s, () => { for (const d of [-1, 1]) poly([[d * 20, 40], [d * 60, 150], [d * 20, 126], [d * -8, 150]], '#c23b3f', 7); ell(0, 0, 70, 70, '#c23b3f', 9); ell(0, 0, 50, 50, '#e8786a', 5); star(0, 0, 34, '#ffe45e', 4); });
const ZCHECK = (x, y, s, col = '#1f7a43') => at(x, y, s, () => { ell(0, 0, 80, 80, '#c9f0c0', 11); limb([[-40, 4], [-10, 36], [44, -34]], col, 24); });
const ZPAUSE = (x, y, s) => at(x, y, s, () => { ell(0, 0, 80, 80, '#ffe45e', 11); box(-34, -38, 24, 76, 6, INK, 0); box(10, -38, 24, 76, 6, INK, 0); });
const ZSTAMP = (x, y, s, rot = 0) => at(x, y, s, () => { box(-60, -40, 120, 70, 10, '#c23b3f', 8); box(-28, -150, 56, 120, 20, '#8a5a36', 8); box(-80, 10, 160, 30, 8, '#7a2a30', 7); }, rot);
const ZNOTE = (x, y, s, rot, lines, col = '#fff6e6') => at(x, y, s, () => { box(-230, -150, 460, 300, 12, col, 9); for (let i = 0; i < 4; i++) limb([[-180, -90 + i * 56], [160 - (i % 2) * 60, -90 + i * 56]], '#9aa0ac', 10); }, rot);
const ZBUILD = (x, y, s) => at(x, y, s, () => {
  box(-260, -360, 520, 360, 10, '#c9a97a', 10); box(-290, -400, 580, 56, 10, '#8a5a36', 9); poly([[-250, -400], [0, -540], [250, -400]], '#8a5a36', 9);
  for (const dx of [-170, 170]) for (const dy of [-300, -180]) box(dx - 38, dy, 76, 80, 6, '#d8ecf2', 6);
  box(-60, -180, 120, 180, 8, '#6d4226', 8); ell(34, -90, 8, 8, '#ffd24a', 3);
});
const ZPAGE = (x, y, s, rows, f, a, bad = -1) => at(x, y, s, () => {
  box(-300, -420, 600, 840, 18, '#fff6e6', 11); box(-300, -420, 600, 96, 18, '#6b7a99', 11); words('WIKIPEDIA', 0, -372, 60, '#fff6e6');
  for (let i = 0; i < rows; i++) { const q = prog(f, a + i * 5, a + 14 + i * 5), yy = -290 + i * 96; ell(-250, yy, 14, 14, '#c23b3f', 4); limb([[-200, yy], [-200 + (i % 3 === 1 ? 330 : 440) * q, yy]], '#8a909c', 22); }
});
const ZFORK = (f, a) => { const p = prog(f, a, a + 50); limb([[-100, 1150], [540, 1000 + 0]], '#8a909c', 16); };
const ZPOLE = (x, base, h) => { limb([[x, base], [x, base - h]], '#6d4226', 26); limb([[x - 70, base - h + 40], [x + 70, base - h + 40]], '#6d4226', 20); };
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => star(0, 0, 26 * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4));

// ---------- cảnh ----------
// 1. móc: hai người gõ cửa văn phòng sáng chế
V(0, f => {
  ZWALL('#cfbf9a', '#7b5b3d');
  ZDOORO(540, 1330, 1.55, 0, f);
  const kn = [14, 38, 62], sh = kn.some(k => f >= k && f < k + 5) ? 1 : 0;
  const swing = (side) => { const t = kn.map(k => f - k).find(d => d >= 0 && d < 12); const q = t === undefined ? 0 : Math.sin(t / 12 * Math.PI); return q; };
  const q = swing(), qo = swing();
  ZSIL(210, 1330, 1.0, { hat: 'bowler', beard: true, hand: [150 + q * 30, -330 + q * 10], f });
  ZSIL(870, 1330, 1.0, { hat: 'top', scarf: '#d9a93a', dir: -1, hand: [150 + q * 30, -330 + q * 10], f });
  if (sh) for (const k of [-1, 1]) { limb([[540 + k * 70, 780], [540 + k * 120, 760]], '#ffe45e', 8); limb([[540 + k * 70, 830], [540 + k * 130, 830]], '#ffe45e', 8); }
  const sg = pop(f, 6); at(540, 205, sg, () => { box(-330, -55, 660, 110, 22, '#fff6e6', 9); words('VĂN PHÒNG SÁNG CHẾ', 0, 4, 54, INK); });
  const s = 1 + .03 * Math.sin(f * .3);
  big('CÙNG MỘT NGÀY', 540, 400, s, 102, '#fff6e6', -.02);
  big('HAI NGƯỜI GÕ CỬA', 540, 530, pop(f, 28), 84, '#ffe45e', .015);
  const d = pop(f, 83); if (d > 0) { at(540, 760, d, () => { ell(0, 0, 250, 150, '#fff6e6', 9); }); ZPHDIA(540, 760, .8 * d, prog(f, 86, 112)); }
});
// 2. mười bốn tháng Hai năm 1876
V(128, f => {
  ZWALL('#d8c8a4', '#7b5b3d'); ZWINDOW(180, 560, 1.1, f);
  ZCAL(540, 860, 2.2 * pop(f, 130, 12), 14, 2, f >= 160 ? '1876' : null, Math.sin(f * .05) * .02);
  if (f >= 160) { const q = pop(f, 160); for (let i = 0; i < 6; i++) ZSPARK(150 + i * 156, 1260 + (i % 2) * 40, q, f, i); }
});
// 3. cuộc chạy đua, ai tới trước
V(216, f => {
  ZSKYB(f);
  ZBUILD(850, 1260, 1.0);
  const g = prog(f, 216, 330);
  box(120, 1250, 12, 20, 0, INK, 0); limb([[740, 1180], [740, 1325]], '#e8e8e8', 10);
  ZSIL(lerp(100, 480, easeOut(g)), 1330, 1.0, { hat: 'bowler', beard: true, walk: f * .5, hand: [90, -210], f });
  ZSIL(lerp(-30, 290, easeOut(g * .95)), 1330, .9, { hat: 'top', scarf: '#d9a93a', walk: f * .5 + 1, hand: [90, -210], f });
  const q = pop(f, 250); at(830, 650, q, () => { words('?', 0, 0, 270, '#ffe45e', 22); });
  G(540, 410, K(f, 216, 6), 'AI TỚI TRƯỚC?', '#fff6e6', 70);
});
// 4. dựa vào trang Wikipedia
V(330, f => {
  ZWALL('#cfd6e0', '#9aa3b4');
  ZPAGE(540, 900, 1.0, 7, f, 336);
  const m = pop(f, 360); ZMAG(300 + Math.sin(f * .06) * 40, 900 + Math.cos(f * .05) * 70, 1.0 * m);
  ZSRC(f, 330, 418, 'Nguồn: Wikipedia');
});
// 5. có thể có nghiên cứu gốc; chỉ nêu mốc rõ ràng
V(418, f => {
  ZWALL('#cfd6e0', '#9aa3b4');
  ZPAGE(540, 920, 1.0, 6, f, 420);
  const n = pop(f, 450); at(650, 1230, n, () => { box(-240, -100, 480, 200, 12, '#ffe45e', 9); words('CÓ THỂ CÓ', 0, -34, 56, INK); words('NGHIÊN CỨU GỐC', 0, 34, 56, INK); }, .06);
  for (let i = 0; i < 6; i++) if (f > 500 + i * 6) ZCHECK(800, 630 + i * 96, .42 * pop(f, 500 + i * 6));
  G(540, 410, K(f, 496, 4), 'CHỈ NÊU MỐC RÕ RÀNG', '#c9f0c0', 58);
  ZSRC(f, 418, 571, 'Nguồn: Wikipedia');
});
// 6. Bell và Gray
V(571, f => {
  ZWALL('#c9b793', '#6d5236');
  for (const x of [200, 540, 880]) { box(x - 120, 700, 240, 400, 8, '#8a5a36', 8); for (let i = 0; i < 4; i++) box(x - 100, 720 + i * 92, 200, 70, 6, '#b9894e', 5); }
  ZSIL(270, 1330, 1.15, { hat: 'bowler', beard: true, hand: [100, -230], f });
  ZSIL(810, 1330, 1.15, { hat: 'top', scarf: '#d9a93a', dir: -1, hand: [100, -230], f });
  ZTAG(270, 620, pop(f, 630), 'BELL', '#3f74b5', 76); ZTAG(810, 620, pop(f, 660), 'GRAY', '#c23b3f', 76);
});
// 7. nhiều tín hiệu trên một dây điện báo
V(684, f => {
  ZSKYB(f, '#9ec9e0', '#f2e8cc', '#b9a888');
  const pole = [120, 540, 960]; pole.forEach(x => ZPOLE(x, 1250, 560));
  const wy = x => 750 + Math.sin(x / 1080 * Math.PI) * 60;
  for (const o of [0, 30, 60]) { ctx.beginPath(); for (let x = -40; x <= 1120; x += 40) ctx.lineTo(x, wy(x) + o); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  const cols = ['#ffd24a', '#6fb0d8', '#e8786a', '#9bc455', '#fff6e6'];
  for (let i = 0; i < 12; i++) { const x = ((f * (6 + (i % 4) * 2) + i * 130) % 1200) - 60, lane = i % 3; ell(x, wy(x) + lane * 30, 14, 14, cols[i % 5], 5); }
  ZSIL(250, 1330, .8, { hat: 'bowler', beard: true, hand: [90, -230], f }); ZSIL(830, 1330, .8, { hat: 'top', scarf: '#d9a93a', dir: -1, hand: [90, -230], f });
  G(540, 410, K(f, 684, 6), 'NHIỀU TÍN HIỆU, MỘT DÂY', '#fff6e6', 54);
});
// 8. mười một tháng Hai: Gray vẽ sơ đồ
V(806, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZCAL(860, 570, .9 * pop(f, 810), 11, 2, null, -.04);
  box(60, 1070, 880, 60, 14, '#8a5a36', 10); box(100, 1130, 800, 210, 10, '#6d4226', 10);
  at(470, 1050, 1, () => { box(-290, -300, 580, 340, 14, '#fff6e6', 10); limb([[0, -300], [0, 40]], '#c9b9a0', 5); });
  ZPHDIA(470, 880, 1.2, prog(f, 840, 905));
  ZSIL(890, 1330, 1.0, { hat: 'top', scarf: '#d9a93a', dir: -1, hand: [250 + Math.sin(f * .4) * 14, -180], f });
  G(500, 290, K(f, 806, 6), 'GRAY VẼ SƠ ĐỒ', '#fff6e6', 70);
});
// 9. ba ngày sau: luật sư của Gray nộp giấy
V(929, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZCAL(610, 710, .95, f < 950 ? 11 : 14, 2, null, -.03);
  ZSIL(850, 1260, .85, { hat: 'visor', col: '#4a5568', f }); ZCOUNTER(560, 520);
  const g = prog(f, 929, 1040), px = lerp(100, 360, easeOut(g));
  const hand = [100, -230]; const pp = prog(f, 1050, 1078);
  ZSIL(px, 1330, 1.0, { hat: 'top', scarf: '#d9a93a', walk: g < 1 ? f * .45 : null, hand, f });
  ZPAPER(lerp(px + 100, 780, easeOut(pp)), lerp(1040, 1010, easeOut(pp)), .42, lerp(-.1, .05, pp), [], '#3f74b5', { h: 520 });
  G(540, 410, K(f, 929, 6), 'BA NGÀY SAU', '#fff6e6', 76);
});
// 10. cùng ngày: luật sư của Bell nộp đơn
V(1091, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  if (f < 1191) ZCAL(610, 710, .95, 14, 2, null, -.03);
  ZSIL(850, 1260, .85, { hat: 'visor', col: '#4a5568', f }); ZCOUNTER(560, 520);
  ZPAPER(740, 1020, .42, .05, [], '#3f74b5', { h: 520 });
  const g = prog(f, 1091, 1150), px = lerp(60, 330, easeOut(g)), pp = prog(f, 1150, 1170);
  ZSIL(px, 1330, 1.0, { hat: 'bowler', beard: true, walk: g < 1 ? f * .45 : null, hand: [100, -230], f });
  ZPAPER(lerp(px + 100, 830, easeOut(pp)), lerp(1040, 1000, easeOut(pp)), .42, lerp(-.1, -.04, pp), [], '#c23b3f', { h: 520 });
  const t = f >= 1191;
  G(540, 410, K(f, 1091, 6), t ? 'CÓ CẢ TIẾNG NÓI' : 'CŨNG NGÀY HÔM ĐÓ', '#fff6e6', 66);
  if (t) { const q = pop(f, 1195); for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = q * (1 - i * .25); ctx.beginPath(); ctx.arc(660, 700, 50 + i * 38 + (f % 20), -.9, .9); ctx.lineWidth = 12; ctx.strokeStyle = '#ffe45e'; ctx.stroke(); ctx.restore(); } ZPHDIA(520, 700, 1.0 * q, 1); }
});
// 11. hai tờ giấy, một ngày, một văn phòng
V(1252, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const rows = [[1252, 520, 'HAI TỜ GIẤY'], [1270, 850, 'MỘT NGÀY'], [1287, 1180, 'MỘT VĂN PHÒNG']];
  rows.forEach(([a, y, t], i) => {
    const s = pop(f, a); if (s <= 0) return;
    at(250, y, s, () => { box(-190, -150, 380, 300, 26, '#fff6e6', 10); });
    if (i === 0) { ZPAPER(190, y, .42 * s, -.12, [], '#3f74b5', { h: 520 }); ZPAPER(310, y, .42 * s, .1, [], '#c23b3f', { h: 520 }); }
    if (i === 1) ZCAL(250, y, .62 * s, 14, 2, null);
    if (i === 2) ZBUILD(250, y + 95, .34 * s);
    G(690, y, s, t, '#ffe45e', 56);
  });
});
// 12. chi tiết nhiều người bỏ qua
V(1321, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZPAPER(330, 900, 1.0, -.07, [], '#3f74b5'); ZPAPER(760, 900, 1.0, .06, [], '#c23b3f');
  const m = prog(f, 1321, 1388); ZMAG(lerp(240, 800, easeOut(m)), 780 + Math.sin(f * .2) * 20, 1.2);
  G(540, 410, K(f, 1321, 4), 'CHI TIẾT BỊ BỎ QUA', '#fff6e6', 58);
});
// 13. tờ của Gray không phải đơn xin sáng chế
V(1388, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZPAPER(540, 900, 1.45, -.03, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56 });
  const x = pop(f, 1415, 8); if (x > 0) at(540, 1090, x, () => { limb([[-160, -160], [160, 160]], '#e8484c', 40); limb([[160, -160], [-160, 160]], '#e8484c', 40); });
  G(540, 410, K(f, 1388, 6), 'TỜ CỦA GRAY', '#fff6e6', 72);
});
// 14. caveat = giữ chỗ
V(1476, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZPAPER(250, 930, 1.0, -.05, ['CAVEAT'], '#3f74b5');
  const e = pop(f, 1510); words('=', 540, 930, 150 * e, '#fff6e6', 18);
  at(830, 930, pop(f, 1530), () => {
    limb([[0, -250], [0, -330]], '#6d4226', 8); ell(0, -80, 110, 130, '#ffe45e', 10); box(-50, 40, 100, 70, 10, '#b9a888', 8); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; limb([[Math.cos(a) * 140, -80 + Math.sin(a) * 160], [Math.cos(a) * 190, -80 + Math.sin(a) * 215]], '#ffe45e', 8); }
    ZTAG(0, 210, 1, 'GIỮ CHỖ', '#c23b3f', 60, -.05);
  });
  G(540, 410, K(f, 1476, 6), f < 1540 ? 'CAVEAT' : 'CAVEAT = GIỮ CHỖ', '#fff6e6', 72);
});
// 15. tờ của Bell là đơn xin sáng chế thật
V(1592, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZPAPER(540, 900, 1.45, .03, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56 });
  ZCHECK(870, 640, 1.0 * pop(f, 1620), '#1f7a43');
  G(540, 410, K(f, 1592, 6), 'TỜ CỦA BELL', '#fff6e6', 72);
});
// 16. mười chín tháng Hai: hoãn đơn của Bell ba tháng
V(1665, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZCAL(200, 900, .95 * pop(f, 1668), 19, 2, null, -.03);
  const s = pop(f, 1700);
  at(690, 940, s, () => { box(-290, 120, 580, 40, 10, '#8a5a36', 9); ZPAPER(-90, -150, .9, -.04, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56 }); ZPAUSE(190, 40, 1.2); ZTAG(120, 220, 1, '3 THÁNG', '#3f74b5', 60); });
  if (f >= 1757) { const q = pop(f, 1760); for (let i = 0; i < 4; i++) ZPAPER(330 + i * 60, 1190 - i * 8 + (1 - q) * 120, .32 * q, (i - 1.5) * .06, [], '#3f74b5', { h: 480 }); }
  G(540, 410, K(f, 1665, 6), 'HOÃN ĐƠN CỦA BELL', '#fff6e6', 62);
});
// 17. một quan chức hủy việc hoãn
V(1822, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  const down = prog(f, 1850, 1866), hy = lerp(-420, -250, easeOut(down));
  ZSIL(830, 1330, 1.05, { hat: 'visor', col: '#4a5568', dir: -1, hand: [-60 * 0 + 100, hy], item: () => ZSTAMP(0, 0, .7), f });
  at(330, 940, 1, () => { ZPAPER(0, 0, 1.2, -.04, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56 }); ZPAUSE(130, 200, 1.1); });
  const h = pop(f, 1866); if (h > 0) at(330, 1040, h, () => { box(-200, -70, 400, 140, 14, null, 14); ctx.save(); ctx.lineWidth = 18; ctx.strokeStyle = '#e8484c'; ctx.strokeRect(-190, -62, 380, 124); ctx.restore(); words('HỦY', 0, 4, 100, '#e8484c'); }, -.12);
  G(540, 410, K(f, 1822, 6), 'HỦY VIỆC HOÃN', '#fff6e6', 70);
});
// 18. khoảng hai giờ
V(1902, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  const sw = prog(f, 1950, 1993);
  ZCLK(540, 800, 1.5, sw * Math.PI / 3, Math.PI / 3 * sw);
  at(880, 560, pop(f, 1985), () => words('?', 0, 0, 260, '#ffe45e', 22));
  ZPAPER(300, 1160, .8, -.05, ['BELL'], '#3f74b5', { h: 300, tsz: 64 }); ZPAPER(780, 1160, .8, .05, ['GRAY'], '#c23b3f', { h: 300, tsz: 64 });
  limb([[430, 1160], [650, 1160]], '#fff6e6', 18); poly([[650, 1120], [700, 1160], [650, 1200]], '#fff6e6', 6);
  G(540, 410, K(f, 1902, 6), 'KHOẢNG 2 GIỜ?', '#fff6e6', 72);
});
// 19. còn bị tranh cãi
V(2012, f => {
  ZWALL('#cfd6e0', '#9aa3b4');
  ZPAGE(540, 900, 1.0, 6, f, 2020);
  const s = pop(f, 2060, 10); if (s > 0) at(540, 900, s, () => { ctx.save(); ctx.lineWidth = 18; ctx.strokeStyle = '#e8484c'; ctx.strokeRect(-420, -80, 840, 160); ctx.restore(); box(-420, -80, 840, 160, 0, 'rgba(255,246,230,.8)', 0); words('CÒN TRANH CÃI', 0, 4, 106, '#e8484c'); }, -.1);
  ZSRC(f, 2012, 2111, 'Nguồn: Wikipedia');
});
// 20. bảy tháng Ba: cấp bằng
V(2111, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZCAL(240, 860, 1.0 * pop(f, 2113), 7, 3, null, -.03);
  at(730, 880, pop(f, 2120), () => { box(-280, -330, 560, 660, 16, '#f5e9c8', 11); box(-240, -290, 480, 120, 10, '#3f74b5', 8); words('BẰNG', 0, -250, 60, '#fff6e6'); words('SÁNG CHẾ', 0, -200, 50, '#fff6e6'); for (let i = 0; i < 4; i++) limb([[-200, -110 + i * 56], [190 - (i % 2) * 70, -110 + i * 56]], '#9aa0ac', 10); }, .03);
  ZSEAL(740, 1060, 1.3 * pop(f, 2140));
  G(540, 410, K(f, 2111, 6), 'BELL ĐƯỢC CẤP BẰNG', '#fff6e6', 58);
});
// 21. mười tháng Ba: câu nói nổi tiếng
V(2188, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZCAL(210, 540, .95 * pop(f, 2190), 10, 3, null, -.03);
  const w = prog(f, 2230, 2300);
  const nb = (x) => ZPAPER(x, 1020, .55, 0, [], '#3f74b5', { h: 420, draw: y0 => { for (let i = 0; i < 4; i++) limb([[-160, -150 + i * 56], [-160 + 300 * clamp(w * 4 - i), -150 + i * 56]], '#2b4a8a', 12); } });
  ZSIL(330, 1330, 1.0, { hat: 'bowler', beard: true, hand: [110, -300], f }); ZSIL(790, 1330, 1.0, { hat: 'cap', dir: -1, hand: [110, -300], f });
  nb(440); nb(680);
  const b = pop(f, 2303); if (b > 0) at(700, 530, b, () => { box(-280, -100, 560, 200, 40, '#fff6e6', 9); words('Watson, lại đây,', 0, -34, 58, INK); words('tôi muốn gặp anh', 0, 36, 58, INK); poly([[-20, 100], [20, 100], [-60, 170]], '#fff6e6', 8); });
});
// 22. cáo buộc, bác bỏ, không kết luận
V(2374, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  const t = Math.sin(f * .07) * .1 * (f < 2490 ? 1 : Math.max(0, 1 - (f - 2490) / 20));
  box(500, 700, 80, 550, 16, '#8a5a36', 9); box(380, 1230, 320, 50, 16, '#6d4226', 9);
  const L = 300, lx = 540 - Math.cos(t) * L, ly = 760 - Math.sin(t) * L, rx = 540 + Math.cos(t) * L, ry = 760 + Math.sin(t) * L;
  limb([[lx, ly], [rx, ry]], '#6d4226', 22); ell(540, 760, 28, 28, '#ffd24a', 8);
  const pan = (x, y, lab, col, a) => { limb([[x, y], [x - 110, y + 280]], INK, 5); limb([[x, y], [x + 110, y + 280]], INK, 5); ell(x, y + 292, 150, 34, '#b9a888', 9); const q = pop(f, a); ZTAG(x, y + 200 - 20, q, lab, col, 52); };
  pan(lx, ly, 'CÁO BUỘC', '#c23b3f', 2431); pan(rx, ry, 'BÁC BỎ', '#3f74b5', 2460);
  const k = pop(f, 2490); if (k > 0) at(540, 600, k, () => words('?', 0, 0, 190, '#ffe45e', 18));
  G(540, 410, K(f, 2490, 4), 'KHÔNG KẾT LUẬN', '#fff6e6', 72);
});
// 23. chi tiết nhỏ này
V(2533, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZPAPER(300, 920, 1.0, -.05, ['CAVEAT'], '#3f74b5'); ZPAPER(780, 920, 1.0, .05, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56 });
  const pu = 1 + .06 * Math.sin(f * .25);
  at(300, 750, pu, () => { ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#ffe45e'; ctx.beginPath(); ctx.ellipse(0, 0, 230, 90, -.05, 0, TAU); ctx.stroke(); ctx.restore(); });
  const m = prog(f, 2533, 2604); ZMAG(lerp(200, 560, easeOut(m)), 700 + Math.sin(f * .2) * 12, 1.0);
  G(540, 410, K(f, 2533, 6), 'CHI TIẾT NHỎ NÀY', '#fff6e6', 66);
});
// 24. cùng một ngày: giữ chỗ vs đơn xin sáng chế
V(2604, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZSIL(250, 1330, .8, { hat: 'top', scarf: '#d9a93a', hand: [100, -300], f }); ZSIL(830, 1330, .8, { hat: 'bowler', beard: true, dir: -1, hand: [100, -300], f });
  ZPAPER(250, 690, .8 * pop(f, 2606), -.05, ['GIỮ CHỖ'], '#3f74b5', { h: 420 });
  ZPAPER(830, 690, .8 * pop(f, 2650), .05, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56, h: 520 });
  ZCAL(540, 1100, .9 * pop(f, 2704), 14, 2, null, 0);
  G(540, 410, K(f, 2604, 6), 'CÙNG MỘT NGÀY', '#fff6e6', 76);
});
// 25. một tờ giấy đổi cả lịch sử
V(2745, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  const p = prog(f, 2750, 2800), q = prog(f, 2788, 2836);
  limb([[-40, 1060], [lerp(-40, 540, p), lerp(1060, 860, p)]], '#8a909c', 22);
  if (q > 0) { limb([[540, 860], [lerp(540, 1120, q), lerp(860, 520, q * q)]], '#d9a93a', 36); ctx.save(); ctx.setLineDash([26, 22]); ctx.lineWidth = 8; ctx.strokeStyle = '#8a909c'; ctx.beginPath(); ctx.moveTo(540, 860); ctx.lineTo(lerp(540, 1120, q), lerp(860, 1010, q)); ctx.stroke(); ctx.restore(); }
  for (let i = 0; i < 6; i++) { const x = 60 + i * 80; if (x < 480 && prog(f, 2750, 2800) > x / 540) ell(x, lerp(1060, 860, x / 540), 16, 16, '#b9a888', 6); }
  ZPAPER(540, 860, .75 * pop(f, 2752), Math.sin(f * .08) * .05, [], '#3f74b5', { h: 480 });
  for (let i = 0; i < 5; i++) if (q > .3) ZSPARK(600 + i * 110, 700 - i * 40 + Math.sin(f * .2 + i) * 14, 1.0, f, i);
  G(540, 410, K(f, 2788, 4), 'ĐỔI CẢ LỊCH SỬ', '#ffe45e', 72);
});
// 26. bạn đứng ở quầy, đóng dấu tờ nào trước
V(2836, f => {
  ZWALL('#d8c8a4', '#7b5b3d');
  ZPAPER(250, 860, .72, -.05, ['GIỮ CHỖ'], '#3f74b5', { h: 420 }); ZPAPER(830, 860, .72, .05, ['ĐƠN', 'SÁNG CHẾ'], '#c23b3f', { tsz: 56, h: 520 });
  TI(540, 1300, 1.0, { expr: 'smug', arms: 'think', f });
  ZCOUNTER(60, 960);
  const sx = 540 + Math.sin(f * .09) * 280; ZSTAMP(sx, 640 + Math.abs(Math.sin(f * .18)) * 20, 1.0, Math.sin(f * .09) * .12);
  for (const x of [250, 830]) at(x, 560, pop(f, 2870), () => words('?', 0, 0, 150, '#ffe45e', 16));
  G(540, 410, K(f, 2836, 6), 'ĐÓNG DẤU TỜ NÀO?', '#fff6e6', 66);
});

const SHOTSX = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTALX; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTSX, [128, 330, 571, 1252, 1822, 2374, 2836]);
