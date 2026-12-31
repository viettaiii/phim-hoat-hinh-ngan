const TOTAL = 2906;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 133 : 136); if (l2) ctx.fillText(l2, 44, 195); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZNIGHT = (f, top = '#262a5c', bot = '#5a4c8c') => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 24; i++) ell((i * 173) % 1100, 120 + (i * 97) % 900, 5 + (i % 3) * 2, 5 + (i % 3) * 2, 'rgba(255,241,166,' + (.5 + .4 * Math.sin(f * .1 + i)) + ')', 0); box(-300, 1300, 1700, 900, 0, '#3d3868', 8); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => ZSTAR(0, 0, 26, f, i));
const ZBOOK = (x, y, s, col, label, rot = 0, sz = 56) => at(x, y, s, () => { box(-110, -150, 220, 300, 14, col, 10); box(-110, -150, 36, 300, 12, 'rgba(0,0,0,.22)', 6); box(-52, -100, 146, 120, 8, '#fff6e6', 6); if (label) words(label, 20, -38, sz * .62, INK); for (let k = 0; k < 3; k++) limb([[-52 + 0, 60 + k * 26], [80, 60 + k * 26]], 'rgba(255,255,255,.55)', 7); }, rot);
const ZPILE = (x, y, s, n, f) => at(x, y, s, () => { const C = ['#3f74b5', '#c23b3f', '#4c9a52', '#f6a63a', '#7d4a9c', '#2f9aa8']; for (let i = 0; i < n; i++) { const w = 300 - (i % 3) * 30, dx = Math.sin(i * 2.1 + f * .02) * 14; box(-w / 2 + dx, -i * 56 - 56, w, 52, 10, C[i % 6], 8); box(-w / 2 + 20 + dx, -i * 56 - 40, w - 60, 8, 4, 'rgba(255,255,255,.55)', 0); } });
const ZGLOBE2 = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 300, 300, '#6fb0d8', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); const C = ['#f6a63a', '#7cc47a', '#e0484c', '#f7e05a', '#b06fb8', '#4fa8a0']; for (let k = 0; k < 6; k++) { const a = f * .012 + k * TAU / 6; poly([[0, 0], [Math.cos(a) * 340, Math.sin(a) * 340], [Math.cos(a + TAU / 6) * 340, Math.sin(a + TAU / 6) * 340]], C[k], 7); } ctx.restore(); ell(0, 0, 300, 300, 'rgba(0,0,0,0)', 12); ell(-110, -110, 50, 36, 'rgba(255,255,255,.35)', 0, -.6); });
const ZCAL = (x, y, s, l1, l2, f, a) => at(x, y, s * Math.max(.001, pop(f, a)), () => { box(-260, -240, 520, 480, 26, '#fff6e6', 11); box(-260, -240, 520, 100, 26, '#c23b3f', 11); words(l1, 0, -190, 64, '#fff6e6'); words(l2, 0, 20, 150, INK); });
const ZTIRE = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 100, 100, '#2f2f38', 10); ell(0, 0, 56, 56, '#cfd3dc', 8); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + rot; ell(Math.cos(a) * 32, Math.sin(a) * 32, 7, 7, '#6b7080', 4); } ell(0, 0, 12, 12, '#6b7080', 4); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + rot; limb([[Math.cos(a) * 88, Math.sin(a) * 88], [Math.cos(a) * 100, Math.sin(a) * 100]], '#555a68', 8); } }, rot);
const ZCAR = (x, y, s, f, open = 0) => at(x, y, s, () => { box(-300, -150, 600, 110, 40, '#c23b3f', 10); box(-180, -250, 330, 120, 40, '#d85a5e', 10); box(-150, -235, 130, 90, 14, '#cfeaff', 7); box(-5, -235, 130, 90, 14, '#cfeaff', 7); if (open) { poly([[200, -150], [300, -150], [330, -200]], '#a82233', 7); box(210, -140, 100, 40, 8, '#1f1a28', 6); } for (const wx of [-190, 190]) { ell(wx, -30, 62, 62, '#2f2f38', 10); ell(wx, -30, 30, 30, '#cfd3dc', 6); } });
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZPEN = (x, y, s, rot = 0) => at(x, y, s, () => { box(-14, -90, 28, 150, 6, '#f6c04a', 7); poly([[-14, 60], [14, 60], [0, 96]], '#f2d9a0', 6); box(-14, -110, 28, 26, 6, '#e0707a', 6); }, rot);
const ZPHONE = (x, y, s, rot = 0, fn) => at(x, y, s, () => { box(-120, -210, 240, 420, 30, '#2b2f3c', 10); box(-102, -180, 204, 360, 14, '#e8f1fb', 6); if (fn) fn(); }, rot);
const ZMAN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = Math.sin(f * .15 + (o.ph || 0)) * 5; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); });
const ZHOUR = (x, y, s, f) => at(x, y, s, () => { poly([[-90, -140], [90, -140], [0, 0]], 'rgba(255,255,255,.7)', 9); poly([[0, 0], [90, 140], [-90, 140]], 'rgba(255,255,255,.7)', 9); poly([[-40, 140], [40, 140], [0, 90]], '#f6c04a', 0); box(-110, -160, 220, 24, 8, '#a8663c', 8); box(-110, 136, 220, 24, 8, '#a8663c', 8); });
const ZCHECK = (x, y, s) => at(x, y, s, () => { limb([[-50, 6], [-14, 44], [60, -44]], '#1f7a43', 26); });

// ---------- cảnh ----------
// 1. móc: dự án phụ lớn hơn dự án chính
V(0, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const p = easeOut(prog(f, 8, 75));
  ZBOOK(lerp(540, 150, p), 1050 + p * 40, 2.4 - p * .6, '#3f74b5', 'CHÍNH', -.1 * p);
  ZBOOK(lerp(760, 700, p), 1100 - p * 40, .7 + p * 1.9, '#f6a63a', 'PHỤ', .05 * p);
  const s = 1 + .03 * Math.sin(f * .3);
  big('DỰ ÁN PHỤ', 540, 310, s, 170, '#fff6e6', -.03);
  big('LỚN HƠN CHÍNH?', 540, 500, s, 112, '#ffe45e', .02);
  for (let i = 0; i < 4; i++) ZSPARK(150 + i * 260, 640 + (i % 2) * 60, .9, f, i);
});
// 2. Wikipedia 25 tuổi
V(97, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZGLOBE2(540, 840, 1.25 + .02 * Math.sin(f * .1), f);
  big('WIKIPEDIA', 540, 330, K(f, 97, 4), 120, '#fff6e6', -.02);
  const q = pop(f, 140); if (q > 0) at(540, 840, q, () => { ell(0, 0, 190, 190, '#ffe45e', 14); words('25', 0, 6, 190, INK); });
  G(540, 1230, K(f, 150, 4), 'TUỔI', '#fff6e6', 78);
  for (let i = 0; i < 6; i++) ZSPARK(110 + i * 170, 560 + (i % 3) * 400, 1, f, i);
});
// 3. ra mắt 15/1/2001
V(191, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAL(540, 930, 1.5, '15/1', '2001', f, 195);
  ZGLOBE2(850, 1130, .4 * pop(f, 280), f);
  G(540, 330, K(f, 191, 4), 'RA MẮT', '#ffe45e', 84);
  ZSRC(f, 191, 345, 'Theo chính trang', 'Wikipedia tiếng Anh');
});
// 4. không phải kế hoạch đầu tiên
V(345, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  ZGLOBE2(540, 800, 1.1, f);
  const q = pop(f, 360); at(540, 800, q, () => { ctx.save(); ctx.lineWidth = 60; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-250, -250); ctx.lineTo(250, 250); ctx.stroke(); ctx.lineWidth = 36; ctx.strokeStyle = '#e0484c'; ctx.stroke(); ctx.restore(); });
  big('KHÔNG PHẢI', 540, 330, K(f, 345, 3), 120, '#fff6e6', -.02);
  big('ĐẦU TIÊN', 540, 1230, K(f, 360, 3), 130, '#ffe45e', .02);
  TI(180, 1330, .8, { expr: 'shock', arms: 'shrug', f });
});
// 5. Nupedia 9/3/2000
V(411, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  ZBOOK(380, 900, 2.6 * pop(f, 414), '#3f74b5', 'NUPEDIA', -.04, 44);
  ZCAL(830, 1000, .9, '9/3', '2000', f, 459);
  G(540, 400, K(f, 411, 4), 'NUPEDIA', '#ffe45e', 90);
});
// 6. chuyên gia viết và duyệt
V(526, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  at(540, 760, pop(f, 530), () => { box(-290, -330, 580, 660, 22, '#fff6e6', 11); box(-250, -290, 500, 80, 10, '#3f74b5', 8); words('BÁCH KHOA', 0, -250, 60, '#fff6e6'); for (let i = 0; i < 6; i++) limb([[-230, -150 + i * 62], [-230 + (i % 3 === 2 ? 270 : 460) * prog(f, 540 + i * 4, 556 + i * 4), -150 + i * 62]], '#8a909c', 14); });
  ZMAN(180, 1300, 1.0, '#3f74b5', f); ZMAN(380, 1300, 1.0, '#4c9a52', f, { ph: 2 }); ZMAN(860, 1300, 1.0, '#c23b3f', f, { ph: 4 });
  at(860, 1090, pop(f, 599), () => ZCHECK(0, 0, 1.2));
  G(540, 300, K(f, 526, 4), 'CHUYÊN GIA VIẾT + DUYỆT', '#fff6e6', 54);
});
// 7. cần nhiều thời gian
V(666, f => {
  ZNIGHT(f, '#3a3a60', '#6a5a9c');
  ZHOUR(540, 800, 2.6, f);
  for (let i = 0; i < 6; i++) { const q = ((f * 3 + i * 40) % 260) / 260; at(540, 640 + q * 500, 1, () => ell(0, 0, 8, 8, '#f6c04a', 0)); }
  TI(190, 1330, .8, { expr: 'strain', arms: 'hold', f });
  G(540, 400, K(f, 666, 4), 'CẦN NHIỀU THỜI GIAN', '#ffe45e', 62);
});
// 8. 10/1/2001 đề xuất trang wiki
V(753, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAL(330, 760, 1.2, '10/1', '2001', f, 755);
  ZBUB(760, 640, 440, ['TRANG', 'WIKI?'], '#fff6e6', pop(f, 826), 90);
  ZMAN(800, 1300, 1.0, '#f6a63a', f);
  G(540, 400, K(f, 753, 4), 'CÓ NGƯỜI ĐỀ XUẤT', '#ffe45e', 62);
});
// 9. năm ngày sau, dự án phụ ra đời
V(895, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZCAL(280, 760, .95, '10/1', '', f, 897); ZCAL(800, 760, .95, '15/1', '', f, 920);
  limb([[420, 760], [650, 760]], INK, 22); poly([[650, 720], [720, 760], [650, 800]], INK, 8);
  const q = pop(f, 940); ZBOOK(800, 1160, 1.2 * Math.max(.001, q), '#f6a63a', 'PHỤ', 0);
  G(540, 400, K(f, 895, 4), '5 NGÀY SAU', '#fff6e6', 80);
  for (let i = 0; i < 5; i++) ZSPARK(110 + i * 215, 1000, .9, f, i);
});
// 10. phương án dự phòng
V(1031, f => {
  ZROOM('#c9f0c0', '#8fc88f', 1300);
  const s = pop(f, 1036); at(540, 660, s, () => { box(-420, -150, 840, 300, 40, '#fff6e6', 12); words('PHƯƠNG ÁN', 0, -70, 110, INK); words('DỰ PHÒNG', 0, 60, 120, '#c23b3f'); });
  ZBOOK(250, 1180, 1.2, '#f6a63a', 'PHỤ', -.1);
  TI(780, 1330, .85, { expr: 'smug', arms: 'point', f });
  G(540, 330, K(f, 1031, 4), 'NÓI CHO ĐÚNG', '#ffe45e', 64);
});
// 11. lốp trong cốp
V(1128, f => {
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  ZCAR(540, 1230, 1.6, f, 1);
  const q = pop(f, 1140); ZTIRE(960, 1000 - 20 * Math.sin(f * .15), 1.0 * q, f * .02);
  limb([[900, 1040], [830, 1180]], '#e0484c', 9);
  G(540, 450, K(f, 1128, 4), 'LỐP NẰM TRONG CỐP', '#fff6e6', 58);
});
// 12. lốp dự phòng chạy xa hơn xe
V(1217, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  const cx = lerp(150, 380, prog(f, 1217, 1306)), tx = lerp(250, 1000, easeOut(prog(f, 1225, 1306)));
  ZCAR(cx, 1250, 1.2, f, 0);
  ZTIRE(tx, 1210, 1.1, f * .25 + tx * .02);
  for (let i = 0; i < 4; i++) limb([[tx - 130 - i * 60, 1190 + i * 12], [tx - 190 - i * 60, 1190 + i * 12]], 'rgba(255,255,255,.7)', 10);
  big('LỐP CHẠY XA HƠN', 540, 360, K(f, 1217, 3), 100, '#fff6e6', -.02);
  big('CẢ XE CHÍNH', 540, 520, K(f, 1250, 3), 110, '#ffe45e', .02);
});
// 13. bây giờ nó thế nào
V(1324, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZGLOBE2(540, 800, 1.3, f);
  const s = 1 + .04 * Math.sin(f * .3); words('?', 540, 800, 420 * s, '#fff6e6', 36);
  big('BÂY GIỜ?', 540, 330, K(f, 1324, 3), 140, '#ffe45e', -.02);
});
// 14. hơn 300 ngôn ngữ
V(1367, f => {
  ZNIGHT(f);
  ZGLOBE2(540, 860, 1.2, f);
  const L = ['A', 'Ă', 'B', 'Ж', '字', 'ñ', 'あ'];
  L.forEach((c, i) => { const a = f * .03 + i * TAU / L.length; ZBUB(540 + Math.cos(a) * 440, 860 + Math.sin(a) * 300, 150, [c], '#fff6e6', pop(f, 1410 + i * 6), 64); });
  G(540, 400, K(f, 1367, 4), '300+ NGÔN NGỮ', '#ffe45e', 76);
  ZSRC(f, 1367, 1536, 'Theo chính trang', 'Wikipedia, 11/2026');
});
// 15. hơn 69 triệu bài viết
V(1536, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  ZPILE(540, 1250, 1.4, Math.min(11, Math.floor((f - 1540) / 3) + 1), f);
  G(540, 380, K(f, 1536, 3), '69+ TRIỆU BÀI VIẾT', '#ffe45e', 66);
  ZSRC(f, 1536, 1594, 'Theo chính trang', 'Wikipedia, 11/2026');
});
// 16. hơn 2 tỉ lượt truy cập mỗi tháng
V(1594, f => {
  ZNIGHT(f, '#1f2250', '#4a3d82');
  for (let i = 0; i < 6; i++) { const q = pop(f, 1596 + i * 6); ZPHONE(150 + (i % 3) * 390, 640 + Math.floor(i / 3) * 460, .55 * q, (i - 2) * .06, () => { ell(0, 0, 50, 50, '#6fb0d8', 6); words('W', 0, 4, 60, INK); }); }
  big('2 TỈ LƯỢT', 540, 330, K(f, 1594, 3), 140, '#ffe45e', -.02);
  big('MỖI THÁNG', 540, 1220, K(f, 1626, 3), 100, '#fff6e6', .02);
  ZSRC(f, 1594, 1678, 'Theo chính trang', 'Wikipedia, 11/2026');
});
// 17. số của chính họ
V(1678, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  at(540, 760, pop(f, 1682), () => { box(-330, -220, 660, 440, 30, '#fff6e6', 12); words('SỐ DO TRANG', 0, -90, 70, INK); words('TỰ CÔNG BỐ', 0, 20, 90, '#c23b3f'); });
  TI(540, 1330, .85, { expr: 'smug', arms: 'shrug', f });
  G(540, 400, K(f, 1734, 3), 'SỐ CỦA CHÍNH HỌ', '#ffe45e', 62);
});
// 18. tiếng Anh vượt 2 triệu bài 9/9/2007
V(1794, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  ZPILE(300, 1250, 1.2, 8, f);
  ZCAL(780, 780, 1.1, '9/9', '2007', f, 1842);
  big('2 TRIỆU BÀI', 540, 330, K(f, 1794, 3), 130, '#fff6e6', -.02);
  big('BẢN TIẾNG ANH', 540, 1180, K(f, 1800, 3), 90, '#ffe45e', .02);
  ZSRC(f, 1794, 1915, 'Theo chính trang', 'Wikipedia');
});
// 19. giờ nhìn lại, điều thú vị
V(1915, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  TI(540, 1330, .95, { expr: 'happy', arms: 'think', f });
  at(780, 640, 1, () => { for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r, r * .8, '#fff6e6', 8); }); words('💡', 780, 640, 140, INK);
  big('ĐIỀU THÚ VỊ', 540, 380, K(f, 1941, 3), 130, '#ffe45e', -.02);
});
// 20. Nupedia an toàn
V(1983, f => {
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  ZBOOK(540, 690, 1.6, '#3f74b5', 'NUPEDIA', 0, 40);
  ZMAN(280, 1300, .8, '#3f74b5', f);
  for (let i = 0; i < 4; i++) ZMAN(560 + i * 130, 1300, .8, '#4c9a52', f, { ph: i });
  G(300, 960, K(f, 2022, 3), 'ÍT NGƯỜI VIẾT', '#fff6e6', 46); G(790, 960, K(f, 2046, 3), 'NHIỀU NGƯỜI DUYỆT', '#fff6e6', 46);
  G(540, 330, K(f, 1983, 3), 'PHƯƠNG ÁN AN TOÀN', '#c9f0c0', 62);
});
// 21. Wikipedia mạo hiểm
V(2080, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZGLOBE2(540, 780, .9, f);
  const C = ['#3f74b5', '#4c9a52', '#c23b3f', '#f6a63a', '#7d4a9c', '#2f9aa8'];
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + f * .01, x = 540 + Math.cos(a) * 440, y = 780 + Math.sin(a) * 300; ZMAN(x, y + 120, .5, C[i], f, { ph: i }); ZPEN(x + 60, y - 10 + Math.sin(f * .3 + i) * 10, .8, .5); }
  G(540, 400, K(f, 2080, 3), 'PHƯƠNG ÁN MẠO HIỂM', '#fff6e6', 58);
  G(300, 1230, K(f, 2133, 3), 'NHIỀU NGƯỜI VIẾT', '#fff6e6', 46); G(800, 1230, K(f, 2158, 3), 'AI CŨNG SỬA', '#ffe45e', 52);
});
// 22. thành thứ mở ra mỗi ngày
V(2201, f => {
  ZNIGHT(f, '#262a5c', '#5a4c8c');
  ZPHONE(540, 800, 2.0, 0, () => { ZGLOBE2(0, 0, .22, f); });
  for (let i = 0; i < 3; i++) at(540, 800, 1, () => { const a = f * .05 + i * 2.1; ell(Math.cos(a) * 330, Math.sin(a) * 230, 14, 14, '#ffe45e', 0); });
  TI(200, 1330, .8, { expr: 'happy', arms: 'hold', f });
  G(540, 400, K(f, 2201, 4), 'MỞ RA MỖI NGÀY', '#ffe45e', 70);
  ZSPARK(880, 1200, 1, f, 1);
});
// 23. phương án dự phòng của bạn
V(2384, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(300, 1330, .95, { expr: 'smug', arms: 'think', f });
  const it = [[720, 'CÔNG VIỆC', 'TAY TRÁI', 2443], [720, 'KÊNH NHỎ', 'LÀM CHO VUI', 2482]];
  it.forEach(([x, a, b, st], i) => { const q = pop(f, st); if (q > 0) at(x - (i ? 0 : 0), 650 + i * 330, q, () => { box(-210, -120, 420, 240, 30, '#fff6e6', 10); words(a, 0, -35, 52, INK); words(b, 0, 40, 52, '#c23b3f'); }); });
  big('BẠN CŨNG CÓ?', 540, 380, K(f, 2384, 3), 120, '#ffe45e', -.02);
});
// 24. làm đều đặn bởi nhiều người sẽ lớn hơn
V(2547, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  const g = prog(f, 2560, 2700);
  ZBOOK(250, 1090, 2.0, '#3f74b5', 'CHÍNH', -.05);
  ZBOOK(740, 1180 - g * 80, .8 + 1.8 * g, '#f6a63a', 'PHỤ', .03);
  for (let i = 0; i < 4; i++) ZMAN(440 + i * 120, 1310, .45, ['#c23b3f', '#4c9a52', '#7d4a9c', '#2f9aa8'][i], f, { ph: i });
  G(540, 400, K(f, 2547, 3), 'ĐỀU ĐẶN + NHIỀU NGƯỜI', '#fff6e6', 54);
  G(540, 560, K(f, 2625, 3), 'LỚN HƠN PHƯƠNG ÁN CHÍNH', '#ffe45e', 50);
});
// 25. đừng vội gạch
V(2674, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  at(540, 800, pop(f, 2678), () => { box(-330, -330, 660, 660, 22, '#fff6e6', 11); words('DỰ PHÒNG', 0, -270, 64, '#c23b3f'); for (let i = 0; i < 4; i++) { const y = -170 + i * 110; limb([[-250, y], [160, y]], '#8a909c', 14); } });
  ZPEN(780, 560 + Math.sin(f * .2) * 14, 1.6, .9);
  ZMAN(190, 1300, .9, '#3f74b5', f);
  at(540, 800, pop(f, 2779), () => { ctx.save(); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-250, 150); ctx.lineTo(250, 150); ctx.stroke(); ctx.restore(); ell(300, -100, 90, 90, '#ffe45e', 10); words('✖', 300, -96, 80, INK); });
  big('ĐỪNG VỘI GẠCH', 540, 380, K(f, 2674, 3), 120, '#ffe45e', -.02);
});
// 26. kết: câu hỏi
V(2817, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZBOOK(250, 960, 2.2, '#3f74b5', 'CHÍNH', -.08); ZBOOK(790, 960, 1.6 + .15 * Math.sin(f * .15), '#f6a63a', '?', .08, 110);
  limb([[420, 960], [620, 960]], '#fff6e6', 18); poly([[620, 920], [690, 960], [620, 1000]], '#fff6e6', 8);
  TI(540, 1310, .85, { expr: 'smug', arms: 'think', f });
  big('DỰ PHÒNG NÀO', 540, 340, K(f, 2817, 3), 120, '#fff6e6', -.02);
  big('CỦA BẠN?', 540, 520, K(f, 2851, 3), 150, '#ffe45e', .02);
  for (let i = 0; i < 5; i++) ZSPARK(110 + i * 215, 720 + (i % 2) * 40, 1, f, i);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [97, 345, 526, 895, 1128, 1324, 1536, 1915, 2201, 2547, 2817]);
