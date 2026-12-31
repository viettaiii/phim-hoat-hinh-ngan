const TOTAL = 2915;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 138); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSKY = (f, a = '#8fd0f0', b = '#e8f4d8', gr = '#b9d98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 560, 1], [760, 700, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1300, 1700, 900, 0, gr, 8); };
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = o.bob ? Math.sin(f * .12 + o.bob) * 5 : 0; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, o.hair || '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); if (o.sad) limb([[-16, -196 + bob], [0, -206 + bob], [16, -196 + bob]], INK, 5); else limb([[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); });
const ZSIL = (x, y, s, f = 0) => at(x, y, s, () => { const c = '#3d4658'; box(-60, -190, 120, 190, 44, c, 9); ell(0, -250 + Math.sin(f * .1) * 3, 62, 62, c, 9); });
const ZHEAD = (x, y, s, col = '#2f2430') => at(x, y, s, () => { ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, SKIN, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4); });
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZCLOUD = (x, y, s, col = '#fff6e6') => at(x, y, s, () => { const L = [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]; for (const [dx, dy, r] of L) ell(dx, dy, r, r * .8, col, 8); for (const [dx, dy, r] of L) ell(dx, dy, r - 6, r * .8 - 6, col, 0); });
const ZARC = (f, a, b, x0, y0, x1, y1, h) => { const p = prog(f, a, b); return [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, p]; };
const ZTROPHY = (x, y, s, rot = 0) => at(x, y, s, () => { box(-70, 70, 140, 44, 10, '#a8663c', 9); box(-22, 16, 44, 62, 6, '#ffd24a', 9); for (const d of [-1, 1]) ell(d * 98, -52, 30, 40, null, 9); poly([[-92, -120], [92, -120], [72, -8], [34, 22], [-34, 22], [-72, -8]], '#ffd24a', 9); star(0, -52, 34, '#fff1a6', 5); }, rot);
// thanh số 0-100
const ZX = n => 100 + n * 8.8;
const ZLINE = (y, p = 1, lab = true) => { box(ZX(0) - 18, y - 18, (ZX(100) - ZX(0) + 36) * p, 36, 18, '#fff6e6', 9); for (const n of [0, 100]) { limb([[ZX(n), y - 36], [ZX(n), y + 36]], INK, 10); if (lab) words(String(n), ZX(n), y + 100, 70, INK); } };
const ZMARK = (x, y, s, label, col = '#e8484c', size = 66) => { if (s > 0) at(x, y, s, () => { poly([[0, 0], [-34, -58], [34, -58]], col, 8); box(-96, -176, 192, 112, 22, '#fff6e6', 9); words(label, 0, -118, size, INK); }); };
const ZBALL = (x, y, s, t = '?') => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffe45e', 8); words(t, 0, 3, 56, INK); });
const ZSTEPN = [50, 33, 22, 15, 10, 7];
const ZSX = i => 30 + i * 160, ZSY = i => 700 + i * 100;
const ZSTAIR = (f, T) => { for (let i = 0; i < 6; i++) { const p = pop(f, T[i], 8); if (p > 0) { at(ZSX(i), 1300, 1, () => { box(0, ZSY(i) - 1300, 170, 1300 - ZSY(i) + 40, 10, i % 2 ? '#b8803a' : '#c9904a', 9); box(0, ZSY(i) - 1300, 170, 24, 10, '#e0b070', 0); }); big(String(ZSTEPN[i]), ZSX(i) + 52, ZSY(i) - 50, p, 74, '#ffe45e'); } } };
const ZMAG = (x, y, s, rot, f) => at(x, y, s, () => { box(-260, -360, 520, 720, 16, '#e8484c', 11); box(-260, -360, 520, 130, 16, '#fff6e6', 11); words('TRÒ CHƠI', 0, -295, 78, INK); words('1981', 0, 20, 220, '#fff6e6', 40); box(-240, 250, 150, 70, 14, '#ffe45e', 8); words('PHÁP', -165, 286, 52, INK); }, rot);
const ZCARD = (x, y, s, t, col = '#fff6e6', size = 220) => { if (s > 0) at(x, y, s, () => { box(-150, -190, 300, 380, 30, col, 11); words(t, 0, 6, size, INK); }); };

// 1. câu móc: thông minh quá thì thua
V(0, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const fall = prog(f, 74, 100), land = pop(f, 100, 8);
  ZTROPHY(540, 980 + fall * fall * 250 - Math.sin(f * .12) * 8 * (1 - fall), 1.6, fall * 1.0);
  if (f >= 74) cross(f, 84, 540, 1040, 150);
  const lose = f >= 74;
  TI(250, 1330, .9, { expr: lose ? 'shock' : 'smug', arms: lose ? 'flail' : 'think', f });
  NA(850, 1330, .8, { expr: lose ? 'shock' : 'happy', arms: lose ? 'cheek' : 'clap', f });
  big('THÔNG MINH', 540, 400, K(f, -9), 150, '#ffe45e', -.02);
  if (!lose) big('MỘT CHÚT', 540, 590, K(f, -4), 120, '#fff6e6', .02); else big('QUÁ = THUA', 540, 590, K(f, 74, 2), 150, '#e8484c', .02);
});
// 2. luật chơi đơn giản
V(127, f => {
  ZROOM('#dfeaf2', '#9fb4c4', 1300);
  paper(700, 880, pop(f, 129) * 1.1, 'LUẬT CHƠI', f, 135, .06);
  TI(220, 1330, .9, { expr: 'happy', arms: 'point', f });
  G(540, 420, K(f, 127, 4), 'ĐƠN GIẢN', '#ffe45e', 84);
});
// 3. mỗi người chọn một số từ 0 đến 100
V(173, f => {
  ZROOM('#e8f0d8', '#b9c98a', 1300);
  ZLINE(1080, prog(f, 175, 200));
  const xs = [150, 290, 440, 620, 790, 930], cs = ['#e8484c', '#3f74b5', '#4c9a72', '#f6b04a', '#7d6bb0', '#e8838c'];
  xs.forEach((x, i) => { const p = pop(f, 186 + i * 7); if (p > 0) { ZPAWN(x, 1010, .75 * p, cs[i], f, { bob: i }); ZBUB(x, 740, 130, ['?'], '#fff6e6', pop(f, 200 + i * 6) , 70); } });
  G(540, 420, K(f, 175, 4), 'CHỌN MỘT SỐ', '#ffe45e', 80);
});
// 4. lấy trung bình
V(252, f => {
  ZROOM('#f3e3f0', '#c9a8c4', 1300);
  ZLINE(820, 1);
  for (let i = 0; i < 6; i++) { const [bx, by, p] = ZARC(f, 258 + i * 5, 288 + i * 5, [150, 290, 420, 640, 800, 930][i], 560, 540, 730, 160); if (p < 1) ZBALL(bx, by, .8 + .2 * Math.sin(i)); }
  ZMARK(540, 780, pop(f, 292), '?', '#e8484c');
  G(540, 420, K(f, 252, 4), 'TRUNG BÌNH', '#ffe45e', 90);
  TI(200, 1330, .65, { expr: 'think', arms: 'think', f });
});
// 5. gần hai phần ba nhất thì thắng
V(316, f => {
  ZROOM('#fbeede', '#d4b894', 1300);
  const R = [320, 250, 180, 110, 50]; at(540, 940, pop(f, 318, 8), () => { R.forEach((r, i) => ell(0, 0, r, r, i % 2 ? '#fff6e6' : '#e8484c', 9)); });
  const hits = [[690, 800, 330], [390, 1050, 352], [548, 930, 372]];
  hits.forEach(([hx, hy, a], i) => { const p = prog(f, a, a + 8); if (p > 0) { limb([[hx + 220 * (1 - p), hy - 220 * (1 - p)], [hx + 20, hy - 20]], '#a8663c', 12); poly([[hx + 16, hy - 16], [hx + 56, hy - 28], [hx + 28, hy - 56]], '#e8484c', 5); } });
  const w = pop(f, 384, 8); if (w > 0) at(548, 790, w, () => { poly([[-60, 40], [-60, -30], [-30, 0], [0, -50], [30, 0], [60, -30], [60, 40]], '#ffd24a', 8); });
  sign(540, 430, K(f, 316, 4), ['HAI PHẦN BA', 'CỦA TRUNG BÌNH'], 66);
  TI(220, 1330, .85, { expr: f > 384 ? 'happy' : 'smug', arms: f > 384 ? 'up' : 'point', f });
  NA(880, 1330, .8, { expr: f > 384 ? 'sad' : 'flat', arms: 'shrug', f });
});
// 6. theo Wikipedia: tên trò chơi
V(408, f => {
  ZROOM('#e6e4f2', '#b4aed0', 1300);
  at(600, 900 + Math.sin(f * .06) * 8, pop(f, 410) * 1.0, () => { box(-300, -330, 600, 660, 22, '#3f74b5', 11); box(-300, -330, 64, 660, 22, '#2f5a92', 11); words('ĐOÁN', 28, -190, 100, '#fff6e6'); words('HAI PHẦN BA', 28, -60, 62, '#ffe45e'); words('CỦA TRUNG BÌNH', 28, 50, 52, '#fff6e6'); box(-120, 150, 300, 60, 14, '#fff6e6', 7); });
  ZSRC(f, 408, 523, 'Nguồn: Wikipedia');
  TI(90, 1330, .85, { expr: 'happy', arms: 'point', f });
  NA(1000, 1330, .7, { expr: 'happy', arms: 'clap', f });
});
// 7. giờ bạn thử chơi nhé
V(523, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  TI(540, 1330, 1.0, { expr: 'wink', arms: 'point', f });
  big('THỬ ĐI!', 540, 420, K(f, 523, 2), 190, '#ffe45e', -.03);
  at(860, 800, 1, () => words('?', 0, 0, 240, '#fff6e6', 22));
});
// 8. trung bình khoảng 50
V(568, f => {
  ZSKY(f);
  ZLINE(820, 1);
  const xs = [120, 250, 360, 480, 600, 730, 850, 960];
  xs.forEach((x, i) => { const p = pop(f, 572 + i * 4); if (p > 0) { ZPAWN(x, 760, .6 * p, ['#e8484c', '#3f74b5', '#4c9a52', '#f6b04a', '#7d6bb0', '#e8838c', '#4c9a52', '#3f74b5'][i], f, { bob: i }); at(x, 540 + (i % 2) * 30, p, () => words('?', 0, 0, 90, '#fff6e6', 14)); } });
  ZMARK(ZX(50), 780, pop(f, 618), '50', '#e8484c', 80);
  G(540, 420, K(f, 568, 4), 'CHỌN BỪA', '#ffe45e', 90);
  TI(200, 1330, .65, { expr: 'think', arms: 'think', f });
});
// 9. hai phần ba của 50 = 33
V(665, f => {
  ZROOM('#fbeede', '#d4b894', 1300);
  ZLINE(820, 1);
  ZMARK(ZX(50), 780, 1, '50', '#8a909c', 80);
  const [bx, by, p] = ZARC(f, 690, 722, ZX(50), 640, ZX(33), 640, 120);
  if (p < 1) ZBALL(bx, by, 1.2, '⅔'); else ZMARK(ZX(33), 780, pop(f, 722), '33', '#e8484c', 80);
  G(540, 420, K(f, 665, 4), 'HAI PHẦN BA', '#ffe45e', 90);
  TI(960, 1330, .65, { expr: 'smug', arms: 'cheek', f });
});
// 10. mọi người cũng nghĩ như bạn: chọn 33
V(744, f => {
  ZROOM('#e4e8f6', '#aab4d4', 1300);
  const row = [[200, 920], [540, 920], [880, 920], [370, 1290], [710, 1290]];
  row.forEach(([x, y], i) => { const p = pop(f, 750 + i * 8); if (p > 0) { ZPAWN(x, y, .75 * p, ['#e8484c', '#3f74b5', '#4c9a52', '#f6b04a', '#7d6bb0'][i], f, { bob: i }); ZBUB(x, y - 290, 170, ['33'], '#fff6e6', pop(f, 800 + i * 6), 64); } });
  G(540, 400, K(f, 744, 4), 'ĐÁM ĐÔNG', '#ffe45e', 80);
});
// 11. cầu thang: 50, 33, 22
V(846, f => {
  ZROOM('#f2e8d8', '#c4a77c', 1300);
  ZSTAIR(f, [846, 850, 893, 5000, 5000, 5000]);
  const p = prog(f, 866, 893), x = lerp(ZSX(1) + 125, ZSX(2) + 125, p), y = lerp(ZSY(1), ZSY(2), p);
  TI(f < 866 ? ZSX(1) + 125 : x, f < 866 ? ZSY(1) : y, .4, p > 0 && p < 1 ? { expr: 'flat', arms: 'hang', walk: f * .35, f } : { expr: 'smug', arms: 'think', f });
  G(540, 420, K(f, 846, 4), 'LẠI NHỎ HƠN', '#ffe45e', 80);
});
// 12. 15, 10, 7
V(939, f => {
  ZROOM('#f2e8d8', '#c4a77c', 1300);
  ZSTAIR(f, [0, 0, 0, 939, 960, 979]);
  const p = prog(f, 940, 990), x = lerp(ZSX(2) + 125, ZSX(5) + 125, p), y = lerp(ZSY(2), ZSY(5), p);
  TI(x, y, .4, p < 1 ? { expr: 'flat', arms: 'hang', walk: f * .4, f } : { expr: 'shock', arms: 'shrug', f });
});
// 13. cầu thang không có đáy
V(1007, f => {
  ZROOM('#2a2748', '#1c1830', 1300);
  const g = ctx.createLinearGradient(0, 700, 0, 1400); g.addColorStop(0, 'rgba(10,8,30,0)'); g.addColorStop(1, 'rgba(10,8,30,.9)'); ctx.fillStyle = g; ctx.fillRect(-100, 700, 1300, 700);
  ZSTAIR(f, [0, 0, 0, 0, 0, 0]);
  box(1010, ZSY(5), 300, 700, 0, '#120f26', 0);
  for (let i = 0; i < 3; i++) { const q = ((f * 1.3 + i * 22) % 66) / 66; at(1040, ZSY(5) + 40 + q * 260, 1 - q * .4, () => { poly([[-30, -14], [30, -14], [0, 22]], '#ffe45e', 6); }); }
  TI(ZSX(5) + 125, ZSY(5), .4, { expr: 'shock', arms: 'shrug', f });
  words('?', 990, 1160, 200, '#ffe45e', 20);
  G(540, 420, K(f, 1007, 4), 'KHÔNG CÓ ĐÁY', '#ffe45e', 80);
  ZSRC(f, 1007, 1008, '');
});
// 14. Wikipedia giải thích bằng cách loại dần
V(1112, f => {
  ZROOM('#e9f0f5', '#aabccc', 1300);
  at(640, 860, pop(f, 1114) * 1.05, () => {
    box(-250, -330, 500, 660, 18, '#fff6e6', 11);
    [320, 270, 220, 170, 120].forEach((w, i) => { limb([[-200, -220 + i * 120], [-200 + w, -220 + i * 120]], '#8a909c', 26); const q = pop(f, 1130 + (4 - i) * 10, 6); if (q > 0) { at(190, -220 + i * 120, q, () => { limb([[-34, -34], [34, 34]], '#e8484c', 14); limb([[34, -34], [-34, 34]], '#e8484c', 14); }); } });
  });
  big('LOẠI DẦN', 540, 420, K(f, 1112, 2), 140, '#ffe45e', -.02);
  ZSRC(f, 1112, 1189, 'Nguồn: Wikipedia');
  TI(190, 1330, .85, { expr: 'smug', arms: 'point', f });
});
// 15. tất cả chọn 100 -> 66,7
V(1189, f => {
  ZROOM('#dfeaf2', '#9fb4c4', 1300);
  ZLINE(820, 1);
  const cl = [[900, 760], [960, 730], [840, 735], [930, 780], [870, 790]];
  cl.forEach(([x, y], i) => ZPAWN(x, y, .5, ['#e8484c', '#3f74b5', '#4c9a52', '#f6b04a', '#7d6bb0'][i], f, { bob: i }));
  ZBUB(900, 500, 170, ['100'], '#fff6e6', pop(f, 1196), 66);
  const mp = prog(f, 1240, 1292), mx = lerp(100, 66.7, smooth(mp));
  ZMARK(ZX(mx), 780, pop(f, 1236), mp < 1 ? '⅔' : '66,7', '#e8484c', 66);
  G(540, 420, K(f, 1189, 4), 'CAO NHẤT', '#ffe45e', 90);
  TI(190, 1330, .65, { expr: 'shrug', arms: 'shrug', f });
});
// 16. số lớn hơn đó chắc chắn thua
V(1321, f => {
  ZROOM('#f6e3dc', '#d4a898', 1300);
  ZLINE(820, 1);
  const zp = pop(f, 1324, 8); if (zp > 0) { ctx.globalAlpha = .6; box(ZX(66.7), 730, ZX(100) - ZX(66.7), 180, 14, '#8a909c', 0); ctx.globalAlpha = 1; }
  cross(f, 1335, (ZX(66.7) + ZX(100)) / 2, 820, 70);
  ZMARK(ZX(66.7), 780, 1, '66,7', '#e8484c', 66);
  big('THUA', 540, 440, K(f, 1340, 2), 220, '#e8484c', .03);
  TI(200, 1330, .65, { expr: 'sad', arms: 'shrug', f });
});
// 17. loại đi, còn 44,4
V(1399, f => {
  ZROOM('#e4efd9', '#a8c490', 1300);
  ZLINE(820, 1);
  const L = lerp(66.7, 44.4, smooth(prog(f, 1440, 1485)));
  ctx.globalAlpha = .6; box(ZX(L), 730, ZX(100) - ZX(L), 180, 14, '#8a909c', 0); ctx.globalAlpha = 1;
  cross(f, 1450, (ZX(L) + ZX(100)) / 2, 820, 60);
  ZMARK(ZX(L), 780, 1, f < 1470 ? '66,7' : '44,4', '#e8484c', 66);
  G(540, 420, K(f, 1399, 4), 'LOẠI ĐI', '#ffe45e', 90);
  TI(200, 1330, .65, { expr: 'smug', arms: 'cheek', f });
});
// 18. cứ loại tiếp, còn lại 0
V(1516, f => {
  ZROOM('#fff1c9', '#e0c890', 1300);
  ZLINE(820, 1);
  const L = lerp(44.4, 0, smooth(prog(f, 1530, 1575)));
  ctx.globalAlpha = .6; box(ZX(L), 730, ZX(100) - ZX(L), 180, 14, '#8a909c', 0); ctx.globalAlpha = 1;
  big('0', 540, 560, K(f, 1560, 3), 460, '#e8484c', -.04);
  if (f > 1570) for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + f * .02; star(540 + Math.cos(a) * 340, 560 + Math.sin(a) * 260, 24, '#fff1a6', 4); }
  TI(540, 1330, .65, { expr: 'smug', arms: 'up', f });
});
// 19. số 0 là điểm cân bằng
V(1590, f => {
  ZROOM('#e8f4e8', '#a8c8a8', 1300);
  const t = f - 1590, ang = .3 * Math.exp(-t / 14) * Math.cos(t * .5);
  poly([[540, 1090], [450, 1290], [630, 1290]], '#8a5233', 10);
  at(540, 1090, 1, () => { box(-390, -26, 780, 52, 14, '#c9904a', 9); ZPAWN(-290, -26, .55, '#3f74b5', f, { bob: 1 }); ZPAWN(290, -26, .55, '#e8484c', f, { bob: 2 }); ell(0, -76, 56, 56, '#ffe45e', 9); words('0', 0, -72, 76, INK); }, ang);
  G(540, 420, K(f, 1590, 4), 'CÂN BẰNG', '#ffe45e', 90);
});
// 20. nhưng có một điều kiện lớn
V(1669, f => {
  ZROOM('#3a2f4a', '#241c34', 1300);
  at(540, 880, pop(f, 1671) * 3.0, () => { poly([[0, -150], [150, 100], [-150, 100]], '#ffe45e', 9); words('!', 0, 20, 150, INK); }, Math.sin(f * .25) * .04);
  TI(540, 1330, .85, { expr: 'shock', arms: 'up', f });
  G(540, 420, K(f, 1669, 3), 'ĐIỀU KIỆN LỚN', '#ffe45e', 70);
});
// 21. ai cũng phải nghĩ sâu và tin người khác cũng vậy
V(1724, f => {
  ZROOM('#e6e0f4', '#b4a8d8', 1300);
  [200, 540, 880].forEach((x, i) => {
    ZPAWN(x, 1290, .8, ['#e8484c', '#3f74b5', '#4c9a52'][i], f, { bob: i });
    const a = 1730 + i * 6;
    const s1 = pop(f, a, 6); if (s1 > 0) ell(x + 50, 1000, 20 * s1, 20 * s1, '#fff6e6', 6);
    const s2 = pop(f, a + 8, 6); if (s2 > 0) ell(x + 60, 920, 34 * s2, 34 * s2, '#fff6e6', 6);
    const s3 = pop(f, a + 16, 8); if (s3 > 0) { ZCLOUD(x + 30, 750, .78 * s3); ZHEAD(x + 30, 745, 1.0 * s3, ['#2f2430', '#7a4a2a', '#5a3a22'][i]); }
  });
  const ar = prog(f, 1779, 1810); if (ar > 0) { limb([[330, 700], [330 + 130 * ar, 700]], '#e8484c', 16); limb([[690, 700], [690 - 130 * ar, 700]], '#e8484c', 16); }
  G(540, 440, K(f, 1724, 4), 'NGHĨ SÂU', '#ffe45e', 90);
});
// 22. đám đông không nghĩ tới bậc cuối: chọn 0 thua
V(1849, f => {
  ZROOM('#d9e8f2', '#9cb4c8', 1300);
  box(380, 900, 760, 430, 14, '#c9904a', 10); box(380, 900, 760, 28, 14, '#e0b070', 0);
  [470, 610, 750, 890, 1020].forEach((x, i) => ZPAWN(x, 900, .6, ['#e8484c', '#3f74b5', '#4c9a52', '#f6b04a', '#7d6bb0'][i], f, { bob: i }));
  G(780, 600, K(f, 1853, 4), 'NGHĨ NÔNG', '#fff6e6', 66);
  ZCARD(200, 720, pop(f, 1870), '0', '#fff6e6', 200);
  TI(200, 1330, .85, { expr: f > 1909 ? 'sad' : 'flat', arms: f > 1909 ? 'shrug' : 'hang', f });
  if (f > 1909) cross(f, 1912, 200, 720, 100);
  big('CHỌN 0 THUA?', 540, 400, K(f, 1905, 3), 120, '#e8484c', -.02);
});
// 23. đó là chỗ trò chơi thú vị
V(1958, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'cheek', f });
  big('THÚ VỊ', 540, 420, K(f, 1958, 2), 190, '#fff6e6', .03);
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + f * .03, r = 400 + 30 * Math.sin(f * .1 + i); star(540 + Math.cos(a) * r, 920 + Math.sin(a) * r * .8, 26, '#fff1a6', 4); }
});
// 24. bạn chơi với những người đang đoán bạn nghĩ gì
V(2020, f => {
  ZROOM('#f0e6ff', '#c4b4e0', 1300);
  TI(230, 1330, .9, { expr: 'think', arms: 'think', f });
  ell(380, 880, 16, 16, '#fff6e6', 6); ell(450, 790, 26, 26, '#fff6e6', 6);
  const c = pop(f, 2030, 10); if (c > 0) { ZCLOUD(680, 640, 1.55 * c); ZPAWN(680, 780, .6 * c, '#3f74b5', f, { bob: 1 }); }
  const c2 = pop(f, 2062, 10); if (c2 > 0) { ZCLOUD(870, 450, .7 * c2); ZHEAD(870, 452, .75 * c2, '#2f2430'); }
  words('?', 540, 1060, 150, '#ffe45e', 16);
});
// 25. Alain Ledoux đặt nền
V(2137, f => {
  ZROOM('#2f3a52', '#1f2840', 1300);
  box(260, 1090, 560, 24, 10, '#c9904a', 9);
  const b = pop(f, 2190, 8); for (let i = 0; i < 3; i++) { const q = pop(f, 2188 + i * 8, 6); if (q > 0) box(260 + i * 190, 1114, 180, 60 * q, 6, '#c4553a', 8); }
  ZSIL(540, 1090, 1.3, f);
  at(540, 560, pop(f, 2140), () => { box(-380, -90, 760, 180, 26, '#fff6e6', 11); words('ALAIN LEDOUX', 0, 8, 78, INK); });
  ZSRC(f, 2137, 2245, 'Nguồn: Wikipedia');
});
// 26. 1981, tạp chí trò chơi của Pháp
V(2245, f => {
  ZROOM('#efe0e0', '#d4b4b4', 1300);
  ZMAG(540, 900 + Math.sin(f * .07) * 10, pop(f, 2247) * 1.1, -.05, f);
  NA(120, 1330, .7, { expr: 'happy', arms: 'hang', f });
  TI(920, 1330, .85, { expr: 'smug', arms: 'hold', f });
});
// 27. khoảng 4.000 độc giả
V(2327, f => {
  ZROOM('#e4efd9', '#a8c490', 1300);
  const n = Math.floor(prog(f, 2330, 2395) * 40);
  for (let i = 0; i < 40; i++) if (i < n) ZHEAD(110 + (i % 8) * 123, 760 + Math.floor(i / 8) * 130, .95, ['#2f2430', '#7a4a2a', '#a8663c', '#5a3a22'][i % 4]);
  sign(540, 430, K(f, 2380, 4), ['4.000', 'ĐỘC GIẢ'], 100);
});
// 28. Rosemarie Nagel đo độ sâu lập luận
V(2441, f => {
  ZROOM('#e8e6f6', '#b4b0d8', 1300);
  at(300, 700, pop(f, 2443), () => { box(-250, -100, 500, 200, 24, '#fff6e6', 11); words('ROSEMARIE', 0, -34, 66, INK); words('NAGEL', 0, 40, 66, INK); });
  ZSIL(260, 1330, 1.0, f);
  box(660, 560, 130, 760, 55, '#cfeaff', 11);
  for (let i = 0; i < 6; i++) limb([[800, 620 + i * 120], [850, 620 + i * 120]], INK, 8);
  const d = smooth(prog(f, 2470, 2560)); limb([[725, 400], [725, 620 + d * 600]], '#8a909c', 12); ell(725, 640 + d * 600, 30, 30, '#e8484c', 8);
  const t = pop(f, 2515); if (t > 0) G(540, 420, t, 'ĐỘ SÂU', '#ffe45e', 84);
  NA(1010, 1330, .6, { expr: 'happy', arms: 'hang', f });
});
// 29. chỉ còn 0 hoặc 1
V(2579, f => {
  ZROOM('#f2ead8', '#d4c49c', 1300);
  box(60, 760, 960, 34, 17, '#fff6e6', 9);
  for (let n = 0; n <= 10; n++) {
    const gone = n > 1 && f > 2615 + (10 - n) * 8;
    const p = n > 1 ? 1 - pop(f, 2615 + (10 - n) * 8, 6) : 1;
    if (p > 0.01 && !(gone && p < .02)) ell(120 + n * 88, 777, 24 * Math.max(p, .0), 24 * Math.max(p, .0), n < 2 && f > 2665 ? '#ffe45e' : '#e8484c', 8);
  }
  if (f > 2662) { const q = pop(f, 2662); words('0', 120, 890, 90 * q, INK); words('1', 208, 890, 90 * q, INK); }
  big('SỐ NGUYÊN', 540, 440, K(f, 2579, 2), 150, '#ffe45e', -.02);
  TI(800, 1330, .85, { expr: 'smug', arms: 'think', f });
});
// 30. chọn 0 có lợi khi một phần tư cũng chọn 0
V(2706, f => {
  ZROOM('#e6f0f6', '#a8c0d0', 1300);
  [450, 620, 790, 960].forEach((x, i) => { ZPAWN(x, 1100, .6, ['#e8484c', '#3f74b5', '#4c9a52', '#f6b04a'][i], f, { bob: i }); ZBUB(x, 780, 120, [i === 0 ? '0' : '?'], i === 0 ? '#ffe45e' : '#fff6e6', pop(f, 2730 + i * 6), 64); });
  TI(200, 1330, .85, { expr: 'smug', arms: 'think', f });
  ZBUB(200, 690, 130, ['0'], '#ffe45e', pop(f, 2720), 70);
  const t = pop(f, 2757); if (t > 0) G(540, 430, t, 'MỘT PHẦN TƯ', '#fff6e6', 78);
  if (f > 2800) big('✔', 200, 1000, pop(f, 2800), 130, '#4c9a52');
});
// 31. còn không thì chọn một
V(2826, f => {
  sunburst(f, '#3f74b5', '#5a8ac8');
  ZCARD(300, 900, pop(f, 2828), '0', '#fff6e6', 240); ZCARD(780, 900, pop(f, 2845), '1', '#ffe45e', 240);
  cross(f, 2832, 300, 900, 130);
  big('✔', 780, 1200, pop(f, 2850), 150, '#c9f0c0');
});
// 32. kết: bạn chọn số mấy?
V(2870, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZLINE(1180, 1);
  const mx = ZX(50 + 40 * Math.sin((f - 2870) * .22)); at(mx, 1120, 1, () => { poly([[0, 0], [-30, -52], [30, -52]], '#e8484c', 8); });
  big('?', 540, 640, 1 + .05 * Math.sin(f * .3), 460, '#ffe45e', -.04);
  TI(220, 1330, .65, { expr: 'shrug', arms: 'shrug', f });
});

const SHOTSX = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTSX, [127, 316, 523, 665, 846, 939, 1189, 1590, 1669, 1958, 2137, 2327, 2579, 2826, 2870]);
