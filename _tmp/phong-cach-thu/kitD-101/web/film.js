const TOTAL = 2599, PHR = [[0, 34, "Hai mươi tám tháng mười hai năm"], [34, 67, "một nghìn tám trăm chín mươi lăm,"], [81, 96, "ở Paris,"], [107, 166, "có người bỏ tiền ra để xem video của người lạ."], [183, 212, "Không có nhạc đang thịnh hành."], [222, 239, "Không có bộ lọc."], [256, 290, "Không có ai nhảy theo trend."], [308, 341, "Chỉ có những đoạn phim ngắn,"], [348, 373, "quay cảnh đời thường."], [390, 432, "Chuyện xảy ra ở Grand Café,"], [443, 498, "một quán cà phê trên đại lộ Capucines."], [517, 553, "Hai anh em Lumière chiếu phim"], [553, 595, "ngay trong một căn phòng của quán."], [614, 642, "Vé có giá một franc."], [661, 698, "Theo Guinness World Records,"], [708, 768, "hôm đó có ba mươi lăm khán giả trả tiền."], [785, 842, "Con số ba mươi lăm này chỉ thấy ở Guinness,"], [850, 892, "nên mình nói rõ là theo Guinness."], [915, 954, "Đây được ghi nhận là buổi chiếu"], [954, 993, "phim thu tiền công chúng đầu tiên."], [1012, 1034, "Bạn thử nghĩ xem."], [1054, 1119, "Họ đâu có xem siêu anh hùng hay cảnh nổ tung."], [1138, 1172, "Họ trả tiền để xem đời"], [1172, 1207, "thường chạy trên một tấm màn."], [1226, 1277, "Vì sao một cảnh đời thường lại đáng tiền?"], [1296, 1313, "Vì hồi đó,"], [1320, 1356, "hình ảnh chuyển động còn rất mới."], [1374, 1413, "Một thứ bạn nhìn hằng ngày ngoài đường,"], [1418, 1441, "bỗng được giữ lại,"], [1448, 1490, "rồi chiếu cho cả phòng cùng xem."], [1509, 1537, "Với nhiều người hồi đó,"], [1545, 1592, "thứ này lạ đến mức đáng bỏ tiền."], [1611, 1637, "Nghe thì xa xôi,"], [1646, 1693, "nhưng bạn đang làm đúng điều đó mỗi ngày."], [1711, 1750, "Bạn lướt qua một đoạn video mười"], [1750, 1789, "lăm giây quay người lạ nấu ăn,"], [1794, 1809, "dắt chó,"], [1817, 1830, "hoặc đi bộ."], [1848, 1867, "Bạn xem xong,"], [1874, 1894, "bạn lướt tiếp."], [1906, 1924, "Không mất đồng nào."], [1943, 1977, "Một trăm ba mươi mốt năm trước,"], [1977, 2006, "thứ này là hàng bán vé."], [2024, 2088, "Giờ nó là thứ bạn lướt trong lúc chờ nước sôi."], [2108, 2152, "Cái hay của những người làm phim thời"], [2152, 2202, "đó không phải là quay thứ gì ghê gớm."], [2220, 2257, "Cái hay là làm cho người ta"], [2257, 2300, "thấy đời thường của mình đáng được xem."], [2318, 2354, "Nên lần tới bạn lướt video,"], [2362, 2383, "thử dừng một giây."], [2399, 2439, "Thứ miễn phí trên tay bạn từng"], [2439, 2478, "là thứ phải xếp hàng mua vé."], [2494, 2504, "Còn bạn,"], [2511, 2544, "lần cuối bạn dừng lại xem"], [2544, 2582, "một cảnh đời thường là khi nào?"]];
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
const G = (x, y, s, t, col = '#fff6e6', size = 58) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1000, ctx.measureText(t).width + 70); box(-w / 2, -58, w, 116, 26, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, t) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 40px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(t).width; ctx.fillStyle = 'rgba(30,20,60,.65)'; ctx.beginPath(); ctx.roundRect(28, 108, w + 28, 56, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(t, 42, 137); ctx.restore(); } };
const ZR = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSIL = (x, y, s, col = '#5a4a8c', o = {}) => at(x, y, s, () => { if (o.back) { box(-62, -260, 124, 260, 54, col, 8); ell(0, -310, 54, 58, col, 8); } else { box(-60, -250, 120, 250, 50, col, 8); ell(0, -304, 52, 56, col, 8); } if (o.hat) { box(-46, -420, 92, 82, 8, col, 7); box(-74, -352, 148, 20, 6, col, 7); } if (o.arm) limb([[50, -200], [100, -260], [124, -330]], col, 34); });
const ZWK = (x, y, s, f, col = '#e8764c', dir = 1) => at(x, y, s, () => { const w = Math.sin(f * .35) * 36; limb([[-14, -90], [-14 + w, 0]], '#3b5f9c', 24); limb([[14, -90], [14 - w, 0]], '#3b5f9c', 24); box(-34, -190, 68, 110, 24, col, 7); ell(0, -226, 32, 34, '#f6c9a0', 7); ell(-4, -246, 32, 18, '#2f2430', 0); limb([[-30, -170], [-30 - w * .5, -110]], col, 16); limb([[30, -170], [30 + w * .5, -110]], col, 16); }, 0, dir);
const ZDOG = (x, y, s, f, dir = 1) => at(x, y, s, () => { const w = Math.sin(f * .5) * 22; for (const d of [-50, 50]) { limb([[d - 6, -40], [d + w, 0]], '#8a5a34', 18); limb([[d + 14, -40], [d - w, 0]], '#8a5a34', 18); } ell(0, -60, 70, 38, '#c28a52', 7); ell(78, -92, 34, 30, '#c28a52', 7); poly([[88, -118], [110, -150], [112, -110]], '#8a5a34', 6); ell(94, -90, 5, 5, INK, 0); limb([[-66, -70], [-98, -100 + w]], '#c28a52', 14); }, 0, dir);
const ZPAN = (f, a, b) => easeOut(prog(f, a, b));
// khung nhỏ có hình động bên trong: kind walk | street | cook | dog
const ZMINI = (x, y, w, h, kind, f, s = 1, rot = 0) => at(x, y, s, () => {
  box(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 28, '#fff6e6', 9);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.clip();
  const gy = h * .22;
  if (kind === 'cook') { box(-w / 2, -h / 2, w, h, 0, '#f6d9a0', 0); box(-w / 2, gy, w, h, 0, '#a8663c', 0); box(-w * .3, gy - 60, w * .6, 80, 14, '#4d535e', 7); box(-w * .2, gy - 150, w * .4, 100, 16, '#c23b3f', 8); for (let i = 0; i < 4; i++) { const q = ((f * 2 + i * 22) % 88) / 88; ell(-w * .12 + i * w * .08, gy - 170 - q * 150, 22 * (1 - q * .4), 18, 'rgba(255,255,255,.75)', 0); } limb([[w * .25, gy - 260 + Math.sin(f * .3) * 20], [w * .05, gy - 150]], '#8a5233', 14); }
  else { box(-w / 2, -h / 2, w, h, 0, kind === 'street' ? '#cfeaff' : '#bfe3f2', 0); if (kind === 'street') { for (let i = 0; i < 4; i++) box(-w / 2 + i * w * .26 - 10, -h * .1 - (i % 2) * 70, w * .22, h * .45, 8, ['#e9c9a0', '#d9a78a', '#c9b6d6', '#e0d29a'][i], 6); } box(-w / 2, gy, w, h, 0, '#9fb08a', 0); box(-w / 2, gy + 50, w, h, 0, '#b7a58a', 0);
    const px = ((f * 3.2 + w * .45) % (w + 240)) - w / 2 - 80; ZWK(px, gy + 190, 1.05, f, '#e8764c');
    if (kind === 'dog') { ZDOG(px + 130, gy + 190, .95, f); limb([[px + 20, gy + 120], [px + 110, gy + 130]], '#c23b3f', 5); } }
  ctx.restore();
}, rot);
const ZTICKET = (x, y, s, rot = 0, t2 = '1 FRANC') => at(x, y, s, () => { box(-260, -120, 520, 240, 18, '#ffe45e', 10); for (const d of [-1, 1]) ell(d * 260, 0, 28, 28, '#f6c47a', 8); limb([[-200, -96], [200, -96]], '#c23b3f', 5); limb([[-200, 62], [200, 62]], '#c23b3f', 5); words('VÉ PARIS 1895', 0, -62, 40, '#8a3b34'); words(t2, 0, 6, 88, INK); }, rot);
const ZCAFE = (x, y, s, f = 0) => at(x, y, s, () => {
  box(-420, -640, 840, 640, 16, '#e9c9a0', 10); box(-420, -640, 840, 60, 8, '#8a3b34', 9);
  box(-380, -590, 760, 120, 16, '#2f2b52', 9); words('GRAND CAFÉ', 0, -528, 96, '#ffd24a', 0);
  for (let i = 0; i < 8; i++) { poly([[-420 + i * 105, -470], [-315 + i * 105, -470], [-330 + i * 105, -380], [-405 + i * 105, -380]], i % 2 ? '#fff6e6' : '#c23b3f', 7); }
  for (const d of [-1, 1]) box(d * 250 - 90, -340, 180, 250, 10, '#ffe9a0', 9);
  box(-80, -330, 160, 330, 10, '#6d4226', 9); ell(50, -160, 9, 9, '#ffd24a', 0);
  for (const d of [-1, 1]) { const tx = d * 330; ell(tx, -34 + 0, 60, 14, '#8a5233', 6); limb([[tx, -30], [tx, 0]], '#6d4226', 10); }
});
const ZPROJ = (x, y, s, f, beam = true) => at(x, y, s, () => { if (beam) poly([[60, -40], [700, -420], [700, 260]], 'rgba(255,246,200,.28)', 0); box(-90, -70, 180, 140, 18, '#4d535e', 10); box(60, -40, 56, 80, 10, '#8a909c', 8); for (const rx of [-40, 30]) { ell(rx, -110, 56, 56, '#8a909c', 8); for (let i = 0; i < 4; i++) { const a = f * .12 + i * TAU / 4; limb([[rx, -110], [rx + Math.cos(a) * 40, -110 + Math.sin(a) * 40]], INK, 6); } } limb([[-60, 70], [-90, 160]], '#4d535e', 14); limb([[60, 70], [90, 160]], '#4d535e', 14); });
const ZPH = (x, y, s, kind, f, rot = 0) => at(x, y, s, () => { box(-150, -300, 300, 600, 46, '#2f2430', 10); ctx.save(); ctx.beginPath(); ctx.roundRect(-130, -270, 260, 540, 26); ctx.clip(); ZMINI(0, 0, 400, 560, kind, f, 1); ctx.restore(); box(-130, -270, 260, 540, 26, null, 0); }, rot);
const ZPAUSE = (x, y, s) => at(x, y, s, () => { ell(0, 0, 110, 110, '#fff6e6', 11); box(-46, -52, 32, 104, 8, INK, 0); box(14, -52, 32, 104, 8, INK, 0); });
const ZCOINS = (f, n = 6, sp = 13) => { for (let i = 0; i < n; i++) coin(100 + ((i * 197) % 880), ((f * sp + i * 310) % 1700) - 200, .9); };
const ZSEATS = (cx, y0, rows, cols, gx, gy, shown, s = .5, col = '#5a4a8c') => { let k = 0; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (shown > k) ZSIL(cx + (c - (cols - 1) / 2) * gx, y0 + r * gy, s, ['#5a4a8c', '#7a5a9c', '#4d6a9c', '#8a5a7c'][(r + c) % 4], { back: true }); k++; } };
const ZNOTE = (x, y, s) => at(x, y, s, () => { ell(-22, 40, 30, 22, INK, 0, -.4); limb([[4, 36], [4, -70]], INK, 12); limb([[4, -70], [50, -40]], INK, 14); });
const ZBURST = (x, y, s, f, col = '#ff8a2a') => at(x, y, s, () => { const pts = []; for (let i = 0; i < 16; i++) { const r = (i % 2 ? 90 : 180) * (1 + Math.sin(f * .3 + i) * .05); pts.push([Math.cos(i * TAU / 16) * r, Math.sin(i * TAU / 16) * r]); } poly(pts, col, 9); ell(0, 0, 70, 70, '#ffe45e', 0); });
const ZBEAMSCR = (x, y, w, h, kind, f, s = 1) => ZMINI(x, y, w, h, kind, f, s);

// ---------- các cảnh ----------
// 0. hook
V(null, f => {
  ZR('#2b2a5c', '#1f1b45', 1400); for (let i = 0; i < 14; i++) ell(80 + rnd(i) * 920, 90 + rnd(i + 3) * 480, 5, 5, '#fff6e6', 0);
  ZCOINS(f, 6, 12);
  ZMINI(540, 1010, 700, 520, 'walk', f, 1 + Math.sin(f * .1) * .015);
  sign(540, 262, 1, ['28/12/1895'], 66, BLUE);
  big('BỎ TIỀN', 540, 440, 1 + Math.sin(f * .2) * .03, 170, '#ffe45e', -.03);
  big('XEM VIDEO?', 540, 610, 1 + Math.sin(f * .2 + 1) * .03, 140, '#fff6e6', .02);
  ZTICKET(800, 1320, pop(f, 6) * .62, .14);
});
// 1. Paris
V('ở Paris', f => {
  ZR('#3a3470', '#4a4258', 1180);
  for (let i = 0; i < 5; i++) box(-60 + i * 230, 520 - (i % 3) * 90, 210, 700 + (i % 3) * 90, 10, ['#5a4a7c', '#6a5a8c', '#4d4a7c'][i % 3], 8);
  at(850, 1180, 1, () => { poly([[-120, 0], [0, -700], [120, 0]], null, 12, true); limb([[-70, -300], [70, -300]], INK, 10); limb([[-100, -120], [100, -120]], INK, 10); limb([[-40, -520], [40, -520]], INK, 10); });
  for (const x of [200, 600]) { limb([[x, 1180], [x, 800]], '#2f2430', 14); ell(x, 780, 26, 34, '#ffe9a0', 7); ctx.globalAlpha = .25; ell(x, 780, 110, 110, '#ffe9a0', 0); ctx.globalAlpha = 1; }
  for (let i = 0; i < 3; i++) ZSIL(((f * (2 + i) + i * 400) % 1400) - 150, 1300, .55, ['#6a5a9c', '#8a5a7c', '#4d6a9c'][i], { hat: i != 1 });
  G(540, 300, pop(f, T('ở Paris') - 2), 'PARIS, 1895', '#fff0c9', 84);
});
// 2. có người bỏ tiền ra xem video của người lạ
V('có người bỏ tiền', f => {
  ZR('#f1d9a6', '#a8663c', 1250);
  box(640, 700, 340, 560, 12, '#8a3b34', 10); box(670, 760, 280, 170, 10, '#2f2b52', 9); words('VÉ', 810, 1010, 90, '#ffe45e', 10);
  const q = prog(f, T('có người bỏ tiền') + 10, T('có người bỏ tiền') + 40); if (q > 0 && q < 1) coin(lerp(330, 810, q), 1000 - Math.sin(q * Math.PI) * 260, 1);
  ZSIL(300, 1280, 1.1, '#5a4a8c', { hat: true, arm: true });
  const s = pop(f, T('của người lạ') - 8); ZMINI(540, 460, 460, 340, 'walk', f, s);
  G(540, 720, s, 'VIDEO NGƯỜI LẠ', '#fff0c9', 60);
});
// 3. không có nhạc / bộ lọc / nhảy theo trend
V('không có nhạc', f => {
  ZR('#f4c9d6', '#c99d78', 1400);
  const rows = [[T('không có nhạc'), 'NHẠC THỊNH HÀNH', f => ZNOTE(0, 0, 1.6)], [T('không có bộ lọc'), 'BỘ LỌC', f => { ell(0, 0, 70, 76, '#f6c9a0', 8); for (const [dx, dy] of [[-90, -70], [90, -60], [80, 80]]) star(dx, dy, 24 + 5 * Math.sin(f * .3 + dx), '#ffe45e'); }], [T('không có ai nhảy'), 'NHẢY THEO TREND', f => { ell(0, -70, 36, 38, '#f6c9a0', 8); box(-30, -40, 60, 90, 20, '#f06d85', 8); limb([[-24, -20], [-80, -90 + Math.sin(f * .5) * 20]], '#f06d85', 18); limb([[24, -20], [80, -90 - Math.sin(f * .5) * 20]], '#f06d85', 18); limb([[-12, 50], [-30, 110]], '#3b5f9c', 20); limb([[12, 50], [30, 110]], '#3b5f9c', 20); }]];
  rows.forEach(([a, t, ic], i) => { const y = 520 + i * 270, s = pop(f, a - 4); if (s > 0) { at(230, y, s, () => { ell(0, 0, 110, 110, '#fff6e6', 10); ic(f); }); G(690, y, s, t, '#fff6e6', 52); cross(f, a + 14, 230, y, 100); } });
});
// 4. chỉ có những đoạn phim ngắn
V('chỉ có những đoạn', f => {
  ZR('#2f2b52', '#1f1b45', 1400);
  const base = f * 6, kinds = ['walk', 'dog', 'cook', 'street', 'walk', 'dog'];
  at(540, 880, 1, () => { box(-700, -250, 1400, 500, 0, '#1f1b1f', 8); for (let i = 0; i < 24; i++) { box(-690 + ((i * 60 - base) % 1440 + 1440) % 1440 - 20, -235, 28, 36, 6, '#fff6e6', 0); box(-690 + ((i * 60 - base) % 1440 + 1440) % 1440 - 20, 200, 28, 36, 6, '#fff6e6', 0); } });
  for (let i = 0; i < 6; i++) { const x = (((i * 400 - base * 1.0) % 2400) + 2400) % 2400 - 400; ZMINI(x, 880, 300, 300, kinds[i], f + i * 9, 1); }
  G(540, 400, pop(f, T('chỉ có những đoạn') - 2), 'ĐOẠN PHIM NGẮN', '#ffe45e', 84);
});
V('quay cảnh đời thường', f => {
  ZR('#cfeaff', '#9fb08a', 1260);
  ZMINI(640, 800, 620, 520, 'street', f, 1);
  at(220, 1180, 1, () => { limb([[0, 100], [-60, 220]], '#4d535e', 18); limb([[0, 100], [60, 220]], '#4d535e', 18); limb([[0, 100], [0, 230]], '#4d535e', 18); box(-90, -70, 180, 170, 18, '#2f2430', 10); ell(100, 10, 50, 50, '#8a909c', 9); ell(100, 10, 22, 22, '#3f74b5', 5); });
  G(540, 400, pop(f, T('quay cảnh đời thường') - 2), 'CẢNH ĐỜI THƯỜNG', '#fff0c9', 78);
});
// 5. Grand Café
V('chuyện xảy ra', f => {
  ZR('#f6c47a', '#b9a07a', 1300);
  ZCAFE(600, 1180, .95 + .02 * prog(f, T('chuyện xảy ra'), T('chuyện xảy ra') + 90), f);
  TI(150, 1330, .85, { expr: 'happy', arms: 'point', f });
  G(540, 330, pop(f, T('chuyện xảy ra') - 2), 'CHUYỆN Ở QUÁN CÀ PHÊ', '#fff0c9', 62);
});
V('một quán cà phê', f => {
  ZR('#9fd0b8', '#8a909c', 1000);
  poly([[300, 1000], [780, 1000], [1250, 1500], [-170, 1500]], '#7d8290', 0);
  for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const x = 540 + d * (240 + i * 190), y = 1060 + i * 100, k = 1 + i * .5; at(x, y, k, () => { limb([[0, 0], [0, -200]], '#6d4226', 22); ell(0, -250, 100, 90, '#5fa564', 8); }); }
  ZCAFE(540, 1040, .38, f);
  const s = pop(f, T('đại lộ capucines') - 4); at(540, 360, s, () => { box(-420, -70, 840, 140, 18, '#2f6fb0', 11); words('ĐẠI LỘ CAPUCINES', 0, 4, 76, '#fff6e6'); });
  G(540, 560, pop(f, T('một quán cà phê') - 2), 'QUÁN CÀ PHÊ TRÊN ĐẠI LỘ', '#fff0c9', 54);
});
// 6. hai anh em
V('hai anh em', f => {
  ZR('#d7c0a0', '#8a5a34', 1280);
  ZSIL(260, 1320, 1.25, '#3f3a6c', { hat: true }); ZSIL(500, 1320, 1.1, '#5a3a5c', { hat: false, arm: true });
  ZPROJ(830, 1050, 1.05, f, false);
  at(540, 520, pop(f, T('hai anh em') - 2), () => { box(-390, -120, 780, 240, 36, '#fff0c9', 11); words('HAI ANH EM', 0, -48, 84, INK); words('LUMIÈRE', 0, 52, 100, '#c23b3f'); });
});
V('ngay trong một căn phòng', f => {
  ZR('#7a3a44', '#4a2a34', 1250);
  box(190, 380, 700, 430, 12, '#fff6e6', 10);
  poly([[830, 1180], [190, 380], [890, 380]], 'rgba(255,246,200,.16)', 0);
  ZMINI(540, 595, 640, 340, 'street', f, .95);
  ZPROJ(830, 1180, .9, f, false);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = 150 + c * 250, y = 980 + r * 150; box(x - 70, y - 40, 140, 80, 18, '#c23b3f', 9); box(x - 60, y - 100, 120, 70, 14, '#a8343a', 9); }
  G(540, 280, pop(f, T('ngay trong một căn phòng') - 2), 'PHÒNG CHIẾU TRONG QUÁN', '#fff0c9', 58);
});
// 7. vé 1 franc
V('vé có giá', f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZTICKET(540, 760, 1.6 * pop(f, T('vé có giá') - 2), -.05 + Math.sin(f * .1) * .02);
  TI(170, 1580, .75, { expr: 'happy', arms: 'thumb', f });
  const k = pop(f, T('một franc') - 2); for (let i = 0; i < 3; i++) coin(740 + i * 90, 1260 - 24 * i, k);
  big('VÉ 1 FRANC', 540, 400, 1, 110, '#fff6e6', .02);
});
// 8. theo Guinness
V('theo guinness world', f => {
  ZR('#e9d9b8', '#a8663c', 1280);
  at(540, 860, pop(f, T('theo guinness world') - 2) * 1.1, () => { box(-260, -330, 520, 660, 24, '#8a3b34', 12); box(-232, -300, 464, 600, 16, '#a8463f', 6); ell(0, -80, 130, 130, '#ffd24a', 10); star(0, -80, 90, '#f2b632'); limb([[-80, 130], [-140, 280]], '#c23b3f', 30); limb([[80, 130], [140, 280]], '#c23b3f', 30); });
  G(540, 360, pop(f, T('theo guinness world') + 6), 'THEO GUINNESS', '#fff0c9', 100);
  TI(160, 1330, .8, { expr: 'flat', arms: 'point', f });
});
V('hôm đó có ba mươi lăm', f => {
  ZR('#7a3a44', '#4a2a34', 1300);
  box(220, 320, 640, 280, 12, '#fff6e6', 10);
  const st = T('hôm đó có ba mươi lăm'), shown = Math.round(35 * easeOut(prog(f, st + 6, st + 70)));
  ZSEATS(540, 830, 5, 7, 128, 104, shown, .36);
  big(String(shown), 540, 465, 1, 200, '#c23b3f', 0);
  G(540, 1330, pop(f, T('giả trả tiền') - 8), 'KHÁN GIẢ TRẢ TIỀN', '#fff0c9', 58);
});
V('con số ba mươi lăm', f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  big('35', 540, 700, pop(f, T('con số ba mươi lăm') - 2) * (1 + .04 * Math.sin(f * .2)), 560, '#ffe45e', -.04);
  G(540, 1100, pop(f, T('chỉ thấy ở') - 2), 'CHỈ THẤY Ở GUINNESS', '#fff0c9', 62);
  at(840, 1030, pop(f, T('con số ba mươi lăm') + 6), () => { ell(0, 0, 70, 70, null, 14); limb([[50, 50], [120, 120]], '#6d4226', 22); });
});
V('nên mình nói rõ', f => {
  ZR('#9fd0b8', '#6d9a7a', 1300);
  TI(300, 1340, 1.3, { expr: 'happy', arms: 'point', f });
  at(750, 820, pop(f, T('nên mình nói rõ') - 2), () => { box(-300, -190, 600, 380, 28, '#fff6e6', 12); words('THEO', 0, -70, 100, INK); words('GUINNESS', 0, 56, 88, '#c23b3f'); });
  const c = pop(f, T('là theo guinness') - 2); at(900, 600, c, () => { ell(0, 0, 70, 70, '#c9f0c0', 9); limb([[-26, 4], [-6, 26], [30, -22]], '#2c8a50', 16); });
});
// 9. được ghi nhận
V('đây được ghi nhận', f => {
  ZR('#f1d9a6', '#a8663c', 1300);
  at(540, 800, pop(f, T('đây được ghi nhận') - 2), () => { box(-380, -330, 760, 660, 20, '#fff6e6', 12); box(-340, -290, 680, 580, 10, null, 5); words('GHI NHẬN', 0, -170, 110, '#c23b3f'); ell(0, 70, 120, 120, '#ffd24a', 10); star(0, 70, 80, '#f2b632'); limb([[-60, 170], [-100, 300]], '#c23b3f', 30); limb([[60, 170], [100, 300]], '#c23b3f', 30); });
  confetti(f, T('đây được ghi nhận'), 24);
});
V('phim thu tiền công chúng', f => {
  ZR('#f1d9a6', '#a8663c', 1300);
  ZTICKET(540, 640, 1.2 * pop(f, T('phim thu tiền công chúng') - 2), -.04);
  for (let i = 0; i < 5; i++) coin(280 + i * 130, 960 + (i % 2) * 30, pop(f, T('phim thu tiền công chúng') + i * 4));
  const s = pop(f, T('đầu tiên') - 2); G(540, 1150, s, 'ĐẦU TIÊN ĐƯỢC GHI NHẬN', '#ffe45e', 56);
  for (let i = 0; i < 6; i++) ZSIL(120 + i * 168, 1330, .42, ['#5a4a8c', '#7a5a9c', '#4d6a9c'][i % 3], { back: true });
});
// 10. bạn thử nghĩ xem
V('bạn thử nghĩ xem', f => {
  sunburst(f, '#9fd0b8', '#b6e0cb');
  TI(540, 1390, 1.45, { expr: 'smug', arms: 'think', f });
  big('THỬ NGHĨ XEM', 540, 360, pop(f, T('bạn thử nghĩ xem') - 2), 120, '#fff6e6', -.02);
  big('?', 860, 700, K(f, 'bạn thử nghĩ xem', 8), 260, '#ffe45e', .1);
});
// 11. siêu anh hùng, cảnh nổ tung
V('họ đâu có xem', f => {
  ZR('#3a3470', '#2f2b52', 1300);
  at(290, 900, 1, () => { limb([[-60, -150], [-180, 60 + Math.sin(f * .2) * 10]], '#c23b3f', 70); box(-80, -250, 160, 330, 50, '#3f74b5', 10); ell(0, -320, 56, 60, '#f6c9a0', 9); box(-58, -350, 116, 36, 14, '#c23b3f', 7); star(0, -50, 50, '#ffe45e'); limb([[60, -200], [120, -330]], '#3f74b5', 34); limb([[-60, 80], [-70, 260]], '#2f4f9c', 36); limb([[60, 80], [70, 260]], '#2f4f9c', 36); });
  ZBURST(800, 880, 1.2 * pop(f, T('hay cảnh nổ tung') - 2), f);
  words('SIÊU ANH HÙNG', 290, 1250, 54, '#fff6e6', 10); words('CẢNH NỔ TUNG', 790, 1250, 54, '#fff6e6', 10);
  cross(f, T('siêu anh hùng') + 6, 290, 880, 190); cross(f, T('cảnh nổ tung') + 4, 790, 880, 190);
});
// 12. trả tiền xem đời thường
V('họ trả tiền để xem', f => {
  ZR('#7a3a44', '#4a2a34', 1300);
  box(110, 330, 860, 580, 14, '#fff6e6', 11);
  ZMINI(540, 620, 760, 440, 'street', f, 1);
  for (let i = 0; i < 4; i++) ZSIL(190 + i * 235, 1330, .8, ['#5a4a8c', '#7a5a9c', '#4d6a9c', '#8a5a7c'][i], { back: true });
  for (let i = 0; i < 3; i++) { const q = ((f * 2 + i * 40) % 120) / 120; coin(300 + i * 240, 1140 - q * 520, .7 * (1 - q * .4)); }
  G(540, 1030, pop(f, T('thường chạy trên') - 6), 'ĐỜI THƯỜNG TRÊN TẤM MÀN', '#ffe45e', 56);
});
V('vì sao một cảnh', f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZMINI(290, 860, 380, 330, 'street', f, 1); at(790, 860, 1.7, () => { coin(0, 0, 1); coin(-30, 40, 1); coin(30, 40, 1); });
  big('=', 540, 860, 1, 160, '#fff6e6'); big('?', 540, 700, 1 + .05 * Math.sin(f * .3), 200, '#c23b3f', .06);
  big('ĐÁNG TIỀN?', 540, 360, pop(f, T('vì sao một cảnh') - 2), 130, '#fff6e6', -.02);
});
// 13. hình ảnh chuyển động còn rất mới
V('vì hồi đó', f => {
  ZR('#d9c7a0', '#a8946c', 1300);
  at(540, 780, pop(f, T('vì hồi đó') - 2), () => { box(-330, -330, 660, 620, 12, '#f5ead0', 11); box(-290, -290, 580, 460, 6, '#b9a07a', 8); ZWK(0, 140, 1.5, 0, '#8a6a4a'); words('NĂM 1895', 0, 230, 66, '#6d4a2a'); });
  G(540, 330, pop(f, T('vì hồi đó') + 4), 'HỒI ĐÓ', '#fff0c9', 100);
});
V('hình ảnh chuyển động', f => {
  ZR('#d9c7a0', '#a8946c', 1300);
  ZMINI(540, 760, 620, 500, 'walk', f, 1);
  for (let i = 0; i < 3; i++) limb([[110 + i * 18, 1080 + i * 36], [250 + i * 18, 1080 + i * 36]], '#c23b3f', 12);
  at(850, 460, pop(f, T('còn rất mới') - 2), () => { star(0, 0, 150, '#ffe45e', 9); words('MỚI', 0, 6, 76, '#c23b3f', 0); }, .2);
  G(540, 1200, pop(f, T('hình ảnh chuyển động') - 2), 'HÌNH CHUYỂN ĐỘNG', '#fff0c9', 66);
});
// 14. thứ bạn nhìn hằng ngày
V('một thứ bạn nhìn', f => {
  ZR('#cfeaff', '#9fb08a', 1300);
  ZMINI(640, 780, 700, 560, 'street', f, 1);
  TI(180, 1340, .95, { expr: 'flat', arms: 'hang', f });
  G(540, 360, pop(f, T('một thứ bạn nhìn') - 2), 'BẠN NHÌN MỖI NGÀY', '#fff0c9', 72);
});
V('bỗng được giữ lại', f => {
  ZR('#cfeaff', '#9fb08a', 1300);
  const q = easeOut(prog(f, T('bỗng được giữ lại') - 2, T('bỗng được giữ lại') + 20));
  ZMINI(540, 780, 700 - 80 * q, 560 - 70 * q, 'street', q < 1 ? f : T('bỗng được giữ lại') + 20, 1, q * -.04);
  at(540, 1180, 1, () => { box(-110, -70, 220, 140, 20, '#2f2430', 10); ell(0, 0, 50, 50, '#8a909c', 9); ell(0, 0, 22, 22, '#3f74b5', 5); });
  G(540, 360, pop(f, T('bỗng được giữ lại') - 2), 'GIỮ LẠI', '#fff0c9', 120);
});
V('rồi chiếu cho cả phòng', f => {
  ZR('#7a3a44', '#4a2a34', 1300);
  box(160, 330, 760, 480, 12, '#fff6e6', 10); ZMINI(540, 575, 680, 380, 'street', f, .95);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) ZSIL(160 + c * 152, 1060 + r * 150, .5, ['#5a4a8c', '#7a5a9c', '#4d6a9c'][(r + c) % 3], { back: true });
  G(540, 1300, pop(f, T('rồi chiếu cho cả phòng') - 2), 'CHIẾU CHO CẢ PHÒNG', '#fff0c9', 64);
});
// 15. với nhiều người hồi đó
V('với nhiều người', f => {
  ZR('#f1d9a6', '#a8663c', 1300);
  for (let i = 0; i < 4; i++) { const x = 190 + i * 235; ZSIL(x, 1200, 1, ['#5a4a8c', '#7a5a9c', '#4d6a9c', '#8a5a7c'][i], { hat: i % 2 == 0 }); big('!', x, 760 + Math.sin(f * .3 + i) * 12, pop(f, T('với nhiều người') + i * 5), 200, '#c23b3f', .05 * (i - 1.5)); }
  G(540, 400, pop(f, T('với nhiều người') - 2), 'NHIỀU NGƯỜI HỒI ĐÓ', '#fff0c9', 70);
});
V('lạ đến mức', f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  box(560, 700, 400, 560, 12, '#8a3b34', 10); box(590, 760, 340, 180, 10, '#2f2b52', 9); words('VÉ', 760, 1010, 100, '#ffe45e', 10);
  const q = prog(f, T('lạ đến mức') + 10, T('lạ đến mức') + 44); if (q < 1) coin(lerp(160, 760, q), 900 - Math.sin(q * Math.PI) * 300, 1.6);
  ZSIL(200, 1290, 1.2, '#5a4a8c', { hat: true, arm: true });
  big('ĐÁNG BỎ TIỀN', 540, 400, pop(f, T('lạ đến mức') - 2), 120, '#fff6e6', -.02);
});
// 16. nghe thì xa xôi / nhưng bạn đang làm
V('nghe thì xa xôi', f => {
  ZR('#c9b6d6', '#8a7aa6', 1300);
  ZCAFE(250, 1000, .36, f); ZPH(840, 800, .8, 'walk', f);
  for (let i = 0; i < 9; i++) ell(380 + i * 38, 760, 8, 8, '#fff6e6', 0);
  words('1895', 250, 1090, 80, '#fff6e6', 12); words('NGÀY NAY', 840, 1090, 62, '#fff6e6', 12);
  const q = ((f - T('nghe thì xa xôi')) * 5) % 340; ell(380 + Math.max(0, q), 756, 20, 20, '#ffe45e', 6);
  G(540, 360, pop(f, T('nghe thì xa xôi') - 2), 'NGHE XA XÔI?', '#fff0c9', 100);
});
V('nhưng bạn đang làm', f => {
  ZR('#9fd0b8', '#6d9a7a', 1300);
  TI(250, 1340, 1.3, { expr: 'smug', arms: 'point', f });
  ZPH(760, 830, 1.1, 'dog', f);
  G(540, 340, pop(f, T('nhưng bạn đang làm') - 2), 'BẠN LÀM MỖI NGÀY', '#fff0c9', 78);
});
// 17. lướt video 15 giây
V('bạn lướt qua một đoạn', f => {
  ZR('#f4c9d6', '#c99d78', 1400);
  const kind = AF(f, 'hoặc đi bộ') ? 'walk' : AF(f, 'dắt chó') ? 'dog' : AF(f, 'nấu ăn') ? 'cook' : 'street';
  ZPH(540, 850, 1.45, kind, f);
  at(850, 460, pop(f, T('mười lăm giây') - 2), () => { ell(0, 0, 120, 120, '#fff6e6', 11); words('15', 0, -18, 84, INK); words('GIÂY', 0, 48, 42, INK); });
  const lab = AF(f, 'hoặc đi bộ') ? 'ĐI BỘ' : AF(f, 'dắt chó') ? 'DẮT CHÓ' : AF(f, 'nấu ăn') ? 'NẤU ĂN' : 'NGƯỜI LẠ';
  G(300, 460, 1, lab, '#ffe45e', 62);
});
V('bạn xem xong', f => {
  ZR('#f4c9d6', '#c99d78', 1400);
  const sw = easeOut(prog(f, T('bạn xem xong') + 8, T('bạn lướt tiếp') + 14)), kinds = ['street', 'cook', 'dog', 'walk'];
  ZPH(540, 850 - sw * 40, 1.4, kinds[Math.floor(f / 18) % 4], f);
  at(900, 1150 - sw * 380, 1, () => { limb([[0, 80], [0, -80]], '#fff6e6', 36); poly([[-50, -60], [0, -140], [50, -60]], '#fff6e6', 8); });
  G(540, 330, pop(f, T('bạn xem xong') - 2), 'XEM XONG, LƯỚT', '#fff0c9', 78);
});
V('không mất đồng nào', f => {
  sunburst(f, '#9fd0b8', '#b6e0cb');
  coin(540, 780, 3.2); cross(f, T('không mất đồng nào') + 2, 540, 780, 220);
  big('MIỄN PHÍ', 540, 420, pop(f, T('không mất đồng nào') - 2), 150, '#fff6e6', -.03);
});
// 18. 131 năm trước
V('một trăm ba mươi mốt', f => {
  ZR('#d9c7a0', '#a8946c', 1300);
  for (let i = 0; i < 6; i++) { const q = prog(f, T('một trăm ba mươi mốt') + i * 5, T('một trăm ba mươi mốt') + 40 + i * 5); at(180 + i * 140, 1000 - q * 40, 1 - q * .2, () => { box(-60, -80, 120, 160, 10, '#fff6e6', 8); words(String(1895 + i * 20 < 2026 ? '' : ''), 0, 0, 40, INK); }, q * (i % 2 ? .3 : -.3)); }
  big('131', 540, 640, pop(f, T('một trăm ba mươi mốt') - 2), 420, '#ffe45e', -.03);
  big('NĂM TRƯỚC', 540, 960, pop(f, T('năm trước') - 6), 130, '#fff6e6', .02);
});
V('là hàng bán vé', f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZTICKET(540, 760, 1.6 * pop(f, T('hàng bán vé') - 6), .04);
  G(540, 400, pop(f, T('hàng bán vé') - 2), 'HÀNG BÁN VÉ', '#fff0c9', 100);
  ZSIL(160, 1320, .9, '#5a4a8c', { hat: true }); ZSIL(920, 1320, .9, '#7a5a9c', { hat: true });
});
V('giờ nó là thứ', f => {
  ZR('#f6d9a0', '#a8663c', 1300);
  box(620, 860, 380, 400, 14, '#8a909c', 10); box(650, 800, 320, 70, 12, '#4d535e', 9);
  at(810, 790, 1 + (AF(f, 'chờ nước sôi') ? Math.sin(f * 1.1) * .03 : 0), () => { box(-120, -140, 240, 140, 30, '#c23b3f', 10); limb([[120, -80], [190, -130]], '#c23b3f', 28); box(-60, -170, 120, 36, 12, '#8a3b34', 8); });
  for (let i = 0; i < 4; i++) { const q = ((f * 2 + i * 22) % 88) / 88; ell(790 + Math.sin(q * 6 + i) * 20, 600 - q * 220, 26 * (1 - q * .3), 22, 'rgba(255,255,255,.8)', 0); }
  TI(260, 1340, 1.3, { expr: 'happy', arms: 'hold', f });
  at(430, 870 + Math.sin(f * .2) * 8, 1, () => { box(-90, -150, 180, 300, 30, '#2f2430', 9); box(-72, -120, 144, 230, 12, '#fff6e6', 0); });
  G(540, 340, pop(f, T('giờ nó là thứ') - 2), 'LƯỚT LÚC CHỜ NƯỚC SÔI', '#fff0c9', 62);
});
// 19. người làm phim
V('cái hay của những', f => {
  ZR('#d7c0a0', '#8a5a34', 1300);
  ZSIL(300, 1330, 1.25, '#3f3a6c', { hat: true }); ZSIL(780, 1330, 1.1, '#5a3a5c', { arm: true });
  ZPROJ(540, 960, .85, f, false);
  G(540, 380, pop(f, T('cái hay của những') - 2), 'CÁI HAY CỦA NGƯỜI LÀM PHIM', '#fff0c9', 56);
});
V('không phải là quay', f => {
  ZR('#9fd0b8', '#6d9a7a', 1300);
  ZBURST(700, 800, 1.1, f); cross(f, T('không phải là quay') + 4, 700, 800, 200);
  at(240, 960, 1, () => { limb([[0, 100], [-60, 220]], '#4d535e', 18); limb([[0, 100], [60, 220]], '#4d535e', 18); box(-90, -70, 180, 170, 18, '#2f2430', 10); ell(100, 10, 50, 50, '#8a909c', 9); ell(100, 10, 22, 22, '#3f74b5', 5); });
  G(540, 400, pop(f, T('không phải là quay') - 2), 'KHÔNG PHẢI THỨ GHÊ GỚM', '#fff0c9', 60);
});
V('cái hay là làm', f => {
  ZR('#7a3a44', '#4a2a34', 1300);
  ctx.save(); ctx.globalAlpha = .5 + .2 * Math.sin(f * .2); ell(540, 760, 480, 400, '#ffe45e', 0); ctx.restore();
  ZMINI(540, 760, 620, 420, 'cook', f, 1);
  for (let i = 0; i < 5; i++) star(150 + i * 195, 440 + (i % 2) * 40, 26 + 6 * Math.sin(f * .3 + i), '#ffe45e');
  for (let i = 0; i < 5; i++) ZSIL(160 + i * 190, 1330, .55, ['#5a4a8c', '#7a5a9c', '#4d6a9c'][i % 3], { back: true });
  G(540, 1100, pop(f, T('cái hay là làm') - 2), 'ĐÁNG ĐƯỢC XEM', '#ffe45e', 84);
});
V('thấy đời thường của mình', f => {
  sunburst(f, '#9fd0b8', '#b6e0cb');
  ZSIL(300, 1330, 1.5, '#5a4a8c', { hat: false });
  at(740, 800, pop(f, T('thấy đời thường') - 2), () => { box(-260, -240, 520, 480, 24, '#fff6e6', 12); ZWK(0, 130, 1.6, f, '#e8764c'); for (let i = 0; i < 3; i++) star(-170 + i * 170, -170, 24 + 5 * Math.sin(f * .3 + i), '#ffe45e'); });
  G(540, 340, pop(f, T('thấy đời thường') - 2), 'ĐỜI THƯỜNG CỦA MÌNH', '#fff0c9', 66);
});
// 20. thử dừng một giây
V('nên lần tới', f => {
  ZR('#f4c9d6', '#c99d78', 1300);
  TI(300, 1340, 1.4, { expr: 'smug', arms: 'hold', f });
  ZPH(780, 840, 1.1, ['street', 'cook', 'dog', 'walk'][Math.floor(f / 14) % 4], f);
  G(540, 340, pop(f, T('nên lần tới') - 2), 'LẦN TỚI BẠN LƯỚT VIDEO', '#fff0c9', 62);
});
V('thử dừng một giây', f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZPH(540, 800, 1.5, 'street', T('thử dừng một giây'));
  ZPAUSE(540, 800, 1.4 * pop(f, T('thử dừng một giây') - 2));
  big('DỪNG MỘT GIÂY', 540, 360, pop(f, T('thử dừng một giây') - 2), 110, '#fff6e6', -.02);
});
// 21. miễn phí trên tay / xếp hàng mua vé
V('thứ miễn phí', f => {
  ZR('#f4c9d6', '#c99d78', 1300);
  ZPH(540, 820, 1.45, 'dog', f);
  at(540, 1280, pop(f, T('thứ miễn phí') - 2), () => { box(-290, -60, 580, 120, 30, '#c9f0c0', 11); words('MIỄN PHÍ', 0, 4, 84, '#1f7a43'); });
});
V('phải xếp hàng', f => {
  ZR('#f1d9a6', '#a8663c', 1300);
  box(60, 660, 330, 560, 12, '#8a3b34', 10); box(90, 720, 270, 160, 10, '#2f2b52', 9); words('VÉ', 225, 960, 90, '#ffe45e', 10);
  for (let i = 0; i < 5; i++) ZSIL(520 + i * 130 + Math.sin(f * .1 + i) * 4, 1300, .6 + (i % 2) * .05, ['#5a4a8c', '#7a5a9c', '#4d6a9c', '#8a5a7c', '#6a5a9c'][i], { hat: i % 2 == 0, back: true });
  ZTICKET(540, 480, 1.0 * pop(f, T('mua vé') - 6), -.05);
  G(540, 300, pop(f, T('phải xếp hàng') - 2), 'XẾP HÀNG MUA VÉ', '#fff0c9', 78);
});
// 22. câu hỏi cuối
V('còn bạn', f => {
  ZR('#f08a5a', '#8a5a4a', 1300);
  ell(540, 470, 330, 330, '#ffd9a0', 0); ctx.save(); ctx.globalAlpha = .6; ell(540, 470, 200, 200, '#fff6e6', 0); ctx.restore();
  box(120, 1180, 840, 50, 16, '#6d4226', 10); for (const x of [190, 890]) limb([[x, 1220], [x, 1330]], '#6d4226', 22);
  TI(330, 1225, .97, { expr: 'smug', arms: 'hold', f });
  ZPH(700, 980, .7, 'street', T('còn bạn')); ZPAUSE(700, 980, .5);
  big('LẦN CUỐI', 540, 330, pop(f, T('còn bạn') - 2), 150, '#fff6e6', -.02);
  big('BẠN DỪNG LẠI?', 540, 500, pop(f, T('lần cuối bạn') - 2), 110, '#ffe45e', .02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); ZSRC(f, T('chuyện xảy ra') - 3, T('bạn thử nghĩ xem'), 'Nguồn: HISTORY.com, Guinness World Records'); }]; });
film(SHOTS, [T('hôm đó có ba mươi lăm') - 3, T('họ đâu có xem') - 3, T('một thứ bạn nhìn') - 3, T('nghe thì xa xôi') - 3, T('một trăm ba mươi mốt') - 3, T('cái hay của những') - 3, T('còn bạn') - 3]);
