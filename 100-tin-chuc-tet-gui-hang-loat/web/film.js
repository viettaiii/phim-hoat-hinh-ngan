const TOTAL = 3458, PHR = [[0, 33, "Điện thoại bạn rung lên."], [52, 79, "Một tin nhắn chúc Tết."], [87, 107, "Bạn mở ra đọc."], [125, 146, "Chúc mừng năm mới,"], [154, 179, "vạn sự như ý,"], [179, 205, "sức khỏe dồi dào."], [222, 242, "Không có tên bạn."], [252, 295, "Không có một chữ nào riêng cho bạn."], [314, 339, "Bạn bấm thả tim."], [347, 366, "Rồi lướt đi."], [384, 413, "Vì sao một lời chúc"], [413, 447, "đẹp như vậy lại nhanh quên?"], [465, 476, "Trước hết,"], [480, 500, "nói cho công bằng:"], [509, 562, "nhắn chúc Tết online không có gì sai."], [581, 641, "Một bài báo của Tuổi Trẻ về chuyện chúc Tết"], [641, 702, "trên mạng cho thấy một số bạn trẻ nghĩ vậy."], [720, 743, "Với người ở xa,"], [752, 767, "bận trực Tết,"], [779, 806, "hay không về được quê,"], [811, 836, "một cuộc gọi video,"], [844, 888, "một lời chúc gửi qua mạng giúp họ"], [888, 932, "vẫn giữ được sợi dây với gia đình."], [950, 975, "Nó tiết kiệm thời gian,"], [984, 1008, "tiết kiệm chi phí,"], [1017, 1062, "nên vẫn là một lựa chọn hợp lý."], [1080, 1142, "Nhưng cũng bài báo đó ghi nhận một băn khoăn."], [1159, 1202, "Có người cảm thấy lời chúc nhận qua"], [1202, 1245, "ứng dụng nhắn tin trôi qua rất nhanh,"], [1257, 1282, "ít đọng lại cảm xúc."], [1300, 1357, "Đó là cảm nhận của từng người được phỏng vấn,"], [1366, 1402, "không phải kết quả khảo sát."], [1419, 1461, "Vậy ta thử nhìn kỹ hơn xem."], [1480, 1515, "Một tin chúc gửi hàng loạt"], [1515, 1550, "thường có chung một nội dung."], [1567, 1594, "Cùng một câu cho đồng nghiệp,"], [1601, 1619, "cho họ hàng,"], [1627, 1648, "cho bạn học cũ."], [1666, 1692, "Người nhận biết ngay đó"], [1692, 1724, "là tin gửi cho nhiều người."], [1744, 1788, "Cũng giống như một tấm thiệp in sẵn,"], [1797, 1843, "đẹp nhưng không có chữ ký tay."], [1862, 1912, "Mình không có số liệu nào chứng minh điều này,"], [1922, 1954, "đây chỉ là một gợi ý nhỏ."], [1973, 2011, "Nhưng có thể không phải nội"], [2011, 2048, "dung làm tin nhắn xa cách."], [2066, 2100, "Mà là cảm giác rằng nó"], [2100, 2140, "có thể gửi cho bất kỳ ai."], [2158, 2197, "Vậy một lời chúc thế nào thì khác?"], [2216, 2241, "Thử một cách đơn giản."], [2261, 2285, "Gọi đúng tên người nhận."], [2304, 2344, "Thêm một câu chỉ có hai người biết."], [2363, 2375, "Ví dụ,"], [2375, 2403, "nhắc một chuyện năm ngoái"], [2403, 2432, "hai bạn từng làm chung."], [2450, 2502, "Hay hỏi một câu về việc người đó đang làm."], [2520, 2542, "Chỉ vài giây thôi,"], [2551, 2584, "nhưng tin nhắn đã khác hẳn."], [2604, 2621, "Không cần dài."], [2629, 2655, "Không cần văn hoa."], [2674, 2708, "Một câu ngắn có tên riêng,"], [2719, 2771, "nhiều khi nghe ấm hơn mười câu chép sẵn."], [2789, 2816, "Còn nếu bạn có hàng"], [2816, 2848, "chục người cần chúc thì sao?"], [2867, 2915, "Không ai bắt bạn viết riêng cho tất cả."], [2934, 2971, "Bạn có thể chọn vài người"], [2971, 3008, "quan trọng nhất để viết riêng."], [3025, 3045, "Những người còn lại,"], [3054, 3109, "một tin chung vẫn là một lời chúc chân thành."], [3127, 3155, "Quan trọng là bạn chọn"], [3155, 3188, "cách phù hợp với sức mình,"], [3195, 3210, "và đừng áp lực."], [3229, 3262, "Vì Tết là để gần nhau,"], [3272, 3318, "không phải để hoàn thành một danh sách."], [3335, 3386, "Lần cuối cùng bạn nhận được một lời"], [3386, 3443, "chúc Tết khiến bạn nhớ mãi là khi nào?"]];
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
const G = (x, y, s, t, col = '#fff6e6', size = 58) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1000, ctx.measureText(t).width + 70); box(-w / 2, -58, w, 116, 26, col, 9); words(t, 0, 4, size, INK); }); };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCLOUD = (x, y, s, col = '#fff6e6') => at(x, y, s, () => { for (const [dx, dy, r] of [[-130, 20, 80], [-50, -40, 100], [60, -30, 90], [140, 20, 70], [0, 40, 100]]) ell(dx, dy, r, r * .8, col, 9); for (const [dx, dy, r] of [[-130, 20, 80], [-50, -40, 100], [60, -30, 90], [140, 20, 70], [0, 40, 100]]) ell(dx, dy, r - 8, r * .8 - 8, col, 0); });
const ZCLK = (x, y, s, h, m, col = '#fff6e6') => at(x, y, s, () => { ell(0, 0, 170, 170, col, 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(a) * 138, Math.sin(a) * 138], [Math.cos(a) * 154, Math.sin(a) * 154]], INK, i % 3 ? 5 : 9); } const ha = ((h % 12) + m / 60) * TAU / 12 - Math.PI / 2, ma = m / 60 * TAU - Math.PI / 2; limb([[0, 0], [Math.cos(ha) * 85, Math.sin(ha) * 85]], INK, 14); limb([[0, 0], [Math.cos(ma) * 125, Math.sin(ma) * 125]], INK, 9); ell(0, 0, 12, 12, '#e8484c', 4); });
const ZHOUSE = (x, y, s, lit) => at(x, y, s, () => { box(-120, -130, 240, 130, 10, '#f4e3c1', 9); poly([[-150, -125], [0, -250], [150, -125]], '#c2785a', 9); box(-24, -70, 48, 70, 8, '#8a5233', 7); box(50, -100, 50, 50, 6, lit ? '#ffe9a0' : '#6c7ea3', 7); box(-100, -100, 50, 50, 6, lit ? '#ffe9a0' : '#6c7ea3', 7); });
const ZARR = (x1, y1, x2, y2, col = '#e8484c', w = 22) => { limb([[x1, y1], [x2, y2]], col, w); const a = Math.atan2(y2 - y1, x2 - x1), L = 70; poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const ZRING = (x, y, r, pct, col, lw = 40) => { ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); if (pct > 0) { ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * pct); ctx.stroke(); } ctx.restore(); };
const ZCROSS = (x, y, s, r = 120) => { if (s > 0) at(x, y, s, () => { limb([[-r, -r], [r, r]], '#e8484c', r * .3); limb([[r, -r], [-r, r]], '#e8484c', r * .3); }); };
const ZTICK = (x, y, s) => { if (s > 0) at(x, y, s, () => { ell(0, 0, 70, 70, '#c9f0c0', 9); limb([[-30, 2], [-8, 26], [34, -24]], '#2c8a50', 16); }); };

// ---------- đồ nghề riêng (tiền tố Z) ----------
const ZSRC2 = (f, a, b, t) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 40px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(t).width; ctx.fillStyle = 'rgba(30,20,60,.65)'; ctx.beginPath(); ctx.roundRect(28, 100, w + 28, 58, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(t, 42, 130); ctx.restore(); } };
const ZSKN = '#f6c9a0';
const ZHEAD = (x, y, s, col = INK, hl = 0) => at(x, y, s, () => {
  if (hl) { ctx.globalAlpha = .55; ell(0, 0, 78, 82, '#ffe45e', 0); ctx.globalAlpha = 1; }
  ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, ZSKN, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4);
});
const ZPH = (x, y, s, rot, title, fn) => at(x, y, s, () => {
  box(-150, -270, 300, 540, 44, '#2f2430', 9); box(-128, -228, 256, 450, 18, '#fffaf0', 0); box(-128, -228, 256, 60, 18, '#e8484c', 0); box(-128, -200, 256, 32, 0, '#e8484c', 0);
  words(title, 0, -198, 30, '#fff6e6'); fn();
}, rot);
const ZBUB = (x, y, w, h, col = '#e9e2f0') => box(x - w / 2, y - h / 2, w, h, 22, col, 5);
const ZTXT = (f, anchor, t, x, y, size, col = INK, dly = 0) => { const k = pop(f, T(anchor) - 2 + dly); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); words(t, x, y, size, col); ctx.restore(); } };
const ZHEART = (x, y, s, col = '#e8484c') => big('♥', x, y, s, 140, col);
const ZNEWS = (x, y, s, rot = 0) => at(x, y, s, () => {
  box(-230, -290, 460, 580, 16, '#f3ecd8', 10); box(-200, -262, 400, 84, 8, INK, 0); words('BÀI BÁO', 0, -220, 62, '#fff6e6'); box(-200, -150, 190, 150, 8, '#b8c4d0', 6);
  for (let i = 0; i < 4; i++) limb([[20, -130 + i * 36], [200, -130 + i * 36]], '#8a8494', 10);
  for (let i = 0; i < 5; i++) limb([[-200, 40 + i * 44], [200 - (i % 2) * 70, 40 + i * 44]], '#8a8494', 10);
}, rot);
const ZCARD = (x, y, s, o = {}) => at(x, y, s, () => {
  box(-200, -280, 400, 560, 22, '#fff6e6', 12); box(-176, -256, 352, 512, 14, null, 6); ctx.save(); ctx.strokeStyle = '#c23b3f'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-176, -256, 352, 512, 14); ctx.stroke(); ctx.restore();
  words('CHÚC MỪNG', 0, -180, 50, '#c23b3f'); words('NĂM MỚI', 0, -120, 50, '#c23b3f'); ell(0, -10, 60, 60, '#ffd24a', 8); words('♥', 0, -8, 70, '#e8484c');
  limb([[-120, 150], [120, 150]], '#8a8494', 8);
  if (o.sign) { ctx.save(); ctx.strokeStyle = '#2b4f9c'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-110, 140); ctx.bezierCurveTo(-80, 80, -40, 190, -10, 120); ctx.bezierCurveTo(10, 80, 40, 180, 110, 110); ctx.stroke(); ctx.restore(); }
}, o.rot || 0);
const ZSEESAW = (x, y, tilt, lf, rf) => at(x, y, 1, () => {
  poly([[-70, 200], [0, 0], [70, 200]], '#8a5233', 8);
  at(0, 0, 1, () => { limb([[-380, 0], [380, 0]], '#c9955a', 26); at(-260, -10, 1, lf, -tilt); at(260, -10, 1, rf, -tilt); }, tilt);
});
const ZCROWD = (f, n, cx, cy, s, gap, cols, hl = [], dim = 0) => { for (let i = 0; i < n; i++) { const px = cx + ((i % cols) - (cols - 1) / 2) * gap, py = cy + Math.floor(i / cols) * gap; ZHEAD(px, py + Math.sin(f * .09 + i) * 4, s, ['#2f2430', '#7a4a2a', '#a8663c', '#5a3a22'][i % 4], hl.includes(i)); } };
const ZBUBBLE_FLY = (f, i, y, w, col) => { const x = ((f * 16 + i * 330) % 1700) - 300; at(x, y, 1, () => { ZBUB(0, 0, w, 110, col); words('Chúc mừng năm mới', 0, 2, 36, INK); limb([[-w / 2 - 20, -20], [-w / 2 - 150, -20]], 'rgba(255,255,255,.6)', 10); limb([[-w / 2 - 10, 25], [-w / 2 - 110, 25]], 'rgba(255,255,255,.5)', 8); }); };

// ---------- cảnh ----------
// 1. móc
V(null, f => {
  ZROOM('#c23b3f', '#e8b86a', 1300);
  for (const x of [120, 960]) { limb([[x, -20], [x, 90]], '#8a5233', 8); ell(x, 150, 50, 62, '#e8484c', 9); box(x - 26, 90, 52, 20, 6, '#ffd24a', 6); limb([[x, 212], [x, 250 + Math.sin(f * .2 + x) * 8]], '#ffd24a', 8); }
  const sh = f < 70 ? Math.sin(f * 1.9) * .09 * (1 - f / 70) : 0;
  ZPH(560, 1010, 1.25 + .015 * Math.sin(f * .2), sh, 'Tin nhắn', () => { ZBUB(0, -80, 224, 190, '#e9e2f0'); words('Chúc mừng', 0, -130, 36, INK); words('năm mới!', 0, -92, 36, INK); for (let i = 0; i < 2; i++) limb([[-86, -52 + i * 28], [86 - i * 50, -52 + i * 28]], '#b8b0c0', 9); ZBUB(0, 120, 224, 70, '#e9e2f0'); limb([[-86, 120], [86, 120]], '#b8b0c0', 9); });
  at(800, 690, pop(f, 8), () => { ell(0, 0, 50, 50, '#e8484c', 8); words('!', 0, 3, 70, '#fff6e6'); });
  TI(170, 1330, .7, { expr: 'shock', arms: 'hold', f });
  big('TIN CHÚC TẾT', 540, 335, pop(f, -8), 118, '#fff6e6', -.03); big('KHÔNG CÓ TÊN?', 540, 520, pop(f, -4), 104, '#ffe45e', .02);
});
// 2. tin nhắn chúc Tết
V('Một tin nhắn chúc Tết', f => {
  sunburst(f, '#6fb0d8', '#82c0e4'); const a = T('Một tin nhắn chúc Tết');
  ZPH(540, 880, 1.6 * pop(f, a - 2), 0, 'Tin nhắn', () => {
    ZBUB(0, -20, 232, 270, '#e9e2f0'); ZTXT(f, 'Chúc mừng năm mới', 'Chúc mừng', 0, -110, 34); ZTXT(f, 'Chúc mừng năm mới', 'năm mới,', 0, -70, 34);
    ZTXT(f, 'vạn sự như ý', 'vạn sự như ý,', 0, -28, 32); ZTXT(f, 'sức khỏe dồi dào', 'sức khỏe', 0, 12, 34); ZTXT(f, 'sức khỏe dồi dào', 'dồi dào.', 0, 52, 34);
    const k = pop(f, T('Bạn mở ra đọc') - 2); if (k > 0) words('Đã xem', 80, 130, 24 * Math.min(1, k), '#7a7488');
  });
  G(540, 330, K(f, 'Một tin nhắn chúc Tết'), 'TIN CHÚC TẾT', '#fff6e6', 68);
});
// 3. không có tên
V('Không có tên bạn', f => {
  ZROOM('#4a6aa8', '#33507f', 1500); const a = T('Không có tên bạn'), s = pop(f, a - 2);
  at(540, 880, s, () => {
    box(-380, -340, 760, 680, 30, '#fff6e6', 12);
    ctx.save(); ctx.setLineDash([22, 14]); ctx.strokeStyle = '#8a8494'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-300, -290, 600, 110, 20); ctx.stroke(); ctx.restore();
    words('TÊN BẠN?', 0, -232, 70, '#9a90ab');
    for (let i = 0; i < 4; i++) limb([[-300, -100 + i * 80], [300 - (i % 2) * 120, -100 + i * 80]], '#c9c2d4', 14);
  });
  ZCROSS(540, 650, K(f, 'Không có tên bạn', 2), 100);
  const k = K(f, 'chữ nào riêng cho bạn'); if (k > 0) at(540, 1090, k, () => { box(-330, -64, 660, 128, 22, '#e8484c', 10); words('KHÔNG RIÊNG', 0, 6, 86, '#fff6e6'); }, -.05);
  G(540, 330, K(f, 'Không có tên bạn'), 'KHÔNG CÓ TÊN BẠN', '#fff6e6', 66);
});
// 4. thả tim, lướt đi
V('Bạn bấm thả tim', f => {
  sunburst(f, '#f06d85', '#f58aa0'); const a = T('Bạn bấm thả tim'), b = T('Rồi lướt đi'), out = easeOut(prog(f, b + 6, b + 26));
  ZPH(540, 900 - out * 1300, 1.3, 0, 'Tin nhắn', () => { ZBUB(0, -70, 224, 190, '#e9e2f0'); for (let i = 0; i < 4; i++) limb([[-86, -130 + i * 30], [86 - (i % 2) * 40, -130 + i * 30]], '#b8b0c0', 9); });
  const k = K(f, 'Bạn bấm thả tim', 14); if (k > 0) { ZHEART(700, 760 - out * 1300, 1.3 * k); for (let i = 0; i < 4; i++) at(700 + Math.cos(i * 1.6) * 130 * k, 760 - out * 1300 + Math.sin(i * 1.6) * 130 * k, .6, () => star(0, 0, 20, '#ffe45e')); }
  G(540, 330, K(f, 'Bạn bấm thả tim'), 'THẢ TIM RỒI LƯỚT', '#fff6e6', 62);
  if (AF(f, 'Rồi lướt đi')) { const t = pop(f, b - 2); ZARR(540, 1150, 540, 1150 - 160 * t, '#ffe45e', 22); }
});
// 5. vì sao nhanh quên
V('Vì sao một lời chúc', f => {
  sunburst(f, '#7d6bb0', '#8f7fc0'); const a = T('Vì sao một lời chúc');
  TI(540, 1330, 1.0, { expr: 'strain', arms: 'think', f });
  for (let i = 0; i < 4; i++) { const p = prog(f, a + i * 14, a + 120 + i * 14); ctx.save(); ctx.globalAlpha = 1 - p * .8; ZHEART(240 + i * 200, 1000 - p * 400 + Math.sin(f * .12 + i) * 18, .7 * (1 - p * .3), '#f6a0b4'); ctx.restore(); }
  big('VÌ SAO', 540, 345, pop(f, a - 2), 150, '#fff6e6', -.03); big('NHANH QUÊN?', 540, 560, pop(f, a + 4), 138, '#ffe45e', .02);
});
// 6. nói cho công bằng
V('Trước hết', f => {
  sunburst(f, '#4c9a72', '#5aab80'); const a = T('Trước hết');
  ZPH(540, 880, 1.2 * pop(f, a - 2), 0, 'Chúc Tết', () => { ZBUB(0, -60, 224, 160, '#e9e2f0'); words('Chúc Tết', 0, -80, 40, INK); words('online', 0, -34, 40, INK); });
  const k = K(f, 'không có gì sai'); if (k > 0) at(760, 700, k, () => { ell(0, 0, 90, 90, '#c9f0c0', 10); limb([[-40, 4], [-12, 36], [44, -34]], '#2c8a50', 22); });
  G(540, 330, K(f, 'nói cho công bằng'), 'NÓI CHO CÔNG BẰNG', '#fff6e6', 64);
  const m = K(f, 'không có gì sai'); G(540, 1290, m, 'KHÔNG CÓ GÌ SAI', '#c9f0c0', 62);
});
// 7. bài báo
V('Một bài báo của', f => {
  sunburst(f, '#6fb0d8', '#82c0e4'); const a = T('Một bài báo của');
  ZNEWS(540, 800, 1.45 * pop(f, a - 2), -.04);
  const k = T('trên mạng cho thấy'); for (let i = 0; i < 3; i++) { const q = pop(f, k + 14 + i * 6); ZHEAD(250 + i * 290, 1235, 1.1 * q, ['#2f2430', '#7a4a2a', '#5a3a22'][i]); if (q > 0) ZTICK(250 + i * 290, 1120, q * .6); }
  G(540, 330, K(f, 'Một bài báo của'), 'BÀI BÁO CHÚC TẾT MẠNG', '#fff6e6', 58);
});
// 8. người ở xa, gọi video
V('Với người ở xa', f => {
  ZROOM('#2f7f8f', '#1f5f6f', 1500); const a = T('Với người ở xa');
  ZPH(540, 860, 1.25 * pop(f, a - 2), 0, 'Gọi video', () => { ZHEAD(0, -30, 1.7, '#2f2430'); at(0, 125, 1, () => { box(-60, -24, 120, 48, 24, '#e8484c', 6); words('♥', 0, 2, 34, '#fff6e6'); }); });
  const t = AF(f, 'một cuộc gọi video') ? 'GỌI VIDEO' : AF(f, 'hay không về được quê') ? 'KHÔNG VỀ ĐƯỢC QUÊ' : AF(f, 'bận trực Tết') ? 'BẬN TRỰC TẾT' : 'NGƯỜI Ở XA';
  G(540, 330, AF(f, 'bận trực Tết') ? pop(f, T(t === 'GỌI VIDEO' ? 'một cuộc gọi video' : t === 'KHÔNG VỀ ĐƯỢC QUÊ' ? 'hay không về được quê' : 'bận trực Tết') - 2) : K(f, 'Với người ở xa'), t, '#fff6e6', 66);
  if (AF(f, 'hay không về được quê')) ZHOUSE(160, 1200, .7, true);
});
// 9. sợi dây gia đình
V('vẫn giữ được sợi dây', f => {
  sunburst(f, '#f6b04a', '#f9c66a'); const a = T('vẫn giữ được sợi dây');
  ZHOUSE(180, 1150, .9 * pop(f, a - 2), true); ZHOUSE(900, 1150, .9 * pop(f, a + 2), true);
  ctx.save(); ctx.strokeStyle = '#e8484c'; ctx.lineWidth = 12; ctx.beginPath(); for (let x = 260; x <= 820; x += 10) { const y = 900 + Math.sin(x * .03 + f * .15) * 24; x === 260 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
  const p = ((f - a) % 60) / 60; ZHEART(260 + 560 * Math.max(0, p), 880 + Math.sin(p * 9) * 20, .9);
  G(540, 330, K(f, 'vẫn giữ được sợi dây'), 'SỢI DÂY GIA ĐÌNH', '#fff6e6', 66);
});
// 10. tiết kiệm
V('Nó tiết kiệm thời gian', f => {
  sunburst(f, '#4c9a72', '#5aab80'); const a = T('Nó tiết kiệm thời gian');
  ZCLK(290, 860, .85 * pop(f, a - 2), 3, 30); for (let i = 0; i < 4; i++) coin(790, 960 - i * 40, 1.6 * pop(f, T('tiết kiệm chi phí') - 2 + i * 3));
  G(290, 1150, K(f, 'Nó tiết kiệm thời gian'), 'THỜI GIAN', '#fff6e6', 54); G(790, 1150, K(f, 'tiết kiệm chi phí'), 'CHI PHÍ', '#fff6e6', 54);
  const k = K(f, 'nên vẫn là một lựa chọn'); if (k > 0) { ZTICK(540, 560, k * 1.3); G(540, 330, k, 'LỰA CHỌN HỢP LÝ', '#c9f0c0', 66); } else G(540, 330, K(f, 'Nó tiết kiệm thời gian'), 'TIẾT KIỆM', '#fff6e6', 66);
});
// 11. băn khoăn
V('Nhưng cũng bài báo đó', f => {
  sunburst(f, '#7d6bb0', '#8f7fc0'); const a = T('Nhưng cũng bài báo đó');
  ZNEWS(540, 830, 1.1 * pop(f, a - 2), .05); big('?', 800, 560, pop(f, T('một băn khoăn') - 2), 240, '#ffe45e', .1);
  TI(300, 1330, .65, { expr: 'strain', arms: 'think', f });
  G(540, 330, K(f, 'Nhưng cũng bài báo đó'), 'NHƯNG CÓ BĂN KHOĂN', '#fff6e6', 62);
});
// 12. trôi nhanh
V('Có người cảm thấy', f => {
  sunburst(f, '#e8484c', '#f06a6e'); const a = T('Có người cảm thấy'), gone = AF(f, 'ít đọng lại');
  ctx.save(); ctx.globalAlpha = gone ? .35 : 1; for (let i = 0; i < 5; i++) ZBUBBLE_FLY(f - a, i, 560 + (i % 4) * 160, 520, i % 2 ? '#fff6e6' : '#ffe9a0'); ctx.restore();
  if (gone) at(540, 1100, pop(f, T('ít đọng lại') - 2), () => { ZHEART(0, 0, 1.2, '#f6c4cc'); big('?', 0, -10, 1, 120, '#fff6e6', 0); });
  G(540, 330, K(f, 'Có người cảm thấy'), gone ? 'ÍT ĐỌNG LẠI' : 'TRÔI RẤT NHANH', '#fff6e6', 70);
});
// 13. cảm nhận, không phải khảo sát
V('Đó là cảm nhận', f => {
  ZROOM('#4a6aa8', '#33507f', 1500); const a = T('Đó là cảm nhận');
  at(300, 880, pop(f, a - 2), () => { box(-230, -300, 460, 600, 28, '#fff6e6', 12); ZHEAD(0, -90, 2.2, '#2f2430'); words('CẢM NHẬN', 0, 150, 60, INK); });
  const k = pop(f, T('không phải kết quả') - 2); at(780, 880, k, () => { box(-230, -300, 460, 600, 28, '#fff6e6', 12); for (let i = 0; i < 4; i++) { const h = 80 + (i * 61 % 150); box(-150 + i * 80, 100 - h, 54, h, 8, '#c9c2d4', 6); } words('KHẢO SÁT', 0, 190, 54, INK); });
  ZCROSS(780, 800, K(f, 'không phải kết quả', 6), 120);
  G(540, 330, K(f, 'Đó là cảm nhận'), 'CẢM NHẬN, KHÔNG KHẢO SÁT', '#fff6e6', 52);
});
// 14. nhìn kỹ hơn
V('Vậy ta thử nhìn kỹ', f => {
  sunburst(f, '#7d6bb0', '#8f7fc0'); const a = T('Vậy ta thử nhìn kỹ'), s = pop(f, a - 2);
  ZPH(480, 900, 1.1 * s, 0, 'Tin nhắn', () => { ZBUB(0, -60, 224, 190, '#e9e2f0'); for (let i = 0; i < 4; i++) limb([[-86, -120 + i * 30], [86 - (i % 2) * 40, -120 + i * 30]], '#b8b0c0', 9); });
  at(640, 780, s, () => { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.fill(); ctx.restore(); ell(0, 0, 150, 150, null, 22); ell(0, 0, 150, 150, null, 10); limb([[106, 106], [250, 250]], '#6d4226', 36); }, Math.sin(f * .06) * .08);
  G(540, 330, K(f, 'Vậy ta thử nhìn kỹ'), 'NHÌN KỸ HƠN', '#fff6e6', 72);
});
// 15. một tin gửi nhiều phone
V('Một tin chúc gửi hàng loạt', f => {
  ZROOM('#2f7f8f', '#1f5f6f', 1500); const a = T('Một tin chúc gửi hàng loạt');
  for (let i = 0; i < 9; i++) { const px = 240 + (i % 3) * 300, py = 640 + Math.floor(i / 3) * 290; ZPH(px, py, .42 * pop(f, a - 2 + i * 4), 0, '', () => { ZBUB(0, -60, 224, 190, '#ffe9a0'); words('Chúc mừng', 0, -90, 34, INK); words('năm mới!', 0, -50, 34, INK); }); }
  G(540, 330, K(f, 'Một tin chúc gửi hàng loạt'), 'CÙNG MỘT TIN', '#fff6e6', 72);
});
// 16. đồng nghiệp, họ hàng, bạn cũ
V('Cùng một câu cho đồng nghiệp', f => {
  sunburst(f, '#f6b04a', '#f9c66a'); const a = T('Cùng một câu cho đồng nghiệp');
  const L = [['ĐỒNG NGHIỆP', 'Cùng một câu cho đồng nghiệp', 1150], ['HỌ HÀNG', 'cho họ hàng', 1250], ['BẠN CŨ', 'cho bạn học cũ', 1150]];
  L.forEach(([t, an, ty], i) => { const x = 190 + i * 350, q = pop(f, T(an) - 2); ZHEAD(x, 960, 1.4 * q, ['#2f2430', '#7a4a2a', '#5a3a22'][i]); at(x, 720, q, () => { ZBUB(0, 0, 320, 120, '#fff6e6'); words('Chúc mừng năm mới', 0, 4, 32, INK); }); G(x, ty, q, t, '#fff6e6', 50); });
  G(540, 330, K(f, 'Cùng một câu cho đồng nghiệp'), 'CÙNG MỘT CÂU', '#fff6e6', 72);
});
// 17. biết ngay
V('Người nhận biết ngay', f => {
  sunburst(f, '#e8484c', '#f06a6e'); const a = T('Người nhận biết ngay');
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  const k = K(f, 'là tin gửi cho nhiều'); at(540, 640, Math.max(pop(f, a - 2) * .6, k), () => { box(-380, -90, 760, 180, 26, '#fff6e6', 12); words('TIN GỬI CHUNG', 0, 6, 100, '#c23b3f'); }, -.04);
  G(540, 330, K(f, 'Người nhận biết ngay'), 'BIẾT NGAY', '#fff6e6', 80);
});
// 18. thiệp in sẵn / chữ ký tay
V('Cũng giống như một tấm thiệp', f => {
  ZROOM('#c23b3f', '#e8b86a', 1500); const a = T('Cũng giống như một tấm thiệp');
  ZCARD(300, 860, .95 * pop(f, a - 2), {}); const b = T('đẹp nhưng không có chữ ký');
  ZCROSS(300, 1000, K(f, 'đẹp nhưng không có chữ ký', 8), 70);
  ZCARD(780, 860, .95 * pop(f, b + 4), { sign: true, rot: .04 }); const t = K(f, 'chữ ký tay', 8); if (t > 0) ZTICK(900, 560, t * .9);
  G(300, 1200, K(f, 'Cũng giống như một tấm thiệp'), 'IN SẴN', '#fff6e6', 54); G(780, 1200, pop(f, b + 6), 'CHỮ KÝ TAY', '#fff6e6', 54);
  G(540, 330, K(f, 'Cũng giống như một tấm thiệp'), 'THIỆP IN SẴN', '#fff6e6', 66);
});
// 19. chưa có số liệu
V('Mình không có số liệu', f => {
  sunburst(f, '#7d6bb0', '#8f7fc0'); const a = T('Mình không có số liệu'), hint = AF(f, 'đây chỉ là một gợi ý');
  TI(540, 1330, 1.0, { expr: hint ? 'wink' : 'flat', arms: 'shrug', f });
  if (!hint) { big('CHƯA CÓ', 540, 420, pop(f, a - 2), 170, '#fff6e6', -.03); big('SỐ LIỆU', 540, 640, pop(f, a + 4), 170, '#ffe45e', .02); }
  else { big('CHỈ LÀ', 540, 420, pop(f, T('đây chỉ là một gợi ý') - 2), 170, '#fff6e6', -.03); big('GỢI Ý NHỎ', 540, 640, pop(f, T('đây chỉ là một gợi ý') + 4), 150, '#ffe45e', .02); for (let i = 0; i < 3; i++) at(200 + i * 340, 860 + Math.sin(f * .12 + i) * 12, 1, () => words('💡', 0, 0, 100)); }
});
// 20. không phải nội dung mà là cảm giác
V('Nhưng có thể không phải nội', f => {
  ZROOM('#4a6aa8', '#33507f', 1500); const a = T('Nhưng có thể không phải nội'), b = T('Mà là cảm giác'), s = pop(f, a - 2);
  at(540, 760, s, () => { ZBUB(0, 0, 640, 300, '#e9e2f0'); words('Chúc mừng năm mới,', 0, -50, 54, INK); words('vạn sự như ý!', 0, 30, 54, INK); });
  if (!AF(f, 'Mà là cảm giác')) { ZCROSS(540, 760, K(f, 'dung làm tin nhắn xa cách', 4), 150); G(540, 330, K(f, 'Nhưng có thể không phải nội'), 'KHÔNG PHẢI NỘI DUNG', '#fff6e6', 62); }
  else { for (let i = 0; i < 3; i++) { const q = pop(f, b + 6 + i * 5); limb([[540, 930], [200 + i * 340, 1120]], '#ffe45e', 10); ZHEAD(200 + i * 340, 1210, 1.2 * q, ['#2f2430', '#7a4a2a', '#5a3a22'][i]); } G(540, 330, K(f, 'Mà là cảm giác'), 'GỬI AI CŨNG ĐƯỢC', '#ffe45e', 66); }
});
// 21. thế nào thì khác
V('Vậy một lời chúc thế nào', f => {
  sunburst(f, '#4c9a72', '#5aab80'); const a = T('Vậy một lời chúc thế nào');
  TI(540, 1330, 1.0, { expr: 'happy', arms: 'think', f }); big('KHÁC Ở ĐÂU?', 540, 400, pop(f, a - 2), 120, '#fff6e6', -.03);
  for (let i = 0; i < 3; i++) at(240 + i * 300, 760 + Math.sin(f * .1 + i) * 14, pop(f, a + 6 + i * 4), () => words('✨', 0, 0, 120));
});
// 22. gọi đúng tên + câu riêng
V('Gọi đúng tên người nhận', f => {
  sunburst(f, '#f6b04a', '#f9c66a'); const a = T('Gọi đúng tên người nhận');
  ZPH(540, 880, 1.6 * pop(f, a - 2), 0, 'Na', () => {
    ZBUB(0, -40, 232, 230, '#c9f0c0'); const k = pop(f, a); if (k > 0) { ctx.save(); ctx.globalAlpha = .8; box(-104, -138, 130, 46, 12, '#ffe45e', 0); ctx.restore(); words('Na ơi,', -40, -115, 40, INK); }
    ZTXT(f, 'Thêm một câu chỉ có', 'Nhớ vụ năm ngoái', 0, -60, 28); ZTXT(f, 'Thêm một câu chỉ có', 'không nhỉ?', 0, -26, 28, INK, 6);
  });
  G(540, 330, K(f, 'Gọi đúng tên người nhận'), AF(f, 'Thêm một câu chỉ có') ? 'THÊM CÂU RIÊNG' : 'GỌI ĐÚNG TÊN', '#fff6e6', 70);
});
// 23. chuyện năm ngoái
V('Ví dụ,', f => {
  ZROOM('#c23b3f', '#e8b86a', 1500); const a = T('Ví dụ,');
  at(540, 700, .95 * pop(f, a - 2), () => { box(-290, -230, 580, 460, 24, '#fff6e6', 12); box(-290, -230, 580, 100, 24, '#c23b3f', 12); box(-290, -170, 580, 40, 0, '#c23b3f', 0); words('NĂM NGOÁI', 0, -180, 70, '#fff6e6'); ZHEAD(-110, 20, 1.4, '#2f2430'); ZHEAD(110, 20, 1.4, '#7a4a2a'); ZHEART(0, 130, .7); });
  TI(280, 1330, .72, { expr: 'happy', arms: 'hold', f }); NA(800, 1330, .72, { expr: 'happy', arms: 'hold', f });
  const k = K(f, 'hai bạn từng làm chung'); if (k > 0) { ZHEART(540, 1050, k * 1.1); }
  G(540, 330, K(f, 'Ví dụ,'), 'CHUYỆN NĂM NGOÁI', '#fff6e6', 68);
});
// 24. hỏi một câu
V('Hay hỏi một câu', f => {
  sunburst(f, '#6fb0d8', '#82c0e4'); const a = T('Hay hỏi một câu');
  ZPH(540, 880, 1.5 * pop(f, a - 2), 0, 'Na', () => { ZBUB(0, -40, 232, 200, '#c9f0c0'); words('Dạo này bạn', 0, -70, 32, INK); words('làm gì thế?', 0, -30, 32, INK); });
  big('?', 860, 560, pop(f, a + 6), 240, '#ffe45e', .1);
  G(540, 330, K(f, 'Hay hỏi một câu'), 'HỎI VIỆC CỦA HỌ', '#fff6e6', 66);
});
// 25. vài giây
V('Chỉ vài giây thôi', f => {
  ZROOM('#4c9a72', '#2c7a52', 1500); const a = T('Chỉ vài giây thôi'), b = T('nhưng tin nhắn đã khác hẳn');
  ZRING(540, 700, 150, prog(f, a, a + 70), '#ffe45e', 40); words('VÀI GIÂY', 540, 700, 42, '#fff6e6');
  at(290, 1130, pop(f, a), () => { ZBUB(0, 0, 400, 150, '#c9c2d4'); words('Chúc mừng năm mới', 0, 4, 36, INK); });
  if (AF(f, 'nhưng tin nhắn đã khác hẳn')) { ZARR(500, 1130, 600, 1130, '#ffe45e', 18); at(790, 1130, pop(f, b), () => { ZBUB(0, 0, 400, 150, '#ffe9a0'); words('Na ơi, Tết vui nhé!', 0, 4, 34, INK); ZHEART(150, -60, .6); }); }
  G(540, 330, K(f, 'Chỉ vài giây thôi'), AF(f, 'nhưng tin nhắn đã khác hẳn') ? 'KHÁC HẲN' : 'CHỈ VÀI GIÂY', '#fff6e6', 70);
});
// 26. không dài, không văn hoa
V('Không cần dài', f => {
  sunburst(f, '#f6b04a', '#f9c66a'); const a = T('Không cần dài'), b = T('Không cần văn hoa');
  at(300, 880, pop(f, a - 2), () => { ZBUB(0, 0, 400, 460, '#fff6e6'); for (let i = 0; i < 8; i++) limb([[-150, -180 + i * 50], [150 - (i % 3) * 40, -180 + i * 50]], '#b8b0c0', 12); });
  ZCROSS(300, 880, K(f, 'Không cần dài', 8), 150);
  const k = pop(f, b - 2); at(780, 880, k, () => { ZBUB(0, 0, 400, 460, '#fff6e6'); words('✨ ♥ ✨', 0, -60, 90); words('~ ~ ~', 0, 60, 90, '#c23b3f'); });
  ZCROSS(780, 880, K(f, 'Không cần văn hoa', 8), 150);
  G(300, 1200, K(f, 'Không cần dài'), 'KHÔNG DÀI', '#fff6e6', 54); G(780, 1200, k, 'KHÔNG VĂN HOA', '#fff6e6', 50);
});
// 27. bập bênh
V('Một câu ngắn có tên riêng', f => {
  sunburst(f, '#e8484c', '#f06a6e'); const a = T('Một câu ngắn có tên riêng'), t = -.16 * easeOut(prog(f, T('nhiều khi nghe ấm hơn') - 4, T('nhiều khi nghe ấm hơn') + 30));
  const s = pop(f, a - 2); ZSEESAW(540, 1020, t, () => { at(0, -90, s, () => { ZBUB(0, 0, 330, 130, '#ffe9a0'); words('Na ơi, Tết vui nhé!', 0, 4, 34, INK); ZHEART(150, -60, .6); }); }, () => { for (let i = 0; i < 4; i++) at(0, -20 - i * 60, s, () => { ZBUB(0, 0, 330, 54, '#c9c2d4'); limb([[-110, 0], [110, 0]], '#8a8494', 8); }); });
  G(280, 1300, K(f, 'Một câu ngắn có tên riêng'), 'NGẮN, CÓ TÊN', '#fff6e6', 50); G(800, 1300, K(f, 'mười câu chép sẵn'), 'CHÉP SẴN', '#fff6e6', 50);
  G(540, 330, K(f, 'nhiều khi nghe ấm hơn'), 'ẤM HƠN', '#ffe45e', 80);
});
// 28. hàng chục người
V('Còn nếu bạn có hàng', f => {
  ZROOM('#4a6aa8', '#33507f', 1500); const a = T('Còn nếu bạn có hàng');
  ZCROWD(f, 18, 540, 700, 1.05 * pop(f, a - 2), 150, 6); for (let i = 0; i < 3; i++) at(300 + i * 240, 1080, pop(f, a + 10 + i * 6), () => words('♥', 0, 0, 90, '#e8484c'));
  G(540, 330, K(f, 'Còn nếu bạn có hàng'), 'HÀNG CHỤC NGƯỜI', '#fff6e6', 68);
  const k = K(f, 'chục người cần chúc thì sao', 6); if (k > 0) big('?', 880, 1000, k, 220, '#ffe45e', .1);
});
// 29. không ai bắt
V('Không ai bắt bạn', f => {
  sunburst(f, '#4c9a72', '#5aab80'); const a = T('Không ai bắt bạn');
  TI(540, 1330, .85, { expr: 'happy', arms: 'hips', f });
  big('KHÔNG AI BẮT', 540, 390, pop(f, a - 2), 120, '#fff6e6', -.03); big('VIẾT HẾT', 540, 545, pop(f, a + 4), 150, '#ffe45e', .02);
  at(540, 690, pop(f, T('cho tất cả') - 2), () => { box(-250, -60, 500, 120, 22, '#fff6e6', 10); words('TẤT CẢ', 0, 6, 80, INK); }); ZCROSS(540, 690, K(f, 'cho tất cả', 6), 100);
});
// 30. chọn vài người
V('Bạn có thể chọn vài người', f => {
  sunburst(f, '#f06d85', '#f58aa0'); const a = T('Bạn có thể chọn vài người'), pick = [1, 8, 16];
  ZCROWD(f, 18, 540, 700, 1.05, 150, 6, AF(f, 'quan trọng nhất') ? pick : []);
  if (AF(f, 'quan trọng nhất')) pick.forEach((i, j) => { const px = 540 + ((i % 6) - 2.5) * 150, py = 700 + Math.floor(i / 6) * 150; const q = pop(f, T('quan trọng nhất') - 2 + j * 6); ZHEART(px, py - 100, .7 * q); });
  G(540, 330, K(f, 'Bạn có thể chọn vài người'), AF(f, 'quan trọng nhất') ? 'VIẾT RIÊNG' : 'CHỌN VÀI NGƯỜI', '#fff6e6', 70);
});
// 31. còn lại: tin chung
V('Những người còn lại', f => {
  ZROOM('#2f7f8f', '#1f5f6f', 1500); const a = T('Những người còn lại'), s = pop(f, a - 2);
  ZCROWD(f, 12, 540, 900, .95, 160, 4); at(540, 640, s, () => { ZBUB(0, 0, 720, 150, '#fff6e6'); words('Chúc mừng năm mới!', 0, 4, 54, INK); });
  const k = K(f, 'vẫn là một lời chúc chân thành'); if (k > 0) { ZTICK(940, 540, k); G(540, 1230, k, 'VẪN CHÂN THÀNH', '#c9f0c0', 62); }
  G(540, 330, K(f, 'Những người còn lại'), 'MỘT TIN CHUNG', '#fff6e6', 70);
});
// 32. sức mình
V('Quan trọng là bạn chọn', f => {
  sunburst(f, '#f6b04a', '#f9c66a'); const a = T('Quan trọng là bạn chọn'), p = .6 * easeOut(prog(f, a, a + 40));
  at(540, 560, pop(f, a - 2), () => { box(-360, -70, 720, 140, 70, '#fff6e6', 12); box(-346, -56, 692 * p, 112, 56, '#4c9a72', 0); words('SỨC MÌNH', 0, 6, 70, INK); });
  TI(540, 1330, .7, { expr: 'happy', arms: 'thumb', f });
  const k = K(f, 'và đừng áp lực'); if (k > 0) { at(540, 760, k, () => { box(-260, -60, 520, 120, 22, '#fff6e6', 10); words('ÁP LỰC', 0, 6, 80, INK); }); ZCROSS(540, 760, k, 100); }
  G(540, 330, K(f, 'Quan trọng là bạn chọn'), 'VỪA SỨC MÌNH', '#fff6e6', 70);
});
// 33. Tết là để gần nhau
V('Vì Tết là để gần nhau', f => {
  ZROOM('#c23b3f', '#e8b86a', 1300); const a = T('Vì Tết là để gần nhau');
  TI(330, 1330, .9, { expr: 'happy', arms: 'hold', f }); NA(750, 1330, .9, { expr: 'happy', arms: 'hold', f });
  for (let i = 0; i < 3; i++) { const p = ((f - a + i * 24) % 72) / 72; if (f > a) ZHEART(540 + (i - 1) * 60, 1000 - p * 300, .7, '#f6a0b4'); }
  const k = K(f, 'không phải để hoàn thành'); at(540, 600, k * .85, () => { box(-250, -190, 500, 380, 18, '#fff6e6', 12); for (let i = 0; i < 4; i++) { box(-190, -140 + i * 82, 44, 44, 8, '#e9e2f0', 6); limb([[-120, -118 + i * 82], [180, -118 + i * 82]], '#8a8494', 10); } });
  if (k > 0) ZCROSS(540, 600, k, 130);
  G(540, 330, K(f, 'Vì Tết là để gần nhau'), 'TẾT LÀ ĐỂ GẦN NHAU', '#fff6e6', 62);
});
// 34. kết
V('Lần cuối cùng bạn nhận', f => {
  ZROOM('#c23b3f', '#e8b86a', 1300); const a = T('Lần cuối cùng bạn nhận');
  ZPH(780, 980, 1.0 * pop(f, a - 2), 0, 'Tin nhắn', () => { ZBUB(0, -40, 224, 230, '#ffe9a0'); ZHEART(0, -50, 1.1); big('?', 0, 60, 1, 90, INK, 0); });
  TI(300, 1330, 1.0, { expr: 'strain', arms: 'think', f });
  big('LẦN CUỐI', 540, 380, pop(f, a - 2), 150, '#fff6e6', -.03); big('NHỚ MÃI?', 540, 590, pop(f, a + 4), 160, '#ffe45e', .02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); ZSRC2(f, T('Một bài báo của') - 3, T('Vậy ta thử nhìn kỹ') - 3, 'Nguồn: Tuổi Trẻ 01/2026'); }]; });
film(SHOTS, [T('Trước hết') - 3, T('Vậy ta thử nhìn kỹ') - 3, T('Cũng giống như một tấm thiệp') - 3, T('Vậy một lời chúc thế nào') - 3, T('Còn nếu bạn có hàng') - 3, T('Lần cuối cùng bạn nhận') - 3]);
