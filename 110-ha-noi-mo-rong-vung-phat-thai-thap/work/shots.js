const TOTAL = 2963;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, lines, y0 = 96) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(...lines.map(l => ctx.measureText(l).width)), h = 24 + lines.length * 62; ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, y0, w + 40, h, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; lines.forEach((l, i) => ctx.fillText(l, 44, y0 + 43 + i * 62)); ctx.restore(); } };
const ZND = ['báo Nhân Dân, 22/12/2026'], ZSO = ['Sở Nông nghiệp và Môi trường', 'Hà Nội, 30/06/2026'];
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSKY = (f, a = '#8fd0f0', b = '#e8f4d8', gr = '#b9d98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 560, 1], [760, 700, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1100, 1700, 1000, 0, gr, 8); };
const ZNIGHT = (f, lit = .6) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, '#1c1f4a'); g.addColorStop(1, '#4a3d82'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * .2) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#2e2a62' : '#262352', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#3a3566', 8); };
const ZROAD = (f, y0, h) => { box(-300, y0, 1700, h, 0, '#7c8088', 8); for (let i = 0; i < 9; i++) box((((i * 200 - f * 8) % 1800) + 1800) % 1800 - 300, y0 + h / 2 - 8, 110, 16, 6, '#fff6e6', 0); };
const ZWHEEL = (x, y, r, f) => { ell(x, y, r, r, '#3a3a3f', 8); ell(x, y, r * .5, r * .5, '#c9ccd2', 5); for (let i = 0; i < 3; i++) { const a = f * .4 + i * TAU / 3; limb([[x, y], [x + Math.cos(a) * r * .45, y + Math.sin(a) * r * .45]], '#3a3a3f', 5); } };
const ZPAWN = (x, y, s, col, f = 0) => at(x, y, s, () => { box(-52, -170, 104, 170, 40, col, 9); ell(0, -230, 56, 56, SKIN, 9); ell(0, -258, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232, 5, 6, INK, 0); limb([[-16, -206], [0, -196], [16, -206]], INK, 5); });
const ZMOTO = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => {
  if (o.smoke) for (let i = 0; i < 4; i++) { const t = ((f * .05 + i / 4) % 1); ell(-110 - t * 120, -60 - t * 70, 12 + t * 26, 12 + t * 26, `rgba(95,95,102,${.75 - .75 * t})`, 0); }
  ZWHEEL(-75, -40, 40, f); ZWHEEL(75, -40, 40, f);
  poly([[-90, -60], [-40, -120], [40, -120], [60, -80], [40, -50], [-60, -50]], col, 8);
  box(-80, -145, 110, 28, 10, '#4a3a32', 6); limb([[55, -90], [72, -170], [48, -182]], INK, 10); ell(82, -100, 12, 12, '#fff0a0', 4);
  if (o.box) box(-150, -230, 90, 90, 10, '#f09a3a', 8);
  if (o.rider) ZPAWN(-12, -122, .6, '#4c78b8');
}, 0, o.flip ? -1 : 1);
const ZCAR = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => {
  if (o.smoke) for (let i = 0; i < 5; i++) { const t = ((f * .04 + i / 5) % 1); ell(-155 - t * 150, -50 - t * 90, 16 + t * 32, 16 + t * 32, `rgba(90,90,96,${.8 - .8 * t})`, 0); }
  box(-140, -100, 280, 70, 22, col, 9); poly([[-90, -100], [-55, -165], [65, -165], [105, -100]], col, 9);
  poly([[-72, -104], [-48, -152], [0, -152], [0, -104]], o.dark ? '#555a66' : '#cfeaff', 6); poly([[10, -104], [10, -152], [56, -152], [84, -104]], o.dark ? '#555a66' : '#cfeaff', 6);
  ZWHEEL(-85, -32, 34, f); ZWHEEL(85, -32, 34, f); ell(140, -70, 10, 10, '#fff0a0', 4);
  if (o.old) { ell(-40, -66, 18, 10, '#8a4a2a', 0); ell(55, -58, 22, 10, '#8a4a2a', 0); ell(-100, -84, 12, 8, '#8a4a2a', 0); }
}, 0, o.flip ? -1 : 1);
const ZBAR = (x, y, s, ang) => at(x, y, s, () => { box(-30, -260, 60, 260, 10, '#8a909c', 9); at(0, -220, 1, () => { box(0, -20, 400, 40, 10, '#fff6e6', 8); for (let i = 0; i < 6; i++) box(14 + i * 64, -20, 32, 40, 0, '#e8484c', 0); }, -ang); });
const ZSIGN = (x, y, s) => at(x, y, s, () => { limb([[0, 0], [0, -300]], '#6b717c', 16); box(-250, -560, 500, 270, 26, '#2f8a5a', 11); words('VÙNG PHÁT', 0, -480, 62, '#fff6e6'); words('THẢI THẤP', 0, -400, 62, '#fff6e6'); for (let i = -1; i <= 1; i++) ell(i * 40, -330, 12, 12, '#c9f0c0', 0); });
const ZCALD = (x, y, s, band, txt, size = 160) => at(x, y, s, () => { box(-250, -270, 500, 540, 26, '#fff6e6', 11); box(-250, -270, 500, 110, 26, '#c23b3f', 11); words(band, 0, -213, 70, '#fff6e6'); words(txt, 0, 40, size, INK); for (const d of [-1, 1]) box(d * 120 - 12, -300, 24, 60, 8, '#8a909c', 7); });
const ZDOC = (x, y, s, band, rows, bandCol = '#3f74b5', mini = false) => at(x, y, s, () => { box(-330, -370, 660, 740, 24, '#fff6e6', 11); box(-330, -370, 660, 110, 24, bandCol, 11); if (!mini) words(band, 0, -315, 58, '#fff6e6'); for (const [t, yy, sz, col] of rows) words(t, 0, yy, sz, col); });
const ZSTAMP = (x, y, s, rot) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 112, 0, TAU); ctx.fillStyle = 'rgba(232,72,76,.16)'; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#c23b3f'; ctx.stroke(); words('PHÊ', 0, -34, 56, '#c23b3f'); words('DUYỆT', 0, 32, 56, '#c23b3f'); }, rot);
const ZNEWS = (x, y, s) => at(x, y, s, () => { box(-170, -200, 340, 400, 18, '#fff6e6', 9); box(-140, -172, 280, 56, 8, '#3a3f4a', 6); box(-140, -92, 120, 100, 8, '#cfd8e4', 5); for (let i = 0; i < 5; i++) limb([[-6, -80 + i * 28], [140 - (i % 2) * 40, -80 + i * 28]], '#8a909c', 9); for (let i = 0; i < 3; i++) limb([[-140, 40 + i * 30], [140 - (i % 2) * 60, 40 + i * 30]], '#8a909c', 9); });
const ZHALL = (x, y, s) => at(x, y, s, () => { box(-170, -40, 340, 200, 12, '#e6d6b0', 9); poly([[-200, -40], [0, -170], [200, -40]], '#b9403f', 9); for (let i = 0; i < 4; i++) box(-130 + i * 78, -20, 36, 150, 6, '#fff6e6', 7); box(-200, 150, 400, 40, 8, '#a8663c', 8); });
const ZZR = [130, 250, 370], ZZC = ['rgba(232,72,76,.42)', 'rgba(240,154,58,.42)', 'rgba(244,208,58,.42)'];
const ZMAPBG = (cx, cy, w, h) => { box(cx - w / 2, cy - h / 2, w, h, 30, '#e6dfc9', 10); const n = 5, gw = (w - 60) / n, gh = (h - 60) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) box(cx - w / 2 + 30 + i * gw + 8, cy - h / 2 + 30 + j * gh + 8, gw - 16, gh - 16, 10, (i * 3 + j * 2) % 3 ? '#cdd3bd' : '#d9cdb2', 5); };
const ZZONE = (cx, cy, k, p = [1, 1, 1]) => { for (let z = 2; z >= 0; z--) if (k > z && p[z] > .01) { const r = ZZR[z] * p[z]; ell(cx, cy, r, r, ZZC[z], 8); } };
const ZBADGE = (x, y, s, n) => at(x, y, s, () => { ell(0, 0, 48, 48, '#fff6e6', 9); words(String(n), 0, 3, 64, INK); });
const ZMINI = (x, y, s, k) => at(x, y, s, () => { box(-120, -100, 240, 200, 16, '#e6dfc9', 8); ctx.save(); ctx.beginPath(); ctx.rect(-116, -96, 232, 192); ctx.clip(); for (let z = 3; z >= 0; z--) { if (k > z) { const r = [30, 56, 82, 150][z]; if (z === 3) { ctx.setLineDash([16, 12]); ell(0, 0, r, r * .62, 'rgba(232,72,76,.18)', 10); ctx.setLineDash([]); } else ell(0, 0, r, r, ZZC[z], 6); } } ctx.restore(); });
const ZPHONE = (x, y, s) => at(x, y, s, () => { box(-210, -360, 420, 720, 50, '#3a3f4a', 10); box(-185, -325, 370, 650, 28, '#e9f2e0', 6); });
const ZPIN = (x, y, s) => at(x, y, s, () => { ell(0, -40, 32, 32, '#e8484c', 7); poly([[-26, -26], [26, -26], [0, 26]], '#e8484c', 7); ell(0, -40, 11, 11, '#fff6e6', 0); });
const ZCHECK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 90, 90, '#c9f0c0', 12); limb([[-44, 4], [-12, 40], [48, -34]], '#1f7a43', 24); });
const ZCROSS = (x, y, s, r = 120) => at(x, y, s, () => { limb([[-r, -r], [r, r]], '#e8484c', r * .32); limb([[r, -r], [-r, r]], '#e8484c', r * .32); });
const ZARR = (x1, y1, x2, y2, col = '#e8484c') => { limb([[x1, y1], [x2, y2]], col, 22); const a = Math.atan2(y2 - y1, x2 - x1), L = 60; poly([[x2 + Math.cos(a) * 26, y2 + Math.sin(a) * 26], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const ZBOX = (x, y, w, h, col, t, size = 60) => { box(x - w / 2, y - h / 2, w, h, 22, col, 9); words(t, x, y + 4, size, INK); };

// ---------- cảnh ----------
// 1. móc: xe nào bị cấm vào
V(0, f => {
  ZSKY(f, '#9fd8f0', '#f3f1dc', '#a9b0a0'); ZROAD(f, 1240, 200);
  ZSIGN(860, 1235, .9);
  ZCAR(1400 - ((f * 11 + 500) % 1700), 1325, 1.0, '#5a8fd0', f, { flip: 1 });
  ZMOTO(((f * 16) % 1500) - 250, 1420, 1.15, '#e8484c', f, { rider: 1 });
  TI(190, 1235, .85, { expr: 'smug', arms: 'think', f });
  const s = 1 + .03 * Math.sin(f * .3);
  big('XE NÀO', 540, 330, s, 190, '#fff6e6', -.03);
  big('BỊ CẤM VÀO?', 540, 520, s, 116, '#ffe45e', .02);
});
// 2. từ 1/1, có loại xe không được vào
V(66, f => {
  ZROOM('#dfe8f0', '#9aa3b0', 1300);
  ZCALD(290, 760, K(f, 66, 8) * 1.0, '2027', '1/1', 170);
  const p = prog(f, 98, 126), ang = (1 - p) * 1.2 + Math.max(0, Math.sin((f - 126) * .6)) * .06 * (f > 126 && f < 140 ? 1 : 0);
  ZBAR(640, 1340, 1.0, ang);
  const cx = lerp(1350, 940, 1 - Math.pow(1 - prog(f, 66, 124), 2));
  ZCAR(cx, 1340, 1.0, '#3b3b46', f, { flip: 1, dark: 1 });
  words('?', cx - 10, 1090 + Math.sin(f * .3) * 10, 190, '#ffe45e', 24);
  TI(160, 1340, .72, { expr: 'shock', arms: 'hang', f });
  G(540, 360, K(f, 91, 6), 'KHÔNG ĐƯỢC VÀO', '#ffd3d3', 70);
});
// 3. hai nguồn
V(144, f => {
  ZROOM('#e8e2f0', '#b3a8c8', 1300);
  const a = K(f, 146, 8), b = K(f, 176, 8);
  ZNEWS(290, 840, a * 1.15); ZHALL(790, 840, b * 1.1);
  at(280, 1130, a, () => ZBOX(0, 0, 420, 100, '#cfeaff', 'BÁO NHÂN DÂN', 54));
  at(800, 1190, b, () => { box(-250, -150, 500, 300, 26, '#c9f0c0', 9); ['SỞ NÔNG NGHIỆP', 'VÀ MÔI TRƯỜNG', 'HÀ NỘI'].forEach((t, i) => words(t, 0, -80 + i * 76, 52, INK)); });
  ZSRC(f, 144, 365, ZND, 96); ZSRC(f, 175, 365, ZSO, 196);
});
// 4. mở rộng vùng phát thải thấp từ 1/1/2027
V(226, f => {
  ZROOM('#dfe8d8', '#9db08a', 1300);
  ZMAPBG(540, 820, 880, 860);
  ZZONE(540, 820, 3, [prog(f, 232, 262), prog(f, 262, 292), prog(f, 292, 322)].map(p => back(p)));
  ZSIGN(860, 1100, .5);
  G(540, 470, K(f, 228, 8), 'VÙNG PHÁT THẢI THẤP', '#c9f0c0', 58);
  G(540, 1250, K(f, 284, 8), '1/1/2027', '#ffe45e', 96);
  ZSRC(f, 226, 365, ZND, 96); ZSRC(f, 226, 365, ZSO, 196);
});
// 5. quyết định 3273 phê duyệt đề án
V(365, f => {
  ZROOM('#e6edf5', '#a3b0c4', 1300);
  const s = K(f, 367, 8);
  ZDOC(540, 800, s, 'QUYẾT ĐỊNH', [['ỦY BAN NHÂN DÂN', -190, 50, '#555b66'], ['3273', -40, 170, INK], ['29/6/2026', 140, 84, '#c23b3f']]);
  const st = prog(f, 536, 548); if (st > 0) ZSTAMP(660, 1010, back(st) * 1.0, -.3);
  TI(120, 1335, .72, { expr: 'smug', arms: 'point', f });
  ZSRC(f, 365, 730, ZSO, 96);
});
// 6. nghị quyết 34 làm căn cứ
V(573, f => {
  ZROOM('#e6edf5', '#a3b0c4', 1300);
  const s = K(f, 575, 8);
  ZDOC(260, 520, .52 * s, '', [['3273', -10, 200, INK]], '#3f74b5', true);
  ZDOC(690, 980, .86 * K(f, 590, 8), 'NGHỊ QUYẾT', [['HỘI ĐỒNG NHÂN DÂN', -190, 50, '#555b66'], ['34', -40, 190, INK], ['ngày 15/6', 140, 84, '#c23b3f']], '#7d6bb0');
  const a = prog(f, 620, 650); if (a > 0) ZARR(520, 760, lerp(520, 400, a), lerp(760, 650, a));
  G(540, 280, K(f, 600, 6), 'DỰA TRÊN', '#ffe45e', 70);
  TI(130, 1335, .72, { expr: 'happy', arms: 'wave', f });
  ZSRC(f, 573, 730, ZSO, 96);
});
// 7. đề án chia giai đoạn
V(730, f => {
  ZROOM('#e8f0e0', '#a8c08c', 1300);
  const a = K(f, 732, 8), b = K(f, 748, 8), lit = f >= 778 ? 1 : 0;
  at(290, 640, a, () => { box(-210, -150, 420, 300, 30, lit ? '#ffe45e' : '#fff6e6', 11); words('GIAI ĐOẠN', 0, -50, 62, INK); words('1', 0, 70, 120, '#c23b3f'); });
  at(790, 640, b, () => { box(-210, -150, 420, 300, 30, '#fff6e6', 11); words('GIAI ĐOẠN', 0, -50, 62, INK); words('2', 0, 70, 120, '#3f74b5'); });
  limb([[520, 640], [560 + Math.sin(f * .2) * 6, 640]], '#e8484c', 18);
  ZCALD(290, 1060, K(f, 824, 8) * .78, '2026', '1/7', 160);
  TI(800, 1335, .8, { expr: 'smug', arms: 'think', f });
  G(540, 340, K(f, 734, 6), 'ĐỀ ÁN CHIA GIAI ĐOẠN', '#fff6e6', 58);
});
// 8. khu vực 1 và 2 của phường Hoàn Kiếm
V(890, f => {
  ZROOM('#dfe8d8', '#9db08a', 1300);
  ZMAPBG(540, 760, 800, 740);
  ZZONE(540, 780, 2, [back(prog(f, 892, 920)), back(prog(f, 925, 950)), 0]);
  ZBADGE(540, 780, K(f, 905, 8), 1); ZBADGE(540, 600, K(f, 936, 8), 2);
  G(540, 280, K(f, 940, 8), 'PHƯỜNG HOÀN KIẾM', '#cfeaff', 62);
  TI(930, 1335, .72, { expr: 'happy', arms: 'point', f });
});
// 9. giai đoạn 2 chạy đến hết 31/12
V(1001, f => {
  ZROOM('#e8f0e0', '#a8c08c', 1300);
  ZCALD(280, 760, K(f, 1003, 8) * .95, '2027', '1/1', 160); ZCALD(800, 760, K(f, 1099, 8) * .95, '2027', '31/12', 130);
  const p = prog(f, 1039, 1152); box(60, 1070, 960, 56, 28, '#fff6e6', 9); if (p > .02) box(64, 1074, 952 * p, 48, 24, '#e8484c', 0);
  G(540, 340, K(f, 1005, 6), 'GIAI ĐOẠN 2', '#ffe45e', 68);
  TI(910, 1335, .6, { expr: 'happy', arms: 'think', f });
});
// 10. phạm vi rộng hơn
V(1170, f => {
  ZROOM('#dfe8d8', '#9db08a', 1300);
  ZMAPBG(540, 800, 900, 880);
  ZZONE(540, 880, 3, [1, back(prog(f, 1196, 1218)), back(prog(f, 1214, 1236))]);
  ZBADGE(540, 880, 1, 1); ZBADGE(540, 690, K(f, 1212, 8), 2); ZBADGE(540, 570, K(f, 1219, 8), 3);
  G(540, 330, K(f, 1172, 6), 'PHẠM VI RỘNG HƠN', '#fff6e6', 62);
  const c1 = K(f, 1238, 8), c2 = K(f, 1262, 8);
  at(250, 1130, c1, () => { box(-210, -50, 420, 100, 22, '#cfeaff', 9); words('HOÀN KIẾM', 0, 4, 56, INK); });
  at(830, 1130, c2, () => { box(-190, -50, 380, 100, 22, '#ffd3d3', 9); words('CỬA NAM', 0, 4, 56, INK); });
});
// 11. ai bị ảnh hưởng?
V(1297, f => {
  ZNIGHT(f, .6);
  TI(540, 1335, 1.0, { expr: 'strain', arms: 'think', f });
  ZMOTO(250, 760 + Math.sin(f * .1) * 14, 1.3, '#8a909c', f, {}); ZCAR(820, 760 + Math.sin(f * .1 + 2) * 14, 1.0, '#8a909c', f, { dark: 1 });
  words('?', 540, 620 + Math.sin(f * .15) * 10, 240, '#ffe45e', 26);
  G(540, 360, K(f, 1299, 6), 'AI BỊ ẢNH HƯỞNG?', '#ffe45e', 70);
});
// 12. hai nguồn, hai nhóm
V(1375, f => {
  ZROOM('#e8e2f0', '#b3a8c8', 1300);
  ZNEWS(290, 700, .8 * K(f, 1377, 8)); ZHALL(790, 700, .8 * K(f, 1380, 8));
  const a = K(f, 1402, 8), b = K(f, 1412, 8);
  at(290, 1110, a, () => { box(-230, -150, 460, 300, 30, '#fff6e6', 11); words('NHÓM 1', 0, -70, 70, '#c23b3f'); ZMOTO(0, 110, .75, '#e8484c', f, {}); });
  at(790, 1110, b, () => { box(-230, -150, 460, 300, 30, '#fff6e6', 11); words('NHÓM 2', 0, -70, 70, '#3f74b5'); ZCAR(0, 110, .6, '#5a8fd0', f, {}); });
  ZSRC(f, 1375, 1436, ZND, 96); ZSRC(f, 1375, 1436, ZSO, 196);
  G(540, 440, K(f, 1377, 6), 'THEO HAI NGUỒN', '#fff6e6', 64);
});
// 13. nhóm 1: xe máy chạy xăng kinh doanh qua ứng dụng
V(1436, f => {
  ZSKY(f, '#ffd8a0', '#fff0d0', '#a9b0a0'); ZROAD(f, 1150, 260);
  const hit = f >= 1551, mx = hit ? lerp(540, -100, Math.pow(prog(f, 1565, 1595), 2)) : lerp(-250, 540, 1 - Math.pow(1 - prog(f, 1436, 1500), 2));
  ZBAR(840, 1320, 1.0, hit ? 0 : 1.2 * (1 - prog(f, 1535, 1551) * 1));
  ZMOTO(mx, 1310 + Math.sin(f * .5) * (hit ? 0 : 2), 1.5, '#e8484c', f, { rider: 1, box: 1, smoke: 1 });
  if (hit) ZCROSS(560, 1050, back(prog(f, 1551, 1561)), 130);
  const q = K(f, 1493, 8); if (q > 0) at(540, 720, q, () => { box(-290, -100, 580, 200, 40, '#fff6e6', 9); words('KINH DOANH', 0, -34, 58, INK); words('QUA ỨNG DỤNG', 0, 34, 58, INK); });
  G(540, 300, K(f, 1438, 6), 'NHÓM 1', '#ffd3d3', 70); G(540, 440, K(f, 1458, 6), 'XE MÁY CHẠY XĂNG', '#fff6e6', 58);
});
// 14. nhóm 2: ô tô chạy nhiên liệu hóa thạch, mức khí thải 4 trở lên
V(1599, f => {
  ZROOM('#dfe8f0', '#9aa3b0', 1300);
  const up = prog(f, 1700, 1740), onStairs = f >= 1673;
  if (onStairs) for (let i = 0; i < 4; i++) { const k = K(f, 1673 + i * 5, 6); if (k > 0) { const top = 1290 - 85 * (i + 1); box(120 + i * 200, top, 200, 1290 - top, 8, i === 3 ? '#ffe45e' : '#cfd5de', 9); } }
  if (f >= 1690) words('4', 820, 1130, 110, '#c23b3f');
  const cx = onStairs ? lerp(190, 840, up) : 330, cy = onStairs ? 1290 - 85 * (1 + 3 * up) - 5 : 1290;
  ZCAR(cx, cy, onStairs ? .8 : 1.15, '#5a8fd0', f, { smoke: f < 1740 });
  if (up >= 1) ZCHECK(840, cy - 250, K(f, 1733, 8));
  G(540, 300, K(f, 1601, 6), 'NHÓM 2', '#cfeaff', 70);
  const q = K(f, 1611, 8); if (q > 0) at(540, 440, q, () => { box(-420, -70, 840, 140, 30, '#fff6e6', 9); words('Ô TÔ CHẠY', 0, -26, 54, INK); words('NHIÊN LIỆU HÓA THẠCH', 0, 32, 54, INK); });
  const m = K(f, 1673, 8); if (m > 0) at(300, 640, m, () => { box(-250, -60, 500, 120, 26, '#ffe45e', 9); words('MỨC KHÍ THẢI', 0, 4, 62, INK); });
  const z = K(f, 1700, 8); if (z > 0) at(660, 780, z, () => { box(-230, -60, 460, 120, 26, '#c9f0c0', 9); words('TỪ MỨC 4 TRỞ LÊN', 0, 4, 54, INK); });
});
// 15. ô tô càng cũ, càng khó vào
V(1753, f => {
  ZROOM('#e6dccf', '#a8987f', 1300);
  const g = lerp(420, 190, prog(f, 1790, 1850));
  box(540 - g / 2 - 90, 780, 90, 560, 10, '#8a909c', 10); box(540 + g / 2, 780, 90, 560, 10, '#8a909c', 10); box(540 - g / 2 - 90, 740, g + 180, 60, 10, '#c9ccd2', 10);
  const cx = lerp(-60, 540 - 10, Math.pow(prog(f, 1753, 1830), .8)) + (f > 1830 ? Math.sin(f * 1.5) * 4 : 0);
  ZCAR(cx, 1330, 1.15, '#a99070', f, { old: 1, smoke: 1 });
  TI(190, 1335, .85, { expr: 'strain', arms: 'shrug', f });
  G(540, 360, K(f, 1755, 6), 'Ô TÔ CÀNG CŨ', '#ffe45e', 68);
  words('?', 880, 640 + Math.sin(f * .2) * 10, 200, '#ffe45e', 24);
});
// 16. còn xe máy cá nhân thì sao?
V(1855, f => {
  ZSKY(f, '#9fd8f0', '#f3f1dc', '#a9b0a0'); ZROAD(f, 1240, 200);
  ZMOTO(lerp(-250, 700, 1 - Math.pow(1 - prog(f, 1855, 1900), 2)), 1380, 1.4, '#4c78b8', f, { rider: 1 });
  TI(210, 1235, .85, { expr: 'smug', arms: 'think', f });
  words('?', 800, 700 + Math.sin(f * .2) * 12, 240, '#ffe45e', 26);
  G(540, 400, K(f, 1857, 6), 'XE MÁY CÁ NHÂN?', '#cfeaff', 70);
});
// 17. 2027 chưa cấm xe máy cá nhân theo loại xe
V(1909, f => {
  ZSKY(f, '#9fd8f0', '#f3f1dc', '#a9b0a0'); ZROAD(f, 1200, 240);
  ZCALD(210, 720, K(f, 1911, 8) * .7, 'NĂM', '2027', 130);
  ZSIGN(820, 1195, .8);
  const mx = ((f * 9) % 1500) - 250; ZMOTO(mx, 1380, 1.3, '#4c78b8', f, { rider: 1 });
  const ck = K(f, 2018, 8); if (ck > 0) ZCHECK(560, 920, ck);
  const a = K(f, 2030, 8); if (a > 0) at(540, 470, a, () => { box(-330, -60, 660, 120, 28, '#c9f0c0', 9); words('CHƯA CẤM THEO LOẠI XE', 0, 4, 54, INK); });
  const b = K(f, 2084, 8); if (b > 0) { at(540, 610, b, () => { box(-400, -60, 800, 120, 28, '#fff6e6', 9); words('KHUYẾN KHÍCH HẠN CHẾ XE CŨ', 0, 4, 52, INK); }); ZMOTO(900 + Math.sin(f * .2) * 6, 1160, .9 * b, '#a99070', f, { smoke: 1, flip: 1 }); }
  ZSRC(f, 1909, 2147, ZSO, 96);
});
// 18. khu vực 1, tối thứ Sáu, thứ Bảy, Chủ nhật 19h-24h
V(2147, f => {
  ZNIGHT(f, .8);
  const k = K(f, 2147, 8); G(540, 280, k, 'KHU VỰC 1', '#ffd3d3', 70);
  const s = K(f, 2173, 8);
  at(540, 700, s, () => {
    box(-340, -330, 680, 700, 34, '#fff6e6', 14); box(-340, -330, 680, 120, 34, '#c23b3f', 14); words('CẤM XE', 0, -268, 72, '#fff6e6');
    if (f >= 2205) words('THỨ SÁU', 0, -130, 68, INK); if (f >= 2243) words('THỨ BẢY', 0, -40, 68, INK); if (f >= 2258) words('CHỦ NHẬT', 0, 50, 68, INK);
    if (f >= 2173) words('19h-24h', 0, 215, 130, '#c23b3f');
  });
  ZCAR(300, 1330, .95, '#8a909c', f, { dark: 1 }); ZMOTO(790, 1330, 1.15, '#4c78b8', f, { rider: 1 });
  const x1 = prog(f, 2280, 2292), x2 = prog(f, 2317, 2329);
  if (x1 > 0) ZCROSS(300, 1210, back(x1), 90);
  if (x2 > 0) ZCROSS(790, 1190, back(x2), 100);
  G(540, 1120, K(f, 2282, 6), 'MỌI PHƯƠNG TIỆN', '#ffd3d3', 56);
  ZSRC(f, 2147, 2356, ZSO, 96);
});
// 19. không nêu mức phạt
V(2356, f => {
  ZROOM('#f0ece0', '#c4b9a0', 1300);
  const s = K(f, 2358, 8);
  at(540, 560, s, () => { box(-440, -150, 880, 300, 36, '#fff6e6', 11); words('KHÔNG NÊU MỨC PHẠT', 0, -60, 66, '#c23b3f'); words('VÌ CHƯA MỞ VĂN BẢN GỐC', 0, 50, 52, INK); });
  at(790, 1140, K(f, 2390, 8), () => { box(-150, -200, 300, 380, 18, '#fff6e6', 9); for (let i = 0; i < 5; i++) limb([[-100, -140 + i * 54], [100 - (i % 2) * 40, -140 + i * 54]], '#8a909c', 10); });
  words('?', 790, 1010 + Math.sin(f * .2) * 8, 220, '#ffe45e', 24);
  TI(330, 1335, .9, { expr: 'shock', arms: 'shrug', f });
});
// 20. đề án chưa dừng ở đây
V(2446, f => {
  ZROOM('#dfe8d8', '#9db08a', 1300);
  ZMAPBG(540, 800, 900, 880);
  ZZONE(540, 880, 3, [1, 1, 1]);
  const p = (f % 50) / 50; ctx.setLineDash([22, 16]); ell(540, 880, 370 + p * 120, 370 + p * 120, `rgba(232,72,76,${.5 - .5 * p})`, 12); ctx.setLineDash([]);
  at(540, 880, 1, () => { limb([[0, 0], [0, 0]], INK, 1); });
  G(540, 330, K(f, 2448, 6), 'CHƯA DỪNG Ở ĐÂY', '#ffe45e', 70);
  TI(540, 1335, .56, { expr: 'smug', arms: 'point', f });
});
// 21. 2026, 2027, 2028-2029
V(2517, f => {
  ZROOM('#e8f0e0', '#a8c08c', 1300);
  limb([[560, 480], [560, 1180]], '#6b717c', 14);
  const R = [['2026', 560, 2, 2519, '#cfeaff'], ['2027', 830, 3, 2536, '#ffe9a0'], ['2028-2029', 1100, 4, 2555, '#ffd3d3']];
  for (const [t, y, k, a, col] of R) { const q = K(f, a, 8); if (q > 0) { ell(560, y, 26 * q, 26 * q, '#e8484c', 8); at(270, y, q, () => { box(-230, -60, 460, 120, 28, col, 10); words(t, 0, 4, 78, INK); }); ZMINI(830, y, q * 1.05, k); } }
  G(540, 330, K(f, 2519, 6), 'LỘ TRÌNH', '#ffe45e', 70);
  TI(900, 1335, .7, { expr: 'happy', arms: 'wave', f });
});
// 22. toàn Vành đai 1
V(2585, f => {
  ZROOM('#dfe8d8', '#9db08a', 1300);
  ZMAPBG(540, 800, 900, 880);
  ZZONE(540, 800, 3, [1, 1, 1]);
  const q = K(f, 2590, 14); ctx.setLineDash([30, 18]); ell(540, 800, 410 * q, 380 * q, 'rgba(232,72,76,.2)', 22); ctx.setLineDash([]);
  G(540, 280, K(f, 2588, 6), 'TOÀN VÀNH ĐAI 1', '#ffe45e', 70);
  TI(540, 1335, .56, { expr: 'shock', arms: 'up', f });
});
// 23. xem bản đồ chính thức trước khi đi
V(2663, f => {
  ZROOM('#e6edf5', '#a3b0c4', 1300);
  ZPHONE(620, 800, K(f, 2665, 8));
  at(620, 780, K(f, 2670, 8), () => { box(-170, -300, 340, 560, 12, '#e6dfc9', 6); ZZONE(0, 0, 3, [.45, .45, .45]); ZPIN(Math.sin(f * .1) * 30, -20 + Math.cos(f * .1) * 10, 1); });
  G(540, 400, K(f, 2665, 6), 'BẢN ĐỒ CHÍNH THỨC', '#cfeaff', 64);
  G(640, 1200, K(f, 2717, 8), 'TRƯỚC KHI ĐI', '#ffe45e', 62);
  if (f >= 2740) ZCHECK(790, 640, K(f, 2740, 8));
  TI(170, 1335, .9, { expr: 'happy', arms: 'point', f });
});
// 24. lạc vào vùng cấm
V(2788, f => {
  ZSKY(f, '#ffd8a0', '#fff0d0', '#b9d98a'); ZROAD(f, 1240, 200);
  const bad = f >= 2811, q = back(prog(f, 2811, 2830));
  if (bad) { ell(540, 1050, 760 * q, 330 * q, 'rgba(232,72,76,.32)', 0); ZSIGN(820, 1235, .9 * q); G(540, 400, K(f, 2813, 6), 'VÙNG CẤM', '#ffd3d3', 80); }
  else { for (let i = 0; i < 3; i++) { const x = 160 + i * 320; box(x, 780, 220, 460, 10, ['#f0c898', '#f4b8a0', '#cfe0f0'][i], 9); poly([[x - 20, 790], [x + 110, 690], [x + 240, 790]], '#b9403f', 9); box(x + 70, 1080, 80, 160, 8, '#a8663c', 7); } G(540, 400, K(f, 2790, 6), 'PHỐ THÌ ĐẸP', '#fff6e6', 70); }
  TI(bad ? 330 : 540, 1235, .95, { expr: bad ? 'sad' : 'happy', arms: bad ? 'shrug' : 'hang', f });
  ZMOTO(bad ? 760 : 1250 - prog(f, 2788, 2811) * 380, 1400, 1.2, '#4c78b8', f, {});
});
// 25. kết: bạn đang nghĩ tới ai?
V(2873, f => {
  ZNIGHT(f, .7);
  TI(300, 1335, 1.0, { expr: 'smug', arms: 'think', f });
  const bob = Math.sin(f * .08) * 12;
  for (let i = 0; i < 3; i++) ell(400 + i * 70, 1000 - i * 80 + bob * (i / 3), 18 + i * 8, 18 + i * 8, '#fff6e6', 6);
  at(700, 640 + bob, 1, () => { for (const [dx, dy, rx, ry] of [[-170, 0, 150, 120], [170, 0, 150, 120], [0, -80, 190, 130], [0, 70, 220, 110]]) ell(dx, dy, rx, ry, '#fff6e6', 9); ZMOTO(0, 70, 1.15, '#3a3f4a', f, { rider: 1 }); });
  words('?', 930, 380 + bob, 200, '#ffe45e', 24);
  G(540, 330, K(f, 2875, 6), 'BẠN NGHĨ TỚI AI?', '#ffe45e', 68);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [226, 365, 730, 1297, 1436, 2147, 2517, 2788]);
