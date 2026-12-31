const TOTAL = 2596;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZTAG = (f, a, b, t) => { if (f >= a && f < b) { const s = pop(f, a, 8); at(540, 250, s, () => { ctx.font = '900 54px Arial'; const w = ctx.measureText(t).width + 70; box(-w / 2, -44, w, 88, 26, '#fff6e6', 8); words(t, 0, 3, 54, '#3f74b5'); }); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSKY = (a = '#a8d8ee', b = '#f0f4dc', gr = '#b9c98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); box(-300, 1250, 1700, 900, 0, gr, 8); box(-300, 1250, 1700, 60, 0, 'rgba(0,0,0,.08)', 0); };
const ZGOAT = (x, y, s, f = 0, o = {}) => at(x, y, s, () => {
  const bob = Math.sin(f * .2 + (o.seed || 0)) * 4;
  for (const d of [-1, 1]) box(d * 56 - 18, -60, 36, 62, 10, '#8a6a46', 8);
  ell(0, -130 + bob, 112, 82, '#d8b78a', 9);
  poly([[-70, -170 + bob], [-110, -230 + bob], [-100, -150 + bob]], '#c9a47a', 6);
  for (const d of [-1, 1]) { limb([[d * 34, -290 + bob], [d * 74, -360 + bob], [d * 38, -405 + bob]], '#f3ead8', 22); ell(d * 86, -262 + bob, 40, 15, '#c9a47a', 7, d * .35); }
  ell(0, -250 + bob, 70, 68, '#e3c79e', 9);
  ell(0, -222 + bob, 36, 26, '#f2cfae', 6);
  poly([[-16, -198 + bob], [0, -140 + bob], [16, -198 + bob]], '#8a6a46', 6);
  for (const d of [-1, 1]) { ell(d * 28, -262 + bob, 11, 14, '#fff6e6', 4); ell(d * 28, -262 + bob, 4, 11, INK, 0); }
  limb([[-10, -214 + bob], [0, -208 + bob], [10, -214 + bob]], INK, 4);
});
const ZSHEEP = (x, y, s, f = 0, o = {}) => at(x, y, s, () => {
  const bob = Math.sin(f * .2 + (o.seed || 1)) * 4;
  for (const d of [-1, 1]) box(d * 56 - 12, -64, 24, 66, 10, '#5b4a52', 8);
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10; ell(Math.cos(a) * 96, -140 + bob + Math.sin(a) * 58, 54, 54, '#fff6e6', 7); }
  ell(0, -140 + bob, 100, 62, '#fff6e6', 0);
  for (const d of [-1, 1]) ell(d * 62, -222 + bob, 34, 14, '#5b4a52', 6, d * .3);
  ell(0, -232 + bob, 52, 58, '#5b4a52', 8);
  for (const [dx, dy, r] of [[-30, -296, 34], [0, -306, 40], [30, -296, 34]]) ell(dx, dy + bob, r, r * .8, '#fff6e6', 7);
  for (const d of [-1, 1]) { ell(d * 20, -238 + bob, 10, 13, '#fff6e6', 0); ell(d * 20, -238 + bob, 4, 10, INK, 0); }
  ell(0, -208 + bob, 18, 12, '#8a7078', 4);
});
const ZHAN = (x, y, size, col = '#fff6e6', s = 1, rot = 0) => { if (s > 0) at(x, y, s, () => words('羊', 0, 0, size, col, size * .1), rot); };
const ZBUB = (x, y, w, h, s, fn, tx = -1, ty = 1) => { if (s > 0) at(x, y, s, () => { box(-w / 2, -h / 2, w, h, 56, '#fff6e6', 9); ell(tx * (w / 2 - 20), h / 2 + 30, 22, 22, '#fff6e6', 7); ell(tx * (w / 2 - 6), h / 2 + 76, 13, 13, '#fff6e6', 6); fn(); }); };
const ZBLOB = (x, y, s, col = '#e7d7a8') => at(x, y, s, () => { poly([[-330, -60], [-250, -180], [-120, -230], [40, -250], [180, -200], [300, -240], [340, -120], [290, -20], [240, 100], [100, 160], [-40, 230], [-170, 170], [-260, 190], [-320, 70]], col, 10); });
const ZDASH = (x0, x1, y) => { for (let x = x0; x < x1; x += 56) limb([[x, y], [x + 30, y]], '#c23b3f', 12); };
const ZCHECK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 70, 70, '#c9f0c0', 10); limb([[-30, 4], [-8, 28], [34, -24]], '#1f7a43', 20); });
const ZPAWN = (x, y, s, col, f = 0) => at(x, y, s, () => { box(-52, -170, 104, 170, 40, col, 9); ell(0, -230, 56, 56, SKIN, 9); ell(0, -258, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232, 5, 6, INK, 0); limb([[-16, -206], [0, -196], [16, -206]], INK, 5); });
const ZNOOD = (x, y, s) => at(x, y, s, () => { for (let i = -2; i <= 2; i++) limb([[i * 22, -30], [i * 22 + 8, -60], [i * 22 - 6, -90]], '#f2d27a', 9); ctx.beginPath(); ctx.moveTo(-90, -34); ctx.quadraticCurveTo(-90, 56, 0, 56); ctx.quadraticCurveTo(90, 56, 90, -34); ctx.closePath(); paint('#cfeaff', 9); limb([[30, -80], [86, -140]], '#8a5a30', 9); limb([[48, -76], [100, -128]], '#8a5a30', 9); });
const ZPIZZA = (x, y, s) => at(x, y, s, () => { poly([[-80, -70], [80, -70], [0, 80]], '#f6c04a', 9); box(-90, -88, 180, 28, 14, '#d9923a', 8); ell(-24, -30, 15, 15, '#c23b3f', 5); ell(26, -34, 15, 15, '#c23b3f', 5); ell(0, 22, 14, 14, '#c23b3f', 5); });
const ZBURG = (x, y, s) => at(x, y, s, () => { ell(0, -34, 82, 38, '#d9923a', 8); box(-86, -20, 172, 20, 10, '#7a4a2a', 7); box(-90, -2, 180, 14, 7, '#7fc45a', 6); ell(0, 34, 80, 28, '#d9923a', 8); });
const ZCARD = (x, y, s, rot = 0, txt = 'NĂM MÙI') => at(x, y, s, () => { box(-290, -360, 580, 720, 30, '#c23b3f', 11); box(-250, -320, 500, 640, 18, 'rgba(255,214,90,.25)', 6); words(txt, 0, -250, 100, '#ffe45e', 10); }, rot);

// ---------- cảnh ----------
// 1. móc
V(0, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const s = 1 + .03 * Math.sin(f * .3);
  big('DÊ HAY CỪU?', 540, 330, s, 124, '#fff6e6', -.03);
  ZHAN(540, 760, 380, '#fff6e6', pop(f, 4), Math.sin(f * .15) * .05);
  ZGOAT(230, 1180, 1.25, f); ZSHEEP(850, 1180, 1.25, f);
  const q = pop(f, 20); big('?', 110, 560, q, 200, '#ffe45e', -.2); big('?', 970, 560, q, 200, '#ffe45e', .2);
});
// 2. Việt Nam, năm Mùi, mùng Một Tết 6/2/2027
V(119, f => {
  ZSKY();
  G(540, 400, K(f, 119, 6), 'VIỆT NAM: NĂM MÙI', '#ffe45e', 62);
  at(540, 830, pop(f, 150), () => { box(-300, -310, 600, 620, 26, '#fff6e6', 11); box(-300, -310, 600, 120, 26, '#c23b3f', 11); words('MÙNG MỘT TẾT', 0, -250, 62, '#fff6e6'); words('6/2', 0, -20, 220, INK); words('2027', 0, 150, 120, '#c23b3f'); }, -.02);
  TI(240, 1330, .85, { expr: 'happy', arms: 'point', f });
});
// 3. người Việt nghĩ tới dê
V(287, f => {
  ZSKY();
  TI(260, 1330, .95, { expr: 'happy', arms: 'think', f });
  ZBUB(660, 760, 480, 480, pop(f, 300), () => ZGOAT(0, 170, 1.0, f), -1);
  G(540, 410, K(f, 289, 6), 'VIỆT NAM: DÊ', '#c9f0c0', 66);
});
// 4. sang Nhật là cừu
V(387, f => {
  ZSKY('#f6c0c8', '#fff0e6', '#c9b08a');
  NA(820, 1330, .95, { expr: 'happy', arms: 'think', f });
  ZBUB(420, 760, 480, 480, pop(f, 400), () => ZSHEEP(0, 170, 1.0, f), 1);
  G(540, 410, K(f, 389, 6), 'NHẬT: CỪU', '#fde3e3', 66);
});
// 5. một chữ
V(479, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  const s = pop(f, 484, 14); ZHAN(540, 800, 430, '#c23b3f', s, Math.sin(f * .1) * .03);
  G(540, 410, K(f, 481, 6), 'BẮT ĐẦU TỪ MỘT CHỮ', '#ffe45e', 58);
  TI(200, 1330, .8, { expr: 'smug', arms: 'hang', f });
});
// 6. Wikipedia: yáng
V(533, f => {
  ZROOM('#e6dcf5', '#a899c8');
  ZTAG(f, 533, 633, 'Wikipedia');
  ZHAN(540, 720, 400, '#fff6e6', pop(f, 540), 0);
  const s = pop(f, 590, 10); big('yáng', 540, 1060, s, 170, '#ffe45e', -.02);
  G(540, 1220, K(f, 590, 6), 'TIẾNG TRUNG', '#cfeaff', 54);
});
// 7. chữ chung cả dê lẫn cừu / một chữ, hai con vật
V(633, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  G(540, 400, K(f, 635, 6), 'CHỈ CHUNG DÊ LẪN CỪU', '#fff6e6', 58);
  ZHAN(540, 680, 290, '#c23b3f', pop(f, 635), 0);
  const p = prog(f, 650, 672);
  limb([[470, 800], [lerp(470, 280, p), lerp(800, 960, p)]], '#e8484c', 16); limb([[610, 800], [lerp(610, 800, p), lerp(800, 960, p)]], '#e8484c', 16);
  ZGOAT(250, 1290, 1.15, f); ZSHEEP(830, 1290, 1.15, f);
});
V(700, f => {
  ZROOM('#f0e6ff', '#b8a8d8');
  G(540, 400, K(f, 702, 6), 'MỘT CHỮ, HAI CON VẬT', '#ffe45e', 56);
  ZHAN(250, 760, 330, '#c23b3f', pop(f, 704), 0);
  words('=', 520, 760, 150, '#fff6e6', 16);
  at(790, 760, pop(f, 715), () => { ZGOAT(-110, 130, .62, f); ZSHEEP(120, 130, .62, f); });
  TI(540, 1330, .8, { expr: 'wink', arms: 'point', f });
});
// 8. đi ăn gì đó
V(754, f => {
  ZROOM('#c9f0c0', '#8fc88f');
  G(540, 410, K(f, 756, 6), '"ĐI ĂN GÌ ĐÓ?"', '#fff6e6', 66);
  TI(170, 1330, .8, { expr: 'happy', arms: 'hang', f }); NA(540, 1330, .8, { expr: 'happy', arms: 'hang', f }); ZPAWN(910, 1330, 1.1, '#6aa8d8', f);
  ZBUB(190, 690, 300, 280, pop(f, 800, 8), () => ZNOOD(0, 20, 1.2), -1);
  ZBUB(540, 690, 300, 280, pop(f, 812, 8), () => ZPIZZA(0, 10, 1.3), -1);
  ZBUB(890, 690, 300, 280, pop(f, 824, 8), () => ZBURG(0, 10, 1.25), 1);
});
// 9. thứ tám trong mười hai con giáp
V(875, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  G(540, 410, K(f, 877, 6), 'THỨ TÁM TRONG 12 CON GIÁP', '#fff6e6', 50);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2, on = f >= 880 + i * 2; if (!on) continue; const hi = i === 7 && f >= 915; const p = hi ? pop(f, 915, 10) : 1; at(540 + Math.cos(a) * 300, 840 + Math.sin(a) * 300, hi ? 1 + .35 * p : 1, () => { ell(0, 0, 54, 54, hi ? '#e8484c' : '#fff6e6', 8); words(String(i + 1), 0, 3, 54, hi ? '#fff6e6' : INK); }); }
  big('MÙI', 540, 840, pop(f, 943, 10), 190, '#ffe45e', -.03);
  });
// 10. mỗi nước hiểu một cách
V(980, f => {
  ZROOM('#e6dcf5', '#a899c8');
  G(540, 330, K(f, 982, 6), 'MỖI NƯỚC MỘT CÁCH HIỂU', '#ffe45e', 54);
  const C = [[270, 640, 0], [810, 640, 1], [270, 1070, 1], [810, 1070, 0]];
  C.forEach(([x, y, k], i) => { const s = pop(f, 995 + i * 8); if (s > 0) at(x, y, s, () => { box(-190, -190, 380, 380, 40, '#fff6e6', 9); (k ? ZSHEEP : ZGOAT)(0, 150, .8, f, { seed: i }); }); });
  ZHAN(540, 855, 230, '#c23b3f', pop(f, 990), 0);
});
// 11. tiếng Việt: Mùi = dê
V(1043, f => {
  ZSKY();
  ZTAG(f, 1043, 1156, 'Wikipedia');
  G(540, 410, K(f, 1045, 6), 'TIẾNG VIỆT: "MÙI" = DÊ', '#c9f0c0', 52);
  ZGOAT(540, 1240, 1.9, f);
  TI(150, 1330, .7, { expr: 'happy', arms: 'wave', f });
});
// 12. Nhật: hitsuji = cừu
V(1156, f => {
  ZSKY('#f6c0c8', '#fff0e6', '#c9b08a');
  G(540, 410, K(f, 1158, 6), 'NHẬT: "hitsuji" = CỪU', '#fde3e3', 52);
  ZSHEEP(540, 1240, 1.9, f);
  NA(930, 1330, .7, { expr: 'happy', arms: 'wave', f });
});
// 13. Hàn Quốc, Mông Cổ, Philippines
V(1229, f => {
  ZSKY('#cfeaff', '#f0f4dc', '#b9c98a');
  G(540, 410, K(f, 1231, 6), 'CŨNG NHÌN LÀ CỪU', '#fff6e6', 62);
  [[270, 790, 'HÀN QUỐC', 1235], [810, 790, 'MÔNG CỔ', 1252], [540, 1200, 'PHILIPPINES', 1268]].forEach(([x, y, t, a], i) => { const s = pop(f, a, 8); if (s > 0) { ZSHEEP(x, y, .9 * s, f, { seed: i }); at(x, y + 74, s, () => { ctx.font = '900 54px Arial'; const w = ctx.measureText(t).width + 50; box(-w / 2, -40, w, 80, 24, '#fff6e6', 8); words(t, 0, 3, 54, INK); }); } });
});
// 14. Trung Quốc: nam dê, bắc cừu
V(1323, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  ZTAG(f, 1323, 1498, 'Wikipedia');
  G(540, 400, K(f, 1325, 6), 'NGAY TRONG TRUNG QUỐC', '#fff6e6', 54);
  ZBLOB(540, 870, 1.2);
  ZDASH(250, 830, 880);
  const n = pop(f, 1395, 8), b = pop(f, 1440, 8);
  if (n > 0) { ZGOAT(540, 1050 + (1 - n) * 40, .8 * n, f); G(860, 1000, n, 'NAM: DÊ', '#c9f0c0', 54); }
  if (b > 0) { ZSHEEP(540, 800 + (1 - b) * 40, .8 * b, f); G(240, 640, b, 'BẮC: CỪU', '#fde3e3', 54); }
});
// 15. cãi nhau, không chỉ giữa các nước
V(1498, f => {
  ZROOM('#f0e6ff', '#b8a8d8');
  G(540, 400, K(f, 1500, 6), 'KHÔNG CHỈ GIỮA CÁC NƯỚC', '#fff6e6', 52);
  const sh = Math.sin(f * .7) * 8;
  ZGOAT(300 + sh, 1180, 1.3, f); ZSHEEP(780 - sh, 1180, 1.3, f);
  for (const [x, y, r] of [[540, 740, 1], [500, 640, .7], [590, 650, .7]]) star(x, y, 52 * r * (1 + .15 * Math.sin(f * .5)), '#ffe45e', 6);
});
V(1577, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  G(540, 400, K(f, 1579, 6), 'CÒN TRONG CÙNG ĐẤT NƯỚC', '#ffe45e', 52);
  ZBLOB(540, 830, 1.35);
  const sh = Math.sin(f * .7) * 6;
  ZGOAT(400 + sh, 960, .75, f); ZSHEEP(690 - sh, 960, .75, f);
  star(540, 640, 40, '#ffe45e', 6);
});
// 16. hai người cùng nói về một con giáp
V(1644, f => {
  ZSKY('#cfeaff', '#f0f4dc', '#b9c98a');
  G(540, 410, K(f, 1646, 6), 'CÙNG MỘT CON GIÁP', '#fff6e6', 58);
  TI(200, 1330, .85, { expr: 'happy', arms: 'point', f }); NA(880, 1330, .85, { expr: 'happy', arms: 'point', f });
  ZBUB(280, 650, 400, 360, pop(f, 1700), () => ZGOAT(0, 130, .75, f), -1);
  ZBUB(800, 650, 400, 360, pop(f, 1727), () => ZSHEEP(0, 130, .75, f), 1);
  big('MÙI', 540, 930, pop(f, 1650), 130, '#ffe45e', 0);
});
// 17. cả hai đều không sai
V(1777, f => {
  ZSKY('#cfeaff', '#f0f4dc', '#b9c98a');
  G(540, 410, K(f, 1779, 6), 'CẢ HAI ĐỀU KHÔNG SAI', '#c9f0c0', 56);
  ZGOAT(280, 1180, 1.3, f); ZSHEEP(800, 1180, 1.3, f);
  ZCHECK(280, 620, pop(f, 1786)); ZCHECK(800, 620, pop(f, 1796));
});
// 18. chỉ kể ngôn ngữ
V(1827, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  G(540, 400, K(f, 1829, 6), 'MÌNH CHỈ KỂ NGÔN NGỮ', '#ffe45e', 56);
  at(540, 660, pop(f, 1890), () => { box(-300, -90, 600, 180, 30, '#fff6e6', 9); words('TÍNH CÁCH', 0, 6, 90, INK); }); cross(f, 1897, 920, 660, 70);
  at(540, 940, pop(f, 1938), () => { box(-300, -90, 600, 180, 30, '#fff6e6', 9); words('NĂM TỐT XẤU', 0, 6, 80, INK); }); cross(f, 1945, 920, 940, 70);
  TI(160, 1330, .8, { expr: 'smug', arms: 'point', f });
});
// 19. điều nhỏ cần nhớ
V(2007, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  at(540, 600, pop(f, 2010), () => { box(-330, -220, 660, 440, 36, '#fff6e6', 11); words('ĐIỀU NHỎ', 0, -70, 110, INK); words('CẦN NHỚ', 0, 70, 110, '#c23b3f'); ell(0, -250, 22, 22, '#e8484c', 7); }, -.03);
  TI(540, 1330, .8, { expr: 'smug', arms: 'think', f });
});
// 20. chúc năm Mùi
V(2063, f => {
  ZSKY('#f6c0c8', '#fff0e6', '#c9b08a');
  G(540, 410, K(f, 2065, 6), 'CHÚC NĂM MÙI', '#ffe45e', 66);
  at(540, 760, pop(f, 2070), () => ZCARD(0, 0, .5, -.05));
  TI(220, 1330, .85, { expr: 'happy', arms: 'wave', f });
  NA(830, 1330, .85, { expr: 'strain', arms: 'hang', f });
  ZBUB(830, 680, 300, 260, pop(f, 2100), () => words('?', 0, 6, 170, '#e8484c', 10), -1);
});
V(2107, f => {
  ZSKY('#f6c0c8', '#fff0e6', '#c9b08a');
  G(540, 410, K(f, 2109, 6), 'HỌ NGHĨ TỚI CON NÀO?', '#fff6e6', 56);
  NA(540, 1330, .95, { expr: 'think', arms: 'think', f });
  ZBUB(540, 690, 460, 380, pop(f, 2115), () => words('?', 0, 6, 250, '#e8484c', 10), -1);
});
// 21. có thể là dê / cừu / chưa chịu nhường
V(2174, f => {
  ZSKY();
  G(540, 410, K(f, 2176, 6), 'CÓ THỂ LÀ DÊ', '#c9f0c0', 66);
  NA(300, 1330, .9, { expr: 'happy', arms: 'think', f });
  ZBUB(680, 800, 480, 480, pop(f, 2180), () => ZGOAT(0, 170, 1.0, f), -1);
});
V(2218, f => {
  ZSKY('#f6c0c8', '#fff0e6', '#c9b08a');
  G(540, 410, K(f, 2220, 6), 'CÓ THỂ LÀ CỪU', '#fde3e3', 66);
  TI(780, 1330, .9, { expr: 'happy', arms: 'think', f });
  ZBUB(400, 800, 480, 480, pop(f, 2224), () => ZSHEEP(0, 170, 1.0, f), 1);
});
V(2258, f => {
  ZROOM('#f0e6ff', '#b8a8d8');
  G(540, 400, K(f, 2260, 6), 'AI CŨNG CHƯA NHƯỜNG', '#ffe45e', 58);
  const t = Math.sin(f * .4) * 10;
  at(540, 800, 1, () => box(-120, -150, 240, 300, 24, '#c23b3f', 10));
  words('MÙI', 540, 800, 90, '#ffe45e', 9);
  ZGOAT(230 + t, 1180, 1.1, f); ZSHEEP(850 - t, 1180, 1.1, f);
  limb([[330 + t, 1010], [440, 940]], '#8a6a46', 14); limb([[750 - t, 1010], [640, 940]], '#fff6e6', 14);
});
// 22. một con giáp nhỏ, một chữ cổ, cả vùng đất
V(2340, f => {
  ZROOM('#f6ecd6', '#c9b08a');
  G(540, 400, K(f, 2342, 6), 'MỘT CON GIÁP NHỎ', '#fff6e6', 58);
  at(190, 800, pop(f, 2346), () => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12; ell(Math.cos(a) * 120, Math.sin(a) * 120, 30, 30, i === 7 ? '#e8484c' : '#fff6e6', 7); } });
  ZHAN(540, 800, 250, '#c23b3f', pop(f, 2364), 0);
  at(880, 800, pop(f, 2394), () => ZBLOB(0, 0, .42));
  for (const [x, t, a] of [[190, 'CON GIÁP', 2346], [540, 'CHỮ CỔ', 2364], [880, 'VÙNG ĐẤT', 2394]]) { const s = pop(f, a + 4); if (s > 0) at(x, 1010, s, () => { ctx.font = '900 54px Arial'; const w = ctx.measureText(t).width + 40; box(-w / 2, -40, w, 80, 24, '#ffe45e', 8); words(t, 0, 3, 54, INK); }); }
});
// 23. kết: thiệp Tết, dê hay cừu?
V(2476, f => {
  ZSKY('#f6c0c8', '#fff0e6', '#c9b08a');
  const q = 1 + .06 * Math.sin(f * .25);
  big('?', 540, 330, q, 250, '#ffe45e', Math.sin(f * .1) * .06);
  at(540, 770, pop(f, 2478), () => ZCARD(0, 0, 1.0, 0));
  ZGOAT(330, 1190, 1.0, f); ZSHEEP(760, 1190, 1.0, f);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [119, 479, 875, 1498, 1777, 2007, 2340, 2476]);
