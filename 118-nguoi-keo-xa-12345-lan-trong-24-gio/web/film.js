const TOTAL = 2665;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 134); if (l2) ctx.fillText(l2, 44, 196); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZRAYS = (f, cx, cy, a = .13, n = 9, sp = .004) => { for (let i = 0; i < n; i++) { const t = i * TAU / n + f * sp, w = .5 * TAU / n; poly([[cx, cy], [cx + Math.cos(t) * 1500, cy + Math.sin(t) * 1500], [cx + Math.cos(t + w) * 1500, cy + Math.sin(t + w) * 1500]], `rgba(255,246,200,${a})`, 0); } };
const ZDOTS = (f, n = 14, col = 'rgba(255,255,255,.28)', top = 120, bot = 1300) => { for (let i = 0; i < n; i++) { const sp = 1.1 + (i % 4) * .5, y = bot - ((f * sp + i * 97) % (bot - top)), x = 60 + (i * 211) % 960 + Math.sin(f * .04 + i) * 24; ell(x, y, 9 + (i % 3) * 5, 9 + (i % 3) * 5, col, 0); } };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZCLOCK = (x, y, s, f, rate = .08) => at(x, y, s, () => { ell(0, 0, 130, 130, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.cos(a) * 100, Math.sin(a) * 100], [Math.cos(a) * 116, Math.sin(a) * 116]], INK, 6); } limb([[0, 0], [Math.cos(f * rate) * 90, Math.sin(f * rate) * 90]], '#c23b3f', 8); limb([[0, 0], [Math.cos(f * rate / 12) * 60, Math.sin(f * rate / 12) * 60]], INK, 12); ell(0, 0, 10, 10, INK, 0); });
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = o.tired ? Math.sin(f * .12) * 5 : 0; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, o.tired ? 2 : 6, INK, 0); limb(o.tired ? [[-18, -204 + bob], [18, -208 + bob]] : [[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); if (o.arms) { limb([[-48, -140], [-92, -250]], col, 26); limb([[48, -140], [92, -250]], col, 26); } });
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZBAR = (x, y, w = 620, floor = 0) => { if (floor) { box(x - w / 2 - 20, y, 40, floor - y, 8, '#6d7480', 8); box(x + w / 2 - 20, y, 40, floor - y, 8, '#6d7480', 8); } limb([[x - w / 2, y], [x + w / 2, y]], '#c9cfd8', 26); };
const ZCALC = (x, y, s, t) => at(x, y, s, () => { box(-190, -270, 380, 540, 36, '#3f4a5c', 10); box(-160, -240, 320, 120, 16, '#cfe8c4', 7); words(t, 0, -178, t.length > 6 ? 60 : 96, INK); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) box(-150 + c * 104, -90 + r * 88, 92, 74, 14, c === 2 && r === 0 ? '#e8484c' : '#e8ecf2', 6); });
const ZBOOK = (x, y, s, t, col = '#3f74b5') => at(x, y, s, () => { box(-190, -250, 380, 500, 22, col, 12); box(-190, -250, 44, 500, 14, 'rgba(0,0,0,.2)', 0); words(t, 12, -20, t.length > 8 ? 62 : 80, '#fff6e6'); star(10, -150, 40, '#ffe45e', 5); });
const ZCOUNT = (x, y, s, n, w = 360) => at(x, y, s, () => { box(-w / 2, -90, w, 180, 28, '#1d1f40', 12); words(n, 0, 6, 120, '#7dffb0'); });
const ZDUMB = (x, y, s, rot = 0) => at(x, y, s, () => { limb([[-120, 0], [120, 0]], '#8a909c', 24); for (const d of [-1, 1]) { box(d * 130 - 30, -80, 60, 160, 16, '#4d535e', 9); box(d * 190 - 22, -56, 44, 112, 12, '#4d535e', 9); } }, rot);
const ZPHONE = (x, y, s, f) => at(x, y, s, () => { box(-190, -340, 380, 680, 50, '#2f2430', 10); box(-160, -290, 320, 580, 22, '#f4eefb', 0); });
const ZREP = (f, a, per) => { const t = ((f - a) % per) / per; return Math.abs(Math.sin(t * Math.PI)); };
const ZPULL = (x, bar, s, f, a, per, col, expr = 'strain') => { const L = ZREP(f, a, per) * 90 * s; TI(x, bar + 690 * s - L, s, { expr, arms: 'up', f }); };

// ---------- cảnh ----------
// 1. mục tiêu kéo xà 10 cái
V(0, f => {
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .12, 9, .006); ZDOTS(f, 10);
  ZBAR(540, 760, 700, 1330);
  TI(540, 760 + 690 * .8 - ZREP(f, 8, 36) * 70, .8, { expr: 'strain', arms: 'up', f });
  sweat(660, 1010, f); sweat(430, 1030, f, 1);
  const s = 1 + .03 * Math.sin(f * .3);
  big('KÉO XÀ', 540, 330, s, 165, '#fff6e6', -.03); big('10 CÁI?', 540, 510, s, 165, '#ffe45e', .02);
  ZCOUNT(880, 1000, K(f, 34, 0), '10');
});
// 2. có người kéo 12.345 cái
V(87, f => {
  const a = 87;
  box(-300, -300, 1700, 2600, 0, '#2f3560', 0); ZRAYS(f, 540, 760, .09, 11, .006);
  for (let i = 0; i < 8; i++) ZSTAR(80 + i * 130, 1340 - (i % 3) * 20 - 880 + (i % 3) * 60, 14, f, i);
  const g = easeOut(prog(f, a + 8, a + 60));
  box(640, 1340 - 800 * g, 280, 800 * g + 4, 14, '#e8484c', 11);
  box(150, 1310, 120, 30, 8, '#7dffb0', 8);
  big('12.345', 540, 300, 1 + .035 * Math.sin(f * .3), 240, '#ffe45e', -.02);
  big('CÁI!', 540, 470, K(f, 121, 0), 130, '#fff6e6', .02);
  G(210, 960, K(f, a, 30), '10', '#fff0c9', 70);
  ZPAWN(210, 1330, .5, '#4c9a72', f); ZPAWN(780, 1340, .45, '#e0707f', f, { tired: true });
});
// 3. không phải số điện thoại
V(171, f => {
  const a = 171;
  ZROOM('#c9d3e8', '#8a909c', 1330); ZRAYS(f, 540, 800, .1, 9, .005);
  ZPHONE(540, 880, 1.0, f);
  cross(f, a + 34, 540, 880, 250);
  words('12345', 540, 760, 100, INK);
  big('SỐ ĐIỆN THOẠI?', 540, 300, K(f, a), 112, '#fff6e6', -.02);
  big('KHÔNG!', 540, 1210, K(f, a, 34), 150, '#e8484c', .03);
});
// 4. theo trang Guinness, tổng kết 2026
V(225, f => {
  const a = 225;
  ZROOM('#f2d58a', '#c9a060', 1330); ZRAYS(f, 540, 760, .16, 10, .006);
  ZBOOK(540, 820, pop(f, a) * 1.15, 'KỶ LỤC');
  G(540, 400, K(f, a, 40), 'TỔNG KẾT 2026', '#fff6e6', 84);
  for (let i = 0; i < 6; i++) ZSTAR(120 + i * 170, 1130 + (i % 2) * 60, 16, f, i);
  ZSRC(f, a, 560, 'Nguồn: Guinness World Records');
});
// 5. người Mexico kéo xà trong 24 giờ
V(343, f => {
  const a = 343;
  ZROOM('#cfe3ea', '#8fa7b8', 1330); ZRAYS(f, 540, 700, .12, 10, -.005);
  ZBAR(330, 800, 520, 1330);
  ZPAWN(330, 800 + 330 - ZREP(f, a, 30) * 60, 1.5, '#e0707f', f, { arms: 1 });
  G(330, 470, K(f, a, 4), 'MEXICO', '#c9f0c0', 80);
  ZCLOCK(800, 600, 1.15, f, .5);
  const ar = prog(f, 403, 464);
  ctx.beginPath(); ctx.arc(800, 600, 175, -Math.PI / 2, -Math.PI / 2 + ar * TAU); ctx.lineWidth = 24; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke();
  big('24 GIỜ', 800, 900, K(f, 403, 0), 120, '#ffe45e', .02);
  ZCOUNT(800, 1090, K(f, 380, 0), '12.345', 400);
});
// 6. kỷ lục ngày 31 tháng Một
V(483, f => {
  const a = 483;
  ZROOM('#dcd0f0', '#9a8ab8', 1330); ZRAYS(f, 540, 700, .12, 9, .005);
  at(540, 760, pop(f, a), () => { box(-330, -380, 660, 760, 24, '#fff6e6', 12); box(-330, -380, 660, 150, 24, '#c23b3f', 12); words('THÁNG MỘT', 0, -305, 90, '#fff6e6'); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) box(-290 + c * 120, -190 + r * 130, 100, 100, 10, r === 3 && c === 2 ? '#ffd1d1' : '#efe8f3', 6); words('31', 0 - 50 + 0, 330 - 130 + 0, 76, '#c23b3f'); const k = easeOut(prog(f, a + 30, a + 52)); ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#e8484c'; ctx.beginPath(); ctx.ellipse(-50, 200, 70 * k, 62 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); });
  big('NGÀY 31', 540, 280, K(f, a + 20), 150, '#ffe45e', -.03);
  TI(850, 1330, .75, { expr: 'smug', arms: 'point', f });
});
// 7. mình thử tính
V(561, f => {
  const a = 561;
  ZROOM('#c9d3e8', '#8a909c', 1330); ZRAYS(f, 540, 800, .1, 9, .005);
  ZCALC(300, 880, pop(f, a) * 1.2, '0');
  TI(780, 1330, .85, { expr: 'smug', arms: 'think', f });
  big('THỬ TÍNH', 540, 330, K(f, a, 6), 150, '#fff6e6', -.02);
  ZBUB(790, 560, 380, ['DỄ HÌNH DUNG'], '#fff6e6', K(f, a, 20), 52);
});
// 8. 12.345 chia 24 giờ
V(620, f => {
  const a = 620;
  ZROOM('#cfe3ea', '#8fa7b8', 1330); ZRAYS(f, 540, 760, .12, 10, .005);
  ZCALC(540, 900, 1.5, f < 658 ? '12.345' : '12.345÷24');
  ZCLOCK(840, 400, K(f, 658, 0) * .9, f, .5);
  big('12.345', 300, 330, K(f, a), 130, '#ffe45e', -.03);
  big('÷ 24 GIỜ', 540, 1180, K(f, 658, 0), 110, '#fff6e6', .02);
});
// 9. chia đều: 514 lần mỗi giờ
V(718, f => {
  const a = 718;
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .12, 9, .006);
  for (let i = 0; i < 24; i++) { const s = pop(f, a + 4 + i * 1.6); if (s > 0) at(150 + (i % 6) * 156, 560 + Math.floor(i / 6) * 120, s, () => { box(-60, -45, 120, 90, 16, '#fff6e6', 9); ell(0, 0, 24, 24, '#4c9a72', 6); }); }
  G(540, 340, K(f, a, 4), 'CHIA ĐỀU', '#fff6e6', 100);
  big('≈ 514', 540, 1040, K(f, 742, 0), 230, '#ffe45e', -.02);
  big('LẦN MỖI GIỜ', 540, 1230, K(f, 742, 20), 100, '#fff6e6', .02);
});
// 10. hơn tám lần mỗi phút
V(810, f => {
  const a = 810;
  ZROOM('#9ad0b0', '#6aa088', 1330); ZRAYS(f, 540, 700, .14, 9, -.006);
  ZBAR(300, 840, 460, 1330);
  TI(300, 840 + 690 * .75 - ZREP(f, a, 14) * 66, .75, { expr: 'strain', arms: 'up', f });
  ZCLOCK(790, 800, 1.0, f, .9);
  big('> 8', 540, 330, K(f, a), 230, '#ffe45e', -.03);
  big('LẦN / PHÚT', 540, 520, K(f, a, 10), 105, '#fff6e6', .02);
});
// 11. phép tính của mình, không phải của Guinness
V(863, f => {
  const a = 863;
  ZROOM('#dcd0f0', '#9a8ab8', 1330); ZRAYS(f, 540, 760, .1, 9, .005);
  ZCALC(300, 860, pop(f, a) * 1.0, '12.345÷24');
  G(300, 450, K(f, a, 6), 'CỦA MÌNH', '#c9f0c0', 74);
  ZBOOK(780, 860, pop(f, 903) * .8, 'KỶ LỤC');
  big('✖', 780, 1120, K(f, 920), 150, '#e8484c', 0);
  G(790, 450, K(f, 903, 4), 'KHÔNG PHẢI', '#fde3e3', 52);
});
// 12. chia đều chỉ là cách tính cho dễ nhìn
V(942, f => {
  const a = 942;
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .12, 9, .006);
  for (let i = 0; i < 12; i++) at(130 + (i % 6) * 164, 720, 1, () => box(-64, -150, 128, 300, 14, '#fff6e6', 9));
  for (let i = 0; i < 12; i++) { const h = 300 * (.55 + .4 * prog(f, a + 6 + i * 3, a + 26 + i * 3)); const [x] = [130 + (i % 6) * 164]; if (i < 6) box(x - 50, 870 - h * .5, 100, h * .5, 10, '#e8484c', 8); }
  G(540, 330, K(f, a), 'CHIA ĐỀU', '#fff6e6', 100);
  G(540, 1160, K(f, a + 20), 'CHO DỄ NHÌN', '#fff0c9', 90);
});
// 13. 8 lần mỗi phút, phút này sang phút khác
V(1014, f => {
  const a = 1014;
  ZROOM('#cfe3ea', '#8fa7b8', 1330); ZRAYS(f, 540, 700, .1, 10, .005);
  const sp = ((f - a) * 5) % 220;
  for (let i = -1; i < 6; i++) { const x = i * 220 - sp + 130; if (x < 110 || x > 970) continue; at(x, 800, 1, () => { box(-95, -110, 190, 220, 18, '#fff6e6', 9); words('PHÚT', 0, -50, 54, INK); for (let k = 0; k < 8; k++) ell(-70 + (k % 4) * 46, 10 + Math.floor(k / 4) * 46, 14, 14, k < 8 * Math.min(1, (f % 40) / 40 + .1) ? '#e8484c' : '#d8cfe0', 4); }); }
  limb([[-100, 940], [1200, 940]], '#8a909c', 14);
  big('8 LẦN', 540, 330, K(f, a), 200, '#ffe45e', -.03); big('MỖI PHÚT', 540, 520, K(f, a, 8), 130, '#fff6e6', .02);
  TI(540, 1330, .55, { expr: 'strain', arms: 'up', f });
});
// 14. suốt một ngày một đêm
V(1112, f => {
  const a = 1112;
  box(-300, -300, 880, 2600, 0, '#8fd0f0', 0); box(580, -300, 880, 2600, 0, '#262a5c', 0);
  ell(300, 520, 100, 100, '#fff1a6', 8); ell(780, 520, 90, 90, '#fff6e6', 8); ell(810, 500, 80, 80, '#262a5c', 0);
  for (let i = 0; i < 6; i++) ZSTAR(640 + (i % 3) * 120, 300 + Math.floor(i / 3) * 360, 14, f, i);
  box(-300, 1100, 880, 600, 0, '#b9d98a', 8); box(580, 1100, 880, 600, 0, '#3a3568', 8);
  big('MỘT NGÀY', 300, 280, K(f, a), 100, '#fff6e6', -.03); big('MỘT ĐÊM', 780, 280, K(f, 1130), 100, '#ffe45e', .03);
  const x = 150 + ((f - a) * 10) % 780; TI(x, 1330, .6, { expr: 'strain', arms: 'up', walk: null, f });
});
// 15. nghe tưởng là sức mạnh
V(1161, f => {
  const a = 1161;
  ZROOM('#9a8ab8', '#6d5470', 1330); ZRAYS(f, 540, 760, .09, 9, .005);
  const s = pop(f, a); ZDUMB(540, 760, s * 1.5, Math.sin(f * .1) * .08);
  big('SỨC MẠNH?', 540, 330, K(f, a, 4), 150, '#fff6e6', -.02);
  TI(540, 1330, .8, { expr: 'smug', arms: 'shrug', f });
  at(860, 560, K(f, a, 20), () => words('?', 0, Math.sin(f * .15) * 8, 220, '#ffe45e', 20));
});
// 16. nhưng bài viết nhấn mạnh điều khác
V(1223, f => {
  const a = 1223;
  ZROOM('#dcd0f0', '#9a8ab8', 1330); ZRAYS(f, 540, 760, .1, 9, .005);
  at(540, 760, pop(f, a), () => { box(-300, -330, 600, 660, 22, '#fff6e6', 12); box(-300, -330, 600, 90, 22, '#3f74b5', 12); words('BÀI VIẾT', 0, -285, 62, '#fff6e6'); for (let i = 0; i < 7; i++) box(-240, -190 + i * 66, i % 3 === 1 ? 300 : 480, 20, 10, i === 3 ? '#ffe45e' : '#cfc6d8', i === 3 ? 4 : 0); });
  const q = easeOut(prog(f, a + 20, a + 44));
  G(540, 280, K(f, a, 8), 'ĐIỀU KHÁC', '#ffe45e', 100);
  ZDUMB(210, 1230, .5, 0); cross(f, a + 14, 210, 1230, 90);
  TI(840, 1330, .8, { expr: 'flat', arms: 'point', f });
});
// 17. tập hơn năm năm
V(1269, f => {
  const a = 1269;
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .12, 9, .006);
  for (let i = 0; i < 5; i++) { const s = pop(f, a + 6 + i * 9); if (s > 0) at(130 + i * 205, 800, s, () => { box(-85, -150, 170, 300, 18, '#fff6e6', 10); box(-85, -150, 170, 70, 18, '#c23b3f', 10); words('NĂM', 0, -114, 44, '#fff6e6'); words(String(i + 1), 0, 40, 130, INK); }); }
  big('HƠN 5 NĂM', 540, 330, K(f, a), 150, '#fff6e6', -.02);
  big('TẬP MỖI NGÀY', 540, 1090, K(f, a, 40), 100, '#ffe45e', .02);
});
// 18. năm năm = sáu mươi tháng
V(1331, f => {
  const a = 1331;
  ZROOM('#cfe3ea', '#8fa7b8', 1330); ZRAYS(f, 540, 700, .1, 10, .005);
  const n = Math.floor(60 * easeOut(prog(f, a + 20, a + 46)));
  for (let i = 0; i < 60; i++) ell(110 + (i % 12) * 78, 620 + Math.floor(i / 12) * 92, 28, 28, i < n ? '#e8484c' : '#d8cfe0', 6);
  big('5 NĂM', 540, 330, K(f, a), 170, '#fff6e6', -.03);
  big('= 60 THÁNG', 540, 1090, K(f, 1351, 0), 140, '#ffe45e', .02);
});
// 19. đáng học không phải con số
V(1396, f => {
  const a = 1396;
  ZROOM('#9a8ab8', '#6d5470', 1330); ZRAYS(f, 540, 760, .09, 9, .005);
  big('12.345', 400, 620, 1, 180, 'rgba(255,246,230,.8)', -.02);
  big('✖', 930, 620, K(f, a + 34), 150, '#e8484c', 0);
  big('KHÔNG PHẢI', 540, 300, K(f, a), 120, '#fff6e6', -.02);
  big('CON SỐ', 540, 1000, K(f, a + 30), 150, '#ffe45e', .02);
  TI(540, 1330, .6, { expr: 'smug', arms: 'hang', f });
});
// 20. câu nói khi được hỏi bí quyết
V(1481, f => {
  const a = 1481;
  ZROOM('#c9d3e8', '#8a909c', 1330); ZRAYS(f, 540, 760, .1, 9, .005);
  TI(300, 1330, .85, { expr: 'happy', arms: 'hold', f });
  ZBUB(660, 640, 600, ['?', '?', '?'].slice(0, 1), '#fff6e6', K(f, a, 14), 220);
  big('BÍ QUYẾT?', 540, 300, K(f, a), 150, '#ffe45e', -.02);
  at(860, 1050, K(f, a, 30), () => { ell(0, 0, 48, 48, '#ffd24a', 9); ell(0, 0, 18, 18, '#fff0a0', 5); box(40, -12, 150, 24, 10, '#ffd24a', 8); });
});
// 21. ba thứ: kỷ luật, niềm tin, một đội
V(1553, f => {
  const a = 1553;
  ZROOM('#f2d58a', '#c9a060', 1330); ZRAYS(f, 540, 700, .14, 10, .006);
  big('3 THỨ', 540, 280, K(f, a, 4), 170, '#fff6e6', -.03);
  const L = [[1624, 'KỶ LUẬT', '#fde3e3'], [1640, 'NIỀM TIN', '#cfeaff'], [1660, 'MỘT ĐỘI', '#c9f0c0']];
  L.forEach(([t, s, c], i) => { const k = pop(f, t, 10); at(540, 560 + i * 250, 1, () => { box(-400, -100, 800, 200, 36, 'rgba(255,246,230,.35)', 8); }); if (k > 0) at(540, 560 + i * 250, k, () => { box(-400, -100, 800, 200, 36, c, 11); words(s, 0, 6, 100, INK); }); });
  ZSRC(f, a, 1690, 'Nguồn: Guinness World Records');
});
// 22. còn một đội là phần nhiều người quên
V(1691, f => {
  const a = 1691;
  ZROOM('#c9d3e8', '#8a909c', 1330); ZRAYS(f, 540, 760, .1, 9, .005);
  box(140, 560, 800, 190, 36, '#fde3e3', 9); words('KỶ LUẬT', 540, 656, 90, 'rgba(59,31,63,.35)');
  box(140, 780, 800, 190, 36, '#cfeaff', 9); words('NIỀM TIN', 540, 876, 90, 'rgba(59,31,63,.35)');
  const g = 1 + .05 * Math.sin(f * .25); at(540, 1100, g, () => { ell(0, 0, 520, 150, 'rgba(255,228,94,.5)', 0); box(-400, -100, 800, 200, 36, '#c9f0c0', 12); words('MỘT ĐỘI', 0, 6, 100, INK); });
  big('PHẦN NGƯỜI QUÊN', 540, 330, K(f, a), 100, '#fff6e6', -.02);
  at(900, 1050, K(f, a, 20), () => words('?', 0, Math.sin(f * .15) * 8, 200, '#ffe45e', 18));
});
// 23. chuyện của một người nhưng cả đội đứng sau
V(1760, f => {
  const a = 1760;
  ZROOM('#9ad0b0', '#6aa088', 1330); ZRAYS(f, 540, 760, .12, 9, .006);
  ZBAR(540, 640, 500, 1330);
  const n = Math.floor(8 * prog(f, 1818, 1870));
  for (let i = 0; i < n; i++) ZPAWN(110 + i * 128, 1190 + (i % 2) * 40, .5, ['#4c9a72', '#3f74b5', '#7d6bb0', '#f6b04a'][i % 4], f);
  ZPAWN(540, 1100 - ZREP(f, a, 36) * 30, 1.25, '#e0707f', f, { arms: 1 });
  big('MỘT NGƯỜI', 540, 280, K(f, a), 130, '#fff6e6', -.02);
  big('+ CẢ ĐỘI', 540, 430, K(f, 1818), 130, '#ffe45e', .02);
});
// 24. suy luận của mình
V(1895, f => {
  const a = 1895;
  ZROOM('#dcd0f0', '#9a8ab8', 1330); ZRAYS(f, 540, 760, .1, 9, .005);
  for (let i = 0; i < 5; i++) ZPAWN(150 + i * 195, 1060 + (i % 2) * 50, .8, ['#4c9a72', '#3f74b5', '#7d6bb0', '#f6b04a', '#e0707f'][i], f);
  at(540, 520, pop(f, a), () => { box(-370, -80, 740, 160, 34, '#fff6e6', 11); ctx.lineWidth = 8; ctx.strokeStyle = '#e8484c'; ctx.strokeRect(-350, -62, 700, 124); words('SUY LUẬN CỦA MÌNH', 0, 4, 58, '#e8484c'); });
  G(540, 760, K(f, 1938), 'BÀI CHỈ NÓI: MỘT ĐỘI', '#fff0c9', 56);
});
// 25. kéo xà 10 cái, học thứ mới, đi bộ mỗi sáng
V(1987, f => {
  const a = 1987;
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .12, 9, .006);
  const C = [[1987, 'KÉO XÀ', '#cfeaff'], [2029, 'HỌC MỚI', '#fff0c9'], [2075, 'ĐI BỘ', '#c9f0c0']];
  C.forEach(([t, s, c], i) => { const k = pop(f, t, 10); if (k > 0) at(540, 480 + i * 330, k, () => { box(-420, -140, 840, 280, 40, c, 12); words(s, 100, 6, 100, INK);
    if (i === 0) { limb([[-360, -60], [-140, -60]], '#6d7480', 20); limb([[-300, -60], [-300, 40]], '#6d7480', 8); limb([[-200, -60], [-200, 40]], '#6d7480', 8); }
    if (i === 1) { box(-340, -60, 170, 120, 10, '#3f74b5', 8); box(-330, -50, 150, 100, 6, '#fff6e6', 0); }
    if (i === 2) { ell(-260, 20, 70, 36, '#e0707f', 8); ell(-190, 0, 40, 44, '#e0707f', 8); }
  }); });
});
// 26. không cần năm năm
V(2119, f => {
  const a = 2119;
  ZROOM('#cfe3ea', '#8fa7b8', 1330); ZRAYS(f, 540, 760, .12, 10, .005);
  for (let i = 0; i < 5; i++) at(130 + i * 205, 800, 1, () => { box(-85, -150, 170, 300, 18, '#fff6e6', 10); box(-85, -150, 170, 70, 18, '#c23b3f', 10); words('NĂM', 0, -114, 44, '#fff6e6'); words(String(i + 1), 0, 40, 130, INK); });
  big('KHÔNG CẦN', 540, 300, K(f, a), 140, '#fff6e6', -.02); big('5 NĂM', 440, 1140, K(f, a, 14), 190, '#ffe45e', .02); big('✖', 900, 1140, K(f, a + 18), 150, '#e8484c', 0);
});
// 27. bắt chước đúng thứ tự: ba bậc thang
V(2176, f => {
  const a = 2176;
  ZROOM('#9ad0b0', '#6aa088', 1330); ZRAYS(f, 540, 700, .12, 9, -.006);
  const L = [[2223, 'KỶ LUẬT NHỎ', 0], [2241, 'NIỀM TIN NHỎ', 1], [2267, 'MỘT NGƯỜI NHẮC', 2]];
  G(540, 280, K(f, a, 6), 'ĐÚNG THỨ TỰ', '#fff6e6', 90);
  L.forEach(([t, s, i]) => { const k = pop(f, t, 10); if (k > 0) at(540, 1240 - i * 220, k, () => { box(-470, -90, 940, 180, 30, ['#fde3e3', '#cfeaff', '#c9f0c0'][i], 11); words(s, 0, 6, 80, INK); }); });
  const p = easeOut(prog(f, 2267, 2300));
  ZPAWN(150 + p * 260, 1130 - p * 500, .6, '#e0707f', f);
});
// 28. người bạn nhắn tin hỏi hôm nay làm chưa
V(2302, f => {
  const a = 2302;
  ZROOM('#c9d3e8', '#8a909c', 1330); ZRAYS(f, 540, 760, .1, 9, .005);
  ZPHONE(540, 860, 1.05, f);
  const m1 = pop(f, a + 10), m2 = pop(f, a + 46);
  if (m1 > 0) at(500, 700, m1, () => { box(-150, -70, 300, 140, 34, '#fff0c9', 8); words('Hôm nay', 0, -22, 44, INK); words('làm chưa?', 0, 28, 44, INK); });
  if (m2 > 0) at(590, 930, m2, () => { box(-120, -50, 240, 100, 30, '#cfeaff', 8); words('✔', 0, 4, 66, '#3f74b5'); });
  big('HÔM NAY', 540, 250, K(f, a), 100, '#fff6e6', -.02);
  ZPAWN(160, 1300, .6, '#3f74b5', f);
});
// 29. cũng là một đội rồi
V(2365, f => {
  const a = 2365;
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .14, 10, .006);
  const c = easeOut(prog(f, a + 4, a + 30));
  TI(300 + 120 * c, 1330, .95, { expr: 'happy', arms: 'clap', f }); NA(780 - 120 * c, 1330, .95, { expr: 'happy', arms: 'clap', f });
  big('MỘT ĐỘI', 540, 330, K(f, a, 6), 190, '#ffe45e', -.03);
  big('RỒI!', 540, 520, K(f, a, 16), 140, '#fff6e6', .02);
  for (let i = 0; i < 6; i++) ZSTAR(160 + i * 160, 900 + (i % 2) * 70, 18, f, i);
});
// 30. ba cái trong tuần đầu
V(2408, f => {
  const a = 2408;
  ZROOM('#cfe3ea', '#8fa7b8', 1330); ZRAYS(f, 540, 700, .1, 10, .005);
  ZBAR(300, 840, 420, 1330);
  TI(300, 840 + 690 * .7 - ZREP(f, a + 6, 40) * 60, .7, { expr: 'strain', arms: 'up', f });
  const n = Math.min(3, Math.floor((f - a) / 22) + 1);
  for (let i = 0; i < 3; i++) if (i < n) at(740, 700 + i * 150, pop(f, a + i * 22), () => { box(-170, -55, 340, 110, 22, '#c9f0c0', 9); words('✔  ' + (i + 1) + ' CÁI', 0, 4, 66, '#1f7a43'); });
  big('TUẦN ĐẦU', 540, 330, K(f, a), 150, '#fff6e6', -.02);
});
// 31. đừng nói là mình kém
V(2465, f => {
  const a = 2465;
  ZROOM('#9a8ab8', '#6d5470', 1330); ZRAYS(f, 540, 760, .09, 9, .005);
  big('MÌNH KÉM', 440, 620, 1, 120, 'rgba(255,246,230,.85)', -.03);
  big('✖', 920, 620, K(f, a + 6), 150, '#e8484c', 0);
  TI(540, 1330, .85, { expr: 'sad', arms: 'hang', f });
  big('ĐỪNG NÓI', 540, 300, K(f, a), 130, '#fff6e6', .02);
});
// 32. đang ở năm thứ nhất của năm năm
V(2512, f => {
  const a = 2512;
  ZROOM('#f6c47a', '#c99d78', 1330); ZRAYS(f, 540, 760, .14, 10, .006);
  for (let i = 0; i < 5; i++) { const hl = i === 0; at(130 + i * 205, 820, hl ? 1.15 + .04 * Math.sin(f * .25) : .95, () => { box(-85, -150, 170, 300, 18, hl ? '#ffe45e' : 'rgba(255,246,230,.55)', hl ? 12 : 8); box(-85, -150, 170, 70, 18, hl ? '#c23b3f' : '#b9a0a8', 10); words('NĂM', 0, -114, 44, '#fff6e6'); words(String(i + 1), 0, 40, 130, INK); }); }
  limb([[130, 1100], [130, 1000]], '#e8484c', 14);
  big('NĂM THỨ', 540, 300, K(f, a), 130, '#fff6e6', -.02); big('NHẤT', 540, 450, K(f, a, 8), 160, '#ffe45e', .02);
  TI(130, 1330, .5, { expr: 'happy', arms: 'thumb', f });
});
// 33. kết: ai làm đội của bạn
V(2595, f => {
  const a = 2595;
  box(-300, -300, 1700, 2600, 0, '#2f3560', 0); ZRAYS(f, 540, 800, .08, 11, .005);
  for (let i = 0; i < 8; i++) ZSTAR(80 + i * 130, 560 + (i % 3) * 70, 14, f, i);
  big('AI LÀM ĐỘI', 540, 300, 1 + .02 * Math.sin(f * .2), 130, '#fff6e6', -.02); big('CỦA BẠN?', 540, 460, 1 + .02 * Math.sin(f * .2), 150, '#ffe45e', .02);
  TI(540, 1330, .85, { expr: 'happy', arms: 'hold', f });
  for (const [x, y, i] of [[130, 1080, 0], [950, 1080, 1], [170, 800, 2], [910, 800, 3]]) { at(x, y, 1, () => { ell(0, -60, 70, 70, 'rgba(255,246,230,.18)', 0); box(-55, -10, 110, 130, 40, 'rgba(255,246,230,.18)', 0); words('?', 0, -52 + Math.sin(f * .15 + i) * 6, 90, '#ffe45e', 10); }); }
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [87, 225, 343, 1014, 1553, 2176]);
