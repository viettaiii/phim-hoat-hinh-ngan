const TOTAL = 2848;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 136); if (l2) ctx.fillText(l2, 44, 190); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZCLOUD = (x, y, s, col = '#8f8aa8') => at(x, y, s, () => { for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r, r * .8, col, 8); for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r - 8, r * .8 - 8, col, 0); });
const ZRAIN = (x, y, f, s = 1) => { ZCLOUD(x, y, s); for (let i = 0; i < 5; i++) { const q = ((f * 2 + i * 11) % 55) / 55; limb([[x - 120 * s + i * 60 * s, y + 80 + q * 160], [x - 124 * s + i * 60 * s, y + 104 + q * 160]], '#8fd0f5', 8); } };
const ZCAL = (x, y, s, f, mode = 0) => at(x, y, s, () => { box(-290, -300, 580, 600, 24, '#fff6e6', 11); box(-290, -300, 580, 90, 24, '#c23b3f', 11); words('THÁNG MỘT', 0, -255, 54, '#fff6e6'); for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const mon = c === 0, hit = r === 2 && c === 0; box(-266 + c * 76, -180 + r * 90, 66, 76, 12, hit && mode ? '#ffe45e' : mon ? '#d9e3f0' : '#ece0cc', 6); } if (mode > 1) { const p = pop(f, 0, 10); at(-233, 38, Math.max(.001, p), () => { ell(0, 0, 62, 56, null, 12); words('18', 0, 4, 50, '#c23b3f'); }); } });
const ZSUIT = (x, y, s, rot = 0) => at(x, y, s, () => { box(-110, -150, 220, 150, 18, '#a8663c', 10); box(-40, -190, 80, 44, 12, null, 9); box(-110, -90, 220, 14, 0, 'rgba(0,0,0,.18)', 0); }, rot);
const ZPAPER = (x, y, s, title, rot = 0, h = 560, col = '#fff6e6') => at(x, y, s, () => { box(-260, -h / 2, 520, h, 22, col, 10); if (title) words(title, 0, -h / 2 + 60, 56, INK); }, rot);
const ZLINES = (x, y, n, f, a) => { for (let i = 0; i < n; i++) limb([[x - 200, y + i * 56], [x - 200 + (i % 3 === 2 ? 240 : 400) * prog(f, a + i * 4, a + 14 + i * 4), y + i * 56]], '#8a909c', 14); };
const ZMAG = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 80, 80, 'rgba(207,234,255,.55)', 12); limb([[56, 56], [130, 130]], '#6d4226', 20); }, rot);
const ZSTAMP = (x, y, s, t, f, a, col = '#c23b3f') => { const p = pop(f, a, 8); if (p > 0) at(x, y, s * p, () => { ctx.font = '900 70px Arial'; const w = ctx.measureText(t).width + 70; box(-w / 2, -66, w, 132, 20, 'rgba(255,246,230,.92)', 14); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.strokeRect(-w / 2 + 14, -52, w - 28, 104); words(t, 0, 4, 70, col); }, -.1); };
const ZPHONE = (x, y, s, lines, rot = 0) => at(x, y, s, () => { box(-170, -300, 340, 600, 48, '#2f2430', 10); box(-146, -256, 292, 510, 20, '#fff6e6', 0); lines.forEach(([t, side, col], i) => { const w = 220, xx = side ? 14 : -14 - w + 20; box(side ? 146 - w - 10 : -136, -230 + i * 110, w, 84, 24, col, 6); words(t, (side ? 146 - w - 10 : -136) + w / 2, -230 + i * 110 + 44, 34, INK); }); }, rot);
const ZSUN = (x, y, s, f) => at(x, y, s, () => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + f * .01; limb([[Math.cos(a) * 90, Math.sin(a) * 90], [Math.cos(a) * 130, Math.sin(a) * 130]], '#ffd24a', 10); } ell(0, 0, 70, 70, '#ffe45e', 9); });
const ZCLOCK = (x, y, s, h = 0) => at(x, y, s, () => { ell(0, 0, 110, 110, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.cos(a) * 82, Math.sin(a) * 82], [Math.cos(a) * 96, Math.sin(a) * 96]], INK, 6); } limb([[0, 0], [Math.cos(h) * 60, Math.sin(h) * 60]], INK, 10); limb([[0, 0], [Math.cos(h * 12) * 84, Math.sin(h * 12) * 84]], '#c23b3f', 7); });
const ZGLOBE = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 300, 300, '#6fb0d8', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); for (let k = 0; k < 6; k++) { const px = ((k * 190 + f * 2.2) % 1140) - 520; ell(px, -120 + (k % 3) * 120, 100 + (k % 2) * 40, 60 + (k % 3) * 20, '#7cc47a', 6); } ctx.restore(); ell(-110, -110, 50, 36, 'rgba(255,255,255,.35)', 0, -.6); });
const ZTREE = (x, y, s) => at(x, y, s, () => { box(-20, -40, 40, 60, 4, '#6d4226', 8); for (const [w, h] of [[170, -40], [130, -130], [90, -210]]) poly([[-w, h + 40], [0, h - 100], [w, h + 40]], '#3f8a52', 9); star(0, -330, 36, '#ffe45e', 6); for (const [dx, dy, c] of [[-60, -40, '#e0484c'], [40, -100, '#ffd24a'], [-30, -170, '#9fd0f5']]) ell(dx, dy, 14, 14, c, 4); });
const ZCOIN = (x, y, s) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); });

// ---------- cảnh ----------
// 1. móc: ngày buồn nhất
V(0, f => {
  ZROOM('#56636e', '#394650', 1300);
  ZCAL(620, 960, .9 + .02 * Math.sin(f * .2), f, 2);
  TI(190, 1330, 1.0, { expr: 'sad', arms: 'hang', f });
  ZRAIN(190, 700, f, .8);
  const s = 1 + .03 * Math.sin(f * .3);
  big('NGÀY BUỒN', 540, 240, s, 150, '#fff6e6', -.03);
  big('NHẤT NĂM?', 540, 400, s, 130, '#ffe45e', .02);
});
// 2. công ty du lịch
V(109, f => {
  ZCITY(f, '#4a6a8a', '#8fa6bd', .3, .3);
  const p = pop(f, 112); at(540, 520, p, () => { box(-400, -90, 800, 180, 30, '#3f74b5', 11); words('CÔNG TY DU LỊCH', 0, 6, 80, '#fff6e6'); });
  ZSUIT(250, 1330, 1.3); ZSUIT(430, 1330, 1.0, .05); ZSUIT(800, 1330, 1.2, -.04);
  at(560, 880 + Math.sin(f * .1) * 14, 1, () => { box(-200, -110, 400, 220, 22, '#fff6e6', 10); words('VÉ ĐI', 0, -30, 80, INK); for (let k = 0; k < 4; k++) limb([[-150, 40 + k * 0], [150, 40]], '#8a909c', 8); limb([[-150, 40], [150, 40]], '#8a909c', 8); });
  const tk = pop(f, 130); at(860, 1000, tk, () => { box(-120, -180, 240, 360, 18, '#ffe45e', 9); for (let i = 0; i < 5; i++) limb([[-70, -100 + i * 56], [70 - (i % 2) * 40, -100 + i * 56]], '#8a909c', 10); }, .12);
});
// 3. Blue Monday
V(187, f => {
  ZROOM('#56636e', '#394650', 1300);
  ZCAL(540, 800, 1.05, f, 1);
  const s = pop(f, 190); G(540, 330, s, 'BLUE MONDAY', '#9fc4f0', 82);
  at(540, 1050, 1, () => { ctx.font = '900 54px Arial'; });
  TI(200, 1330, .9, { expr: 'flat', arms: 'think', f });
  const q = pop(f, 227); if (q > 0) at(850, 1190, q, () => words('THỨ HAI', 0, 0, 64, '#ffe45e', 12));
});
// 4. thứ Hai thứ ba -> ngày 18
V(295, f => {
  ZROOM('#56636e', '#394650', 1300);
  ZCAL(540, 800, 1.1, f, 2);
  G(540, 330, K(f, 296, 4), 'THỨ HAI THỨ BA', '#ffe45e', 70);
  const y = pop(f, 300); if (y > 0) at(540, 1210, y, () => words('2027', 0, 0, 110, '#fff6e6', 18));
  TI(900, 1330, .85, { expr: 'happy', arms: 'point', f });
});
// 5. bài báo
V(390, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 392); at(540, 780, s, () => { box(-300, -330, 600, 660, 22, '#fff6e6', 11); box(-260, -290, 520, 80, 10, '#3f74b5', 8); words('BÀI BÁO', 0, -250, 62, '#fff6e6'); ZLINES(0, -150, 6, f, 400); });
  TI(220, 1330, .85, { expr: 'smug', arms: 'hold', f });
  ZSRC(f, 390, 628, 'Medical News Today');
});
// 6. 2005, chiến dịch quảng cáo
V(443, f => {
  ZCITY(f, '#4a6a8a', '#8fa6bd', .3, .2);
  const s = pop(f, 446); at(540, 700, s, () => { box(-400, -230, 800, 460, 26, '#ffe45e', 12); words('QUẢNG CÁO', 0, -80, 100, INK); words('2005', 0, 90, 170, '#c23b3f'); limb([[-120, 230], [-120, 520]], '#6d4226', 22); limb([[120, 230], [120, 520]], '#6d4226', 22); }, -.02);
  ZSUIT(220, 1330, 1.2); ZSUIT(850, 1330, 1.0, .05);
  TI(540, 1330, .8, { expr: 'flat', arms: 'hang', f });
  ZSRC(f, 443, 628, 'Medical News Today');
});
// 7. đã ngừng hoạt động
V(584, f => {
  ZCITY(f, '#3a3f55', '#5a5f78', .05, 0);
  box(160, 640, 760, 640, 12, '#8a7a6a', 10); box(200, 700, 680, 360, 12, '#4a5560', 8);
  const s = pop(f, 590); at(540, 600, s, () => { box(-330, -80, 660, 160, 22, '#c23b3f', 10); words('NGỪNG HOẠT ĐỘNG', 0, 4, 62, '#fff6e6'); }, .04);
  ZSUIT(780, 1330, .9, .1);
  limb([[200, 700], [880, 1060]], '#e8484c', 14); limb([[880, 700], [200, 1060]], '#e8484c', 14);
  ZSRC(f, 584, 628, 'Medical News Today');
});
// 8. nhà tâm lý học và công thức
V(628, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 632); at(560, 740, s, () => { box(-390, -300, 780, 600, 22, '#fff6e6', 11); words('CÔNG THỨC', 0, -230, 80, '#3f74b5'); words('?  +  ?  ×  ?', 0, 0, 100, INK); words('= NGÀY BUỒN', 0, 170, 70, '#c23b3f'); });
  NA(870, 1330, .85, { expr: 'smug', arms: 'point', f });
  TI(180, 1330, .85, { expr: 'flat', arms: 'think', f });
  G(540, 340, K(f, 635, 4), 'MỘT CÔNG THỨC', '#ffe45e', 62);
});
// 9. công thức tính cả...
V(737, f => {
  ZROOM('#dde8f0', '#a7b8c8', 1300);
  at(540, 900, 1, () => { box(-330, -380, 660, 760, 40, '#4a5560', 12); box(-290, -340, 580, 160, 16, '#cfeaff', 8); words('= ?', 130, -260, 100, INK); for (let i = 0; i < 12; i++) box(-280 + (i % 4) * 150, -140 + Math.floor(i / 4) * 130, 120, 100, 18, '#c9d4de', 7); });
  const L = [['THỜI TIẾT', 737, 280, 560], ['MỨC NỢ', 769, 800, 700], ['LƯƠNG THÁNG', 784, 280, 820], ['ĐỘNG LỰC', 798, 800, 940]];
  L.forEach(([t, a, x, y], i) => { const p = pop(f, a); if (p > 0) G(x, y, p, t, ['#cfeaff', '#fde3e3', '#c9f0c0', '#fff0c9'][i], 54); });
  TI(260, 1330, .85, { expr: 'strain', arms: 'hold', f });
  G(540, 330, K(f, 740, 4), 'CÔNG THỨC TÍNH CẢ...', '#fff6e6', 56);
});
// 10. Giáng sinh, quyết tâm bỏ dở
V(829, f => {
  ZCITY(f, '#1f2250', '#4a3d82', .6, .2);
  ZTREE(250, 1330, 1.35); G(250, 420, K(f, 832, 6), 'TỪ GIÁNG SINH', '#c9f0c0', 52);
  const p = pop(f, 878); at(790, 860, p, () => { box(-240, -320, 480, 640, 22, '#fff6e6', 10); words('QUYẾT TÂM', 0, -250, 54, INK); for (let i = 0; i < 4; i++) { box(-190, -170 + i * 110, 50, 50, 8, '#fff', 6); limb([[-180, -150 + i * 110], [-150, -120 + i * 110], [-120, -170 + i * 110]], i < 2 ? '#2c8a50' : 'rgba(0,0,0,0)', 8); limb([[-110, -145 + i * 110], [100, -145 + i * 110]], '#8a909c', 12); } });
  G(790, 330, K(f, 880, 4), 'BỎ DỞ', '#fde3e3', 70);
  TI(790, 1330, .75, { expr: 'sad', arms: 'hang', f });
});
// 11. bạn thử đo
V(960, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  TI(280, 1330, 1.0, { expr: 'smug', arms: 'hold', f });
  const t = prog(f, 990, 1050);
  at(690, 960, 1, () => { box(-60, -380, 120, 760, 14, '#ffe45e', 10); for (let i = 0; i < 10; i++) limb([[-60, -340 + i * 72], [-10, -340 + i * 72]], INK, 6); box(-70, -380 + 760 * (1 - t) , 140, 14, 4, '#c23b3f', 6); });
  for (let i = 0; i < 3; i++) at(880 + i * 30, 640 - i * 90 + Math.sin(f * .15 + i) * 10, 1, () => words('?', 0, 0, 120 + i * 20, '#ffe45e', 14));
  G(540, 330, K(f, 962, 4), 'BỎ DỞ MẤY NGÀY RỒI?', '#fff6e6', 56);
});
// 12. không đo được -> không cơ sở khoa học
V(1077, f => {
  ZROOM('#e0e6ee', '#a7b0bc', 1300);
  const sh = (f >= 1124 && f < 1134) ? (f % 2 ? 8 : -8) : 0;
  at(540 + sh, 840, 1, () => { box(-330, -380, 660, 760, 40, '#4a5560', 12); box(-290, -340, 580, 160, 16, '#cfeaff', 8); words('LỖI', 0, -260, 110, '#c23b3f'); for (let i = 0; i < 12; i++) box(-280 + (i % 4) * 150, -140 + Math.floor(i / 4) * 130, 120, 100, 18, '#c9d4de', 7); });
  if (f > 1100) ZGLOBE(870, 520, .28, f);
  G(540, 330, K(f, 1080, 4), 'KHÔNG ĐO ĐƯỢC', '#fde3e3', 70);
  ZSTAMP(540, 1180, .8, 'KHÔNG CƠ SỞ KHOA HỌC', f, 1184);
  ZSRC(f, 1077, 1252, 'Medical News Today');
});
// 13. bác sĩ tâm thần, nghiên cứu lớn
V(1252, f => {
  ZROOM('#dff0e6', '#a8c8b4', 1300);
  NA(820, 1330, .9, { expr: 'smug', arms: 'point', f });
  for (let i = 0; i < 5; i++) { const p = pop(f, 1262 + i * 8); ZPAPER(250 + (i % 2) * 40, 1300 - i * 70, .45 * p, '', (i - 2) * .05, 300); }
  G(300, 420, K(f, 1255, 4), 'NGHIÊN CỨU LỚN', '#cfeaff', 56);
  const q = pop(f, 1330); at(700, 580, q, () => { box(-300, -80, 600, 160, 26, '#fff6e6', 10); words('MỘT NGÀY BUỒN NHẤT', -20, 4, 38, INK); limb([[250, -40], [290, 0]], '#e8484c', 16); limb([[290, -40], [250, 0]], '#e8484c', 16); });
  ZSRC(f, 1252, 1416, 'Medical News Today');
});
// 14. tâm trạng dao động trong tuần
V(1416, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const D = ['HAI', 'BA', 'TƯ', 'NĂM', 'SÁU', 'BẢY', 'CN'], Y = [560, 640, 860, 700, 600, 520, 500];
  const pts = D.map((d, i) => [130 + i * 136, 480 + (Y[i] - 400) * 1.0]);
  at(0, 0, 1, () => { box(60, 380, 960, 780, 28, '#fff6e6', 10); D.forEach((d, i) => words(d, pts[i][0], 1100, 40, INK)); const n = prog(f, 1420, 1500) * 6; for (let i = 0; i < 6; i++) { const k = Math.max(0, Math.min(1, n - i)); if (k > 0) limb([pts[i], [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]], '#3f74b5', 14); } pts.forEach((p, i) => { if (n >= i) ell(p[0], p[1], 14, 14, i === 2 ? '#c23b3f' : '#3f74b5', 6); }); });
  G(540, 300, K(f, 1418, 4), 'TÂM TRẠNG DAO ĐỘNG', '#fff6e6', 58);
  const l = pop(f, 1521); if (l > 0) at(pts[2][0], pts[2][1] + 90, l, () => words('THẤP NHẤT', 0, 0, 44, '#c23b3f', 10));
  ZSRC(f, 1416, 1575, 'Medical News Today');
});
// 15. mệt vào thứ Tư
V(1575, f => {
  ZROOM('#9a8ab8', '#6d5470', 1300);
  TI(420, 1330, 1.05, { expr: 'sad', arms: 'hang', f, tilt: .05 });
  at(850, 780, pop(f, 1580), () => { box(-190, -190, 380, 380, 20, '#fff6e6', 10); box(-190, -190, 380, 100, 20, '#c23b3f', 10); words('THỨ', 0, -140, 56, '#fff6e6'); words('TƯ', 0, 40, 150, INK); });
  ZCLOUD(420, 640, 1.0 + .03 * Math.sin(f * .1));
  G(540, 360, K(f, 1577, 4), 'MỆT? BẠN KHÔNG SAI', '#c9f0c0', 58);
  const q = pop(f, 1667); if (q > 0) at(850, 1100, q, () => { box(-190, -70, 380, 140, 24, '#fff6e6', 9); words('TÊN: ?', 0, 4, 80, INK); });
});
// 16. tháng Một buồn là chuyện bịa à?
V(1742, f => {
  ZROOM('#56636e', '#394650', 1300);
  const s = 1 + .03 * Math.sin(f * .3);
  big('BỊA À?', 540, 330, s, 200, '#ffe45e', -.03);
  TI(300, 1330, .95, { expr: 'shock', arms: 'shrug', f });
  ZCAL(800, 980, .5, f, 0);
  const n = pop(f, 1798); if (n > 0) big('KHÔNG HẲN', 540, 560, n, 120, '#fff6e6', .03);
});
// 17. ngày ngắn, ít ánh sáng
V(1827, f => {
  ZROOM('#6a7a96', '#4a5568', 1300);
  const q = prog(f, 1884, 1930); at(680, 760, 1, () => { ctx.beginPath(); ctx.arc(0, 330, 270, Math.PI, Math.PI * 2); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,246,230,.5)'; ctx.setLineDash([22, 20]); ctx.stroke(); ctx.setLineDash([]); const a = Math.PI + q * Math.PI * .45; ZSUN(Math.cos(a) * 270, 330 + Math.sin(a) * 270, .7, f); });
  const g = pop(f, 1884); G(300, 420, g, 'NGÀY NGẮN', '#fff0c9', 62);
  const h = pop(f, 1903); G(700, 560, h, 'ÍT ÁNH SÁNG', '#cfeaff', 62);
  ZCLOCK(880, 1100, .9, f * .02);
  TI(200, 1330, .95, { expr: 'strain', arms: 'hold', f });
});
// 18. nếp sinh hoạt rối, tiền bạc eo hẹp
V(1927, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const a = pop(f, 1930); at(290, 800, a, () => { ZCLOCK(0, 0, 1.0, f * .1); limb([[-140, 150], [-60, 260], [-110, 330]], '#c23b3f', 8); words('?', 130, -120, 100, '#ffe45e', 12); });
  G(290, 440, K(f, 1930, 4), 'NẾP SINH HOẠT RỐI', '#fff6e6', 46);
  const w = pop(f, 1977); at(800, 880, w, () => { box(-170, -110, 340, 220, 30, '#a8663c', 10); box(-170, -110, 340, 60, 30, '#c4894a', 10); ell(60, 10, 24, 24, '#ffd24a', 6); at(-60, 40, 1, () => { ZCOIN(0, 0, .5); }); });
  G(800, 560, K(f, 1980, 4), 'TIỀN EO HẸP', '#fde3e3', 54);
  TI(540, 1330, .8, { expr: 'sad', arms: 'hang', f });
});
// 19. tháng Một phóng to điều có sẵn
V(2036, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  const k = prog(f, 2060, 2110);
  at(560, 900, 1, () => { ZCLOUD(0, 0, .35 + k * .8); });
  ZMAG(360 + k * 60, 960, 2.0 + k * .4, -.3 - k * .1);
  TI(250, 1330, .9, { expr: 'smug', arms: 'hold', f });
  G(540, 360, K(f, 2038, 4), 'PHÓNG TO ĐIỀU CÓ SẴN', '#fff6e6', 54);
});
// 20. không có nỗi buồn chung
V(2139, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  ZGLOBE(540, 900, 1.2, f);
  at(540, 900, 1, () => { limb([[-360, -360], [360, 360]], '#e8484c', 30); limb([[360, -360], [-360, 360]], '#e8484c', 30); });
  for (let i = 0; i < 4; i++) { const q = ((f - 2150 + i * 18) % 72) / 72; if (f > 2150 && q >= 0) { ZCLOUD(540 + (i - 1.5) * 200, 240 + q * 120, .35, '#8f8aa8'); } }
  G(540, 420, K(f, 2141, 4), 'KHÔNG CÓ NỖI BUỒN CHUNG', '#fff6e6', 50);
  TI(540, 1330, .7, { expr: 'flat', arms: 'shrug', f });
});
// 21. tìm bằng chứng
V(2243, f => {
  ZROOM('#56636e', '#394650', 1300);
  at(540, 560, pop(f, 2246), () => { box(-380, -120, 760, 240, 30, '#c23b3f', 12); words('NGÀY SẼ TỆ', 0, 6, 110, '#fff6e6'); });
  TI(300, 1330, 1.0, { expr: 'strain', arms: 'hold', f });
  ZMAG(520 + Math.sin(f * .08) * 50, 1000, 1.8, -.4);
  for (let i = 0; i < 4; i++) { const p = pop(f, 2300 + i * 10); at(700 + (i % 2) * 150, 880 + Math.floor(i / 2) * 150, p * .5, () => ZCLOUD(0, 0, 1)); }
  G(540, 770, K(f, 2300, 4), 'ĐI TÌM BẰNG CHỨNG', '#fde3e3', 52);
});
// 22. đừng để cái tên chấm điểm
V(2365, f => {
  ZROOM('#dff0e6', '#a8c8b4', 1300);
  const pq = prog(f, 2400, 2440);
  at(760, lerp(780, 1180, pq * pq), .8, () => { box(-260, -240, 520, 480, 22, '#fff6e6', 10); words('TÂM TRẠNG', 0, -160, 58, INK); box(-150, -50, 300, 130, 20, '#fde3e3', 9); words('BUỒN: ?/?', 0, 14, 56, '#c23b3f'); }, pq * .5);
  G(540, 360, K(f, 2367, 4), 'ĐỪNG ĐỂ TÊN CHẤM ĐIỂM', '#fff6e6', 52);
  TI(300, 1330, 1.0, { expr: 'smug', arms: 'up', f });
});
// 23. nói với người thân
V(2466, f => {
  ZROOM('#f6d9c0', '#c9a07a', 1300);
  TI(280, 1330, .95, { expr: 'sad', arms: 'hang', f });
  NA(800, 1330, .95, { expr: 'happy', arms: 'hold', f });
  at(540, 760, pop(f, 2531), () => { box(-300, -110, 600, 220, 40, '#fff6e6', 10); words('NÓI VỚI NGƯỜI THÂN', 0, 6, 52, INK); });
  const days = Math.min(5, Math.floor((f - 2468) / 8)); for (let i = 0; i < 5; i++) if (i <= days) ZCLOUD(180 + i * 180, 480 + Math.sin(f * .06 + i) * 14, .35);
  G(540, 360, K(f, 2468, 4), 'NẶNG NỀ KÉO DÀI', '#cfeaff', 56);
  const h = pop(f, 2560); if (h > 0) at(540, 1000, h, () => star(0, 0, 50, '#ff8f8f', 6));
});
// 24. công thức quảng cáo không quyết định
V(2609, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const p = prog(f, 2670, 2700);
  at(lerp(300, -300, p), 800, 1, () => { box(-260, -260, 520, 520, 22, '#fff6e6', 10); words('QUẢNG CÁO', 0, -180, 60, INK); words('× + ÷ ?', 0, 20, 110, '#c23b3f'); }, p * -.4);
  TI(740, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  const d = pop(f, 2680); if (d > 0) at(620, 700, d, () => { box(-200, -190, 400, 380, 20, '#fff6e6', 10); box(-200, -190, 400, 100, 20, '#2c8a50', 10); words('NGÀY', 0, -140, 56, '#fff6e6'); words('CỦA BẠN', 0, 40, 76, INK); });
  G(540, 360, K(f, 2611, 4), 'AI QUYẾT ĐỊNH NGÀY BẠN?', '#fff6e6', 50);
});
// 25. kết: nhắn cho ai
V(2726, f => {
  ZROOM('#ffe6b8', '#d9b57a', 1300);
  ZSUN(900, 300, 1.2, f);
  ZPHONE(620, 820, 1.2, [['Này!', 1, '#ffe45e'], ['...', 0, '#cfeaff'], ['Khỏe không?', 1, '#ffe45e']].slice(0, 1 + Math.floor((f - 2730) / 28)).map(x => x));
  TI(230, 1330, 1.0, { expr: 'happy', arms: 'up', f });
  G(540, 360, K(f, 2728, 4), 'NHẮN CHO AI?', '#fff6e6', 80);
  const h = pop(f, 2790); if (h > 0) at(940, 1060, h, () => star(0, 0, 60, '#ff8f8f', 6));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [295, 737, 1077, 1742, 2139, 2726]);
