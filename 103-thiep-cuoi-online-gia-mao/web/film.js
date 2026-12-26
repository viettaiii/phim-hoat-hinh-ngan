const TOTAL = 3063, PHR = [[0, 42, "Có người vừa mời bạn đi ăn cưới."], [52, 102, "Vấn đề là người đó không biết mình đã mời."], [121, 151, "Nghe vô lý đúng không?"], [159, 191, "Nhưng đây là chuyện có thật."], [208, 250, "Theo cảnh báo của Công an xã Đức Hợp,"], [260, 287, "đăng trên Cổng thông tin"], [287, 319, "Công an tỉnh Hưng Yên ngày"], [319, 351, "mười bảy tháng mười năm hai"], [351, 384, "nghìn không trăm hai mươi sáu,"], [395, 448, "có kiểu lừa gắn với thiệp cưới online."], [467, 519, "Bạn nhận được một tin nhắn từ người quen."], [536, 570, "Kèm theo là thiệp mời cưới,"], [580, 605, "thường là một đường link."], [624, 653, "Bạn thấy đúng tên bạn bè,"], [657, 675, "đúng ảnh đại diện,"], [680, 717, "thậm chí đúng giọng nói chuyện."], [735, 753, "Bạn tin ngay,"], [763, 814, "vì người gửi là người bạn đã biết từ lâu."], [832, 859, "Nhưng người gửi đó có"], [859, 892, "thể đang không cầm điện thoại."], [913, 947, "Có khả năng kẻ xấu đã"], [947, 981, "chiếm quyền tài khoản của họ,"], [991, 1051, "hoặc tạo hẳn một tài khoản giả mạo người đó."], [1069, 1117, "Rồi chúng dùng tài khoản ấy để nhắn"], [1117, 1164, "cho những người trong danh sách bạn bè."], [1183, 1214, "Vì sao cách này hiệu quả?"], [1232, 1277, "Vì chúng ta không đề phòng người quen."], [1294, 1326, "Ai cũng cảnh giác với số lạ."], [1335, 1365, "Nhưng một tin từ bạn thân,"], [1373, 1420, "mà lại là chuyện vui như đám cưới,"], [1432, 1476, "thì tay bấm trước khi đầu kịp nghĩ."], [1495, 1546, "Thiệp mời cưới vốn hay gửi qua tin nhắn,"], [1554, 1587, "nên một đường link trong đó"], [1587, 1620, "dễ trông như chuyện bình thường."], [1638, 1661, "Vậy bạn làm gì?"], [1680, 1700, "Cách đơn giản nhất:"], [1710, 1738, "gọi điện cho người gửi."], [1755, 1769, "Không nhắn lại,"], [1780, 1815, "vì nếu tài khoản bị chiếm thì"], [1815, 1854, "người trả lời có thể là kẻ xấu."], [1873, 1926, "Gọi bằng số điện thoại bạn đã lưu từ trước,"], [1938, 1956, "hỏi một câu:"], [1961, 2005, "có phải bạn vừa gửi thiệp cho mình không?"], [2024, 2050, "Nếu người đó ngạc nhiên,"], [2056, 2085, "thì đừng bấm vào đường link."], [2102, 2125, "Nếu lỡ bấm rồi,"], [2131, 2180, "đừng nhập mật khẩu hay mã xác thực nào."], [2197, 2221, "Và nếu bạn đã nhập,"], [2233, 2263, "hãy đổi mật khẩu ngay,"], [2274, 2318, "rồi báo cho người quen biết là tài"], [2318, 2367, "khoản của họ có thể đang bị lợi dụng."], [2385, 2429, "Còn nếu bạn thật sự sắp cưới,"], [2429, 2460, "có một việc nên làm."], [2478, 2501, "Nhắn thiệp online kèm"], [2501, 2530, "thêm một câu bình thường,"], [2539, 2585, "đúng kiểu hai người hay nói với nhau."], [2604, 2630, "Hoặc gọi điện báo trước:"], [2638, 2659, "lát mình gửi thiệp,"], [2666, 2689, "bạn nhớ nhận nhé."], [2708, 2728, "Một cuộc gọi ngắn,"], [2735, 2780, "đổi lại cả hai bên đều yên tâm."], [2796, 2827, "Một tấm thiệp cưới thật"], [2827, 2865, "thì nên làm người ta vui,"], [2874, 2922, "chứ không nên làm người ta mất tài khoản."], [2940, 2986, "Bạn có dám gọi lại hỏi người gửi,"], [2999, 3047, "trước khi bấm vào thiệp cưới của họ không?"]];
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
// ---------- đồ nghề (tiền tố Z) ----------
const ZSKN = '#f6c9a0';
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '800 54px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(20,12,45,.92)'; ctx.beginPath(); ctx.roundRect(24, 70, w + 40, l2 ? 150 : 84, 18); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 111 : 112); if (l2) ctx.fillText(l2, 44, 178); ctx.restore(); } };
const ZCHAP = (f, a, b, t, col) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '900 50px Arial'; const w = ctx.measureText(t).width + 80; const k = back(prog(f, a, a + 10)); ctx.translate(540, 262); ctx.scale(k, k); box(-w / 2, -42, w, 84, 42, col, 8); words(t, 0, 4, 50, '#fff6e6'); ctx.restore(); } };
const ZBG = (f, a, b, dots = 'rgba(255,255,255,.09)') => {
  const g = ctx.createLinearGradient(0, -100, 0, 2000); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  for (let i = 0; i < 6; i++) { const x = ((i * 260 + f * (.8 + i % 3 * .35)) % 1500) - 250; poly([[x, -300], [x + 90, -300], [x - 260, 2300], [x - 350, 2300]], dots, 0); }
  for (let i = 0; i < 8; i++) { const y = 1950 - ((f * (1.2 + i % 3 * .5) + i * 260) % 2100); ell(((i * 173) % 1000) + 40, y, 14 + i % 3 * 8, 14 + i % 3 * 8, dots, 0); }
};
const ZHEART = (x, y, s, col = '#e8484c', rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 42); ctx.bezierCurveTo(-96, -18, -52, -86, 0, -36); ctx.bezierCurveTo(52, -86, 96, -18, 0, 42); ctx.closePath(); paint(col, 7); }, rot);
const ZRINGS = (x, y, s) => at(x, y, s, () => { for (const dx of [-28, 28]) { ctx.beginPath(); ctx.arc(dx, 0, 42, 0, TAU); ctx.lineWidth = 28; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 15; ctx.strokeStyle = '#ffd24a'; ctx.stroke(); } });
const ZCARD = (x, y, s, rot = 0, tone = '#fff6e6') => at(x, y, s, () => { box(-125, -165, 250, 330, 16, tone, 9); box(-105, -145, 210, 290, 10, '#ffe3e6', 5); ZHEART(0, -68, 1, '#e8484c'); ZRINGS(0, 52, .8); limb([[-62, 118], [62, 118]], '#cfa8b0', 10); }, rot);
const ZAVA = (x, y, s, col = '#9fd0f5', q = false) => at(x, y, s, () => {
  ell(0, 0, 60, 60, col, 0); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.clip();
  if (q) words('?', 0, 6, 90, '#fff6e6'); else { ell(0, -10, 24, 24, ZSKN, 0); ell(0, 56, 46, 38, ZSKN, 0); }
  ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); paint(null, 7);
});
const ZBUB = (x, y, w, h, col, t, size = 40, tc = INK) => { box(x - w / 2, y - h / 2, w, h, Math.min(34, h / 2), col, 6); if (t) words(t, x, y + 3, size, tc); };
const ZPH = (x, y, s, fn, o = {}) => at(x, y, s, () => {
  box(-170, -330, 340, 660, 52, o.col || '#2f2430', 10); box(-148, -300, 296, 600, 26, o.scr || '#f6f1e8', 0);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-148, -300, 296, 600, 26); ctx.clip(); if (fn) fn(); ctx.restore(); box(-38, -322, 76, 12, 6, '#554a5c', 0);
}, o.rot || 0);
const ZHDR = (name, col = '#7d6bb0', av = '#9fd0f5', q = false) => { box(-148, -300, 296, 96, 0, col, 0); ZAVA(-104, -252, .5, av, q); words(name, 36, -250, 27, '#fff6e6'); };
const ZLINK = (x, y, w, hl = 0, t = 'link-thiep-moi', size = 36) => { box(x - w / 2, y - 36, w, 72, 36, hl ? '#ffe0e0' : '#e6f0ff', hl ? 8 : 5); words(t, x, y - 3, size, '#2f5fd0'); limb([[x - w / 2 + 40, y + 27], [x + w / 2 - 40, y + 27]], '#2f5fd0', 4); };
const ZSIL = (x, y, s, f = 0, o = {}) => at(x, y, s, () => {
  const b = Math.sin(f * .1) * 5;
  box(-120, -230 + b, 240, 240, 90, '#15101f', 8); ell(0, -280 + b, 80, 84, '#15101f', 8); poly([[-70, -330 + b], [0, -420 + b], [70, -330 + b]], '#15101f', 8);
  ell(-28, -282 + b, 15, 9, '#ffe45e', 0); ell(28, -282 + b, 15, 9, '#ffe45e', 0);
  if (o.phone) ZPH(150, -110 + b, .33, () => { box(-148, -300, 296, 600, 0, '#8fd0f5', 0); }, { rot: -.2 });
});
const ZSTOP = (x, y, s, t = '✖') => at(x, y, s, () => { ell(0, 0, 100, 100, '#e8484c', 10); words(t, 0, 6, 130, '#fff6e6'); });
const ZCALL = (x, y, s, f = 0, ring = false) => at(x, y, s, () => {
  if (ring) for (let i = 0; i < 3; i++) { const q = ((f + i * 12) % 36) / 36; ctx.globalAlpha = 1 - q; ell(0, 0, 90 + q * 90, 90 + q * 90, null, 8); ctx.globalAlpha = 1; }
  ell(0, 0, 90, 90, '#3cb26a', 10);
  limb([[-34, -36], [-40, -10], [-4, 34], [28, 40]], '#fff6e6', 30);
});
const ZSHIELD = (x, y, s, col = '#4a86d8', ok = true) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(70, -120, 120, -120, 130, -110); ctx.bezierCurveTo(130, 40, 70, 120, 0, 160); ctx.bezierCurveTo(-70, 120, -130, 40, -130, -110); ctx.bezierCurveTo(-120, -120, -70, -120, 0, -150); ctx.closePath(); paint(col, 11); if (ok) limb([[-50, 0], [-12, 40], [56, -40]], '#fff6e6', 26); });
const ZFINGER = (x, y, s, rot = 0) => at(x, y, s, () => { box(-34, -20, 68, 220, 34, ZSKN, 8); box(-62, 120, 124, 120, 40, ZSKN, 8); }, rot);
const ZTICK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 40, 40, '#3cb26a', 7); limb([[-16, 2], [-4, 16], [18, -14]], '#fff6e6', 11); });
const ZHDRTXT = (t, y, f, a, col = '#fff6e6', size = 110) => big(t, 540, y, pop(f, a), size, col);
const ZPOSE = (f, a, fn) => { const s = pop(f, a); if (s > 0) fn(s); };
const ZENV = (x, y, s, rot = 0, col = '#fff6e6') => at(x, y, s, () => { box(-110, -75, 220, 150, 12, col, 8); poly([[-110, -75], [0, 20], [110, -75]], null, 7, true); ZHEART(0, 14, .45, '#e8484c'); }, rot);

const ZARROW = (x1, y1, x2, y2, col = '#e8484c', w = 22) => { limb([[x1, y1], [x2, y2]], col, w); const a = Math.atan2(y2 - y1, x2 - x1), L = 70; poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const ZRING = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 22; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const ZBAR = (x, y, w, h, p, col = '#3cb26a') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };
const ZCLOUD = (x, y, s, col = '#fff6e6') => at(x, y, s, () => { for (const [dx, dy, r] of [[-130, 20, 80], [-50, -40, 100], [60, -30, 90], [140, 20, 70], [0, 40, 100]]) ell(dx, dy, r, r * .8, col, 9); for (const [dx, dy, r] of [[-130, 20, 80], [-50, -40, 100], [60, -30, 90], [140, 20, 70], [0, 40, 100]]) ell(dx, dy, r - 8, r * .8 - 8, col, 0); });
// ---------- cảnh ----------
const BAD = ['#4b3b7a', '#2f2750'], SAFE = ['#9fdcc0', '#5ca88a'], JOY = ['#ffd6dc', '#f5a6b8'];
// 1. móc
V(null, f => {
  ZBG(f, '#f6c47a', '#e08a5a');
  const sh = Math.sin(f * 1.6) * (f < 70 ? 7 : 2);
  ZPH(540 + sh, 980, 1.25, () => { ZHDR('NGƯỜI QUEN'); ZBUB(-40, -130, 200, 70, '#e6dff2', '...', 44); ZBUB(20, -40, 250, 70, '#e6dff2', 'Mời bạn nhé!', 30); const k = pop(f, 6, 14); if (k > 0) ZENV(0, 120 + (1 - k) * 200, 1.1 * k); });
  big('NGƯỜI QUEN', 540, 270, 1, 135, '#fff6e6', -.02);
  big('MỜI CƯỚI?', 540, 430, 1, 150, '#ffe45e', .02);
  const k = pop(f, 18, 12); at(850, 820, k, () => { ZCARD(0, 0, .8, .15); }); 
  ZHEART(220 + Math.sin(f * .1) * 18, 700 - ((f * 2) % 160), .5, '#e8484c');
  TI(190, 1330, .5, { expr: 'shock', arms: 'flail', f });
});
// 2. người đó không biết
V('Vấn đề là', f => {
  ZBG(f, '#f6c47a', '#e08a5a');
  ZPH(300, 900, 1.05, () => { ZHDR('NGƯỜI QUEN'); ZENV(0, -30, 1.2); });
  ZSIL(820, 1250, .75, f); 
  const s = pop(f, T('Vấn đề là') + 10); at(830, 780, s, () => { ell(0, 0, 110, 90, '#fff6e6', 9); words('?!', 0, 6, 110, '#c23b3f'); });
  big('KHÔNG BIẾT', 540, 420, pop(f, T('không biết mình') - 3), 150, '#ffe45e', -.02);
});
// 3. vô lý
V('Nghe vô lý', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  TI(540, 1330, 1.05, { expr: 'shock', arms: 'shrug', f });
  big('VÔ LÝ?', 540, 400, pop(f, T('Nghe vô lý') - 2), 220, '#fff6e6', -.03);
  for (let i = 0; i < 4; i++) { const q = ((f + i * 14) % 56) / 56; words('?', 200 + i * 230, 760 - q * 120, 120, '#ffe45e', 18); }
});
// 4. có thật
V('Nhưng đây là', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const s = pop(f, T('Nhưng đây là') - 2);
  at(540, 860, s, () => { box(-330, -260, 660, 520, 20, '#fff6e6', 12); for (let i = 0; i < 5; i++) limb([[-250, -150 + i * 62], [i % 2 ? 150 : 250, -150 + i * 62]], '#cfc6d8', 16); box(-250, -220, 200, 40, 10, '#e8484c', 0); });
  const k = pop(f, T('chuyện có thật') - 4, 8); if (k > 0) at(540, 800, k, () => { box(-290, -110, 580, 220, 24, 'rgba(194,59,63,.92)', 14); words('CÓ THẬT', 0, 8, 118, '#fff6e6'); }, -.12);
});
// 5. cảnh báo của công an xã
V('Theo cảnh báo', f => {
  ZBG(f, '#cfe3ea', '#8fa7b8', 'rgba(255,255,255,.18)');
  const s = pop(f, T('Theo cảnh báo') - 2);
  at(540, 900, s, () => {
    box(-440, -330, 880, 660, 26, '#fff6e6', 12); box(-440, -330, 880, 90, 26, '#6d8fc0', 12); for (const [dx, c] of [[-390, '#e8484c'], [-345, '#ffd24a'], [-300, '#3cb26a']]) ell(dx, -285, 14, 14, c, 4);
    box(-250, -310, 650, 50, 25, '#e6eef7', 5);
    ZSHIELD(-300, -90, .8, '#e8484c', false); words('!', -300, -92, 120, '#fff6e6');
    words('CẢNH BÁO', 130, -130, 100, '#c23b3f'); for (let i = 0; i < 3; i++) limb([[-130, -10 + i * 70], [i === 2 ? 180 : 360, -10 + i * 70]], '#cfc6d8', 18);
    box(100, 215, 300, 70, 14, '#ffe45e', 6); words('17/10/2026', 250, 252, 52, INK);
  });
});
// 6. có kiểu lừa gắn với thiệp (lưỡi câu)
V('có kiểu lừa gắn', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const t = prog(f, T('có kiểu lừa gắn'), T('có kiểu lừa gắn') + 26), y = lerp(300, 740, easeOut(t)) + Math.sin(f * .12) * 10;
  limb([[540, -100], [540, y - 120]], '#cfc6d8', 8);
  at(540, y, 1, () => { ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(0, 30); ctx.arc(-40, 30, 40, 0, Math.PI * .95); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 11; ctx.strokeStyle = '#d6dbe6'; ctx.stroke(); ZCARD(0, 250, 1.1, Math.sin(f * .08) * .06); });
  big('THIỆP', 540, 1210, K(f, 'thiệp cưới online'), 150, '#ffe45e', -.02);
  big('CƯỚI ONLINE', 540, 1330, K(f, 'thiệp cưới online', 5), 120, '#fff6e6', .02);
});
// 7. nhận được tin nhắn
V('Bạn nhận được', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const vib = f - T('Bạn nhận được') < 40 ? Math.sin(f * 2.2) * 7 : 0;
  ZPH(540 + vib, 970, 1.3, () => { ZHDR('NGƯỜI QUEN'); const a = K(f, 'tin nhắn từ'); if (a > 0) ZBUB(-30, -120, 200 * a, 70, '#e6dff2', '...', 44); });
  big('TIN NHẮN!', 540, 410, pop(f, T('Bạn nhận được') - 1), 150, '#ffe45e', -.02);
  ZAVA(150, 1230 + Math.sin(f * .1) * 8, 1.1, '#9fd0f5');
});
// 8. thiệp + link
V('Kèm theo là', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  ZPH(540, 970, 1.3, () => { ZHDR('NGƯỜI QUEN'); const a = pop(f, T('Kèm theo là')); if (a > 0) ZENV(0, -100 + (1 - a) * 150, 1.0 * a); ZCARD(0, 90, .7 * pop(f, T('Kèm theo là') + 10), 0); });
  const L = pop(f, T('thường là một đường link') + 4); if (L > 0) at(540, 1250, L, () => { ZLINK(0, 0, 560, 1, 'link-thiep-moi', 44); });
  if (AF(f, 'thường là một đường link')) ZARROW(900, 1000, 800, 1220, '#ffe45e', 20);
  big('THIỆP + LINK', 540, 410, pop(f, T('Kèm theo là')), 118, '#fff6e6', -.02);
});
// 9. đúng tên, đúng ảnh, đúng giọng
V('Bạn thấy đúng tên', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  ZPH(540, 1090, 1.2, () => { ZHDR('NGƯỜI QUEN'); ZBUB(-10, -110, 250, 70, '#e6dff2', 'Ơi, rảnh không?', 28); ZBUB(10, -20, 250, 70, '#e6dff2', 'Xem thiệp nè!', 28); });
  const rows = [['ĐÚNG TÊN', 'đúng tên bạn bè'], ['ĐÚNG ẢNH', 'đúng ảnh đại diện'], ['ĐÚNG GIỌNG', 'đúng giọng nói']];
  rows.forEach(([lab, a], i) => { const s = pop(f, T(a) - 2); if (s > 0) { at(150, 450 + i * 120, s, () => { box(-120, -50, 700, 100, 30, '#fff6e6', 9); words(lab, 240, 4, 64, INK); ZTICK(-70, 0, 1.2); }); } });
});
// 10. tin ngay
V('Bạn tin ngay', f => {
  ZBG(f, '#f6d08a', '#e0a35a');
  TI(400, 1320, 1.0, { expr: 'happy', arms: 'hold', f });
  ZPH(760, 1010, 1.0, () => { ZHDR('BẠN THÂN', '#e0707f', '#f6a6b8'); ZENV(0, -30, 1.2); }, { rot: .06 });
  for (let i = 0; i < 4; i++) { const q = ((f + i * 15) % 60) / 60; ZHEART(230 + i * 100, 900 - q * 120, .5 * (1 - q * .3), '#e8484c'); }
  big('TIN NGAY', 540, 410, pop(f, T('Bạn tin ngay') - 1), 160, '#fff6e6', -.03);
  const k = K(f, 'đã biết từ lâu'); if (k > 0) at(540, 605, k, () => { box(-330, -50, 660, 100, 26, '#fff6e6', 8); words('BẠN TỪ LÂU', 0, 6, 70, '#c23b3f'); });
});
// 11. người gửi không cầm máy (hai khung)
V('Nhưng người gửi đó', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const a = pop(f, T('Nhưng người gửi đó') - 2), b = pop(f, T('không cầm') - 4);
  at(540, 560, a, () => { box(-440, -230, 880, 460, 28, '#e6dff2', 11); ZPH(-250, 0, .62, () => { ZHDR('NGƯỜI QUEN'); ZENV(0, -20, 1.2); }); words('TIN NHẮN', 150, -90, 80, INK); ZLINK(150, 40, 440, 1, 'link-thiep-moi', 38); });
  at(540, 1150, b, () => {
    box(-440, -230, 880, 460, 28, '#cfeadf', 11); box(-440, 120, 880, 110, 0, '#9ccbb5', 0); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.strokeRect(-440, -230, 880, 460);
    NA(-200, 190, .5, { expr: 'happy', arms: 'hang', f }); 
    box(80, 100, 150, 20, 8, '#a8663c', 7); ell(155, 60, 34, 34, '#fff6e6', 6); limb([[190, 60], [225, 60]], INK, 8); 
    words('KHÔNG CẦM MÁY', 140, -150, 62, '#2c6a50');
    ZPH(330, 140, .22, () => { }, { rot: .3 });
  });
  const s = pop(f, T('thể đang không') ); if (s > 0) at(540, 850, s, () => { ell(0, 0, 54, 54, '#e8484c', 8); words('≠', 0, 4, 80, '#fff6e6'); });
});
// 12. chiếm quyền
V('Có khả năng', f => {
  ZBG(f, '#9a3a5e', '#4d1a3e', 'rgba(255,255,255,.14)');
  const k = prog(f, T('chiếm quyền') - 4, T('chiếm quyền') + 30);
  ZPH(320, 900, 1.2, () => { ZHDR('NGƯỜI QUEN'); ZAVA(0, -20, 1.4, '#9fd0f5'); });
  ZSIL(780, 1230, .85, f, { phone: true });
  const t = easeOut(k); const ax = lerp(320, 700, t), ay = lerp(760, 900, t);
  at(ax, ay, 1, () => { ZAVA(0, 0, .9, '#9fd0f5'); }); if (k > .1) limb([[640, 1000], [ax + 20, ay + 40]], '#15101f', 26);
  big('CHIẾM QUYỀN', 540, 400, pop(f, T('Có khả năng') - 1), 130, '#ffe45e', -.02);
  const kk = pop(f, T('chiếm quyền tài khoản') + 6); if (kk > 0) at(320, 1150, kk, () => { box(-80, -60, 160, 120, 20, '#ffd24a', 9); ctx.beginPath(); ctx.arc(0, -60, 50, Math.PI, 0); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ell(0, 0, 14, 14, INK, 0); });
});
// 13. tài khoản giả
V('hoặc tạo hẳn', f => {
  ZBG(f, '#9a3a5e', '#4d1a3e', 'rgba(255,255,255,.14)');
  ZPH(300, 880, 1.1, () => { ZHDR('NGƯỜI QUEN'); ZAVA(0, -20, 1.4, '#9fd0f5'); });
  const s = pop(f, T('hoặc tạo hẳn') + 4);
  ZPH(780, 880 + (1 - s) * 80, 1.1 * Math.max(.01, s), () => { ZHDR('NGƯỜI QUEN', '#a05a6a', '#c9a0c8'); ZAVA(0, -20, 1.4, '#c9a0c8'); });
  ZSIL(780, 1330, .45, f);
  const k = pop(f, T('tài khoản giả mạo') - 2); if (k > 0) at(780, 780, k, () => { box(-190, -60, 380, 120, 22, '#e8484c', 11); words('GIẢ', 0, 8, 100, '#fff6e6'); }, .12);
  big('TÀI KHOẢN GIẢ', 540, 410, pop(f, T('hoặc tạo hẳn') - 1), 108, '#ffe45e', -.02);
});
// 14. nhắn cho danh sách bạn bè
V('Rồi chúng dùng', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  ZSIL(200, 1120, .75, f, { phone: true });
  const cols = ['#9fd0f5', '#f6a6b8', '#ffd24a', '#8fd0b0', '#c9a0c8', '#f6b08a'];
  const base = T('Rồi chúng dùng');
  for (let i = 0; i < 6; i++) {
    const x = 560 + (i % 2) * 260, y = 560 + Math.floor(i / 2) * 250, a = pop(f, base + 6 + i * 8);
    if (a > 0) { ZAVA(x, y, 1.0 * a, cols[i]); const q = easeOut(prog(f, base + 14 + i * 8, base + 34 + i * 8)); ZENV(lerp(250, x - 90, q), lerp(1000, y + 6, q), .4 * (q > 0 && q < 1 ? 1 : 0)); if (q >= 1) ZENV(x + 90, y - 10, .38, .1); }
  }
  big('DANH SÁCH BẠN', 540, 410, pop(f, base - 1), 110, '#ffe45e', -.02);
});
// 15. vì sao hiệu quả
V('Vì sao cách này', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  TI(540, 1330, 1.05, { expr: 'strain', arms: 'think', f });
  big('VÌ SAO?', 540, 420, pop(f, T('Vì sao cách này') - 2), 190, '#fff6e6', -.03);
  ZPOSE(f, T('Vì sao cách này') + 10, s => at(820, 820, s, () => { ZCLOUD(0, 0, .8, '#fff6e6'); words('?', 0, 10, 110, '#c23b3f', 12); }));
});
// 16. không đề phòng người quen (lá chắn hạ, người quen đi qua)
V('Vì chúng ta không', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const a = T('Vì chúng ta không'), t = easeOut(prog(f, a, a + 44));
  at(700, 820, 1, () => { ctx.globalAlpha = .55; ZSHIELD(0, 0, 1.4, '#7f8fb0', false); ctx.globalAlpha = 1; words('HẠ KHIÊN', 0, 0, 56, '#fff6e6', 8); });
  const x = lerp(100, 900, t); ZAVA(x, 1060, 1.1, '#9fd0f5'); ZENV(x, 1190, .5, Math.sin(f * .2) * .1);
  ZTICK(540, 1060, 1.5 * pop(f, a + 18)); 
  big('NGƯỜI QUEN', 540, 410, pop(f, a - 1), 140, '#c9f0c0', -.02);
  big('CỨ ĐI QUA', 540, 540, pop(f, a + 8), 110, '#ffe45e', .02);
});
// 17. số lạ bị chặn
V('Ai cũng cảnh giác', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const t = easeOut(prog(f, T('Ai cũng cảnh giác'), T('Ai cũng cảnh giác') + 22)), bnc = prog(f, T('Ai cũng cảnh giác') + 22, T('Ai cũng cảnh giác') + 34);
  ZSHIELD(700, 800, 1.5, '#4a86d8', true);
  const x = lerp(120, 480, t) - bnc * 160; ZAVA(x, 1000, 1.1, '#9a9aa8', true); 
  at(x, 1130, 1, () => { box(-110, -34, 220, 68, 20, '#e6dff2', 7); words('SỐ LẠ', 0, 4, 44, INK); });
  ZSTOP(520, 780, pop(f, T('Ai cũng cảnh giác') + 22), '✖');
  big('SỐ LẠ?', 540, 410, pop(f, T('Ai cũng cảnh giác') - 1), 170, '#fff6e6', -.03);
  big('CHẶN!', 540, 560, K(f, 'số lạ', 4), 120, '#ffe45e', .02);
});
// 18. tin từ bạn thân lọt qua
V('Nhưng một tin', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const t = easeOut(prog(f, T('Nhưng một tin'), T('Nhưng một tin') + 40));
  ZSHIELD(700, 800, 1.5, '#8a909c', false); words('...', 700, 820, 100, '#fff6e6');
  const x = lerp(120, 880, t); ZAVA(x, 1000, 1.1, '#f6a6b8'); ZENV(x, 1130, .55, Math.sin(f * .2) * .1);
  for (let i = 0; i < 3; i++) ZHEART(x - 60 - i * 60, 900 - ((f * 2 + i * 20) % 90), .35, '#e8484c');
  big('BẠN THÂN', 540, 410, pop(f, T('Nhưng một tin') - 1), 160, '#ffe45e', -.02);
  big('+ ĐÁM CƯỚI', 540, 530, K(f, 'đám cưới'), 110, '#fff6e6', .02);
});
// 19. tay bấm trước đầu nghĩ
V('thì tay bấm', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  const a = T('thì tay bấm'), t = easeOut(prog(f, a, a + 20));
  ZPH(540, 900, 1.15, () => { ZHDR('BẠN THÂN', '#e0707f', '#f6a6b8'); ZENV(0, -60, 1.1); });
  ZLINK(540, 1160, 560, 1, 'link-thiep-moi', 44);
  ZFINGER(lerp(900, 640, t), lerp(1500, 1230, t), .8, .35);
  if (f > a + 20) burst(600, 1160, 260, prog(f, a + 20, a + 36));
  big('BẤM TRƯỚC', 540, 410, pop(f, a - 1), 150, '#ffe45e', -.02);
  at(200, 900, pop(f, a + 4), () => { ZCLOUD(0, 0, .55, '#fff6e6'); ZRING(f, a, a + 60, 0, 0, 40); });
});
// 20. thiệp mời trông bình thường
V('Thiệp mời cưới vốn', f => {
  ZBG(f, '#4b3b7a', '#2f2750');
  ZENV(300, 800, 1.5 * pop(f, T('Thiệp mời cưới vốn')), -.05);
  ZPH(760, 880, 1.2, () => { ZHDR('BẠN THÂN', '#e0707f', '#f6a6b8'); ZCARD(0, -20, .75); ZLINK(0, 160, 250, 0, 'link', 30); });
  const k = pop(f, T('trông như chuyện') - 2); if (k > 0) at(540, 380, k, () => { box(-330, -60, 660, 120, 30, '#c9f0c0', 10); words('NHÌN BÌNH THƯỜNG', 0, 8, 70, '#1f7a43'); });
});
// ===== chặng phòng tránh =====
// 21. vậy bạn làm gì
V('Vậy bạn làm gì', f => {
  ZBG(f, SAFE[0], SAFE[1], 'rgba(255,255,255,.16)');
  TI(540, 1330, 1.05, { expr: 'happy', arms: 'shrug', f });
  big('LÀM GÌ?', 540, 420, pop(f, T('Vậy bạn làm gì') - 2), 190, '#fff6e6', -.03);
});
// 22. gọi điện
V('Cách đơn giản nhất', f => {
  ZBG(f, SAFE[0], SAFE[1], 'rgba(255,255,255,.16)');
  ZPH(540, 970, 1.3, () => { box(-148, -300, 296, 600, 0, '#e8f7ee', 0); ZAVA(0, -130, 1.6, '#9fd0f5'); words('NGƯỜI GỬI', 0, -10, 40, INK); ZCALL(0, 160, 1.2, f, true); });
  big('GỌI ĐIỆN', 540, 410, pop(f, T('Cách đơn giản nhất') - 1), 170, '#fff6e6', -.02);
});
// 23. không nhắn lại
V('Không nhắn lại', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  ZPH(540, 970, 1.25, () => { ZHDR('NGƯỜI QUEN'); ZBUB(0, -100, 240, 70, '#e6dff2', '...', 44); box(-130, 220, 200, 56, 28, '#fff', 5); words('Nhắn lại...', -30, 248, 28, '#8a909c'); });
  cross(f, T('Không nhắn lại'), 540, 970, 230);
  big('KHÔNG NHẮN', 540, 410, pop(f, T('Không nhắn lại') - 2), 125, '#ffe45e', -.02);
  const s = pop(f, T('người trả lời') - 2); if (s > 0) ZSIL(860, 1290, .55 * s, f);
});
// 24. gọi số đã lưu
V('Gọi bằng số', f => {
  ZBG(f, SAFE[0], SAFE[1], 'rgba(255,255,255,.16)');
  ZPH(540, 970, 1.3, () => {
    box(-148, -300, 296, 90, 0, '#4c9a72', 0); words('DANH BẠ', 0, -254, 42, '#fff6e6');
    const rows = ['An', 'Bình', 'NGƯỜI QUEN', 'Dung'];
    rows.forEach((n, i) => { const hl = i === 2; box(-132, -180 + i * 100, 264, 84, 18, hl ? '#ffe45e' : '#e8efe9', hl ? 7 : 3); ZAVA(-88, -138 + i * 100, .5, ['#9fd0f5', '#f6a6b8', '#9fd0f5', '#c9a0c8'][i]); words(n, 20, -138 + i * 100, hl ? 26 : 34, INK); });
    if (AF(f, 'đã lưu từ trước')) ZCALL(90, 250, .55, f, false);
  });
  big('SỐ ĐÃ LƯU', 540, 410, pop(f, T('Gọi bằng số') - 2), 140, '#fff6e6', -.02);
});
// 25. hỏi một câu
V('hỏi một câu', f => {
  ZBG(f, SAFE[0], SAFE[1], 'rgba(255,255,255,.16)');
  TI(380, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  ZPH(820, 1000, .8, () => { box(-148, -300, 296, 600, 0, '#e8f7ee', 0); ZAVA(0, -80, 1.2, '#9fd0f5'); ZCALL(0, 160, 1, f, true); }, { rot: .08 });
  const s = pop(f, T('có phải bạn vừa') - 2); if (s > 0) at(540, 560, s, () => { box(-420, -140, 840, 280, 40, '#fff6e6', 11); words('BẠN VỪA GỬI', 0, -60, 90, INK); words('THIỆP CHO MÌNH?', 0, 50, 90, '#c23b3f'); });
});
// 26. ngạc nhiên → đừng bấm
V('Nếu người đó ngạc', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  NA(300, 1330, 1.0, { expr: 'shock', arms: 'flail', f });
  at(300, 780, pop(f, T('Nếu người đó ngạc')), () => { ZCLOUD(0, 0, .8, '#fff6e6'); words('?!', 0, 10, 110, '#c23b3f', 10); });
  ZLINK(760, 900, 520, 1, 'link-thiep-moi', 42); ZSTOP(560, 900, pop(f, T('đừng bấm') - 2) * .8);
  big('ĐỪNG BẤM', 540, 420, pop(f, T('đừng bấm vào') - 2), 160, '#ffe45e', -.02);
});
// 27. lỡ bấm: không nhập mật khẩu / mã xác thực
V('Nếu lỡ bấm rồi', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  ZPH(540, 970, 1.3, () => {
    box(-148, -300, 296, 600, 0, '#e6f0ff', 0); words('ĐĂNG NHẬP', 0, -230, 44, INK);
    for (const [i, lab] of [[0, 'MẬT KHẨU'], [1, 'MÃ XÁC THỰC']]) { box(-120, -150 + i * 120, 240, 80, 14, '#fff', 5); words(lab, 0, -110 + i * 120, 28, '#8a909c'); }
    box(-100, 110, 200, 70, 20, '#2f5fd0', 5);
  });
  const s = pop(f, T('đừng nhập') - 2); if (s > 0) { at(540, 1250, s, () => { box(-420, -110, 840, 220, 34, '#e8484c', 14); words('KHÔNG NHẬP', 0, -30, 110, '#fff6e6'); words('MẬT KHẨU / MÃ XÁC THỰC', 0, 60, 46, '#fff6e6'); }, -.05); }
  big('LỠ BẤM?', 540, 410, pop(f, T('Nếu lỡ bấm rồi') - 2), 170, '#ffe45e', -.02);
});
// 28. đổi mật khẩu ngay
V('Và nếu bạn đã nhập', f => {
  ZBG(f, SAFE[0], SAFE[1], 'rgba(255,255,255,.16)');
  const k = prog(f, T('hãy đổi mật khẩu') - 2, T('hãy đổi mật khẩu') + 30);
  at(540, 920, 1.5, () => {
    box(-210, -300, 420, 110, 20, '#fff', 9);
    for (let i = 0; i < 6; i++) ell(-150 + i * 60, -245, 16, 16, k > .5 ? '#3cb26a' : '#e8484c', 0);
    ctx.beginPath(); ctx.arc(0, -100, 70, Math.PI, 0); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke();
    box(-130, -100, 260, 200, 26, k > .5 ? '#3cb26a' : '#ffd24a', 11); ell(0, -10, 24, 24, INK, 0); limb([[0, 0], [0, 50]], INK, 14);
  });
  big('ĐỔI MẬT KHẨU', 540, 410, pop(f, T('Và nếu bạn đã nhập') - 2), 108, '#fff6e6', -.02);
  big('NGAY', 540, 1250, K(f, 'đổi mật khẩu ngay', 14), 150, '#ffe45e', .03);
});
// 29. báo cho người quen
V('rồi báo cho', f => {
  ZBG(f, SAFE[0], SAFE[1], 'rgba(255,255,255,.16)');
  TI(270, 1330, 0.95, { expr: 'happy', arms: 'point', f });
  ZPH(780, 900, 1.0, () => { ZHDR('NGƯỜI QUEN'); ZBUB(0, -90, 240, 76, '#ffe45e', 'Có thể bị lợi dụng!', 24); ZBUB(0, 20, 200, 60, '#e6dff2', 'Báo ngay nhé', 28); });
  ZENV(540, 640, .7 * pop(f, T('rồi báo cho')), -.1);
  big('BÁO NGƯỜI QUEN', 540, 410, pop(f, T('rồi báo cho') - 1), 100, '#fff6e6', -.02);
});
// ===== chặng người sắp cưới =====
// 30. sắp cưới
V('Còn nếu bạn thật sự', f => {
  ZBG(f, JOY[0], JOY[1], 'rgba(255,255,255,.2)');
  ZRINGS(540, 860, 3.2 * pop(f, T('Còn nếu bạn thật sự') - 1));
  for (let i = 0; i < 8; i++) { const q = ((f + i * 11) % 88) / 88; ZHEART(120 + i * 120, 1250 - q * 700, .5, '#e8484c'); }
  big('SẮP CƯỚI?', 540, 410, pop(f, T('Còn nếu bạn thật sự') - 2), 150, '#fff6e6', -.03);
  at(540, 1260, K(f, 'có một việc nên làm'), () => { box(-330, -55, 660, 110, 28, '#fff6e6', 9); words('CÓ 1 VIỆC NÊN LÀM', 0, 6, 62, '#c23b3f'); });
});
// 31. thêm một câu bình thường
V('Nhắn thiệp online', f => {
  ZBG(f, JOY[0], JOY[1], 'rgba(255,255,255,.2)');
  ZPH(540, 970, 1.3, () => { ZHDR('BẠN THÂN', '#e0707f', '#f6a6b8'); ZCARD(0, -60, .55 * pop(f, T('Nhắn thiệp online'))); const a = pop(f, T('thêm một câu')); ZBUB(0, 115, 250 * a, 74 * a, '#ffe45e', a > .8 ? 'Câu hai ta hay nói ♥' : '', 22); });
  big('THÊM 1 CÂU', 540, 410, pop(f, T('Nhắn thiệp online') - 2), 150, '#fff6e6', -.02);
  big('RIÊNG HAI NGƯỜI', 540, 1260, K(f, 'đúng kiểu hai người'), 90, '#c23b3f', .02);
});
// 32. gọi báo trước
V('Hoặc gọi điện báo', f => {
  ZBG(f, JOY[0], JOY[1], 'rgba(255,255,255,.2)');
  TI(280, 1330, .95, { expr: 'happy', arms: 'hold', f });
  ZBUB(660, 560, 640, 100, '#fff6e6', 'Lát mình gửi thiệp!', 54);
  const s = pop(f, T('bạn nhớ nhận nhé') - 2); if (s > 0) { ZBUB(700, 840, 560, 100, '#ffe45e', 'Nhớ nhận nhé!', 54); }
  ZCALL(780, 1130, .9, f, f < T('lát mình gửi thiệp') + 60);
  big('GỌI BÁO TRƯỚC', 540, 410, pop(f, T('Hoặc gọi điện báo') - 2), 105, '#fff6e6', -.02);
});
// 33. cuộc gọi ngắn, yên tâm
V('Một cuộc gọi ngắn', f => {
  ZBG(f, JOY[0], JOY[1], 'rgba(255,255,255,.2)');
  TI(300, 1330, .8, { expr: 'happy', arms: 'up', f }); NA(780, 1330, .8, { expr: 'happy', arms: 'up', f });
  const s = pop(f, T('cả hai bên') - 2); ZSHIELD(540, 840, 0.9 * Math.max(.01, s), '#4a86d8', true);
  const t = prog(f, T('Một cuộc gọi ngắn'), T('Một cuộc gọi ngắn') + 26); ZBAR(540, 610, 520, 70, t, '#3cb26a'); words('NGẮN GỌN', 540, 610, 40, INK);
  big('YÊN TÂM', 540, 480, pop(f, T('đổi lại cả hai') - 3), 150, '#fff6e6', -.03);
});
// 34. thiệp thật làm người ta vui
V('Một tấm thiệp cưới thật', f => {
  ZBG(f, JOY[0], JOY[1], 'rgba(255,255,255,.2)');
  ZCARD(540, 880, 1.8 * pop(f, T('Một tấm thiệp cưới thật')), Math.sin(f * .07) * .05);
  confetti(f, T('Một tấm thiệp cưới thật'), 50);
  big('THIỆP THẬT', 540, 410, pop(f, T('Một tấm thiệp cưới thật') - 2), 150, '#fff6e6', -.03);
  const g = pop(f, T('thì nên làm người ta vui')); if (g > 0) { at(190, 1240, g, () => { ell(0, 0, 80, 80, '#ffe45e', 9); ctx.beginPath(); ctx.arc(0, 8, 40, .15 * Math.PI, .85 * Math.PI); paint(null, 9); ell(-26, -18, 8, 10, INK, 0); ell(26, -18, 8, 10, INK, 0); }); at(890, 1240, g, () => { ell(0, 0, 80, 80, '#ffe45e', 9); ctx.beginPath(); ctx.arc(0, 8, 40, .15 * Math.PI, .85 * Math.PI); paint(null, 9); ell(-26, -18, 8, 10, INK, 0); ell(26, -18, 8, 10, INK, 0); }); }
});
// 35. không mất tài khoản
V('chứ không nên làm', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const s = pop(f, T('chứ không nên làm'));
  ZPH(540, 970, 1.2, () => { ZHDR('TÀI KHOẢN'); ZAVA(0, -40, 1.8, '#9fd0f5'); });
  at(540, 970, s, () => { ell(0, 0, 150, 150, 'rgba(232,72,76,.92)', 12); limb([[-70, -70], [70, 70]], '#fff6e6', 30); limb([[70, -70], [-70, 70]], '#fff6e6', 30); });
  big('MẤT TÀI KHOẢN?', 540, 400, pop(f, T('mất tài khoản') - 2), 110, '#fff6e6', -.02);
});
// 36. kết: gọi lại hay bấm
V('Bạn có dám gọi lại', f => {
  const a = T('Bạn có dám gọi lại');
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  ZCALL(400, 880, 1.7 * pop(f, a), f, true);
  const t = T('trước khi bấm'), d = easeOut(prog(f, t, t + 20));
  ZCARD(820, 1000 + d * 30, .85 * pop(f, a + 10), .15);
  ZLINK(820, 1230 + d * 30, 380, 1, 'link-thiep-moi', 32);
  cross(f, t + 14, 820, 1100, 130);
  TI(130, 1340, .42, { expr: 'smug', arms: 'think', f });
  big('GỌI LẠI', 540, 300, pop(f, a - 1), 180, '#fff6e6', -.03);
  big('CHƯA?', 540, 500, pop(f, a + 6), 180, '#c23b3f', .02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); ZSRC(f, T('Theo cảnh báo') - 3, T('Bạn nhận được') - 3, 'Công an xã Đức Hợp, tỉnh Hưng Yên', 'Cổng TTĐT Công an tỉnh, 17/10/2026'); ZCHAP(f, T('Bạn nhận được') - 3, T('Vậy bạn làm gì'), 'CÁCH LỪA', '#c23b3f'); ZCHAP(f, T('Vậy bạn làm gì'), T('Còn nếu bạn thật sự'), 'CÁCH PHÒNG', '#2c8a50'); ZCHAP(f, T('Còn nếu bạn thật sự'), T('Bạn có dám gọi lại'), 'NẾU BẠN SẮP CƯỚI', '#d0507a'); }]; });
film(SHOTS, [T('Theo cảnh báo') - 3, T('Bạn nhận được') - 3, T('Vậy bạn làm gì') - 3, T('Còn nếu bạn thật sự') - 3, T('Bạn có dám gọi lại') - 3]);
