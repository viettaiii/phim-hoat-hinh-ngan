const TOTAL = 2926, PHR = [[0, 24, "Nghe tin bỏ tem,"], [24, 47, "nhiều bạn giật mình."], [57, 69, "Yên tâm,"], [74, 107, "đây là tem trên kính xe."], [126, 153, "Từ ngày một tháng một năm"], [153, 185, "hai nghìn không trăm hai mươi bảy,"], [198, 234, "quy định phải dán tem kiểm"], [234, 277, "định lên kính lái hết hiệu lực."], [296, 330, "Nghĩa là chiếc xe của bạn"], [330, 365, "sẽ có kính trống trơn hơn."], [376, 424, "Còn trách nhiệm của bạn thì vẫn nguyên."], [441, 467, "Chuyện này nằm trong Nghị"], [467, 493, "định tám mươi chín năm"], [493, 519, "hai nghìn không trăm hai"], [519, 545, "mươi sáu của Chính phủ."], [563, 584, "Bạn đọc đúng rồi:"], [584, 594, "bỏ tem,"], [594, 610, "không bỏ hạn."], [627, 672, "Vậy giấy tờ đăng kiểm giờ ra sao?"], [690, 709, "Theo nghị định này,"], [716, 750, "giấy chứng nhận kiểm định được"], [750, 785, "cấp dưới dạng bản điện tử."], [804, 833, "Nếu chủ xe yêu cầu,"], [839, 905, "giấy sẽ được in ra từ phần mềm và đóng dấu."], [925, 954, "Vì sao lại bỏ tem?"], [974, 987, "Đại ý,"], [999, 1025, "thông tin kiểm định giờ"], [1025, 1056, "nằm trong dữ liệu điện tử,"], [1067, 1093, "nên miếng giấy trên kính"], [1093, 1124, "không còn là thứ bắt buộc."], [1141, 1154, "Lâu nay,"], [1163, 1220, "tem còn có một việc khác mà ít ai để ý."], [1238, 1275, "Theo cách nhìn của video này,"], [1282, 1313, "nó còn là thứ nhắc bạn."], [1332, 1350, "Cứ nhìn lên kính,"], [1357, 1388, "thấy tem sắp hết hạn,"], [1393, 1421, "là nhớ đi đăng kiểm."], [1441, 1512, "Giờ không còn tem để liếc mắt mỗi lần lên xe."], [1529, 1550, "Điều này quan trọng,"], [1561, 1618, "vì nghĩa vụ đăng kiểm định kỳ không thay đổi."], [1637, 1683, "Theo Dân Trí ngày hai mươi hai tháng mười hai,"], [1693, 1733, "Cục Đăng kiểm cho biết sẽ nhắc"], [1733, 1779, "hạn cho chủ xe qua số điện thoại."], [1797, 1822, "Tức là từ năm mới,"], [1831, 1861, "người nhắc bạn không còn"], [1861, 1891, "là miếng giấy trên kính."], [1904, 1942, "Mà là chiếc điện thoại trong túi."], [1960, 2012, "Chiếc điện thoại mà bạn hay để chế độ im lặng,"], [2022, 2064, "hay lướt mà không đọc thông báo."], [2084, 2115, "Nên mình gợi ý hai việc,"], [2124, 2162, "đây là gợi ý của video này,"], [2167, 2187, "không phải quy định."], [2204, 2210, "Một,"], [2210, 2244, "tự ghi ngày hết hạn đăng"], [2244, 2278, "kiểm vào lịch trên điện thoại,"], [2290, 2320, "đặt báo trước một tuần."], [2340, 2346, "Hai,"], [2346, 2398, "kiểm tra xem số điện thoại gắn với"], [2398, 2450, "xe của bạn còn đang dùng hay không."], [2469, 2506, "Vì nếu tin nhắn nhắc hạn gửi"], [2506, 2543, "vào một số đã bỏ từ lâu,"], [2553, 2593, "thì người nhận được nó là người khác."], [2612, 2625, "Tóm lại:"], [2625, 2650, "kính xe sạch hơn,"], [2659, 2702, "nhưng lịch của bạn thì phải đầy hơn."], [2721, 2731, "Trước đây,"], [2731, 2744, "tem nhắc bạn."], [2757, 2768, "Từ giờ,"], [2768, 2791, "bạn nhắc chính mình."], [2809, 2837, "Bạn có hay nhớ ngày"], [2837, 2871, "đăng kiểm xe của mình không,"], [2883, 2911, "hay vẫn đợi ai đó nhắc?"]];
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
// ---------- đồ nghề (tiền tố Z) ----------
const ZSKN = '#f6c9a0';
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '800 48px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.72)'; ctx.beginPath(); ctx.roundRect(24, 90, w + 40, 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 130); ctx.restore(); } };
const ZBG = (f, a, b, dots = 'rgba(255,255,255,.09)') => {
  const g = ctx.createLinearGradient(0, -100, 0, 2000); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  for (let i = 0; i < 6; i++) { const x = ((i * 260 + f * (.8 + i % 3 * .35)) % 1500) - 250; poly([[x, -300], [x + 90, -300], [x - 260, 2300], [x - 350, 2300]], dots, 0); }
  for (let i = 0; i < 8; i++) { const y = 1950 - ((f * (1.2 + i % 3 * .5) + i * 260) % 2100); ell(((i * 173) % 1000) + 40, y, 14 + i % 3 * 8, 14 + i % 3 * 8, dots, 0); }
};
const ZHEART = (x, y, s, col = '#e8484c', rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 42); ctx.bezierCurveTo(-96, -18, -52, -86, 0, -36); ctx.bezierCurveTo(52, -86, 96, -18, 0, 42); ctx.closePath(); paint(col, 7); }, rot);
const ZTICK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 40, 40, '#3cb26a', 7); limb([[-16, 2], [-4, 16], [18, -14]], '#fff6e6', 11); });
const ZSTOP = (x, y, s, t = '✖') => at(x, y, s, () => { ell(0, 0, 100, 100, '#e8484c', 10); words(t, 0, 6, 130, '#fff6e6'); });
const ZRING = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 22; ctx.strokeStyle = '#e8484c'; ctx.lineCap = 'round'; ctx.stroke(); };
const ZENV = (x, y, s, rot = 0, col = '#fff6e6') => at(x, y, s, () => { box(-110, -75, 220, 150, 12, col, 8); poly([[-110, -75], [0, 20], [110, -75]], null, 7, true); });
const ZPH = (x, y, s, fn, o = {}) => at(x, y, s, () => {
  box(-170, -330, 340, 660, 52, o.col || '#2f2430', 10); box(-148, -300, 296, 600, 26, o.scr || '#f6f1e8', 0);
  ctx.save(); ctx.beginPath(); ctx.roundRect(-148, -300, 296, 600, 26); ctx.clip(); if (fn) fn(); ctx.restore(); box(-38, -322, 76, 12, 6, '#554a5c', 0);
}, o.rot || 0);
const ZSTICK = (x, y, s, rot = 0, col = '#ffd24a') => at(x, y, s, () => { box(-62, -62, 124, 124, 16, col, 8); words('TEM', 0, 4, 50, INK); }, rot);
// kính lái; st: 0 = tem còn trên kính, 1 = tem đã bay đi
const ZGLASS = (x, y, s, st = 0, o = {}) => at(x, y, s, () => {
  box(-450, 190, 900, 90, 30, '#6d4a5c', 10);
  poly([[-340, -200], [340, -200], [430, 200], [-430, 200]], '#bfe6f5', 11);
  poly([[-200, -190], [-120, -190], [-230, 190], [-330, 190]], 'rgba(255,255,255,.55)', 0);
  poly([[40, -190], [90, -190], [0, 190], [-50, 190]], 'rgba(255,255,255,.4)', 0);
  box(-60, -200, 120, 50, 12, '#6d4a5c', 8);
  if (o.sparkle) for (const [dx, dy, k] of [[-180, -60, 0], [200, 40, 9], [60, -120, 17], [-60, 90, 25]]) { const q = (((o.f || 0) + k) % 36) / 36, r = Math.sin(q * Math.PI) * 38; poly([[dx, dy - r], [dx + r * .3, dy - r * .3], [dx + r, dy], [dx + r * .3, dy + r * .3], [dx, dy + r], [dx - r * .3, dy + r * .3], [dx - r, dy], [dx - r * .3, dy - r * .3]], '#fff6e6', 0); }
  if (st < 1) { const k = easeOut(st); ctx.save(); ctx.globalAlpha = 1 - k * .9; ZSTICK(-260 + k * 700, -90 - k * 520, 1 + k * .2, k * 7); ctx.restore(); }
  if (o.q) words('?', 0, -10, 200, '#fff6e6', 18);
}, o.rot || 0);
const ZCAL = (x, y, s, top, day, rot = 0, ring = 0) => at(x, y, s, () => {
  box(-190, -200, 380, 400, 22, '#fff6e6', 10); box(-190, -200, 380, 96, 22, '#e8484c', 10); box(-190, -150, 380, 46, 0, '#e8484c', 0);
  words(top, 0, -150, 56, '#fff6e6'); ctx.font = '900 100px Arial'; words(day, 0, 30, Math.min(104, 100 * 320 / ctx.measureText(day).width), INK);
  if (ring > 0) { ctx.beginPath(); ctx.ellipse(0, 30, 176, 78, 0, -Math.PI / 2, -Math.PI / 2 + ring * TAU); ctx.lineWidth = 16; ctx.strokeStyle = '#e8484c'; ctx.lineCap = 'round'; ctx.stroke(); }
}, rot);
const ZCERT = (x, y, s, rot = 0, stamp = 0) => at(x, y, s, () => {
  box(-170, -230, 340, 460, 14, '#fffdf4', 9);
  for (const yy of [-150, -100, -50, 0]) limb([[-120, yy], [yy === -150 ? 40 : 120, yy]], '#b9b3c8', 12);
  ell(-80, 120, 52, 52, '#ffd24a', 8); ell(-80, 120, 30, 30, null, 5);
  poly([[-100, 165], [-110, 225], [-80, 205], [-52, 225], [-60, 165]], '#e8484c', 6);
  if (stamp > 0) at(70, 130, stamp, () => { box(-90, -48, 180, 96, 18, null, 0); ctx.save(); ctx.globalAlpha = .9; box(-90, -48, 180, 96, 18, '#fff', 0); ctx.restore(); box(-90, -48, 180, 96, 18, null, 12); ctx.strokeStyle = '#e8484c'; ctx.lineWidth = 11; ctx.stroke(); });
}, rot);
const ZSTAMP = (x, y, s, rot = -.12, t = 'ĐÓNG DẤU') => at(x, y, s, () => { box(-190, -56, 380, 112, 22, 'rgba(255,246,230,.92)', 0); ctx.beginPath(); ctx.roundRect(-190, -56, 380, 112, 22); ctx.lineWidth = 13; ctx.strokeStyle = '#d23a3f'; ctx.stroke(); words(t, 0, 4, 64, '#d23a3f'); }, rot);
const ZBELL = (x, y, s, f = 0, ringing = true, mute = false) => at(x, y, s, () => {
  const sw = ringing ? Math.sin(f * .55) * .28 : 0; ctx.rotate(sw);
  ctx.beginPath(); ctx.moveTo(-96, 60); ctx.bezierCurveTo(-90, 40, -84, 10, -80, -20); ctx.bezierCurveTo(-76, -80, -40, -100, 0, -100); ctx.bezierCurveTo(40, -100, 76, -80, 80, -20); ctx.bezierCurveTo(84, 10, 90, 40, 96, 60); ctx.closePath(); paint('#ffc93c', 9);
  box(-110, 52, 220, 28, 14, '#f2a91e', 8); ell(0, 100, 24, 24, '#f2a91e', 7); ell(0, -112, 14, 14, '#f2a91e', 6);
  if (mute) { limb([[-130, -120], [130, 120]], '#e8484c', 22); }
});
const ZDB = (x, y, s, f = 0) => at(x, y, s, () => {
  for (const [dy, c] of [[110, '#4a86d8'], [0, '#5f9be6'], [-110, '#78b0f0']]) { box(-120, dy - 60, 240, 120, 0, c, 0); ell(0, dy + 60, 120, 40, c, 0); }
  limb([[-120, -170], [-120, 170]], INK, 4); limb([[120, -170], [120, 170]], INK, 4);
  for (const dy of [-110, 0, 110]) { ctx.beginPath(); ctx.ellipse(0, dy + 60, 120, 40, 0, 0, Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  ell(0, -170, 120, 40, '#a9d0fa', 8);
  for (const dy of [-110, 0, 110]) { ell(70, dy + 14, 12, 12, (Math.floor(f / 10) + dy) % 2 ? '#3cb26a' : '#fff6e6', 4); }
});
const ZPRINT = (x, y, s, p = 1) => at(x, y, s, () => {
  box(-30, -180 + (1 - p) * 70, 160, 220, 6, '#fffdf4', 8); for (const yy of [-140, -100]) limb([[0, yy + (1 - p) * 70], [90, yy + (1 - p) * 70]], '#b9b3c8', 10);
  box(-180, -20, 360, 170, 26, '#8a8aa5', 10); box(-150, 20, 300, 24, 8, '#3b3a4a', 0); ell(-130, 100, 14, 14, '#3cb26a', 4);
});
const ZNEWS = (x, y, s, rot = 0, t = 'NHẮC HẠN') => at(x, y, s, () => {
  box(-200, -250, 400, 500, 14, '#f4efe3', 9); box(-170, -220, 340, 90, 8, '#2f5fd0', 6); words(t, 0, -175, 52, '#fff6e6');
  box(-170, -100, 150, 130, 6, '#b8cbe8', 5); for (const yy of [-90, -50, -10]) limb([[0, yy], [165, yy]], '#b9b3c8', 12);
  for (const yy of [70, 120, 170, 215]) limb([[-170, yy], [yy === 215 ? 40 : 170, yy]], '#b9b3c8', 12);
}, rot);
const ZPERSON = (x, y, s, col = '#8a8498') => at(x, y, s, () => { ell(0, 60, 100, 90, col, 8); ell(0, -60, 62, 64, col, 8); });
const ZNOTI = (x, y, w, col = '#e6dff2', k = 1) => { box(x - w / 2, y - 45, w, 90, 24, col, 7); ell(x - w / 2 + 50, y, 24, 24, '#ffc93c', 5); limb([[x - w / 2 + 100, y - 10], [x + w / 2 - 40, y - 10]], '#9f98b4', 12); limb([[x - w / 2 + 100, y + 18], [x + w / 2 - 120, y + 18]], '#9f98b4', 10); };
const ZPOCKET = (x, y, s, f = 0, waves = true) => at(x, y, s, () => {
  box(-230, -60, 460, 420, 60, '#3b5f9c', 10); limb([[-160, 20], [160, 20]], '#2c4a7e', 10);
  ZPH(0, -20, .42, () => { box(-148, -300, 296, 600, 0, '#8fd0f5', 0); ZBELL(0, 0, 1.1, f, true); });
  box(-230, 40, 460, 300, 30, '#3b5f9c', 0); limb([[-230, 40], [230, 40]], INK, 9);
  if (waves) for (let i = 0; i < 2; i++) { const q = ((f + i * 14) % 28) / 28; ctx.globalAlpha = 1 - q; ctx.beginPath(); ctx.arc(0, -120, 150 + q * 90, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 12; ctx.strokeStyle = '#fff6e6'; ctx.stroke(); ctx.globalAlpha = 1; }
});
const ZTAG = (x, y, s, t, col = '#fff6e6', size = 56, w = 560) => at(x, y, s, () => { box(-w / 2, -48, w, 96, 22, col, 8); words(t, 0, 4, size, INK); });
const ZTI = (x, y, s, o) => TI(x, y, s, o);
// ---------- cảnh ----------
// 1. móc: tem bay khỏi kính
V(null, f => {
  ZBG(f, '#8fd0f5', '#5f9be6');
  ZGLASS(540, 1090, 1.12, prog(f, 22, 66), { sparkle: f > 60, f });
  big('BỎ TEM?', 540, 330, 1, 190, '#fff6e6', -.03);
  big('KÍNH XE', 540, 560, pop(f, 10), 120, '#ffe45e', .02);
  ZTI(180, 1300, .5, { expr: 'shock', arms: 'flail', f });
});
// 2. yên tâm
V('Yên tâm', f => {
  ZBG(f, '#8fd0f5', '#5f9be6');
  ZGLASS(540, 1010, 1.12, 0, { f });
  ZRING(f, T('Yên tâm'), T('Yên tâm') + 30, 540 - 290 * 1.12, 1010 - 90 * 1.12, 100);
  big('YÊN TÂM', 540, 330, pop(f, T('Yên tâm') - 2), 190, '#fff6e6', -.03);
  big('TEM TRÊN KÍNH', 540, 560, pop(f, T('đây là tem') - 2), 100, '#ffe45e', .02);
  ZTI(180, 1300, .5, { expr: 'happy', arms: 'up', f });
});
// 3. ngày 01/01/2027
V('Từ ngày một tháng', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Từ ngày một tháng');
  ZCAL(540, 900, 1.7 * pop(f, a), 'NĂM 2027', '01/01', Math.sin(f * .06) * .03, prog(f, T('hai nghìn không trăm hai mươi bảy') + 8, T('hai nghìn không trăm hai mươi bảy') + 40));
  big('TỪ 01/01/2027', 540, 330, pop(f, a), 140, '#c23b3f', -.02);
});
// 4. hết hiệu lực
V('quy định phải dán', f => {
  ZBG(f, '#8fd0f5', '#5f9be6');
  const a = T('quy định phải dán'), b = T('hết hiệu lực');
  ZGLASS(540, 1010, 1.12, prog(f, b, b + 24), { f });
  ZSTOP(540, 1010, 1.2 * pop(f, b + 6), '✖');
  big('HẾT HIỆU LỰC', 540, 400, pop(f, a), 140, '#fff6e6', -.02);
  big('DÁN TEM', 540, 600, pop(f, T('dán tem') - 2), 110, '#ffe45e', .02);
});
// 5. kính trống trơn
V('Nghĩa là chiếc xe', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  ZGLASS(540, 1010, 1.12, 1, { f, sparkle: true });
  big('KÍNH', 540, 330, pop(f, T('Nghĩa là chiếc xe')), 190, '#fff6e6', -.03);
  big('TRỐNG TRƠN', 540, 560, pop(f, T('sẽ có kính') - 2), 130, '#3b5f9c', .02);
  ZTI(190, 1300, .5, { expr: 'smug', arms: 'think', f });
});
// 6. trách nhiệm vẫn nguyên
V('Còn trách nhiệm', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Còn trách nhiệm');
  big('TRÁCH NHIỆM', 540, 330, pop(f, a), 118, '#c23b3f', -.02);
  big('VẪN NGUYÊN', 540, 520, pop(f, T('vẫn nguyên') - 2), 150, '#fff6e6', .02);
  ZCERT(540, 960, 1.15 * pop(f, a + 6), Math.sin(f * .07) * .04);
  ZTICK(780, 1130, 1.8 * pop(f, T('vẫn nguyên')));
  ZTI(180, 1300, .5, { expr: 'happy', arms: 'hold', f });
});
// 7. Nghị định 89/2026
V('Chuyện này nằm', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Chuyện này nằm');
  big('NGHỊ ĐỊNH', 540, 400, pop(f, a), 160, '#fff6e6', -.02);
  ZCERT(540, 960, 1.25 * pop(f, a + 4), Math.sin(f * .06) * .03);
  const b = T('tám mươi chín');
  big('89/2026', 540, 1230, pop(f, b), 170, '#ffe45e', .02);
});
// 8. bỏ tem, không bỏ hạn
V('Bạn đọc đúng rồi', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Bạn đọc đúng rồi');
  big('BỎ TEM', 540, 360, pop(f, T('bỏ tem, không') - 2), 180, '#fff6e6', -.03);
  big('KHÔNG BỎ HẠN', 540, 600, pop(f, T('không bỏ hạn') - 2), 108, '#c23b3f', .02);
  ZCAL(540, 1000, 1.2 * pop(f, a + 4), 'HẠN', '??/??', Math.sin(f * .07) * .04, prog(f, T('không bỏ hạn'), T('không bỏ hạn') + 30));
  ZTI(180, 1300, .5, { expr: 'smug', arms: 'hold', f });
});
// 9. giấy tờ đăng kiểm?
V('Vậy giấy tờ', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Vậy giấy tờ');
  big('GIẤY TỜ', 540, 330, pop(f, a), 190, '#fff6e6', -.03);
  big('ĐĂNG KIỂM?', 540, 560, pop(f, a + 8), 140, '#ffe45e', .02);
  ZCERT(540, 1000, 1.2 * pop(f, a + 4), Math.sin(f * .07) * .05);
  big('?', 800, 840, pop(f, a + 12), 220, '#fff6e6', .2);
  ZTI(180, 1300, .5, { expr: 'shock', arms: 'think', f });
});
// 10. bản điện tử
V('Theo nghị định này', f => {
  ZBG(f, '#8fd0f5', '#5f9be6');
  const a = T('Theo nghị định này');
  ZPH(540, 1000, 1.3 * pop(f, a), () => { box(-148, -300, 296, 600, 0, '#e8f2ff', 0); ZCERT(0, 0, .85, 0); });
  big('BẢN ĐIỆN TỬ', 540, 370, pop(f, T('cấp dưới dạng') - 2), 150, '#fff6e6', -.02);
  big('GIẤY CHỨNG NHẬN', 540, 540, pop(f, a + 4), 88, '#ffe45e', .01);
  ZTICK(820, 1280, 1.6 * pop(f, T('bản điện tử')));
});
// 11. in ra, đóng dấu
V('Nếu chủ xe yêu cầu', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Nếu chủ xe yêu cầu'), b = T('đóng dấu');
  big('NẾU CHỦ XE', 540, 330, pop(f, a), 130, '#fff6e6', -.02);
  big('YÊU CẦU', 540, 490, pop(f, a + 4), 150, '#c23b3f', .02);
  ZPH(240, 1010, .7, () => { box(-148, -300, 296, 600, 0, '#e8f2ff', 0); ZCERT(0, 0, .85, 0); });
  limb([[400, 1010], [470, 1010]], '#e8484c', 20); poly([[470, 960], [540, 1010], [470, 1060]], '#e8484c', 6);
  ZPRINT(760, 1060, 1.1 * pop(f, T('được in ra') - 2), prog(f, T('được in ra'), T('được in ra') + 30));
  ZSTAMP(760, 780, 1.2 * pop(f, b - 2), -.12);
});
// 12. vì sao bỏ tem?
V('Vì sao lại bỏ tem', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Vì sao lại bỏ tem');
  big('VÌ SAO', 540, 360, pop(f, a), 200, '#fff6e6', -.03);
  big('BỎ TEM?', 540, 600, pop(f, a + 8), 190, '#ffe45e', .02);
  ZSTICK(540, 1000 + Math.sin(f * .1) * 14, 2.0 * pop(f, a + 4), Math.sin(f * .08) * .25);
  big('?', 250, 900, pop(f, a + 14), 200, '#fff6e6', -.2); big('?', 830, 1100, pop(f, a + 18), 200, '#fff6e6', .2);
});
// 13. dữ liệu điện tử
V('Đại ý', f => {
  ZBG(f, '#8fd0f5', '#5f9be6');
  const a = T('Đại ý');
  big('DỮ LIỆU', 540, 330, pop(f, a), 170, '#fff6e6', -.03);
  big('ĐIỆN TỬ', 540, 540, pop(f, T('nằm trong dữ liệu') - 2), 170, '#ffe45e', .02);
  ZDB(540, 1050, 1.15 * pop(f, a + 4), f);
});
// 14. tem không bắt buộc
V('nên miếng giấy', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('nên miếng giấy'), b = T('không còn là thứ');
  ZSTICK(540, 960, 2.4 * pop(f, a), Math.sin(f * .07) * .06);
  ZSTOP(770, 1150, 1.0 * pop(f, b), '✖');
  big('KHÔNG', 540, 340, pop(f, b - 2), 170, '#c23b3f', -.03);
  big('BẮT BUỘC', 540, 560, pop(f, b + 4), 150, '#fff6e6', .02);
});
// 15. tem còn một việc khác
V('Lâu nay', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  const a = T('Lâu nay');
  ZGLASS(540, 1010, 1.12, 0, { f });
  big('TEM CÒN', 540, 330, pop(f, a), 160, '#fff6e6', -.03);
  big('VIỆC KHÁC', 540, 540, pop(f, T('một việc khác') - 2), 150, '#ffe45e', .02);
  ZTI(180, 1300, .5, { expr: 'smug', arms: 'think', f });
});
// 16. nhắc bạn (cách nhìn của video)
V('Theo cách nhìn', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Theo cách nhìn'), b = T('nó còn là thứ');
  ZTAG(540, 360, pop(f, a), 'CÁCH NHÌN CỦA VIDEO', '#fff6e6', 54, 760);
  ZSTICK(400, 960, 1.9 * pop(f, a + 4), -.1);
  ZBELL(730, 940, 1.5 * pop(f, b), f, f > b);
  big('NHẮC BẠN', 540, 560, pop(f, T('thứ nhắc bạn') - 2), 170, '#ffe45e', .02);
});
// 17. nhìn lên kính, nhớ đi đăng kiểm
V('Cứ nhìn lên kính', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  const a = T('Cứ nhìn lên kính'), b = T('là nhớ đi');
  ZGLASS(540, 1010, 1.12, 0, { f });
  ZRING(f, T('thấy tem'), T('thấy tem') + 36, 540 - 290 * 1.12, 1010 - 90 * 1.12, 100);
  big('NHÌN LÊN KÍNH', 540, 330, pop(f, a), 125, '#fff6e6', -.02);
  big('SẮP HẾT HẠN', 540, 520, pop(f, T('thấy tem') - 2), 125, '#c23b3f', .02);
  ZTICK(820, 1330, 1.8 * pop(f, b));
  ZTI(180, 1300, .5, { expr: 'happy', arms: 'up', f });
});
// 18. không còn tem để liếc
V('Giờ không còn tem', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  const a = T('Giờ không còn tem');
  ZGLASS(540, 1010, 1.12, 1, { f, q: true });
  big('KHÔNG CÒN', 540, 330, pop(f, a), 140, '#fff6e6', -.03);
  big('TEM ĐỂ LIẾC', 540, 540, pop(f, a + 8), 120, '#c23b3f', .02);
  ZTI(190, 1300, .5, { expr: 'shock', arms: 'shrug', f });
});
// 19. nghĩa vụ không đổi
V('Điều này quan trọng', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Điều này quan trọng'), b = T('nghĩa vụ đăng kiểm');
  big('NGHĨA VỤ', 540, 330, pop(f, b - 2), 170, '#c23b3f', -.03);
  big('KHÔNG ĐỔI', 540, 540, pop(f, T('không thay đổi') - 2), 170, '#fff6e6', .02);
  ZCAL(540, 1030, 1.45 * pop(f, a), 'ĐĂNG KIỂM', 'ĐỊNH KỲ', Math.sin(f * .06) * .03, prog(f, T('định kỳ'), T('định kỳ') + 30));
});
// 20. Dân Trí: Cục Đăng kiểm nhắc hạn
V('Theo Dân Trí', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Theo Dân Trí'), b = T('Cục Đăng kiểm');
  ZNEWS(330, 960, 1.15 * pop(f, a), -.06);
  ZPH(780, 1000, .85 * pop(f, b), () => { box(-148, -300, 296, 600, 0, '#8fd0f5', 0); ZBELL(0, 0, 1.2, f, true); }, { rot: .06 });
  big('NHẮC HẠN', 540, 400, pop(f, b), 150, '#fff6e6', -.02);
  big('QUA SỐ ĐIỆN THOẠI', 540, 580, pop(f, T('qua số điện thoại') - 3), 84, '#ffe45e', .01);
});
// 21. từ năm mới, điện thoại thay miếng giấy
V('Tức là từ năm mới', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Tức là từ năm mới'), b = T('không còn là miếng');
  ZSTICK(300, 950, 1.8, -.1);
  ZSTOP(430, 1090, .9 * pop(f, b), '✖');
  ZPH(780, 1000, .95 * pop(f, T('người nhắc bạn') - 2), () => { box(-148, -300, 296, 600, 0, '#8fd0f5', 0); ZBELL(0, 0, 1.2, f, true); }, { rot: .05 });
  big('NĂM MỚI', 540, 330, pop(f, a), 170, '#fff6e6', -.03);
  big('AI NHẮC?', 540, 520, pop(f, T('người nhắc bạn') - 2), 150, '#c23b3f', .02);
});
// 22. điện thoại trong túi
V('Mà là chiếc điện thoại', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  const a = T('Mà là chiếc điện thoại');
  big('ĐIỆN THOẠI', 540, 330, pop(f, a), 150, '#fff6e6', -.03);
  big('TRONG TÚI', 540, 540, pop(f, T('trong túi') - 2), 170, '#3b5f9c', .02);
  ZPOCKET(540, 1020, 1.5 * pop(f, a + 4), f);
});
// 23. im lặng
V('Chiếc điện thoại mà', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Chiếc điện thoại mà'), b = T('chế độ im lặng');
  ZPH(540, 1010, 1.3 * pop(f, a), () => { box(-148, -300, 296, 600, 0, '#d9d3e6', 0); ZBELL(0, 0, 1.3, f, false, f > b); });
  big('IM LẶNG', 540, 340, pop(f, b), 190, '#fff6e6', -.03);
  ZTI(180, 1300, .5, { expr: 'smug', arms: 'shrug', f });
});
// 24. lướt mà không đọc
V('hay lướt mà', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('hay lướt mà');
  ZPH(540, 1090, 1.2, () => { box(-148, -300, 296, 600, 0, '#f6f1e8', 0); for (let i = 0; i < 4; i++) { const t = prog(f, a + i * 8, a + i * 8 + 18); ZNOTI(-140 * t * t * 6 + 0, -190 + i * 110, 260, ['#e6dff2', '#ffe3e6', '#dff2e6', '#e6eaff'][i]); } });
  big('LƯỚT QUA', 540, 340, pop(f, a), 180, '#fff6e6', -.03);
  big('KHÔNG ĐỌC', 540, 560, pop(f, T('không đọc') - 2), 150, '#ffe45e', .02);
});
// 25. hai gợi ý
V('Nên mình gợi ý', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Nên mình gợi ý'), b = T('đây là gợi ý');
  big('HAI GỢI Ý', 540, 360, pop(f, a), 190, '#fff6e6', -.03);
  big('1', 300, 900, pop(f, a + 6), 330, '#c23b3f', -.05); big('2', 780, 900, pop(f, a + 12), 330, '#2c8a50', .05);
  ZTAG(540, 1180, pop(f, b), 'GỢI Ý CỦA VIDEO', '#fff6e6', 56, 640);
  ZTAG(540, 1290, pop(f, T('không phải quy định')), 'KHÔNG PHẢI QUY ĐỊNH', '#ffe3e6', 56, 760);
});
// 26. gợi ý một: ghi lịch
V('Một,', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  const a = T('Một,'), b = T('đặt báo trước');
  big('1. GHI LỊCH', 540, 330, pop(f, a), 140, '#c23b3f', -.02);
  ZPH(540, 890, 1.0 * pop(f, a + 4), () => { box(-148, -300, 296, 600, 0, '#f6f1e8', 0); ZCAL(0, -20, .72, 'HẠN', 'ĐĂNG KIỂM', 0, prog(f, T('ngày hết hạn') + 10, T('ngày hết hạn') + 40)); });
  ZBELL(830, 760, 1.1 * pop(f, b), f, f > b);
  big('BÁO TRƯỚC', 540, 1300, pop(f, b), 100, '#fff6e6', .01);
});
// 27. gợi ý hai: số điện thoại
V('Hai, kiểm', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Hai, kiểm'), b = T('còn đang dùng');
  big('2. KIỂM TRA SỐ', 540, 330, pop(f, a), 125, '#2c8a50', -.02);
  ZPH(540, 880, 1.0 * pop(f, a + 4), () => { box(-148, -300, 296, 600, 0, '#f6f1e8', 0); box(-120, -120, 240, 90, 20, '#e6dff2', 6); for (let i = 0; i < 3; i++) ell(-70 + i * 70, -75, 14, 14, INK, 0); words('SỐ XE', 0, 40, 54, INK); });
  ZTICK(800, 1150, 1.5 * pop(f, b));
  big('CÒN DÙNG?', 540, 1300, pop(f, b), 105, '#fff6e6', .01);
});
// 28. nhắn vào số đã bỏ
V('Vì nếu tin nhắn', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Vì nếu tin nhắn'), b = T('số đã bỏ');
  ZPH(300, 960, .9, () => { box(-148, -300, 296, 600, 0, '#8fd0f5', 0); ZBELL(0, 0, 1.2, f, true); });
  const p = easeOut(prog(f, a + 6, a + 40)); ZENV(lerp(330, 760, p), lerp(900, 960, p) - Math.sin(p * Math.PI) * 120, 1.0, p * .5);
  ZPH(800, 1010, .75 * pop(f, b), () => { box(-148, -300, 296, 600, 0, '#9f98b4', 0); words('SỐ CŨ', 0, 0, 62, '#fff6e6'); }, { col: '#5a5568', rot: .1 });
  big('SỐ BỎ', 540, 340, pop(f, b - 2), 190, '#fff6e6', -.03);
  big('TỪ LÂU', 540, 560, pop(f, T('từ lâu') - 2), 170, '#ffe45e', .02);
});
// 29. người nhận là người khác
V('thì người nhận', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('thì người nhận');
  ZPERSON(780, 1120, 1.5 * pop(f, a), '#8a8498');
  big('?', 780, 860, pop(f, a + 6), 230, '#fff6e6', .1);
  ZENV(420, 1000 + Math.sin(f * .1) * 12, 1.4 * pop(f, a - 2), -.15);
  big('NGƯỜI', 540, 330, pop(f, a), 170, '#fff6e6', -.03);
  big('KHÁC NHẬN', 540, 540, pop(f, a + 8), 150, '#ffe45e', .02);
  ZTI(160, 1300, .5, { expr: 'shock', arms: 'flail', f });
});
// 30. kính sạch hơn, lịch đầy hơn
V('Tóm lại', f => {
  ZBG(f, '#cfeaff', '#8fd0f5', 'rgba(255,255,255,.3)');
  const a = T('Tóm lại'), b = T('lịch của bạn');
  ZGLASS(300, 930, .62 * pop(f, a), 1, { f, sparkle: true });
  big('KÍNH SẠCH', 300, 520, pop(f, T('kính xe sạch') - 2), 80, '#fff6e6', -.02);
  const k = pop(f, b - 2);
  at(780, 930, 1.0 * k, () => { box(-190, -230, 380, 460, 22, '#fff6e6', 10); box(-190, -230, 380, 80, 22, '#e8484c', 10); box(-190, -190, 380, 40, 0, '#e8484c', 0);
    for (let i = 0; i < 12; i++) { const r = Math.floor(i / 3), c = i % 3, t = prog(f, b + 4 + i * 4, b + 12 + i * 4); if (t > 0) { ell(-100 + c * 100, -90 + r * 90, 32 * t, 32 * t, ['#ffc93c', '#e8484c', '#6fb0d8'][i % 3], 6); } } });
  big('LỊCH ĐẦY', 780, 520, pop(f, b), 80, '#c23b3f', .02);
});
// 31. trước đây tem nhắc bạn
V('Trước đây', f => {
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  const a = T('Trước đây'), b = T('tem nhắc bạn');
  big('TRƯỚC ĐÂY', 540, 330, pop(f, a), 160, '#fff6e6', -.03);
  ZSTICK(540, 860, 2.3 * pop(f, b - 2), Math.sin(f * .08) * .08);
  ZBELL(840, 700, 1.0 * pop(f, b), f, true);
  big('TEM NHẮC', 540, 1150, pop(f, b), 150, '#c23b3f', .02);
});
// 32. từ giờ bạn nhắc chính mình
V('Từ giờ', f => {
  ZBG(f, '#b9a6e0', '#7d6bb0');
  const a = T('Từ giờ'), b = T('bạn nhắc chính mình');
  big('TỪ GIỜ', 540, 330, pop(f, a), 190, '#fff6e6', -.03);
  big('BẠN NHẮC', 540, 560, pop(f, b), 160, '#ffe45e', .02);
  ZTI(280, 1200, .75 * pop(f, a + 4), { expr: 'happy', arms: 'point', f });
  ZCAL(790, 1000, .85 * pop(f, b), 'HẠN', 'ĐĂNG KIỂM', Math.sin(f * .07) * .04, prog(f, b + 6, b + 36));
});
// 33. kết: ai nhắc bạn?
V('Bạn có hay nhớ', f => {
  const a = T('Bạn có hay nhớ');
  ZBG(f, '#ffe9b0', '#f6b04a', 'rgba(255,255,255,.22)');
  ZCAL(360, 950, .95 * pop(f, a), 'HẠN', 'ĐĂNG KIỂM', Math.sin(f * .07) * .04, prog(f, T('đăng kiểm xe') , T('đăng kiểm xe') + 30));
  ZBELL(800, 950, 1.4 * pop(f, T('đợi ai đó') - 4), f, f > T('đợi ai đó'));
  ZTI(140, 1300, .5, { expr: 'smug', arms: 'think', f });
  big('AI NHẮC', 540, 330, pop(f, a), 190, '#fff6e6', -.03);
  big('BẠN?', 540, 560, pop(f, a + 8), 200, '#c23b3f', .02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); ZSRC(f, T('Chuyện này nằm') - 3, T('Bạn đọc đúng rồi') - 3, 'Nguồn: Nghị định 89/2026/NĐ-CP'); ZSRC(f, T('Theo Dân Trí') - 3, T('Tức là từ năm mới') - 3, 'Nguồn: Dân Trí 22/12/2026'); }]; });
film(SHOTS, [T('Chuyện này nằm') - 3, T('Vậy giấy tờ') - 3, T('Lâu nay') - 3, T('Theo Dân Trí') - 3, T('Nên mình gợi ý') - 3, T('Tóm lại') - 3, T('Bạn có hay nhớ') - 3]);
