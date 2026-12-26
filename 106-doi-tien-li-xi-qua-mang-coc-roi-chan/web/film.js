const TOTAL = 2626;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.72)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 136); if (l2) ctx.fillText(l2, 44, 198); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => ZSTAR(0, 0, 26, f, i));
const ZARC = (f, a, b, x0, y0, x1, y1, h) => { const p = prog(f, a, b); return [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, p]; };
const ZENV = (x, y, s, rot = 0, open = 0) => at(x, y, s, () => { if (open > 0) box(-62, -150 - 70 * open, 124, 190, 8, '#fff6e6', 7); box(-90, -130, 180, 260, 14, '#c23b3f', 9); if (open > 0) poly([[-90, -130], [0, -190 * open - 20], [90, -130]], '#a82233', 7); else poly([[-90, -130], [0, -30], [90, -130]], '#a82233', 7); if (open <= 0) ell(0, -34, 26, 26, '#ffd24a', 6); else box(-86, -60, 172, 186, 12, '#c23b3f', 0); }, rot);
const ZBILL = (x, y, s, rot = 0, col = '#9fd09a') => at(x, y, s, () => { box(-110, -55, 220, 110, 10, col, 8); ell(0, 0, 32, 32, 'rgba(255,255,255,.55)', 5); box(-92, -38, 28, 18, 4, 'rgba(255,255,255,.5)', 0); box(64, 20, 28, 18, 4, 'rgba(255,255,255,.5)', 0); }, rot);
const ZSTACK = (x, y, s, rot = 0, n = 5, col = '#9fd09a') => at(x, y, s, () => { for (let i = 0; i < n; i++) ZBILL(0, -i * 14, 1, (i % 2 ? .03 : -.03), col); }, rot);
const ZBLK = (x, y, s, f = 0, a = 1) => { ctx.save(); ctx.globalAlpha = a; at(x, y, s, () => { const b = Math.sin(f * .1) * 5; box(-95, -250 + b, 190, 250 - b, 60, '#2a2430', 8); ell(0, -300 + b, 78, 82, '#2a2430', 8); poly([[-70, -330 + b], [0, -400 + b], [70, -330 + b]], '#2a2430', 6); ell(-28, -300 + b, 15, 8, '#fff6e6', 0); ell(28, -300 + b, 15, 8, '#fff6e6', 0); }); ctx.restore(); };
const ZNO = (x, y, s, rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.lineWidth = 42; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 26; ctx.strokeStyle = '#e8484c'; ctx.stroke(); limb([[-78, -78], [78, 78]], INK, 40); limb([[-78, -78], [78, 78]], '#e8484c', 24); }, rot);
const ZTICK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 70, 70, '#c9f0c0', 10); limb([[-34, 4], [-8, 32], [38, -26]], '#1f7a43', 22); });
const ZPH = () => { box(-170, -310, 340, 620, 48, '#2f2430', 9); box(-148, -270, 296, 540, 22, '#fff6e6', 0); };
const ZBAL = (x, y, s, lvl, rot = 0) => at(x, y, s, () => { ZPH(); words('SỐ DƯ', 0, -210, 50, INK); box(-110, -150, 220, 60, 14, '#e3dccb', 6); if (lvl > .02) box(-110, -150, 220 * lvl, 60, 14, lvl < .4 ? '#e8484c' : '#4c9a52', 6); if (lvl < .9) { limb([[0, -20], [0, 90]], '#e8484c', 24); poly([[-56, 80], [0, 160], [56, 80]], '#e8484c', 8); } }, rot);
const ZACC = (x, y, s, col = '#cfeaff', rot = 0) => at(x, y, s, () => { box(-130, -90, 260, 180, 20, col, 9); ell(-60, -20, 34, 34, '#8a909c', 6); box(-100, 14, 80, 46, 20, '#8a909c', 6); for (let i = 0; i < 3; i++) limb([[0, -40 + i * 36], [90, -40 + i * 36]], '#8a909c', 12); }, rot);
const ZBANK = (x, y, s, col = '#cfd8e8') => at(x, y, s, () => { poly([[-230, -300], [0, -440], [230, -300]], '#7d8aa8', 9); box(-210, -300, 420, 36, 6, col, 8); for (let i = 0; i < 4; i++) box(-170 + i * 112, -262, 64, 220, 8, col, 8); box(-240, -44, 480, 44, 8, '#7d8aa8', 8); });
const ZBUB = (x, y, w, t, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { box(-w / 2, -size * .95, w, size * 1.9, 40, col, 7); words(t, 0, 4, size, INK); }); };
const ZBAR = (x, y, w, f, a) => { const k = pop(f, a); if (k > 0) at(x, y, k, () => { box(-w / 2, -34, w, 68, 24, '#fff6e6', 9); const l = -w / 2 + w * .2, r = -w / 2 + w * .5; box(l, -34, r - l, 68, 14, '#ffe45e', 7); words('20-50%', (l + r) / 2, -100, 76, '#ffe45e', 12); }); };
const ZGLASS = (x, y, s, rot = 0) => at(x, y, s, () => { limb([[50, 50], [120, 130]], '#6d4226', 28); ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = '#d9b36a'; ctx.stroke(); ell(0, 0, 58, 58, 'rgba(207,234,255,.6)', 0); }, rot);
const ZSCRAP = (x, y, s, rot, col = '#d8d2c4') => at(x, y, s, () => poly([[-50, -30], [20, -50], [56, 6], [-6, 44], [-44, 22]], col, 6), rot);
const ZTAG = (x, y, s, t, col = '#e8484c', txt = '#fff6e6', size = 60) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 80; box(-w / 2, -size, w, size * 1.9, 20, col, 9); words(t, 0, 6, size, txt); }); };
const ZPAWN = (x, y, s, col) => at(x, y, s, () => { box(-52, -170, 104, 170, 40, col, 9); ell(0, -230, 56, 56, SKIN, 9); ell(0, -258, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232, 5, 6, INK, 0); });
const ZSHIELD = (x, y, s, col = '#3f74b5') => at(x, y, s, () => { poly([[-120, -150], [0, -190], [120, -150], [110, 20], [0, 140], [-110, 20]], col, 10); limb([[-52, -10], [-12, 34], [62, -50]], '#fff6e6', 26); });
const ZKEY = (x, y, s, col = '#ffd24a', rot = 0) => at(x, y, s, () => { ell(-50, 0, 44, 44, col, 8); ell(-50, 0, 16, 16, '#6a5a9c', 0); box(-10, -12, 130, 24, 8, col, 7); box(80, 10, 22, 36, 4, col, 6); box(48, 10, 22, 28, 4, col, 6); }, rot);

// ---------- cảnh ----------
// 1. móc: đổi tiền mà tiền không đổi
V(0, f => {
  ZROOM('#f3d9bf', '#b88a6a', 1300);
  ZBAL(800, 1010, 1.0, Math.max(.7, 1 - .003 * f));
  TI(280, 1330, 1.0, { expr: 'smug', arms: 'hold', f });
  ZSTACK(280, 1050, 1.5, Math.sin(f * .2) * .05, 5);
  const s = 1 + .03 * Math.sin(f * .3);
  big('ĐỔI TIỀN', 540, 330, s, 170, '#fff6e6', -.03);
  big('TIỀN KHÔNG ĐỔI', 540, 530, s, 100, '#ffe45e', .02);
});
// 2. chỉ có số dư là đổi
V(66, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  const l = 1 - .88 * easeOut(prog(f, 70, 120));
  ZBAL(670, 940, 1.5, l, Math.sin(f * .5) * .03 * (l < .5 ? 1 : 0));
  for (let i = 0; i < 4; i++) { const q = ((f * 2 + i * 20) % 80) / 80; ZBILL(300 + i * 20, 900 + q * 300, .6, q * 2, '#9fd09a'); }
  TI(230, 1330, .9, { expr: 'shock', arms: 'flail', f });
  big('SỐ DƯ ĐỔI', 540, 340, K(f, 66, 4), 150, '#fff6e6', -.03);
});
// 3. gần Tết, xấp tiền mới để lì xì
V(115, f => {
  sunburst(f, '#e8a04a', '#f2b866');
  for (let i = 0; i < 5; i++) ZENV(130 + i * 200, 780 + (i % 2) * 70, 1.1 * pop(f, 125 + i * 6), (i - 2) * .12);
  TI(540, 1330, .95, { expr: 'happy', arms: 'up', f });
  ZSTACK(840, 1180, 1.4, .1, 6);
  for (let i = 0; i < 4; i++) ZSPARK(160 + i * 250, 520 + (i % 2) * 40, 1, f, i);
  G(540, 410, K(f, 115, 3), 'GẦN TẾT, LÌ XÌ', '#fff6e6', 66);
});
// 4. trên mạng có người rao
V(211, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  ZBLK(880, 1330, .85, f);
  TI(210, 1330, .85, { expr: 'happy', arms: 'hang', f });
  [[258, 'ĐỔI TIỀN MỚI', '#fff6e6'], [278, 'NGUYÊN CỌC', '#ffe9a0'], [301, 'NGUYÊN SÊ-RI', '#fff6e6'], [315, 'PHÍ RẺ BẤT NGỜ', '#ffe9a0']].forEach(([a, t, c], i) => ZBUB(540 + (i % 2 ? 40 : -40), 580 + i * 125, 760, t, c, pop(f, a)));
  G(540, 410, K(f, 211, 4), 'TRÊN MẠNG CÓ NGƯỜI RAO', '#fff6e6', 56);
});
// 5. cảnh báo của công an
V(360, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 366); at(540, 830, s, () => { box(-300, -330, 600, 660, 22, '#fff6e6', 11); poly([[-120, -150], [0, -300], [120, -150]], '#ffd24a', 10); box(-18, -240, 36, 70, 10, INK, 0); ell(0, -140, 10, 10, INK, 0); for (let i = 0; i < 5; i++) limb([[-230, 40 + i * 56], [-230 + (i % 3 === 2 ? 260 : 460) * prog(f, 380 + i * 5, 400 + i * 5), 40 + i * 56]], '#8a909c', 14); }, -.03);
  ZSHIELD(180, 1090, 1.0 * pop(f, 396));
  TI(850, 1330, .9, { expr: 'strain', arms: 'point', f });
  G(540, 410, K(f, 360, 4), 'CẢNH BÁO LỪA ĐẢO', '#ffe45e', 62);
  ZSRC(f, 360, 541, 'Công an phường Trảng Bom,', 'tỉnh Đồng Nai, 22/12/2026');
});
// 6. ba bước
V(493, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  const T = ['CỌC', 'TRÁO', 'LINK'], C = ['#ffe45e', '#ffb347', '#f6a8b8'];
  T.forEach((t, i) => { const s = pop(f, 497 + i * 9); if (s > 0) { at(190 + i * 350, 800, s, () => { box(-150, -200, 300, 400, 30, C[i], 10); words(String(i + 1), 0, 20, 260, INK); }); G(190 + i * 350, 1090, s, t, '#fff6e6', 54); } });
  big('BA BƯỚC', 540, 400, K(f, 493, 3), 150, '#fff6e6', -.02);
});
// 7. bước một: cọc rồi bốc hơi
V(541, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  const q = prog(f, 553, 600);
  ZTAG(540, 300, K(f, 541, 2), 'BƯỚC 1', '#ffe45e', INK, 90);
  box(150, 1130, 780, 70, 24, '#6d4226', 10);
  ctx.globalAlpha = 1 - q * .9; ZSTACK(540, 1100 - q * 330, 1.7, q * .4, 6); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { const y = 1000 - q * 500 - i * 50; limb([[300 + i * 120, y], [320 + i * 120, y - 40], [290 + i * 120, y - 80]], 'rgba(255,255,255,.7)', 10); }
  TI(190, 1330, .85, { expr: q > 0 ? 'shock' : 'happy', arms: 'hang', f });
  G(540, 470, K(f, 553, 3), 'CỌC RỒI BỐC HƠI', '#fff6e6', 62);
});
// 8. chuyển trước 20-50%
V(599, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  ZTAG(540, 300, 1, 'BƯỚC 1', '#ffe45e', INK, 90);
  at(250, 880, pop(f, 604), () => { box(-170, -150, 340, 300, 24, '#fff6e6', 10); words('ĐƠN HÀNG', 0, -60, 56, INK); ZENV(0, 40, .55); });
  ZBAR(540, 1130, 900, f, 642);
  ZBLK(880, 970, .75, f);
  ZACC(830, 760, .7 * pop(f, 700), '#cfeaff');
  for (let i = 0; i < 4; i++) { const [x, y, p] = ZARC(f, 690 + i * 8, 725 + i * 8, 330, 880, 830, 770, 120); if (p > 0 && p < 1) ZBILL(x, y, .5, p * 3); }
  G(540, 470, K(f, 599, 3), 'CHUYỂN TRƯỚC', '#ffe45e', 62);
});
// 9. chặn liên lạc
V(758, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  const fade = 1 - prog(f, 790, 820);
  ZBLK(150, 1330, .8, f, fade);
  at(560, 880, 1.25, () => { ZPH(); ZBUB(0, -120, 240, 'ALO?', '#cfeaff', 1, 44); ZBUB(0, 0, 240, '...', '#cfeaff', 1, 44); });
  const q = pop(f, 780); if (q > 0) ZNO(700, 1130, 1.0 * q, 0);
  TI(920, 1330, .6, { expr: 'shock', arms: 'hang', f });
  G(540, 410, K(f, 758, 3), 'HỌ CHẶN LIÊN LẠC', '#fde3e3', 62);
});
// 10. tiền mới chưa thấy đâu, tiền cũ thành tiền người khác
V(820, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  TI(230, 1330, 1.0, { expr: 'sad', arms: 'shrug', f });
  at(230, 1110, pop(f, 824), () => { box(-90, -30, 180, 70, 12, '#fff6e6', 8); words('TRỐNG', 0, 10, 44, INK); });
  ZBLK(860, 1330, .95, f);
  for (let i = 0; i < 5; i++) { const [x, y, p] = ZARC(f, 855 + i * 8, 890 + i * 8, 400, 1040, 820, 1010, 200); if (p > 0 && p < 1) ZBILL(x, y, .55, p * 4); }
  G(540, 410, K(f, 820, 3), 'TIỀN MỚI CHƯA THẤY', '#fff6e6', 58);
  const q = pop(f, 860); if (q > 0) G(540, 640, q, 'TIỀN CŨ SANG TAY AI?', '#ffe45e', 56);
});
// 11. bước hai: tráo hàng
V(916, f => {
  ZROOM('#4a2a2a', '#2f1a1a', 1300);
  ZTAG(540, 300, K(f, 916, 2), 'BƯỚC 2', '#ffb347', INK, 90);
  const [ax, ay] = ZARC(f, 930, 960, 250, 960, 830, 960, -160), [bx, by] = ZARC(f, 930, 960, 830, 960, 250, 960, 160);
  ZENV(ax, ay, 1.5, 0, 0); ZENV(bx, by, 1.5, .1, 0);
  ZBLK(540, 1330, .8, f);
  G(540, 470, K(f, 929, 3), 'TRÁO HÀNG', '#fff6e6', 80);
});
// 12. không cho kiểm tra
V(960, f => {
  ZROOM('#4a2a2a', '#2f1a1a', 1300);
  ZENV(300, 930, 1.9, -.05, 0);
  ZGLASS(740, 900, 2.0, 0); const q = pop(f, 972); if (q > 0) ZNO(740, 900, 1.7 * q);
  ZBLK(880, 1330, .75, f);
  TI(210, 1330, .75, { expr: 'strain', arms: 'point', f });
  G(540, 410, K(f, 960, 3), 'KHÔNG CHO KIỂM TRA', '#fde3e3', 62);
});
// 13. mở ra: tiền giả, tiền âm phủ, giấy vụn
V(1012, f => {
  ZROOM('#4a2a2a', '#2f1a1a', 1300);
  const o = Math.min(1, prog(f, 1014, 1030)); ZENV(540, 1000, 2.0, 0, o);
  for (let i = 0; i < 9; i++) { const q = prog(f, 1030 + i * 3, 1090 + i * 3); if (q > 0) ZSCRAP(540 + Math.cos(i * 1.4) * 400 * q, 900 - 420 * q + 520 * q * q, 1.0, q * 5 + i, i % 3 === 0 ? '#9fd09a' : i % 3 === 1 ? '#e8d46a' : '#d8d2c4'); }
  TI(190, 1330, .8, { expr: 'shock', arms: 'flail', f });
  G(540, 410, K(f, 1012, 3), 'MỞ RA...', '#fff6e6', 80);
  const a = pop(f, 1033), b = pop(f, 1064); if (a > 0) G(210, 640, a, 'TIỀN GIẢ', '#fde3e3', 56); if (b > 0) G(850, 720, b, 'GIẤY VỤN', '#e6dcf5', 56);
});
// 14. mừng tuổi hóa ra được mừng bằng bài học
V(1115, f => {
  sunburst(f, '#e8a04a', '#f2b866');
  const o = Math.min(1, prog(f, 1150, 1175));
  TI(250, 1330, 1.0, { expr: o > 0 ? 'sad' : 'happy', arms: 'hold', f });
  ZENV(740, 940, 1.9, .05, o);
  const c = pop(f, 1186); if (c > 0) at(740, 640, c, () => { box(-220, -70, 440, 140, 24, '#fff6e6', 10); words('BÀI HỌC', 0, 8, 80, '#c23b3f'); });
  G(540, 410, K(f, 1115, 3), 'ĐI MỪNG TUỔI?', '#fff6e6', 66);
});
// 15. bước ba: đường link giả
V(1219, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .4, .2);
  ZTAG(540, 300, K(f, 1219, 2), 'BƯỚC 3', '#f6a8b8', INK, 90);
  at(540, 730, pop(f, 1228), () => { box(-440, -90, 880, 180, 50, '#fff6e6', 11); ell(-370, 0, 30, 30, '#8a909c', 6); words('LINK GIẢ', 20, 8, 90, '#c23b3f'); });
  at(540, 1080, pop(f, 1238), () => { ell(0, 0, 74, 74, '#e8484c', 10); limb([[-30, -30], [30, 30]], '#fff6e6', 16); limb([[30, -30], [-30, 30]], '#fff6e6', 16); });
  TI(210, 1330, .8, { expr: 'strain', arms: 'hold', f });
  G(540, 470, K(f, 1234, 3), 'ĐƯỜNG LINK GIẢ', '#fff6e6', 66);
});
// 16. link giống hệt ngân hàng
V(1272, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .4, .2);
  ZBANK(260, 900, 1.0 * pop(f, 1278)); const g = Math.sin(f * .4) * 4; ZBANK(820 + g, 900, 1.0 * pop(f, 1288), '#f3c0c8');
  words('=', 540, 700, 150 * pop(f, 1296), '#fff6e6', 18);
  G(260, 990, pop(f, 1278), 'NGÂN HÀNG', '#cfd8e8', 50); G(820, 990, pop(f, 1288), 'GIỐNG HỆT', '#f3c0c8', 50);
  TI(540, 1330, .55, { expr: 'shock', arms: 'hang', f });
  G(540, 410, K(f, 1272, 3), 'LINK GIỐNG HỆT', '#fff6e6', 62);
});
// 17. nhập mã OTP
V(1322, f => {
  ZROOM('#4a2a3a', '#2f1a28', 1300);
  at(540, 950, 1.5, () => { ZPH(); words('XÁC NHẬN', 0, -220, 40, INK); words('ĐỔI TIỀN', 0, -170, 40, INK); for (let i = 0; i < 6; i++) { box(-120 + i * 42, -80, 36, 56, 8, '#ece0cc', 6); if (f > 1368 + i * 4) ell(-102 + i * 42, -52, 8, 8, INK, 0); } words('OTP', 0, 60, 70, '#c23b3f'); box(-90, 120, 180, 56, 20, '#e8484c', 7); });
  ZBLK(920, 1330, .6, f);
  TI(190, 1330, .8, { expr: 'strain', arms: 'hold', f });
  G(540, 410, K(f, 1322, 3), 'ĐĂNG NHẬP, NHẬP OTP', '#fde3e3', 58);
});
// 18. tài khoản không còn là của bạn
V(1435, f => {
  ZROOM('#4a2a3a', '#2f1a28', 1300);
  const p = easeOut(prog(f, 1440, 1480));
  ZACC(lerp(250, 760, p), lerp(900, 880, p), 1.5, '#cfeaff', p * .2);
  ZBLK(880, 1330, .9, f);
  TI(210, 1330, .85, { expr: 'shock', arms: 'flail', f });
  G(540, 410, K(f, 1435, 3), 'NHẬP XONG...', '#fff6e6', 66);
  const q = pop(f, 1454); if (q > 0) G(540, 640, q, 'KHÔNG CÒN LÀ CỦA BẠN', '#fde3e3', 56);
});
// 19. đổi luôn chủ tài khoản
V(1510, f => {
  ZROOM('#3a1f2f', '#241420', 1300);
  const p = easeOut(prog(f, 1541, 1575));
  ZACC(540, 990, 2.0, '#cfeaff');
  at(640, 1230, 1, () => { box(-280, -50, 560, 100, 20, '#fff6e6', 9); words('CHỦ TÀI KHOẢN', 0, 6, 54, INK); });
  if (p < .5) TI(150, 1330, .75, { expr: 'shock', arms: 'hang', f }); else ZBLK(150, 1330, .75, f);
  ZKEY(lerp(220, 860, p), lerp(1100, 880, p) - Math.sin(p * Math.PI) * 120, 1.3, '#ffd24a', p * 2);
  G(540, 410, K(f, 1510, 3), 'ĐỔI TIỀN MỚI...', '#fff6e6', 62);
  const q = pop(f, 1541); if (q > 0) big('ĐỔI CHỦ!', 540, 620, q, 130, '#ffe45e', -.03);
});
// 20. chỗ ít người nghĩ tới
V(1598, f => {
  ZROOM('#dbe8f6', '#98b4d4', 1300);
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'think', f });
  at(780, 780, pop(f, 1608), () => { for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r, r * .8, '#fff6e6', 8); for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r - 8, r * .8 - 8, '#fff6e6', 0); words('?', 0, 20, 160, '#3f74b5', 14); });
  G(540, 410, K(f, 1598, 3), 'CHỖ ÍT AI NGHĨ TỚI', '#ffe45e', 62);
});
// 21. theo bài cảnh báo, chỉ một số đơn vị được đổi
V(1658, f => {
  ZROOM('#dbe8f6', '#98b4d4', 1300);
  const a = pop(f, 1690), b = pop(f, 1740);
  ZBANK(270, 1010, .9 * a); G(270, 1130, a, 'NGÂN HÀNG', '#cfd8e8', 50);
  ZBANK(740, 1010, .9 * b, '#f3e2b8'); G(600, 1260, b, 'KHO BẠC NHÀ NƯỚC', '#f3e2b8', 50);
  const t1 = pop(f, 1793), t2 = pop(f, 1806); if (t1 > 0) ZTICK(270, 560, t1 * 1.1); if (t2 > 0) ZTICK(740, 560, t2 * 1.1);
  G(540, 410, K(f, 1658, 3), 'ĐƠN VỊ ĐƯỢC ĐỔI', '#c9f0c0', 62);
  ZSRC(f, 1658, 1852, 'Công an phường Trảng Bom,', 'tỉnh Đồng Nai, 22/12/2026');
});
// 22. thu phí ngoài các đơn vị này là trái quy định
V(1852, f => {
  ZROOM('#f6e0d0', '#c9a08a', 1300);
  box(150, 1000, 780, 60, 20, '#a8663c', 9); box(250, 1050, 20, 250, 6, '#a8663c', 7); box(810, 1050, 20, 250, 6, '#a8663c', 7);
  at(540, 700, pop(f, 1856), () => { box(-250, -70, 500, 140, 20, '#fff6e6', 10); words('ĐỔI TIỀN', 0, 8, 80, INK); });
  ZSTACK(400, 990, 1.0, 0, 4); for (let i = 0; i < 3; i++) at(700 + i * 50, 975 - i * 4, 1, () => ell(0, 0, 40, 40, '#ffd24a', 7));
  const q = pop(f, 1900); if (q > 0) at(540, 1180, q, () => { box(-260, -60, 520, 120, 18, '#e8484c', 11); words('TRÁI QUY ĐỊNH', 0, 8, 62, '#fff6e6'); }, -.05);
  G(540, 410, K(f, 1852, 3), 'THU PHÍ NGOÀI?', '#fde3e3', 66);
});
// 23. người đổi giúp lấy phí, đôi khi cũng làm sai
V(1944, f => {
  ZROOM('#f6e0d0', '#c9a08a', 1300);
  NA(300, 1330, .9, { expr: 'smug', arms: 'hold', f });
  ZSTACK(300, 1060, 1.2, 0, 4); at(540, 1020, 1, () => ell(0, 0, 40, 40, '#ffd24a', 7));
  at(800, 800, pop(f, 1995), () => { poly([[-130, 110], [0, -120], [130, 110]], '#ffd24a', 12); box(-14, -50, 28, 90, 8, INK, 0); ell(0, 70, 12, 12, INK, 0); });
  G(540, 410, K(f, 1944, 3), 'ĐỔI GIÚP LẤY PHÍ', '#fff6e6', 62);
  const q = pop(f, 1992); if (q > 0) G(540, 640, q, 'ĐÔI KHI CŨNG SAI', '#ffe45e', 56);
});
// 24. công an khuyên
V(2044, f => {
  ZROOM('#d9efe0', '#8fc88f', 1300);
  ZSHIELD(540, 820, 2.2 * pop(f, 2048));
  TI(250, 1330, .85, { expr: 'happy', arms: 'thumb', f });
  G(540, 410, K(f, 2044, 3), 'CÔNG AN KHUYÊN', '#fff6e6', 66);
  ZSRC(f, 2044, 2228, 'Công an phường Trảng Bom,', 'tỉnh Đồng Nai, 22/12/2026');
});
// 25. đừng đổi tiền qua mạng xã hội
V(2065, f => {
  ZROOM('#d9efe0', '#8fc88f', 1300);
  at(540, 960, 1.5, () => { ZPH(); ZBUB(0, -120, 240, 'ĐỔI TIỀN?', '#e6dcf5', 1, 40); ZBUB(0, 0, 240, 'RẺ LẮM!', '#e6dcf5', 1, 40); ZBUB(0, 120, 240, 'INBOX NÈ', '#e6dcf5', 1, 40); });
  const q = pop(f, 2072); if (q > 0) ZNO(760, 1230, .9 * q);
  G(540, 410, K(f, 2065, 3), 'ĐỪNG ĐỔI QUA MẠNG XÃ HỘI', '#fde3e3', 50);
});
// 26. đừng chuyển cọc cho người lạ
V(2111, f => {
  ZROOM('#d9efe0', '#8fc88f', 1300);
  ZBLK(830, 1330, .9, f);
  ZACC(200, 900, 1.2, '#cfeaff');
  for (let i = 0; i < 3; i++) { const [x, y, p] = ZARC(f, 2118 + i * 6, 2145 + i * 6, 300, 880, 770, 1000, 100); if (p > 0 && p < 1) ZBILL(x, y, .5, p * 2); }
  const q = pop(f, 2122); if (q > 0) ZNO(540, 900, 1.3 * q);
  G(540, 410, K(f, 2111, 3), 'ĐỪNG CỌC CHO NGƯỜI LẠ', '#fde3e3', 54);
});
// 27. đừng đưa mật khẩu, mã OTP
V(2153, f => {
  ZROOM('#d9efe0', '#8fc88f', 1300);
  at(400, 960, 1.4, () => { ZPH(); words('MẬT KHẨU', 0, -150, 44, INK); for (let i = 0; i < 6; i++) ell(-100 + i * 40, -90, 10, 10, INK, 0); words('OTP', 0, 30, 80, '#c23b3f'); });
  const q = pop(f, 2165); if (q > 0) ZNO(560, 1180, 1.1 * q);
  ZBLK(880, 1300, .8, f);
  G(540, 410, K(f, 2153, 3), 'ĐỪNG ĐƯA MẬT KHẨU, OTP', '#fde3e3', 52);
});
// 28. muốn đổi thì ra ngân hàng
V(2228, f => {
  ZROOM('#d9efe0', '#8fc88f', 1300);
  ZBANK(780, 1010, 1.1);
  const w = Math.min(1, prog(f, 2228, 2290)); TI(lerp(120, 480, w), 1330, .9, { expr: 'happy', arms: w < 1 ? 'hang' : 'thumb', walk: w < 1 ? f * .3 : null, f });
  const t = pop(f, 2260); if (t > 0) ZTICK(780, 540, t * 1.3);
  G(540, 410, K(f, 2228, 3), 'MUỐN ĐỔI: RA NGÂN HÀNG', '#c9f0c0', 52);
});
// 29. lỡ bị lừa
V(2277, f => {
  ZROOM('#dbe8f6', '#98b4d4', 1300);
  TI(280, 1330, 1.0, { expr: 'sad', arms: 'hold', f });
  at(780, 880, 1.3, () => { ZPH(); ZBUB(0, -120, 240, '...', '#cfeaff', 1, 44); });
  G(540, 410, K(f, 2277, 3), 'LỠ BỊ LỪA?', '#fff6e6', 80);
});
// 30. giữ tin nhắn
V(2308, f => {
  ZROOM('#dbe8f6', '#98b4d4', 1300);
  at(540, 880, 1.4, () => { ZPH(); ZBUB(0, -120, 240, 'TIN NHẮN', '#cfeaff', 1, 40); ZBUB(0, 0, 240, 'TIN NHẮN', '#cfeaff', 1, 40); ZBUB(0, 120, 240, 'TIN NHẮN', '#cfeaff', 1, 40); });
  const t = pop(f, 2314); if (t > 0) ZTICK(820, 700, t * 1.1);
  TI(190, 1330, .7, { expr: 'happy', arms: 'thumb', f });
  G(540, 410, K(f, 2308, 3), 'GIỮ TIN NHẮN', '#c9f0c0', 66);
});
// 31. số tài khoản, báo công an gần nhất
V(2329, f => {
  ZROOM('#dbe8f6', '#98b4d4', 1300);
  ZACC(260, 1020, 1.3 * pop(f, 2331), '#cfeaff');
  ZBANK(800, 1150, .85, '#e6dcf5'); ZSHIELD(800, 680, .75 * pop(f, 2350, 8));
  for (let i = 0; i < 3; i++) { const [x, y, p] = ZARC(f, 2345 + i * 6, 2375 + i * 6, 380, 1020, 740, 1100, 100); if (p > 0 && p < 1) at(x, y, .6, () => ZACC(0, 0, .5)); }
  G(800, 1250, pop(f, 2350), 'CÔNG AN', '#e6dcf5', 50);
  G(540, 410, K(f, 2329, 3), 'SỐ TÀI KHOẢN → BÁO', '#fff6e6', 58);
});
// 32. tiền lì xì thì nên mới
V(2395, f => {
  sunburst(f, '#e8a04a', '#f2b866');
  for (let i = 0; i < 4; i++) ZENV(160 + i * 250, 640 + (i % 2) * 60, 1.2 * pop(f, 2400 + i * 4), (i - 1.5) * .1);
  ZSTACK(810, 1180, 1.6, 0, 7); for (let i = 0; i < 6; i++) ZSPARK(120 + i * 170, 960 + (i % 2) * 50, 1.1, f, i);
  TI(330, 1330, .9, { expr: 'happy', arms: 'up', f });
  G(540, 410, K(f, 2395, 3), 'LÌ XÌ THÌ NÊN MỚI', '#fff6e6', 62);
});
// 33. tài khoản nên cũ, cũ là vẫn của bạn
V(2444, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(300, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  ZACC(780, 880, 1.6, '#e8d9b8', -.06); ZKEY(780, 1090, 1.3, '#c9a23a');
  const q = pop(f, 2484); if (q > 0) G(540, 660, q, 'CŨ = VẪN LÀ CỦA BẠN', '#ffe45e', 56);
  G(540, 410, K(f, 2444, 3), 'TÀI KHOẢN NÊN CŨ', '#fff6e6', 62);
});
// 34. kết: bạn đang nghĩ tới ai
V(2533, f => {
  ZROOM('#5a2a3a', '#3a1c28', 1300);
  const s = 1 + .02 * Math.sin(f * .2);
  at(740, 820, 1.4 * s, () => { ZPH(); ZBUB(0, -150, 250, 'NHÓM NÀO', '#cfeaff', 1, 38); ZBUB(0, -60, 250, 'ĐỔI TIỀN', '#cfeaff', 1, 38); ZBUB(0, 30, 250, 'RẺ NHỈ?', '#cfeaff', 1, 38); for (let i = 0; i < 3; i++) ZPAWN(-80 + i * 80, 200, .35, ['#3f74b5', '#4c9a52', '#c23b3f'][i]); });
  TI(240, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  const q = pop(f, 2569); if (q > 0) big('?', 470, 700, q, 260, '#ffe45e', -.1);
  big('NGHĨ TỚI AI?', 540, 380, K(f, 2533, 3), 130, '#ffe45e', -.02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [211, 493, 916, 1219, 1598, 2044, 2533]);
