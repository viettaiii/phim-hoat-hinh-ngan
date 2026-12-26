const TOTALX = 2619;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 136); if (l2) ctx.fillText(l2, 44, 196); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => star(0, 0, 26 * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4));
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = Math.sin(f * .1 + x) * 4; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); limb([[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); if (o.bag) box(-20, -150, 90, 100, 14, '#c23b3f', 7); });
const ZBILL = (x, y, s, t, col = '#9fd8a0', rot = 0) => at(x, y, s, () => { box(-190, -100, 380, 200, 18, col, 9); box(-166, -76, 332, 152, 10, 'rgba(255,255,255,.35)', 4); for (const [dx, dy] of [[-150, -52], [150, -52], [-150, 52], [150, 52]]) ell(dx, dy, 12, 12, 'rgba(0,0,0,.18)', 0); words(t, 0, 6, t.length > 8 ? 52 : 64, INK); }, rot);
const ZCOIN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }, rot);
const ZX = (x, y, s, w = 28) => at(x, y, s, () => { limb([[-70, -70], [70, 70]], '#e8484c', w); limb([[70, -70], [-70, 70]], '#e8484c', w); });
const ZTICK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 70, 70, '#ffe45e', 10); limb([[-34, 4], [-8, 32], [38, -26]], '#1f7a43', 22); });
const ZHOUSE = (x, y, s, col = '#f0c898') => at(x, y, s, () => { box(-240, -230, 480, 230, 8, col, 9); poly([[-290, -220], [0, -430], [290, -220]], '#b9403f', 9); box(-170, -170, 110, 100, 10, '#cfeaff', 8); box(70, -190, 100, 190, 12, '#8a5233', 8); });
const ZBANK = (x, y, s) => at(x, y, s, () => { box(-260, -60, 520, 60, 6, '#d9d2c0', 9); for (let i = 0; i < 5; i++) box(-220 + i * 90, -250, 56, 190, 6, '#f3ede0', 8); poly([[-290, -250], [0, -400], [290, -250]], '#6a7fa8', 9); box(-120, -330, 240, 56, 12, '#fff6e6', 6); words('NGÂN HÀNG', 0, -302, 40, INK); });
const ZCARD = (x, y, s, rot = 0, col = '#cfe3ff') => at(x, y, s, () => { box(-190, -120, 380, 240, 22, col, 10); ell(-100, -20, 52, 52, SKIN, 8); ell(-100, -44, 54, 30, '#2f2430', 6); box(-30, -70, 190, 24, 8, '#8a909c', 0); box(-30, -20, 190, 24, 8, '#8a909c', 0); box(-30, 30, 120, 24, 8, '#8a909c', 0); box(-190, -120, 380, 56, 22, '#3f74b5', 10); }, rot);
const ZDOC = (x, y, s, rot = 0) => at(x, y, s, () => { box(-210, -280, 420, 560, 20, '#fff6e6', 10); for (let i = 0; i < 6; i++) box(-160, -170 + i * 62, i % 3 === 2 ? 200 : 320, 22, 8, '#c4c9d4', 0); box(-160, -240, 200, 30, 8, '#3f74b5', 0); }, rot);
const ZCAL = (x, y, s, t, f = 0) => at(x, y, s, () => { box(-190, -190, 380, 380, 24, '#fff6e6', 10); box(-190, -190, 380, 100, 24, '#c23b3f', 10); limb([[-90, -210], [-90, -160]], INK, 14); limb([[90, -210], [90, -160]], INK, 14); words(t, 0, 40, t.length > 4 ? 100 : 140, INK); });
const ZCAP = (x, y, s, rot = 0) => at(x, y, s, () => { poly([[-130, -10], [0, -60], [130, -10], [0, 40]], '#2f2430', 9); box(-70, 30, 140, 60, 16, '#2f2430', 8); limb([[110, -2], [120, 60]], '#ffd24a', 8); }, rot);
const ZDOTS = (n, on, y = 300) => { for (let i = 0; i < n; i++) ell(540 + (i - (n - 1) / 2) * 70, y, 18, 18, i <= on ? '#ffe45e' : '#fff6e6', 7); };
const ZFLOAT = (f, n, col = '#9fd8a0') => { for (let i = 0; i < n; i++) { const y = ((f * 4 + i * 330) % 2100) - 150, x = 90 + (i * 233) % 900; ZBILL(x, y, .38, '', col, Math.sin(f * .05 + i) * .5); } };
const ZPILE = (x, y, s, n, f) => at(x, y, s, () => { for (let i = 0; i < n; i++) ZBILL(0, -i * 36, 1, i === n - 1 ? '8 TRIỆU' : '', i % 2 ? '#9fd8a0' : '#b6e2b0', Math.sin(f * .04 + i) * .02 + (i % 2 ? .02 : -.02)); });

// ---------- cảnh ----------
// 1. móc: 4 triệu thành 8 triệu
V(0, f => {
  sunburst(f, '#4c9a72', '#5aab80'); ZFLOAT(f, 6);
  const g1 = easeOut(prog(f, 2, 26)), g2 = easeOut(prog(f, 22, 56));
  box(190, 1250 - 240 * g1, 220, 240 * g1, 18, '#cfe9d0', 10); box(640, 1250 - 480 * g2, 220, 480 * g2, 18, '#9fd8a0', 10);
  words('4 TRIỆU', 300, 1305, 56, '#fff6e6', 10); words('8 TRIỆU', 750, 1305, 56, '#fff6e6', 10);
  const a = prog(f, 30, 56); if (a > 0) { limb([[300, 960], [420, 760 - 40 * a], [640, 700 - 200 * a]], '#ffe45e', 26 * Math.min(1, a * 2)); }
  const c = pop(f, 30); ZCAL(540, 760, .5 * c, '1/1', f);
  const s = 1 + .03 * Math.sin(f * .3);
  big('4 → 8 TRIỆU', 540, 360, s, 150, '#fff6e6', -.03);
  ZSRC(f, 0, 105, 'báo Nhân Dân');
});
// 2. ai mới được vay
V(105, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  for (let i = 0; i < 4; i++) { const p = pop(f, 108 + i * 6); at(150 + i * 260, 640, p, () => { ZCARD(0, 0, .6, (i - 1.5) * .1); words('?', 0, -10, 130, '#e8484c', 14); }); }
  TI(540, 1330, .85, { expr: 'strain', arms: 'shrug', f });
  big('AI MỚI ĐƯỢC VAY?', 540, 420, K(f, 105, 4), 108, '#ffe45e', -.02);
});
// 3. quyết định
V(151, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const d = pop(f, 154); ZDOC(540, 860, 1.5 * d, -.04 + .01 * Math.sin(f * .1));
  at(540, 800, d, () => { words('QUYẾT ĐỊNH', 0, -150, 64, '#3f74b5'); words('50', 0, 0, 220, INK); });
  const st = pop(f, 207, 8); at(780, 1060, st, () => { ell(0, 0, 120, 120, '#e8484c', 10); words('2/11', 0, 0, 76, '#fff6e6'); }, -.2);
  G(540, 400, K(f, 151, 4), 'CỦA THỦ TƯỚNG', '#fff6e6', 62);
  ZSRC(f, 151, 364, 'Quyết định 50/2026/QĐ-TTg,', '02/11/2026');
});
// 4. tín dụng học sinh, sinh viên
V(291, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCARD(300, 860, 1.25, -.08); ZCARD(780, 960, 1.05, .1, '#ffd9b0');
  const q = pop(f, 300); at(540, 1180, q, () => { for (let i = 0; i < 4; i++) ZCOIN(-120 + i * 80, Math.sin(f * .15 + i) * 8, 1); });
  G(540, 400, K(f, 291, 4), 'TÍN DỤNG HỌC SINH, SINH VIÊN', '#fff6e6', 52);
  ZSRC(f, 291, 364, 'Quyết định 50/2026/QĐ-TTg,', '02/11/2026');
});
// 5. mức hiện hành 4 triệu
V(364, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  const s = pop(f, 368); ZBILL(540, 800, 1.7 * s, '4 TRIỆU', '#cfe9d0', -.04);
  at(540, 1080, pop(f, 396), () => words('MỖI THÁNG', 0, 0, 100, INK, 14));
  ZSPARK(150, 680, 1, f, 0); ZSPARK(930, 620, 1, f, 2);
  G(540, 400, K(f, 364, 4), 'MỨC HIỆN HÀNH', '#fff6e6', 66);
  ZSRC(f, 364, 458, 'báo Nhân Dân');
});
// 6. mức mới tối đa 8 triệu
V(458, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const s = pop(f, 460, 14); ZBILL(540, 760, 1.9 * s, '8 TRIỆU', '#9fd8a0', .03);
  at(540, 1040, pop(f, 504), () => words('MỖI THÁNG', 0, 0, 96, INK, 14));
  const m = pop(f, 520); at(540, 1210, m, () => { ZPAWN(-80, 0, .6, '#3f74b5', f); words('MỖI NGƯỜI', 100, -70, 56, INK, 10); });
  const t = pop(f, 474, 10); at(850, 560, t, () => { box(-160, -60, 320, 120, 18, '#e8484c', 10); words('TỐI ĐA', 0, 4, 80, '#fff6e6'); }, .12);
  G(540, 400, K(f, 458, 2), 'MỨC MỚI', '#fff6e6', 66);
  for (let i = 0; i < 4; i++) ZSPARK(130 + i * 270, 1230 - (i % 2) * 40, 1, f, i);
});
// 7. chữ tối đa quan trọng
V(544, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = 1 + .03 * Math.sin(f * .25);
  big('TỐI ĐA', 540, 520, K(f, 546, 4) * s, 230, '#e8484c', -.03);
  const u = prog(f, 560, 590); limb([[140, 680], [140 + 800 * u, 680]], '#ffe45e', 26);
  for (let i = 0; i < 4; i++) { const h = [220, 340, 280, 420][i] * easeOut(prog(f, 570 + i * 6, 600 + i * 6)); box(150 + i * 200, 1260 - h, 140, h, 14, '#9fd8a0', 9); }
  limb([[100, 800], [980, 800]], '#e8484c', 12); words('8 TRIỆU', 800, 750, 52, '#e8484c', 10);
});
// 8. ngân hàng quyết định
V(606, f => {
  sunburst(f, '#6fb0d8', '#82c0e4');
  ZBANK(540, 1200, 1.7 * pop(f, 608), f);
  for (let i = 0; i < 3; i++) { const q = ((f * 2 + i * 22) % 66) / 66; at(300 + i * 240, 1020 - q * 200, 1 - q * .4, () => ZCOIN(0, 0, .8, q * 6)); }
  const st = pop(f, 640); at(850, 600, st, () => { box(-190, -70, 380, 140, 22, '#fff6e6', 10); words('CỤ THỂ', 0, 6, 90, INK); }, .1);
  G(540, 400, K(f, 606, 4), 'CHÍNH SÁCH XÃ HỘI', '#fff6e6', 62);
});
// 9. theo nhu cầu và học phí
V(670, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const hs = [[200, 260, '#3f74b5'], [540, 400, '#4c9a52'], [880, 330, '#c9945a']];
  hs.forEach(([x, h, c], i) => { const p = easeOut(prog(f, 676 + i * 8, 706 + i * 8)); ZPAWN(x, 1330, 1.1, c, f); box(x - 70, 1000 - h * p, 140, h * p, 16, '#9fd8a0', 9); });
  const q = pop(f, 700); at(540, 560, q, () => { box(-260, -110, 520, 220, 24, '#fff6e6', 10); box(-220, -70, 440, 30, 8, '#3f74b5', 0); words('HỌC PHÍ', 0, 20, 100, INK); }, -.03);
  G(540, 400, K(f, 670, 4), 'NHU CẦU', '#ffe45e', 66);
});
// 10. đừng mặc định
V(744, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300);
  for (let i = 0; i < 3; i++) { const p = pop(f, 748 + i * 6); ZPAWN(210 + i * 330, 1330, 1.05, ['#3f74b5', '#4c9a52', '#c9945a'][i], f); ZBILL(210 + i * 330, 880, .62 * p, '8 TRIỆU', '#9fd8a0', (i - 1) * .1); }
  const x = pop(f, 770, 12); ZX(540, 700, 1.7 * x, 26);
  big('ĐỪNG MẶC ĐỊNH', 540, 430, K(f, 744, 4), 120, '#e8484c', -.02);
});
// 11. giờ đến điều kiện
V(814, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const p = pop(f, 818); at(540, 860, 1.35 * p, () => { box(-250, -330, 500, 660, 26, '#fff6e6', 11); box(-100, -370, 200, 70, 20, '#8a5233', 9); for (let i = 0; i < 4; i++) { box(-190, -220 + i * 130, 70, 70, 12, '#fff', 8); box(-90, -200 + i * 130, 270 * prog(f, 830 + i * 10, 850 + i * 10), 28, 10, '#8a909c', 0); } });
  TI(250, 1330, .8, { expr: 'smug', arms: 'point', f });
  big('ĐIỀU KIỆN', 540, 400, K(f, 814, 4), 140, '#ffe45e', -.02);
  const q = pop(f, 842); if (q > 0) G(540, 1200, q, 'PHẦN HAY BỊ BỎ QUA', '#fff6e6', 56);
});
// 12. mồ côi
V(906, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZDOTS(4, 0);
  ZPAWN(540, 1330, 1.35, '#3f74b5', f);
  for (const x of [220, 860]) at(x, 1000, 1, () => { ctx.save(); ctx.setLineDash([22, 18]); ell(0, -120, 80, 80, null, 10); box(-90, -40, 180, 260, 50, null, 10); ctx.restore(); });
  const q = pop(f, 930); if (q > 0) { words('?', 220, 760, 120 * q, '#e8484c', 14); words('?', 860, 760, 120 * q, '#e8484c', 14); }
  G(540, 420, K(f, 906, 4), 'HỌC SINH, SINH VIÊN MỒ CÔI', '#fff6e6', 52);
});
// 13. cha mẹ không còn khả năng lao động
V(977, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZDOTS(4, 1);
  ZPAWN(260, 1330, 1.2, '#8a5233', f); ZPAWN(540, 1330, 1.2, '#b9403f', f); ZPAWN(820, 1330, .8, '#3f74b5', f);
  const p = pop(f, 1000); at(400, 800, p, () => { box(-30, -150, 60, 200, 14, '#c9945a', 9); box(-120, -190, 240, 80, 14, '#8a909c', 9); ZX(0, -20, 2.0, 22); });
  G(540, 420, K(f, 977, 4), 'CHA MẸ KHÔNG LAO ĐỘNG ĐƯỢC', '#fff6e6', 52);
});
// 14. hộ nghèo, cận nghèo, trung bình
V(1044, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  ZDOTS(4, 2);
  ZHOUSE(540, 1330, 1.5 * pop(f, 1046));
  const L = [['HỘ NGHÈO', 1044, 700, '#ffd9b0'], ['HỘ CẬN NGHÈO', 1082, 850, '#ffe9a0'], ['MỨC SỐNG TRUNG BÌNH', 1111, 1000, '#cfe9d0']];
  L.forEach(([t, a, y, c]) => { const s = pop(f, a + 2); G(540, y, s, t, c, 56); });
  big('HỘ GIA ĐÌNH', 540, 450, K(f, 1044, 2), 100, '#ffe45e', -.02);
});
// 15. biến cố, xác nhận hằng năm
V(1161, f => {
  ZROOM('#c5c9d8', '#8e92a8', 1300);
  ZDOTS(4, 3);
  ZHOUSE(300, 1330, 1.1, '#e0b890');
  at(300, 790, 1, () => { for (const [dx, r] of [[-70, 70], [0, 90], [80, 70]]) ell(dx, 0, r, r * .7, '#6a6f86', 8); poly([[10, 50], [-30, 120], [10, 110], [-20, 190], [50, 90], [10, 90]], '#ffe45e', 6); });
  const p = pop(f, 1205); at(760, 1000, p, () => { ZDOC(0, 0, .85, .05); ell(70, 160, 70, 70, '#e8484c', 10); words('XÃ', 70, 160, 60, '#fff6e6'); });
  const c = pop(f, 1240); at(820, 560, c, () => { ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 90, .6, 5.4); ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#ffe45e'; ctx.beginPath(); ctx.arc(0, 0, 90, .6, 5.4); ctx.stroke(); ctx.restore(); poly([[70, -90], [110, -40], [50, -40]], '#ffe45e', 6); words('HẰNG NĂM', 0, 150, 56, INK, 12); });
  G(540, 420, K(f, 1161, 4), 'GẶP BIẾN CỐ', '#fff6e6', 66);
});
// 16. cách vay hay bị nhầm
V(1276, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(540, 1330, .9, { expr: 'strain', arms: 'shrug', f });
  for (let i = 0; i < 3; i++) at(260 + i * 280, 760 + Math.sin(f * .12 + i) * 14, 1, () => words('?', 0, 0, 200, '#e8484c', 20));
  big('CÁCH VAY', 540, 400, K(f, 1276, 4), 150, '#ffe45e', -.02);
  const q = pop(f, 1310); if (q > 0) G(540, 570, q, 'HAY BỊ NHẦM', '#fff6e6', 62);
});
// 17. qua hộ gia đình, đại diện hộ
V(1347, f => {
  sunburst(f, '#4c9a72', '#5aab80');
  ZHOUSE(540, 1260, 1.7 * pop(f, 1349));
  ZPAWN(540, 1260, 1.0, '#3f74b5', f);
  const p = pop(f, 1393); at(840, 760, p, () => { ZDOC(0, 0, .55, .08); limb([[-80, 60], [-30, 20], [10, 60], [60, 0]], '#3f74b5', 10); });
  G(540, 400, K(f, 1347, 4), 'VAY QUA HỘ GIA ĐÌNH', '#fff6e6', 58);
  const q = pop(f, 1393); if (q > 0) G(540, 1170, q, 'ĐẠI DIỆN HỘ ĐỨNG TÊN', '#ffe45e', 56);
});
// 18. không còn ai đủ 18
V(1436, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300);
  ZHOUSE(540, 1300, 1.5);
  for (const [x, s] of [[430, .55], [540, .45], [660, .5]]) ZPAWN(x, 1300, s, '#3f74b5', f);
  const b = pop(f, 1470); at(540, 720, b, () => { ell(0, 0, 130, 130, '#fff6e6', 11); words('18', 0, 6, 120, INK); limb([[-120, -120], [-90, -90]], '#e8484c', 16); limb([[90, 90], [120, 120]], '#e8484c', 16); ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = '#e8484c'; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.stroke(); ctx.restore(); });
  G(540, 420, K(f, 1436, 4), 'KHÔNG CÒN AI ĐỦ TUỔI', '#fff6e6', 56);
  const q = pop(f, 1508); if (q > 0) G(540, 1180, q, 'HOẶC KHÔNG ĐỦ KHẢ NĂNG', '#ffd9b0', 52);
});
// 19. học sinh, sinh viên đứng tên trực tiếp
V(1566, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const p = pop(f, 1568); ZDOC(540, 880, 1.15 * p, .02);
  ZCARD(540, 1150, .75 * pop(f, 1580));
  const w = prog(f, 1590, 1640); limb([[300, 960], [380, 910], [460, 980], [540, 920], [300 + 450 * w, 960 - 30 * Math.sin(w * 9)]], '#3f74b5', 12 * (w > 0 ? 1 : 0));
  at(820 + Math.sin(f * .2) * 6, 700, 1, () => limb([[0, 0], [-60, 70]], '#8a5233', 24));
  G(540, 420, K(f, 1566, 4), 'TỰ ĐỨNG TÊN', '#ffe45e', 70);
});
// 20. nghỉ học thì tiền ngưng chảy
V(1628, f => {
  ZCITY2(f);
  ZBANK(200, 1070, .9);
  if (f < 1649) for (let i = 0; i < 6; i++) { const q = ((f * 3 + i * 40) % 240) / 240; ZCOIN(330 + q * 480, 1000 + Math.sin(q * 6) * 20, .9, q * 8); }
  if (f >= 1649) for (let i = 0; i < 3; i++) ZCOIN(380 + i * 60, 1020 + Math.sin(f * .2 + i) * 6, .8, 0);
  ZPAWN(900, 1330, 1.1, '#3f74b5', f);
  const st = pop(f, 1649, 10); at(600, 920, st * .6, () => { poly([[-90, -170], [90, -170], [170, -90], [170, 90], [90, 170], [-90, 170], [-170, 90], [-170, -90]], '#e8484c', 12); box(-100, -26, 200, 52, 10, '#fff6e6', 0); });
  G(540, 420, K(f, 1628, 4), 'NGHỈ HỌC', '#fff6e6', 80);
  const q = pop(f, 1655); if (q > 0) G(540, 640, q, 'TIỀN NGƯNG CHẢY', '#ffd9b0', 62);
});
const ZCITY2 = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, '#6fb0d8'); g.addColorStop(1, '#e8f4d8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); box(-300, 1250, 1700, 900, 0, '#b9d98a', 8); };
// 21. không giải ngân khi ...
V(1698, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const L = [['NGHỈ TẠM THỜI', 1723, 640], ['BỊ BUỘC THÔI HỌC', 1764, 860], ['TỰ THÔI HỌC', 1790, 1080]];
  L.forEach(([t, a, y], i) => { const s = pop(f, a); if (s > 0) { at(540, y, s, () => { box(-460, -90, 920, 180, 30, ['#ffe9a0', '#fde3e3', '#ffd9b0'][i], 10); ZCOIN(-370, 0, 1.1); ZX(-370, 0, .9, 20); words(t, 60, 6, 62, INK); }); } });
  big('KHÔNG GIẢI NGÂN', 540, 400, K(f, 1698, 4), 100, '#e8484c', -.02);
  const q = pop(f, 1790); ZPAWN(940, 1330, .9 * q, '#3f74b5', f);
});
// 22. trả nợ thế nào
V(1831, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  TI(300, 1330, .85, { expr: 'strain', arms: 'think', f });
  ZCAL(740, 800, 1.4 * pop(f, 1834), '?', f);
  for (let i = 0; i < 3; i++) ZCOIN(740 + (i - 1) * 100, 1180 - Math.abs(Math.sin(f * .12 + i)) * 60, 1, f * .05 + i);
  big('TRẢ NỢ', 540, 400, K(f, 1831, 4), 150, '#ffe45e', -.02);
});
// 23. 12 tháng sau tốt nghiệp
V(1878, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAP(240, 680, 1.2 * pop(f, 1882), Math.sin(f * .1) * .05); words('TỐT NGHIỆP', 240, 860, 56, INK, 10);
  limb([[240, 1000], [240 + 640 * prog(f, 1890, 1960), 1000]], INK, 20);
  for (let i = 0; i < 12; i++) { const a = 1895 + i * 5; if (f >= a) ell(240 + i * 58, 1000, 18, 18, i === 11 ? '#e8484c' : '#ffe45e', 7); }
  const q = pop(f, 1960); at(880, 880, q, () => { box(-120, -70, 240, 140, 24, '#9fd8a0', 10); words('TRẢ', 0, 6, 90, INK); }, .06);
  big('12 THÁNG', 540, 1170, pop(f, 1928), 100, '#c23b3f', -.02);
  G(540, 420, K(f, 1878, 4), 'LẦN TRẢ ĐẦU TIÊN', '#fff6e6', 62);
});
// 24. trả trước hạn không phạt
V(1989, f => {
  sunburst(f, '#4c9a72', '#5aab80');
  const w = ZARC(f, 1992, 2020, 150, 1050, 500, 760, 140);
  ZCAL(780, 760, 1.2, '·', f); ZBILL(w[0], w[1], .9, '', '#9fd8a0', w[2] * .4);
  const k = pop(f, 2008); at(660, 1130, k, () => { box(-260, -80, 520, 160, 24, '#fff6e6', 10); words('KHÔNG PHẠT', 0, 6, 90, '#1f7a43'); }, -.04);
  TI(150, 1330, .65, { expr: 'happy', arms: 'thumb', f });
  G(540, 420, K(f, 1989, 4), 'TRẢ TRƯỚC HẠN', '#ffe45e', 70);
  for (let i = 0; i < 4; i++) ZSPARK(150 + i * 270, 640 + (i % 2) * 60, 1, f, i);
});
const ZARC = (f, a, b, x0, y0, x1, y1, h) => { const p = prog(f, a, b); return [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, p]; };
// 25. lãi suất bằng lãi suất hộ nghèo
V(2045, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  const p = pop(f, 2048); ZHOUSE(250, 1300, 1.0 * p, '#ffd9b0'); 
  at(800, 1000, p, () => { box(-210, -150, 420, 300, 30, '#fff6e6', 10); words('%', 0, 0, 230, INK); });
  at(540, 800, pop(f, 2070), () => words('=', 0, 0, 220, '#e8484c', 20));
  G(540, 420, K(f, 2045, 4), 'LÃI SUẤT BẰNG', '#fff6e6', 66);
  G(540, 560, K(f, 2060, 4), 'LÃI SUẤT HỘ NGHÈO', '#ffd9b0', 56);
});
// 26. không nêu con số
V(2103, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  at(540, 800, pop(f, 2106), () => { box(-250, -190, 500, 380, 36, '#fff6e6', 11); words('%', -110, 0, 260, '#c4c9d4'); at(110, Math.sin(f * .15) * 10, 1, () => { ell(0, 0, 90, 90, '#ffe45e', 10); words('?', 0, 4, 130, INK); }); });
  const c = pop(f, 2153); at(540, 1180, c, () => { ZCAL(-210, 0, .65, '', f); words('TỪNG THỜI KỲ', 150, 10, 56, '#fff6e6', 12); });
  G(540, 420, K(f, 2103, 4), 'KHÔNG NÊU CON SỐ', '#fff6e6', 62);
});
// 27. chỗ lật
V(2221, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300);
  const fl = Math.abs(Math.cos(prog(f, 2221, 2260) * Math.PI));
  at(540, 800, 1.4, () => { ctx.save(); ctx.scale(Math.max(.04, fl), 1); box(-300, -220, 600, 440, 36, '#fff6e6', 12); words('?', 0, 0, 280, '#e8484c', 22); ctx.restore(); });
  big('CHỖ LẬT', 540, 420, K(f, 2221, 2), 170, '#e8484c', -.03);
  TI(250, 1330, .8, { expr: 'shock', arms: 'up', f });
});
// 28. khoản vay phải trả
V(2260, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  box(-100, 540, 1300, 190, 0, '#c23b3f', 0);
  const s = pop(f, 2262, 8); big('KHOẢN VAY', 540, 380, s, 130, '#fff6e6', -.02); big('PHẢI TRẢ', 540, 630, s, 160, '#ffe45e', .01);
  const g = pop(f, 2297); at(540, 960, g, () => { box(-330, -80, 660, 160, 30, '#fff6e6', 10); limb([[-310, 0], [310, 0]], '#e8484c', 14); words('HỖ TRỢ KHÔNG HOÀN LẠI', 0, 6, 50, '#6a707c'); });
  const ar = prog(f, 2270, 2330); for (let i = 0; i < 3; i++) { const q = (ar * 1.2 + i * .33) % 1; ZBILL(140 + 800 * q, 1200 + Math.sin(q * 6) * 25, .4, '', '#9fd8a0', q * 3); }
});
// 29. 8 triệu nghe nhiều nhưng phải trả
V(2354, f => {
  sunburst(f, '#e8484c', '#f06a6e');
  const n = Math.floor(prog(f, 2356, 2388) * 7) + 1; ZPILE(540, 1230, 1.0, n, f);
  const w = pop(f, 2388); at(540, 520, w, () => { box(-330, -100, 660, 200, 34, '#fff6e6', 11); words('NGHĨA VỤ TRẢ', 0, 6, 78, '#c23b3f'); }, -.03);
  TI(160, 1330, .6, { expr: 'strain', arms: 'hold', f });
  G(540, 360, K(f, 2354, 4), 'NGHE NHIỀU', '#ffe45e', 66);
});
// 30. biết mình trả ra sao
V(2448, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  const p = pop(f, 2450); at(640, 860, p, () => { ZDOC(0, 0, 1.0, .03); for (let i = 0; i < 4; i++) { box(-160, -110 + i * 70, 54, 54, 10, '#fff', 7); if (f > 2480 + i * 10) limb([[-148, -86 + i * 70], [-138, -70 + i * 70], [-116, -100 + i * 70]], '#1f7a43', 12); } });
  TI(240, 1330, .85, { expr: 'smug', arms: 'think', f });
  ZCAL(240, 780, .6 * pop(f, 2490), '·', f);
  G(540, 420, K(f, 2448, 4), 'BIẾT MÌNH TRẢ RA SAO', '#ffe45e', 62);
});
// 31. kết: nghĩ tới ai
V(2532, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  TI(540, 1330, .85, { expr: 'happy', arms: 'think', f });
  const a = pop(f, 2536), b = pop(f, 2566);
  at(220, 760, a, () => { ell(0, 0, 190, 150, '#fff6e6', 10); ZPAWN(0, 80, .6, '#4c9a52', f); });
  at(860, 740, b, () => { ell(0, 0, 190, 150, '#fff6e6', 10); ZPAWN(0, 80, .5, '#3f74b5', f, { bag: 1 }); });
  for (let i = 0; i < 2; i++) at(220 + i * 640, 545 + Math.sin(f * .12 + i) * 10, 1, () => words('?', 0, 0, 110, '#ffe45e', 14));
  big('BẠN NGHĨ TỚI AI?', 540, 400, K(f, 2532, 4), 110, '#ffe45e', -.02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTALX; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [151, 364, 606, 906, 1347, 1628, 1878, 2045, 2260, 2448, 2532]);
