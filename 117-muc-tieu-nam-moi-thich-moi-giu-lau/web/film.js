const TOTAL = 2531;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 134); if (l2) ctx.fillText(l2, 44, 194); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZROCK = (x, y, s, sq = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(-230, -150 + sq, -110, -230 + sq); ctx.quadraticCurveTo(0, -290 + sq, 120, -230 + sq); ctx.quadraticCurveTo(230, -150 + sq, 200, 0); ctx.closePath(); paint('#8a8f9c', 10); ell(-80, -190 + sq, 50, 26, 'rgba(255,255,255,.28)', 0, -.5); if (s >= .8) { words('QUAN', 0, -170 + sq, 60, '#fff6e6', 12); words('TRỌNG', 0, -100 + sq, 60, '#fff6e6', 12); } });
const ZBAL = (x, y, s, f, col = '#ff8fa8') => at(x, y + Math.sin(f * .08) * 14, s, () => { limb([[0, -10], [14, 60], [-10, 120], [10, 180]], '#6d5a4a', 5); ell(0, -170, 135, 160, col, 10); poly([[-14, -10], [14, -10], [0, 14]], col, 7); ell(-50, -230, 26, 40, 'rgba(255,255,255,.4)', 0, .5); if (s >= .8) words('THÚ VỊ', 0, -165, 62, '#fff6e6', 12); });
const ZSHADOW = (x, y, w) => ell(x, y, w, w * .12, 'rgba(0,0,0,.14)', 0);
const ZX = (x, y, s, col = '#d6303a') => at(x, y, s, () => { limb([[-70, -70], [70, 70]], col, 26); limb([[70, -70], [-70, 70]], col, 26); });
const ZTICK = (x, y, s, col = '#2c9a55') => at(x, y, s, () => limb([[-60, 4], [-16, 50], [64, -56]], col, 26));
const ZBOARD = (x, y, w, h, col = '#fff6e6') => box(x - w / 2, y - h / 2, w, h, 24, col, 10);
const ZPHONE = (x, y, s, f, fillp = 1, col = '#c9f0c0') => at(x, y, s, () => { box(-130, -250, 260, 500, 34, '#3a3f4a', 10); box(-110, -220, 220, 440, 18, '#eaf6ff', 6); box(-90, -190, 180, 28, 8, '#9fc4e8', 0); for (let i = 0; i < 6; i++) box(-90 + (i % 3) * 64, -140 + Math.floor(i / 3) * 70, 52, 52, 12, ['#ffe45e', '#ff8fa8', '#9fd0f5', '#c9f0c0', '#f3e0ff', '#ffd2a0'][i], 5); const sy = -40 + ((f * 5) % 260); box(-100, sy, 200, 10, 5, 'rgba(60,160,90,.7)', 0); box(-90, 200 - 52 * fillp, 180, 52 * fillp, 10, col, 5); });
const ZFIG = (x, y, c) => { ell(x, y - 24, 9, 9, c, 0); box(x - 9, y - 12, 18, 26, 6, c, 0); };
const ZCUP = (x, y, s, f) => at(x, y, s, () => { box(-50, -70, 100, 90, 14, '#fff6e6', 8); limb([[50, -50], [78, -45], [78, -15], [50, -10]], INK, 7); for (let i = 0; i < 2; i++) limb([[-16 + i * 32, -90], [-4 + i * 32, -120 - Math.sin(f * .2 + i) * 8], [-16 + i * 32, -150]], 'rgba(255,255,255,.8)', 7); });
const ZCAFE = (x, y, s, f) => at(x, y, s, () => { box(-190, -300, 380, 300, 14, '#e8b87a', 10); poly([[-220, -300], [220, -300], [190, -380], [-190, -380]], '#c23b3f', 9); box(-70, -190, 140, 190, 10, '#6d4226', 8); box(100, -240, 70, 70, 8, '#cfeaff', 7); ZCUP(0, -250, 1.4, f); });
const ZHILL = (f, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#9fd8f5'); g.addColorStop(1, '#eaf7d6'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 340, 70, 70, '#fff1a6', 0); ell(200, 1200, 520, 200, '#b9d98a', 8); ell(900, 1200, 520, 170, '#a8cf78', 8); box(-300, 1250, 1700, 900, 0, '#c9b08a', 8); };
const ZLOOP = (x, y, r, f, col = '#2c9a55') => { const a0 = f * .06; ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + 4.6); ctx.lineWidth = 22; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); const a = a0 + 4.6; poly([[x + Math.cos(a) * (r + 34), y + Math.sin(a) * (r + 34)], [x + Math.cos(a) * (r - 34), y + Math.sin(a) * (r - 34)], [x + Math.cos(a + .5) * r + Math.cos(a + 1.57) * 40, y + Math.sin(a + .5) * r + Math.sin(a + 1.57) * 40]], col, 0); };

// ---------- cảnh ----------
// 1. móc: tảng đá và bóng bay
V(0, f => {
  ZROOM('#ffe9b8', '#d8b878', 1330);
  const d = pop(f, 0, 14); const sq = f > 14 && f < 24 ? 20 * (1 - (f - 14) / 10) : 0;
  ZSHADOW(250, 1335, 230); ZROCK(250, 1330, 1.0, -sq);
  ZSHADOW(830, 1335, 120); ZBAL(830, 1320 - 40 * prog(f, 0, 40), 1.15, f);
  TI(540, 1330, .9, { expr: 'smug', arms: 'think', f });
  const s = 1 + .03 * Math.sin(f * .3);
  big('VUI HAY', 540, 330, s, 170, '#fff6e6', -.03);
  big('QUAN TRỌNG?', 540, 520, s, 130, '#ffe45e', .02);
});
// 2. việc bạn thấy thú vị
V(80, f => {
  ZROOM('#ffe3ec', '#d8b0b8', 1330);
  ZSHADOW(540, 1335, 150); ZBAL(540, 1330 - 30 * pop(f, 82), 1.7 * Math.max(.2, pop(f, 82)), f);
  TI(210, 1330, .85, { expr: 'happy', arms: 'point', f });
  G(540, 400, K(f, 84, 6), 'MỘT VIỆC THÚ VỊ?', '#fff6e6', 62);
});
// 3. nghe giống nhau, hai hướng
V(135, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1330);
  const q = prog(f, 201, 250);
  ZROCK(270, 1330 + q * 120, .9, 0); ZBAL(820, 1330 - q * 140, 1.0, f);
  const e = pop(f, 140); at(540, 800 - q * 60, e, () => { limb([[-60, -22], [60, -22]], INK, 20); limb([[-60, 22], [60, 22]], INK, 20); });
  if (q > 0) { poly([[270, 960 + q * 60], [220, 900 + q * 60], [320, 900 + q * 60]], '#d6303a', 8); poly([[820, 600 - q * 60], [770, 660 - q * 60], [870, 660 - q * 60]], '#2c9a55', 8); }
  G(540, 400, K(f, 137, 6), f < 201 ? 'NGHE GIỐNG NHAU' : 'HAI HƯỚNG KHÁC', f < 201 ? '#fff6e6' : '#ffe45e', 62);
  TI(540, 1330, .8, { expr: f < 201 ? 'flat' : 'shock', arms: 'shrug', f });
});
// 4. Cornell, tạp chí, ngày
V(263, f => {
  ZROOM('#d8e6f5', '#a8b8cf', 1330);
  at(260, 1330, 1, () => { box(-210, -520, 420, 520, 12, '#e6d8c0', 10); poly([[-250, -520], [0, -690], [250, -520]], '#b9403f', 10); for (const k of [-150, -50, 50, 150]) box(k - 24, -430, 48, 340, 8, '#fff6e6', 7); box(-60, -110, 120, 110, 8, '#6d4226', 7); });
  const s = pop(f, 316); at(790, 900, s, () => { box(-210, -300, 420, 600, 20, '#fff6e6', 10); box(-170, -260, 340, 70, 10, '#3f74b5', 7); words('NGHIÊN CỨU', 0, -224, 48, '#fff6e6'); for (let i = 0; i < 6; i++) limb([[-160, -120 + i * 54], [-160 + 320 * prog(f, 326 + i * 3, 338 + i * 3), -120 + i * 54]], '#8a909c', 13); });
  const c = pop(f, 351); at(540, 1180, c, () => { box(-290, -120, 580, 240, 22, '#fff6e6', 10); box(-290, -120, 580, 66, 22, '#c23b3f', 10); words('15/7/2025', 0, 40, 100, INK); });
  TI(180, 1330, .75, { expr: 'happy', arms: 'point', f });
  G(540, 420, K(f, 267, 6), 'ĐỌC BẢN TIN', '#fff6e6', 62);
  ZSRC(f, 263, 481, 'Đại học Cornell');
});
// 5. 2.000 người, một năm
V(481, f => {
  ZROOM('#e6f0d8', '#a8c88a', 1330);
  const n = Math.floor(prog(f, 486, 545) * 240), cols = ['#f08a5d', '#7fb6e8', '#e8c35a', '#b98ad8', '#6fc08a', '#e87a8a'];
  for (let i = 0; i < n; i++) { const x = 120 + (i % 24) * 38 + (Math.floor(i / 24) % 2) * 14, y = 680 + Math.floor(i / 24) * 46; ZFIG(x, y, cols[i % 6]); }
  big('2.000 NGƯỜI', 540, 380, K(f, 483, 2), 130, '#ffe45e', -.02);
  const k = pop(f, 520); at(760, 1180, k, () => { box(-210, -70, 420, 140, 24, '#fff6e6', 9); words('MỘT NĂM', 0, 12, 76, INK); });
  TI(260, 1330, .75, { expr: 'wink', arms: 'hold', f });
  G(540, 540, K(f, 530, 6), 'Ở MỸ', '#c9e4ff', 64);
});
// 6. thú vị: giữ bền hơn
V(572, f => {
  ZROOM('#dff3df', '#a8c8a0', 1330);
  box(150, 1300, 780, 14, 6, INK, 0);
  const h = 640 * pop(f, 590, 30); box(250, 1300 - h, 200, h, 18, '#2c9a55', 10);
  ZBAL(350, 1300 - h - 20, .55, f);
  box(640, 1300 - 330, 200, 330, 18, 'rgba(184,188,200,.35)', 4); words('?', 740, 1100, 160, '#fff6e6', 18);
  const t = K(f, 640, 6); if (t > 0) at(540, 520, t, () => { ZTICK(0, 0, 1.1); });
  G(540, 400, K(f, 576, 6), 'THÚ VỊ: GIỮ BỀN HƠN', '#c9f0c0', 62);
  TI(540, 1330, .5, { expr: 'happy', arms: 'up', f });
});
// 7. quan trọng: không hơn
V(693, f => {
  ZROOM('#f3e6e6', '#cbb0b0', 1330);
  box(150, 1300, 780, 14, 6, INK, 0);
  box(250, 1300 - 640, 200, 640, 18, '#2c9a55', 10);
  const h = 330 * pop(f, 700, 30); box(640, 1300 - h, 200, h, 18, '#b8bcc8', 10);
  ZBAL(350, 1300 - 640 - 20, .55, f); ZROCK(740, 1300 - h - 10, .45, 0);
  const l = prog(f, 740, 790); limb([[600, 970], [600 + 300 * l, 970]], '#d6303a', 8);
  const x = K(f, 780, 6); if (x > 0) ZX(540, 600, x * .9);
  G(540, 400, K(f, 697, 6), 'QUAN TRỌNG: KHÔNG HƠN', '#fde3e3', 58);
  TI(540, 1330, .5, { expr: 'sad', arms: 'shrug', f });
});
// 8. lặp lại ở Trung Quốc
V(835, f => {
  ZROOM('#fff0c9', '#d9bf86', 1330);
  for (const [x, t, a] of [[290, 'MỸ', 838], [790, 'TRUNG QUỐC', 880]]) { const s = pop(f, a); at(x, 780, s, () => { box(-210, -250, 420, 500, 26, '#fff6e6', 10); words(t, 0, -180, t.length > 4 ? 56 : 80, INK); box(-120, 190, 70, -200, 6, '#2c9a55', 7); box(-20, 190, 70, -110, 6, '#b8bcc8', 7); ZTICK(100, 80, .6); }); }
  const a = prog(f, 868, 890); limb([[500, 780], [500 + 40 * a, 780]], INK, 14); poly([[520 + 40 * a, 750], [570 + 40 * a, 780], [520 + 40 * a, 810]], INK, 5);
  TI(540, 1330, .68, { expr: 'happy', arms: 'thumb', f });
  G(540, 400, K(f, 897, 6), 'LẶP LẠI: KẾT QUẢ TƯƠNG TỰ', '#ffe45e', 52);
});
// 9. thí nghiệm ứng dụng
V(965, f => {
  ZROOM('#dce8ff', '#a8b8dc', 1330);
  const s = pop(f, 968);
  ZPHONE(540, 860, 1.35 * (f < 1032 ? s : 1) * (f < 1032 ? 1 : Math.max(.001, 1 - prog(f, 1032, 1048))), f, .6);
  if (f >= 1032) {
    const a = pop(f, 1040), b = pop(f, 1052);
    ZPHONE(290, 900, 1.0 * a, f, .95, '#ffe45e'); ZPHONE(790, 900, 1.0 * b, f, .6, '#9fd0f5');
    G(290, 520, K(f, 1048, 4), 'VUI', '#ffe45e', 64); G(790, 520, K(f, 1058, 4), 'HỮU ÍCH', '#cfeaff', 60);
    const q = pop(f, 1108); if (q > 0) { at(540, 1240, q, () => { box(-260, -60, 520, 120, 28, '#fff6e6', 9); words('NHIỀU HƠN ≈ 25%', 0, 8, 56, INK); }); }
  }
  G(540, f < 1032 ? 420 : 330, K(f, 967, 6), f < 1032 ? 'MỘT THÍ NGHIỆM KHÁC' : 'HAI NHÓM, MỘT ỨNG DỤNG', '#fff6e6', 58);
});
// 10. vì sao
V(1201, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1330);
  big('VÌ SAO?', 540, 520, K(f, 1201, 3), 190, '#ffe45e', -.03);
  TI(540, 1330, 1.0, { expr: 'shock', arms: 'shrug', f });
  for (let i = 0; i < 3; i++) at(260 + i * 280, 900 + Math.sin(f * .15 + i) * 10, 1, () => words('?', 0, 0, 160, '#ffe45e', 18));
});
// 11. suy luận của mình
V(1241, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1330);
  TI(260, 1330, 1.0, { expr: 'smug', arms: 'think', f });
  at(700, 760, pop(f, 1246), () => { for (const [dx, dy, r] of [[-130, 20, 70], [0, -30, 96], [130, 20, 66]]) ell(dx, dy, r, r * .75, '#fff6e6', 8); words('MÌNH NGHĨ', 0, 0, 56, INK); });
  G(540, 430, K(f, 1269, 4), 'SUY LUẬN CỦA MÌNH', '#ffe45e', 62);
  const s = pop(f, 1309); if (s > 0) at(700, 1080, s, () => { box(-300, -60, 600, 120, 24, '#e8e8f0', 8); words('KẾT LUẬN NGHIÊN CỨU', 0, 8, 50, '#6a6f7c'); ZX(0, 0, .8); });
});
// 12. áp lực, bị chấm điểm
V(1366, f => {
  ZROOM('#e3e0ea', '#a8a4b8', 1330);
  const sq = 30 * prog(f, 1366, 1400);
  TI(300, 1330, 1.0, { expr: 'strain', arms: 'hold', f });
  ZROCK(300, 1010, .55, 0);
  G(540, 410, K(f, 1368, 4), 'ÁP LỰC', '#fde3e3', 80);
  const b = pop(f, 1434); at(790, 880, b, () => { ZBOARD(0, 0, 340, 440); for (let i = 0; i < 5; i++) limb([[-120, -150 + i * 70], [60, -150 + i * 70]], '#8a909c', 12); for (let i = 0; i < 4; i++) if (f > 1440 + i * 14) ZTICK(110, -150 + i * 70, .32, '#d6303a'); words('CHẤM', 0, 190, 54, '#d6303a', 8); });
  for (let i = 0; i < 3; i++) at(300 + i * 40 - 40, 640 + ((f * 3 + i * 40) % 120), 1, () => ell(0, 0, 8, 12, '#9fd0f5', 3));
});
// 13. việc vui không ai chấm
V(1504, f => {
  ZROOM('#ffe3ec', '#d8b0b8', 1330);
  at(780, 900, 1, () => { ZBOARD(0, 0, 340, 440, '#e8e8f0'); for (let i = 0; i < 5; i++) limb([[-120, -150 + i * 70], [60, -150 + i * 70]], '#b8bcc8', 12); }); ZX(780, 900, 1.5 * pop(f, 1530));
  ZBAL(250, 1330, 1.1, f); TI(540, 1330, .85, { expr: 'happy', arms: 'wave', f });
  G(540, 410, K(f, 1506, 4), 'VUI THÌ KHÔNG AI CHẤM', '#fff6e6', 58);
  if (f > 1551) ZLOOP(540, 770, 70, f);
});
// 14. ví dụ: chạy bộ
V(1614, f => {
  ZHILL(f);
  for (let i = 0; i < 8; i++) box(-300 + ((i * 260 - f * 8) % 2080 + 2080) % 2080 - 100, 1262, 120, 14, 6, '#fff6e6', 0);
  TI(540, 1330 + Math.sin(f * .6) * 10, 1.0, { expr: 'happy', arms: 'flail', f });
  G(540, 400, K(f, 1616, 4), 'VÍ DỤ', '#fff6e6', 80); G(540, 560, K(f, 1635, 4), 'MỤC TIÊU: CHẠY BỘ', '#ffe45e', 62);
});
// 15. bản quan trọng
V(1688, f => {
  ZHILL(f);
  at(850, 1330, 1, () => { box(-8, -420, 16, 420, 5, '#6d4226', 8); box(-200, -540, 400, 150, 20, '#fff6e6', 9); words('10 KM', 0, -495, 56, INK); words('MỖI TUẦN', 0, -432, 50, INK); });
  TI(300, 1330 + Math.sin(f * .6) * 6, 1.0, { expr: 'strain', arms: 'hold', f });
  ZROCK(300, 1000, .5, 0);
  G(540, 400, K(f, 1690, 4), 'BẢN QUAN TRỌNG', '#fde3e3', 62);
  for (let i = 0; i < 3; i++) at(200 + i * 30, 780 + ((f * 3 + i * 30) % 100), 1, () => ell(0, 0, 8, 12, '#9fd0f5', 3));
});
// 16. bản thú vị: quán cà phê cuối đường
V(1788, f => {
  ZHILL(f);
  ZCAFE(830, 1290, 1.0, f);
  const x = lerp(160, 520, prog(f, 1788, 1877));
  TI(x, 1330 + Math.sin(f * .6) * 8, 1.0, { expr: 'happy', arms: 'flail', f });
  ZBAL(x - 160, 1310, .6, f);
  G(540, 400, K(f, 1790, 4), 'BẢN THÚ VỊ', '#ffe45e', 66);
  G(540, 560, K(f, 1810, 4), 'QUÁN CÀ PHÊ Ở CUỐI', '#fff6e6', 56);
});
// 17. cùng chạy, đến tháng Hai chỉ còn một bản
V(1877, f => {
  ZHILL(f);
  const stop = prog(f, 1907, 1930);
  const x1 = 300 + 400 * prog(f, 1877, 1910) + (f < 1910 ? 0 : 0);
  const x1b = f < 1910 ? x1 : 700 - 280 * stop;
  const x2 = 300 + 520 * prog(f, 1877, 1982);
  ZSHADOW(x1b, 1000, 90); ZSHADOW(x2, 1330, 90);
  TI(x1b, 1000 + (stop > .5 ? 0 : Math.sin(f * .6) * 6), .55, { expr: f < 1910 ? 'strain' : 'sad', arms: f < 1910 ? 'flail' : 'hang', f });
  TI(x2, 1330 + Math.sin(f * .6) * 8, .55, { expr: 'happy', arms: 'flail', f });
  if (f < 1910) ZROCK(x1b - 120, 1000, .26, 0); else ZROCK(x1b - 140, 1000, .26, 0);
  ZBAL(x2 - 120, 1325, .4, f);
  const c = pop(f, 1907); at(540, 565, c * .8, () => { box(-250, -120, 500, 240, 22, '#fff6e6', 10); box(-250, -120, 500, 66, 22, '#c23b3f', 10); words('THÁNG HAI', 0, 40, 84, INK); });
  G(540, 400, K(f, 1879, 4), 'HAI BẢN CÙNG CHẠY', '#fff6e6', 56);
});
// 18. video trước
V(1982, f => {
  ZROOM('#e6dcf5', '#a899c8', 1330);
  const s = pop(f, 1986); at(540, 880, s, () => { box(-340, -230, 680, 460, 26, '#2f2a4a', 12); box(-310, -200, 620, 400, 14, '#6a5a9c', 6); poly([[-50, -80], [-50, 80], [70, 0]], '#fff6e6', 8); words('BỎ HAY LÀM?', 0, 150, 60, '#fff6e6', 10); }, -.03);
  TI(260, 1330, .9, { expr: 'smug', arms: 'point', f });
  G(540, 420, K(f, 1984, 4), 'VIDEO TRƯỚC', '#fff6e6', 66);
});
// 19. không phải kiên trì, mà là muốn quay lại
V(2056, f => {
  ZROOM('#fff0c9', '#d9bf86', 1330);
  const a = pop(f, 2060); at(540, 640, a, () => { box(-330, -90, 660, 180, 30, '#e8e8f0', 10); words('KIÊN TRÌ?', 0, 12, 90, '#6a6f7c', 8); }); if (f > 2100) ZX(540, 640, 1.0 * pop(f, 2100));
  const b = pop(f, 2146); at(540, 900, b, () => { box(-380, -100, 760, 200, 36, '#c9f0c0', 11); words('MUỐN QUAY LẠI', 0, 14, 80, INK); });
  if (f > 2160) ZLOOP(965, 900, 42, f);
  TI(90, 1330, .62, { expr: f < 2146 ? 'flat' : 'happy', arms: 'think', f });
  if (f < 2146) G(540, 420, K(f, 2058, 4), 'KHÔNG PHẢI...', '#fff6e6', 62); else G(540, 420, K(f, 2146, 4), 'MÀ LÀ...', '#ffe45e', 62);
});
// 20. không nói phải bỏ việc quan trọng
V(2224, f => {
  ZROOM('#f3e6e6', '#cbb0b0', 1330);
  ZSHADOW(300, 1335, 230); ZROCK(300, 1330, 1.1, 0);
  const b = pop(f, 2262); at(800, 1100, b, () => { box(-110, -220, 220, 240, 14, '#9aa0ac', 10); box(-130, -250, 260, 40, 12, '#b8bcc8', 9); for (const k of [-50, 0, 50]) limb([[k, -190], [k, -20]], '#7a808c', 8); }); ZX(800, 960, 1.0 * pop(f, 2272));
  TI(540, 1330, .6, { expr: 'smug', arms: 'thumb', f });
  G(540, 420, K(f, 2226, 4), 'KHÔNG CẦN BỎ', '#fff6e6', 72);
});
// 21. tìm phần vui trong mục tiêu
V(2309, f => {
  ZROOM('#dff3df', '#a8c8a0', 1330);
  const lift = 160 * pop(f, 2400, 30);
  ZSHADOW(540, 1335, 230 - lift * .3); ZROCK(540, 1330 - lift, 1.1, 0);
  const bp = pop(f, 2397); ZBAL(540 + 40, 1090 - lift * 1.0, .85 * bp, f);
  TI(150, 1330, .9, { expr: 'happy', arms: 'point', f });
  G(540, 420, K(f, 2311, 4), 'TÌM PHẦN VUI', '#ffe45e', 72);
  G(540, 580, K(f, 2364, 4), 'TRONG MỤC TIÊU ĐÓ', '#fff6e6', 56);
});
// 22. kết: phần nào vui nhất
V(2449, f => {
  ZROOM('#ffe9b8', '#d8b878', 1330);
  const c = pop(f, 2452); at(170, 900, c * .78, () => { box(-190, -230, 380, 460, 22, '#fff6e6', 10); box(-190, -230, 380, 80, 22, '#c23b3f', 10); words('NĂM MỚI', 0, -190, 56, '#fff6e6'); for (let i = 0; i < 3; i++) { limb([[-130, -90 + i * 80], [100, -90 + i * 80]], '#8a909c', 12); } ZTICK(-150, -90, .28); });
  ZSHADOW(800, 1335, 160); ZROCK(870, 1330, .7, 0); ZBAL(900, 1130, .55, f, '#ffd24a');
  TI(560, 1330, 1.0, { expr: 'wink', arms: 'up', f });
  big('PHẦN NÀO', 540, 400, K(f, 2449, 2), 130, '#fff6e6', -.02);
  big('VUI NHẤT?', 540, 580, K(f, 2487, 2), 150, '#ffe45e', .02);
  for (let i = 0; i < 2; i++) at(470 + i * 160, 880 + Math.sin(f * .15 + i) * 10, 1, () => words('?', 0, 0, 100, '#ffe45e', 12));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [263, 572, 965, 1241, 1614, 1982, 2309]);
