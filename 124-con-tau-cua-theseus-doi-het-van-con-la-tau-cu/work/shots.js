const TOTAL = 2852;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZOLD = '#7d6048', ZNEW = '#e8b070';
const ZORD = [6, 2, 11, 0, 8, 13, 4, 9, 1, 14, 5, 10, 3, 12, 7];
const ZSTN = (f, a, step) => { const st = Array(15).fill(0); ZORD.forEach((p, i) => { const t = a + i * step; st[p] = f < t ? 0 : (f < t + 5 ? 2 : 1); }); return st; };
const ZSTB = (f, a, step) => { const st = Array(15).fill(-1); ZORD.forEach((p, i) => { const t = a + i * step; st[p] = f < t ? -1 : (f < t + 5 ? 2 : 0); }); return st; };
const ZALL = v => Array(15).fill(v);
const ZSHIP = (x, y, s, st, f = 0, o = {}) => at(x, y + Math.sin(f * .06 + (o.ph || 0)) * 6, s, () => {
  box(-10, -440, 20, 240, 6, '#6d4226', 8);
  poly([[10, -430], [210, -320], [10, -230]], o.sail || '#fff6e6', 8);
  box(-250, -232, 500, 26, 10, '#6d4226', 8);
  box(-262, -280, 26, 70, 8, '#6d4226', 7); box(236, -280, 26, 70, 8, '#6d4226', 7);
  for (let r = 0; r < 3; r++) { const pw = [88, 76, 64][r]; for (let c = 0; c < 5; c++) { const i = r * 5 + c, v = st[i]; if (v < 0) continue; box((c - 2.5) * pw + 2, -210 + r * 70, pw - 4, 66, 8, v === 2 ? '#ffe45e' : v === 1 ? ZNEW : ZOLD, 7); } }
});
const ZPL = (x, y, s, rot, col) => at(x, y, s, () => { box(-110, -24, 220, 48, 10, col, 8); box(-90, -6, 50, 6, 3, 'rgba(0,0,0,.18)', 0); }, rot);
const ZSEA = (f) => {
  const g = ctx.createLinearGradient(0, -200, 0, 960); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#e8f4d8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 1300);
  ell(900, 330, 70, 70, '#fff1a6', 0);
  for (const [x, y, s] of [[200, 480, 1], [720, 600, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); });
  box(-300, 960, 1700, 320, 0, '#4aa0c0', 8);
  box(-300, 1250, 1700, 900, 0, '#b98a5a', 8);
  for (let i = 0; i < 7; i++) box(-300, 1290 + i * 70, 1700, 6, 0, 'rgba(0,0,0,.12)', 0);
};
const ZWAVE = (f, y = 1112) => { for (let i = -1; i < 7; i++) ell(i * 200 + (f * 1.2) % 200, y + (i % 2) * 8, 120, 24, '#3d8fb0', 0); };
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, 86, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 140); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZRAYS = (f, cx, cy, a = .13, n = 9, sp = .004) => { for (let i = 0; i < n; i++) { const t = i * TAU / n + f * sp, w = .5 * TAU / n; poly([[cx, cy], [cx + Math.cos(t) * 1500, cy + Math.sin(t) * 1500], [cx + Math.cos(t + w) * 1500, cy + Math.sin(t + w) * 1500]], `rgba(255,246,200,${a})`, 0); } };
const ZDOTS = (f, n = 14, col = 'rgba(255,255,255,.28)', top = 120, bot = 1300) => { for (let i = 0; i < n; i++) { const sp = 1.1 + (i % 4) * .5, y = bot - ((f * sp + i * 97) % (bot - top)), x = 60 + (i * 211) % 960 + Math.sin(f * .04 + i) * 24; ell(x, y, 9 + (i % 3) * 5, 9 + (i % 3) * 5, col, 0); } };
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZCLOCK = (x, y, s, f, rate = .08) => at(x, y, s, () => { ell(0, 0, 130, 130, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.cos(a) * 100, Math.sin(a) * 100], [Math.cos(a) * 116, Math.sin(a) * 116]], INK, 6); } limb([[0, 0], [Math.cos(f * rate) * 90, Math.sin(f * rate) * 90]], '#c23b3f', 8); limb([[0, 0], [Math.cos(f * rate / 12) * 60, Math.sin(f * rate / 12) * 60]], INK, 12); ell(0, 0, 10, 10, INK, 0); });
const ZPAWN = (x, y, s, col, f = 0) => at(x, y, s, () => { box(-52, -170, 104, 170, 40, col, 9); ell(0, -230, 56, 56, SKIN, 9); ell(0, -258, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232, 5, 6, INK, 0); limb([[-16, -206], [0, -196], [16, -206]], INK, 5); });
const ZTEMPLE = (x, y, s) => at(x, y, s, () => { box(-260, -40, 520, 40, 6, '#e8dcc8', 8); for (let i = 0; i < 5; i++) box(-220 + i * 110, -300, 50, 260, 8, '#f6ecd8', 8); box(-270, -350, 540, 56, 6, '#e8dcc8', 8); poly([[-280, -350], [0, -500], [280, -350]], '#d9c9a8', 8); });
const ZQ = (x, y, s, size = 130, col = '#ffe45e') => at(x, y, s, () => words('?', 0, 0, size, col, size * .12));
// ---------- cảnh ----------
// 1. móc: tàu thay hết ván
V(0, f => {
  ZSEA(f);
  ZSHIP(540, 1110, 1.25, ZSTN(f, 4, 4), f);
  ZWAVE(f);
  TI(170, 1330, .85, { expr: 'shock', arms: 'point', f });
  big('THAY HẾT VÁN', 540, 290, K(f, -6), 135, '#fff6e6', -.03);
  big('CÒN LÀ TÀU CŨ?', 540, 450, K(f, -6, 8), 105, '#ffe45e', .02);
});
// 2. triết gia đau đầu
V(119, f => {
  const a = 119;
  ZROOM('#dcd0f0', '#9a8ab8', 1300); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 10);
  TI(290, 1330, .9, { expr: 'shock', arms: 'flail', f }); NA(790, 1330, .9, { expr: 'strain', arms: 'hold', f });
  for (const [x, i] of [[290, 0], [790, 1]]) { for (let k = 0; k < 3; k++) ZSTAR(x + Math.cos(f * .12 + k * 2.1 + i) * 90, 960 + Math.sin(f * .12 + k * 2.1 + i) * 26, 16, f, k); at(x, 880 + Math.sin(f * .15 + i) * 8, K(f, a, 10 + i * 8), () => words('?', 0, 0, 120, '#ffe45e', 14)); }
  big('TRIẾT GIA', 540, 320, K(f, a), 140, '#fff6e6', -.03); big('ĐAU ĐẦU', 540, 490, K(f, a, 34), 155, '#ffe45e', .02);
});
// 3. tên: Con tàu của Theseus
V(209, f => {
  const a = 209;
  ZSEA(f);
  const st = ZALL(0).map((_, i) => (i % 2 ? 1 : 0));
  ZSHIP(540, 1110, 1.15, st, f); ZWAVE(f);
  big('CON TÀU CỦA', 540, 290, K(f, a), 105, '#fff6e6', -.02); big('THESEUS', 540, 470, K(f, a, 14), 170, '#ffe45e', .02);
  TI(900, 1330, .8, { expr: 'smug', arms: 'point', f });
});
// 4. Plutarch
V(281, f => {
  const a = 281;
  ZROOM('#e9d9b8', '#a8663c', 1300); ZRAYS(f, 540, 700, .1, 9, .005);
  const k = K(f, 317);
  if (k > 0) at(520, 700, k, () => { ell(-440, 0, 36, 220, '#e8d4a8', 9); ell(440, 0, 36, 220, '#e8d4a8', 9); box(-440, -210, 880, 420, 12, '#fff6e6', 10); box(-300, -120, 600, 120, 20, '#ffe45e', 0); words('PLUTARCH', 0, -50, 120, INK); for (let i = 0; i < 3; i++) box(-340, 40 + i * 52, i % 2 ? 560 : 680, 18, 9, '#cfc6d8', 0); });
  big('SỬ GIA', 540, 330, K(f, 317, 4), 120, '#fff6e6', -.02);
  TI(890, 1330, .85, { expr: 'smug', arms: 'point', f }); ZPAWN(180, 1320, 1.0, '#4c9a72', f);
  ZSRC(f, a, 380, 'Nguồn: Wikipedia');
});
// 5. người Athens giữ gìn tàu
V(386, f => {
  const a = 386;
  ZSEA(f);
  ZTEMPLE(230, 1260, .85);
  ZSHIP(690, 1110, .95, ZALL(0), f); ZWAVE(f);
  big('ATHENS', 540, 290, K(f, a), 150, '#fff6e6', -.03);
  big('GIỮ GÌN', 540, 450, K(f, 416), 135, '#ffe45e', .02);
  ZPAWN(520, 1320, .95, '#4c9a72', f); ZPAWN(860, 1320, .95, '#3f74b5', f);
  const sh = K(f, 431); if (sh > 0) at(690, 640, sh, () => { for (let i = 0; i < 8; i++) { const t = i * TAU / 8 + f * .04; limb([[Math.cos(t) * 70, Math.sin(t) * 70], [Math.cos(t) * 110, Math.sin(t) * 110]], '#f2b632', 10); } });
  G(540, 1190, K(f, 431, 6), 'VỊ ANH HÙNG', '#fff0c9', 62);
});
// 6. ván mục thay ván mới
V(495, f => {
  const a = 495;
  ZSEA(f);
  ZSHIP(560, 1110, 1.2, ZSTN(f, 540, 3), f); ZWAVE(f);
  TI(170, 1330, .9, { expr: 'happy', arms: 'hold', f });
  const u = prog(f, 515, 545); if (f >= 505 && f < 548) ZPL(lerp(250, 450, u), lerp(1140, 930, u), 1, -.5 + u * .5, ZNEW);
  big('VÁN MỤC', 540, 290, K(f, a), 150, '#fff6e6', -.03);
  big('→ VÁN MỚI', 540, 460, K(f, 536), 135, '#ffe45e', .02);
});
// 7. không còn ván cũ
V(596, f => {
  const a = 596;
  ZSEA(f);
  ZSHIP(580, 1110, 1.15, ZALL(1), f); ZWAVE(f);
  for (let i = 0; i < 4; i++) ZPL(190 + (i % 2) * 30, 1290 - i * 36, .7, (i - 1.5) * .12, ZOLD);
  cross(f, a + 20, 200, 1220, 110);
  TI(920, 1330, .85, { expr: 'flat', arms: 'cross', f });
  big('KHÔNG CÒN', 540, 290, K(f, a), 135, '#fff6e6', -.03); big('VÁN CŨ NÀO', 540, 460, K(f, a, 12), 125, '#ffe45e', .02);
});
// 8. triết gia cãi nhau
V(681, f => {
  const a = 681;
  ZROOM('#f6c47a', '#c99d78', 1300); ZRAYS(f, 540, 800, .12, 9, .006);
  const t = Math.sin(f * .4) * 8;
  NA(250 + t * .5, 1330, .95, { expr: 'strain', arms: 'point', f }); TI(830 - t * .5, 1330, .95, { expr: 'shock', arms: 'point', f });
  ZBUB(270, 560, 440, ['VẪN LÀ!'], '#c9f0c0', K(f, a, 12), 80); ZBUB(810, 700, 440, ['KHÔNG!'], '#fde3e3', K(f, a, 26), 80);
  for (let i = 0; i < 4; i++) ZSTAR(540 + (i - 1.5) * 70, 1050 + Math.sin(f * .3 + i) * 20, 18, f, i);
  big('CÃI NHAU', 540, 330, K(f, a), 160, '#fff6e6', -.03);
});
// 9. một bên: vẫn là tàu cũ
V(747, f => {
  const a = 747;
  ZSEA(f);
  ZSHIP(540, 1110, .85, ZALL(1), f); ZWAVE(f);
  ZBUB(540, 270, 900, ['VẪN LÀ TÀU CŨ'], '#c9f0c0', K(f, 764), 92);
  G(540, 440, K(f, 800), 'CÙNG HÌNH DÁNG', '#fff6e6', 66); G(540, 560, K(f, 831), 'CÙNG VỊ TRÍ', '#fff6e6', 66); G(540, 680, K(f, 847), 'CÙNG LỊCH SỬ', '#ffe45e', 66);
  TI(160, 1330, .85, { expr: 'happy', arms: 'thumb', f }); ZPAWN(920, 1320, .95, '#3f74b5', f);
});
// 10. một bên: không còn gỗ gốc
V(882, f => {
  const a = 882;
  ZSEA(f);
  ZSHIP(540, 1110, .85, ZALL(1), f); ZWAVE(f);
  ZBUB(540, 270, 800, ['KHÔNG!'], '#fde3e3', K(f, 906), 110);
  G(540, 470, K(f, 924), 'KHÔNG CÒN GỖ GỐC', '#fff6e6', 66);
  ZPL(180, 1290, .8, -.1, ZOLD); ZPL(200, 1250, .8, .08, ZOLD); cross(f, 940, 190, 1240, 110); G(190, 1170, K(f, 930), 'GỖ GỐC', '#cfc6d8', 54);
  NA(880, 1330, .85, { expr: 'flat', arms: 'cross', f });
});
// 11. triết gia thời sau
V(995, f => {
  const a = 995;
  ZROOM('#cfe3ea', '#8fa7b8', 1300); ZRAYS(f, 540, 800, .12, 10, .005); ZDOTS(f, 10);
  big('TRIẾT GIA', 540, 300, K(f, a), 135, '#fff6e6', -.03); big('THỜI SAU', 540, 470, K(f, a, 10), 140, '#ffe45e', .02);
  ZPAWN(540, 1320, 1.4, '#e0707f', f);
  at(540, 770, K(f, 1028, 0), () => { ell(0, 0, 80, 80, '#fff1a6', 9); box(-30, 70, 60, 36, 6, '#cfc6d8', 7); for (let i = 0; i < 8; i++) { const t = i * TAU / 8 + f * .04; limb([[Math.cos(t) * 110, Math.sin(t) * 110], [Math.cos(t) * 150, Math.sin(t) * 150]], '#f2b632', 10); } });
  G(540, 1100, K(f, 1040), 'CÂU HỎI KHÓ HƠN', '#fff0c9', 66);
});
// 12. Hobbes 1655
V(1086, f => {
  const a = 1086;
  ZROOM('#c9a077', '#8a5233', 1300); ZRAYS(f, 540, 760, .08, 9, .004);
  at(540, 800, K(f, a), () => { box(-250, -330, 500, 660, 20, '#8a3b34', 12); box(-250, -330, 56, 660, 14, '#6d2c2a', 8); box(-130, -230, 330, 200, 14, '#fff6e6', 8); words('SÁCH', 35, -130, 90, INK); box(-100, 60, 250, 18, 9, '#ffd24a', 0); box(-100, 110, 200, 18, 9, '#ffd24a', 0); });
  big('HOBBES', 540, 330, K(f, 1121), 160, '#fff6e6', -.03);
  big('1655', 540, 1180, K(f, 1190), 200, '#ffe45e', .02);
  TI(160, 1330, .8, { expr: 'smug', arms: 'point', f });
  ZSRC(f, a, 1150, 'Nguồn: Wikipedia');
});
// 13. nhặt ván cũ dựng tàu thứ hai
V(1224, f => {
  const a = 1224;
  ZSEA(f);
  for (let i = 0; i < 5; i++) ZPL(170 + (i % 2) * 24, 1290 - i * 34, .75, (i - 2) * .1, ZOLD);
  ZSHIP(660, 1110, 1.0, ZSTB(f, 1262, 5), f); ZWAVE(f);
  const u = ((f - a) % 40) / 40; ZPL(lerp(240, 560, u), lerp(1180, 980, u) - Math.sin(u * Math.PI) * 60, .8, u * .8, ZOLD);
  TI(300, 1330, .85, { expr: 'strain', arms: 'hold', walk: f * .2, f });
  big('NHẶT VÁN CŨ', 540, 290, K(f, a), 135, '#fff6e6', -.03);
  big('DỰNG TÀU THỨ HAI', 540, 450, K(f, 1312), 92, '#ffe45e', .02);
});
// 14. hai tàu cạnh nhau
V(1375, f => {
  const a = 1375;
  ZSEA(f);
  ZSHIP(290, 1110, .62, ZALL(1), f); ZSHIP(790, 1110, .62, ZALL(0), f, { ph: 2 }); ZWAVE(f);
  big('HAI CON TÀU', 540, 290, K(f, a), 135, '#fff6e6', -.03); big('CẠNH NHAU', 540, 450, K(f, a, 10), 135, '#ffe45e', .02);
  ZBUB(290, 1230, 520, f < 1499 ? ['LỊCH SỬ', 'LIÊN TỤC'] : ['TOÀN VÁN MỚI'], '#c9f0c0', K(f, 1437), 54);
  ZBUB(790, 1230, 520, f < 1558 ? ['TOÀN VÁN CŨ'] : ['THÁO RỒI', 'DỰNG LẠI'], '#fde3e3', K(f, 1515), 54);
});
// 15. tàu nào mới là tàu của Theseus
V(1617, f => {
  const a = 1617;
  ZSEA(f);
  ZSHIP(230, 1110, .55, ZALL(1), f); ZSHIP(850, 1110, .55, ZALL(0), f, { ph: 2 }); ZWAVE(f);
  ZQ(540, 900, 1 + .05 * Math.sin(f * .2), 380);
  big('TÀU NÀO', 540, 290, K(f, a), 150, '#fff6e6', -.03); big('LÀ CỦA THESEUS?', 540, 450, K(f, 1637), 105, '#ffe45e', .02);
});
// 16. không có đáp án
V(1713, f => {
  const a = 1713;
  ZROOM('#9a8ab8', '#6d5470', 1340); ZRAYS(f, 540, 800, .09, 9, .005); ZDOTS(f, 10);
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'shrug', f });
  big('KHÔNG CÓ', 540, 330, K(f, a), 150, '#fff6e6', -.03); big('ĐÁP ÁN', 540, 520, K(f, a, 10), 175, '#ffe45e', .02);
});
// 17. ai chắc chắn thì hỏi dựa vào gì
V(1762, f => {
  const a = 1762;
  ZROOM('#f6c47a', '#c99d78', 1300); ZRAYS(f, 540, 800, .12, 9, .006);
  NA(270, 1330, .95, { expr: 'smug', arms: 'point', f }); TI(810, 1330, .95, { expr: 'flat', arms: 'shrug', f });
  ZBUB(280, 520, 520, ['CHẮC CHẮN!'], '#ffe45e', K(f, a, 6), 74);
  ZBUB(790, 640, 560, ['DỰA VÀO', 'ĐIỀU GÌ?'], '#fff6e6', K(f, 1808), 74);
  big('NÓI CHẮC?', 540, 300, K(f, a), 135, '#fff6e6', -.03);
});
// 18. câu hỏi không hỏi về con tàu
V(1885, f => {
  const a = 1885;
  ZSEA(f);
  ZSHIP(540, 1110, 1.0, ZALL(1), f); ZWAVE(f);
  cross(f, a + 30, 540, 860, 230);
  big('KHÔNG HỎI', 540, 290, K(f, a), 135, '#fff6e6', -.03); big('VỀ CON TÀU', 540, 450, K(f, a, 10), 135, '#ffe45e', .02);
});
// 19. một thứ là chính nó vì cái gì
V(1958, f => {
  const a = 1958;
  ZROOM('#2f3560', '#1d1f40', 1340); ZRAYS(f, 540, 800, .08, 12, .008); ZDOTS(f, 12, 'rgba(255,240,180,.3)');
  big('MỘT THỨ', 540, 300, K(f, a), 140, '#fff6e6', -.03); big('LÀ CHÍNH NÓ', 540, 470, K(f, 1969), 125, '#fff6e6', .02);
  big('VÌ CÁI GÌ?', 540, 740, K(f, 1995), 170, '#ffe45e', -.02);
  ZQ(190, 1100, 1 + .06 * Math.sin(f * .2), 200); ZQ(890, 1130, 1 + .06 * Math.sin(f * .2 + 2), 200);
  TI(540, 1330, .9, { expr: 'flat', arms: 'hold', f });
});
// 20. vật liệu, hình dáng, câu chuyện
V(2031, f => {
  const a = 2031;
  ZROOM('#cfe3ea', '#8fa7b8', 1340); ZRAYS(f, 540, 700, .12, 10, .005);
  const row = (t0, y, t, icon) => { const s = K(f, t0, -4); if (s > 0) at(540, y, s, () => { box(-440, -105, 880, 210, 30, '#fff6e6', 12); icon(); words(t, 90, 8, 96, INK); }); };
  row(2031, 430, 'VẬT LIỆU', () => { box(-400, -26, 190, 52, 10, ZNEW, 8); });
  row(2049, 650, 'HÌNH DÁNG', () => { poly([[-410, 30], [-220, 30], [-250, 70], [-380, 70]], '#6d4226', 8); poly([[-320, -70], [-250, 30], [-320, 30]], '#fff6e6', 7); });
  row(2074, 870, 'CÂU CHUYỆN', () => { ell(-390, 0, 16, 60, '#e8d4a8', 7); ell(-250, 0, 16, 60, '#e8d4a8', 7); box(-390, -60, 140, 120, 6, '#fff6e6', 7); box(-360, -30, 80, 10, 5, '#cfc6d8', 0); box(-360, 4, 80, 10, 5, '#cfc6d8', 0); });
  big('LÀ CHÍNH NÓ?', 540, 270, K(f, a), 120, '#fff6e6', -.02);
  TI(540, 1360, .6, { expr: 'smug', arms: 'shrug', f });
});
// 21. nối sang đời thường
V(2123, f => {
  const a = 2123;
  ZROOM('#e9d9b8', '#a8663c', 1300); ZRAYS(f, 540, 700, .1, 9, .005);
  ZSHIP(250, 900, .55, ZALL(1), f);
  const ar = easeOut(prog(f, a + 20, a + 44)); limb([[420, 780], [420 + 160 * ar, 780]], '#e8484c', 20); poly([[570 + 160 * ar - 20 - 30, 740], [600 + 160 * ar - 30, 780], [570 + 160 * ar - 20 - 30, 820]], '#e8484c', 6);
  TI(820, 1330, .9, { expr: 'happy', arms: 'point', f });
  big('ĐỜI THƯỜNG', 540, 320, K(f, a), 150, '#fff6e6', -.03);
});
// 22. thói quen cũ
V(2183, f => {
  const a = 2183;
  ZROOM('#9ad0b0', '#6aa088', 1300); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 10);
  big('THÓI QUEN', 540, 300, K(f, a), 150, '#fff6e6', -.03); big('CỦA BẠN', 540, 480, K(f, a, 8), 150, '#ffe45e', .02);
  TI(540, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  const k = K(f, a, 14); if (k > 0) at(540, 1000, k, () => { box(-260, -80, 520, 160, 30, ZOLD, 12); words('THÓI QUEN CŨ', 0, 8, 62, '#fff6e6'); });
});
// 23. mỗi năm thay một chút
V(2238, f => {
  const a = 2238;
  ZROOM('#cfe3ea', '#8fa7b8', 1340); ZRAYS(f, 540, 700, .1, 9, .005);
  big('MỖI NĂM', 540, 250, K(f, a), 115, '#fff6e6', -.03); big('THAY MỘT CHÚT', 540, 380, K(f, a, 8), 100, '#ffe45e', .02);
  const row = (t0, y, t) => { const s = K(f, t0, -4); if (s > 0) at(540, y, s, () => { const nw = f > t0 + 18; box(-400, -62, 800, 124, 24, nw ? ZNEW : ZOLD, 11); words(t, 0, 8, 72, nw ? INK : '#fff6e6'); if (f > t0 + 18 && f < t0 + 24) box(-400, -62, 800, 124, 24, 'rgba(255,255,255,.7)', 0); }); };
  row(2280, 650, 'GIỜ NGỦ'); row(2318, 820, 'CÁCH LÀM VIỆC'); row(2355, 990, 'CÁCH NÓI CHUYỆN');
  TI(540, 1330, .65, { expr: 'happy', arms: 'shrug', f });
});
// 24. mười năm sau
V(2411, f => {
  const a = 2411;
  ZROOM('#2f3560', '#1d1f40', 1340); ZRAYS(f, 540, 700, .08, 12, .01);
  big('MƯỜI NĂM SAU', 540, 290, K(f, a), 118, '#fff6e6', -.03);
  ZCLOCK(540, 640, 1.5, f, .5);
  const row = (t0, y, t) => { const s = K(f, t0); if (s > 0) at(540, y, s, () => { box(-340, -50, 680, 100, 22, ZNEW, 11); words(t, 0, 8, 58, INK); }); };
  row(2441, 1010, 'GIỜ NGỦ MỚI'); row(2455, 1130, 'LÀM VIỆC MỚI'); row(2470, 1250, 'NÓI CHUYỆN MỚI');
});
// 25. bạn mười năm sau còn là bạn không
V(2499, f => {
  const a = 2499;
  ZROOM('#dcd0f0', '#9a8ab8', 1300); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 10);
  TI(250, 1330, .9, { expr: 'flat', arms: 'hold', f });
  ctx.save(); ctx.globalAlpha = .6; TI(830, 1330, .9, { expr: 'smug', arms: 'hold', f }); ctx.restore();
  G(250, 760, K(f, a, 4), 'BÂY GIỜ', '#fff6e6', 60); G(790, 760, K(f, 2499, 20), 'MƯỜI NĂM SAU', '#ffe45e', 50);
  ZQ(540, 1000, 1 + .06 * Math.sin(f * .2), 300);
  big('VẪN LÀ BẠN?', 540, 300, K(f, 2543), 140, '#fff6e6', -.03);
});
// 26. để câu hỏi ở đó
V(2590, f => {
  const a = 2590;
  ZROOM('#9a8ab8', '#6d5470', 1340); ZRAYS(f, 540, 800, .09, 9, .005); ZDOTS(f, 10);
  ZQ(540, 740, 1 + .05 * Math.sin(f * .2), 400);
  big('MÌNH ĐỂ', 540, 290, K(f, a), 135, '#fff6e6', -.03); big('CÂU HỎI Ở ĐÓ', 540, 450, K(f, a, 8), 115, '#ffe45e', .02);
  TI(540, 1340, .7, { expr: 'smug', arms: 'shrug', f });
});
// 27. hai tàu, hai nút
const ZEND = (f, a, fin) => {
  ZSEA(f);
  ZSHIP(290, 1110, .62, ZALL(1), f); ZSHIP(790, 1110, .62, ZALL(0), f, { ph: 2 }); ZWAVE(f);
  const L = fin ? 1 : K(f, 2674), R = fin ? 1 : K(f, 2739);
  ZBUB(290, 1160, 520, ['LỊCH SỬ', 'LIÊN TỤC'], '#c9f0c0', L, 50); ZBUB(790, 1160, 520, ['GIỮ VÁN CŨ'], '#fde3e3', R, 50);
  const pl = fin ? 1 + .06 * Math.max(0, Math.sin((f - a) * .22)) : K(f, 2642), pr = fin ? 1 + .06 * Math.max(0, -Math.sin((f - a) * .22)) : K(f, 2712);
  at(290, 1315, pl, () => { box(-190, -52, 380, 104, 52, '#3f74b5', 11); words('BÊN TRÁI', 0, 8, 56, '#fff6e6'); });
  at(790, 1315, pr, () => { box(-190, -52, 380, 104, 52, '#e8484c', 11); words('BÊN PHẢI', 0, 8, 56, '#fff6e6'); });
};
V(2642, f => {
  ZEND(f, 2642, false);
  big('TRÁI HAY PHẢI?', 540, 330, K(f, 2642), 130, '#fff6e6', -.03);
});
V(2789, f => {
  const a = 2789;
  ZEND(f, a, true);
  big('BẠN CHỌN', 540, 270, K(f, a), 140, '#fff6e6', -.03); big('VÌ SAO?', 540, 450, K(f, 2819), 170, '#ffe45e', .02);
  ZQ(540, 900, 1 + .06 * Math.sin(f * .2), 220);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [119, 386, 995, 1224, 1617, 2031, 2411, 2789]);
