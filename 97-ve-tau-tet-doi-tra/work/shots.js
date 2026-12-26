const TOTAL = 3822, PHR = [[0, 37, "Bạn mua được vé tàu Tết,"], [44, 60, "rồi đổi ý."], [78, 129, "Bạn nghĩ cùng lắm mất vài chục nghìn đồng."], [147, 170, "Nhưng có những ngày,"], [170, 210, "trả vé tàu Tết có thể mất"], [210, 251, "tới ba mươi phần trăm giá vé."], [269, 328, "Vậy phí đổi trả vé tàu Tết tính như thế nào?"], [347, 388, "Ngành đường sắt mở bán khoảng ba"], [388, 429, "trăm nghìn vé Tết Đinh Mùi từ"], [429, 470, "tám giờ ngày năm tháng chín năm"], [470, 511, "hai nghìn không trăm hai mươi sáu."], [531, 570, "Đợt vận tải Tết kéo dài từ"], [570, 609, "ngày hai mươi ba tháng một đến"], [609, 649, "ngày hai mươi lăm tháng hai năm"], [649, 688, "hai nghìn không trăm hai mươi bảy."], [705, 721, "Theo các báo,"], [726, 758, "có năm mươi bảy đoàn tàu,"], [767, 802, "với hơn tám trăm toa xe."], [819, 856, "Trước tiên là chuyện giá vé."], [874, 938, "Bạn mua vé có cự ly trên chín trăm cây số,"], [948, 988, "trước ngày đi ít nhất mười ngày,"], [998, 1036, "thuộc những khoảng thời gian được quy định,"], [1045, 1077, "thì có thể được giảm từ"], [1077, 1110, "năm đến hai mươi phần trăm."], [1130, 1177, "Một số đoàn tàu Thống Nhất chạy vào những"], [1177, 1230, "ngày nhất định được giảm ba đến năm phần trăm."], [1249, 1292, "Mua vé khứ hồi thì được giảm"], [1292, 1335, "năm phần trăm giá vé lượt về."], [1352, 1382, "Sinh viên được giảm từ"], [1382, 1418, "mười đến hai mươi phần trăm,"], [1425, 1436, "tùy trường hợp."], [1454, 1499, "Nhưng có một điều nhiều người không để ý."], [1517, 1556, "Các mức giảm này không cộng dồn."], [1576, 1624, "Mỗi hành khách chỉ được hưởng một ưu"], [1624, 1671, "đãi cao nhất mà mình đủ điều kiện."], [1689, 1722, "Giờ đến phần bạn cần nhất:"], [1727, 1753, "đổi và trả vé."], [1772, 1815, "Trong các ngày cao điểm vận tải Tết,"], [1825, 1842, "khi trả vé,"], [1842, 1905, "bạn bị khấu trừ tới ba mươi phần trăm giá vé."], [1924, 1972, "Vé cá nhân phải đổi hoặc trả chậm"], [1972, 2027, "nhất hai mươi bốn giờ trước giờ tàu chạy."], [2043, 2088, "Còn ngoài thời gian cao điểm thì sao?"], [2108, 2130, "Đổi vé cá nhân,"], [2139, 2166, "trước giờ tàu chạy từ"], [2166, 2199, "hai mươi bốn giờ trở lên,"], [2210, 2246, "phí là năm phần trăm giá vé."], [2264, 2297, "Trả vé trước giờ tàu chạy"], [2297, 2336, "từ hai mươi bốn giờ trở lên,"], [2347, 2369, "phí là mười phần trăm."], [2388, 2448, "Trả vé từ bốn giờ đến dưới hai mươi bốn giờ,"], [2452, 2491, "phí tăng lên hai mươi phần trăm."], [2509, 2552, "Còn dưới bốn giờ trước giờ tàu chạy,"], [2560, 2591, "bạn không được trả vé nữa."], [2609, 2643, "Mức phí đổi trả thấp nhất"], [2643, 2683, "là hai mươi nghìn đồng mỗi vé."], [2700, 2745, "Bạn thấy sự khác biệt rồi chứ."], [2764, 2819, "Đổi vé và trả vé tính phí khác nhau."], [2836, 2872, "Trả vé ngày cao điểm đắt"], [2872, 2908, "hơn nhiều so với ngày thường."], [2927, 2975, "Vậy bạn nên làm gì trước khi bấm mua?"], [2995, 3027, "Xác định chắc lịch trình,"], [3027, 3059, "ngày đi và ga đến."], [3077, 3111, "Kiểm tra kỹ thông tin cá nhân,"], [3122, 3136, "ga đi,"], [3139, 3151, "ga đến,"], [3159, 3199, "ngày giờ tàu trước khi thanh toán."], [3218, 3245, "Mua vé qua các kênh"], [3245, 3278, "chính thức của ngành đường sắt."], [3297, 3342, "Mỗi hành khách được mua tối đa mười"], [3342, 3387, "vé chiều đi và mười vé chiều về."], [3403, 3419, "Một lưu ý."], [3430, 3462, "Các mức phí trong video lấy"], [3462, 3500, "từ bài báo tổng hợp tháng chín,"], [3510, 3543, "hai nghìn không trăm hai mươi sáu."], [3560, 3579, "Trước khi mua,"], [3584, 3622, "bạn nên xem lại tại quầy"], [3622, 3667, "vé hoặc kênh bán vé chính thức."], [3686, 3745, "Vé rẻ nhất không phải lúc bạn mua giảm giá."], [3764, 3806, "Mà là vé bạn không phải trả lại."]];
const SKN = '#f6c9a0';
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
const G = (x, y, s, t, col = '#fff6e6', size = 58) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1000, ctx.measureText(t).width + 70); box(-w / 2, -58, w, 116, 26, col, 9); words(t, 0, 4, size, INK); }); };
const ZFMT = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, t) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 34px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(t).width; ctx.fillStyle = 'rgba(30,20,60,.6)'; ctx.beginPath(); ctx.roundRect(28, 108, w + 24, 46, 14); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(t, 40, 131); ctx.restore(); } };
const ZSTN = (f, a = '#8cc4e8', b = '#f6dcae', fl = '#b9a99a') => {
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 1700);
  for (let i = 0; i < 8; i++) box(-80 + i * 170, 900 - rnd(i + 3) * 300, 140, 800, 6, i % 2 ? 'rgba(120,130,175,.55)' : 'rgba(100,112,160,.55)', 6);
  for (let i = 0; i < 3; i++) { const x = ((f * (.6 + i * .3) + i * 400) % 1700) - 300; ell(x, 330 + i * 120, 120, 44, 'rgba(255,255,255,.55)', 0); }
  box(-300, 1240, 1700, 700, 0, fl, 8); box(-300, 1240, 1700, 36, 0, '#f2d36b', 0);
};
const ZTRAIN = (x, y, s, f, n = 3, col = '#c8433f', dir = 1) => at(x, y, s, () => {
  const j = Math.sin(f * 1.1) * 2;
  ctx.save(); ctx.translate(0, j);
  box(-380, -310, 380, 270, 46, col, 10); poly([[0, -300], [70, -140], [70, -40], [0, -40]], col, 10); box(-340, -250, 120, 100, 14, '#bfe6f5', 7); box(-190, -250, 130, 100, 14, '#bfe6f5', 7);
  box(-380, -150, 450, 40, 0, '#ffd24a', 6); ell(50, -120, 22, 22, '#fff1a6', 6); box(-250, -350, 80, 50, 12, '#4d535e', 7);
  for (const wx of [-300, -210, -60]) ell(wx, -36, 34, 34, '#3f3a46', 8);
  for (let i = 0; i < n; i++) {
    const ox = -400 - i * 470;
    limb([[ox + 20, -90], [ox - 0, -90]], '#4d535e', 14);
    box(ox - 440, -290, 430, 250, 30, '#eef0f6', 9); box(ox - 440, -170, 430, 44, 0, col, 6);
    for (let k = 0; k < 4; k++) box(ox - 410 + k * 100, -250, 76, 80, 14, '#9fd0f0', 6);
    for (const wx of [-340, -110]) ell(ox + wx, -36, 34, 34, '#3f3a46', 8);
  }
  ctx.restore();
}, 0, dir);
const ZTICKET = (x, y, s, o = {}) => at(x, y, s, () => {
  const bite = o.bite || 0, col = o.col || '#fff6e6', W0 = 600;
  box(-300, -170, W0 * (1 - bite), 340, 26, col, 10);
  box(-300, -170, W0 * (1 - bite), 76, 26, o.head || '#3f74b5', 10); box(-300, -120, W0 * (1 - bite), 26, 0, o.head || '#3f74b5', 0);
  if (bite < .45) words(o.title || 'VÉ TÀU TẾT', -300 + W0 * (1 - bite) / 2, -134, 54, '#fff6e6', 8);
  for (let i = 0; i < 3; i++) box(-250, -60 + i * 56, i === 2 ? 240 : 340 * (1 - bite * .6), 24, 10, '#cfc6d8', 0);
  for (let i = 0; i < 6; i++) box(-130 + i * 40 - 170, 162, 4, 8, 2, '#cfc6d8', 0);
  if (bite > 0) { const dx = 36 * easeOut(Math.min(1, bite * 3.4)); at(-300 + W0 * (1 - bite) + dx, 0 + bite * 40, 1, () => { box(0, -170, W0 * bite, 340, 26, '#e8484c', 10); if (o.label) words(o.label, W0 * bite / 2, 0, o.lsize || 100, '#fff6e6', 14); }, bite * .35); }
}, o.rot || 0);
const ZSTAMP = (x, y, s, t, col = '#e8484c', size = 90, rot = -.1) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 70; ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.fillStyle = 'rgba(255,246,230,.85)'; ctx.beginPath(); ctx.roundRect(-w / 2, -size * .85, w, size * 1.7, 24); ctx.fill(); ctx.stroke(); ctx.restore(); words(t, 0, 4, size, col, 0); }, rot); };
const ZCLK = (x, y, s, ang, col = '#fff6e6', ring = 0, rc = '#e8484c') => at(x, y, s, () => {
  ell(0, 0, 190, 190, col, 12);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.sin(a) * 150, -Math.cos(a) * 150], [Math.sin(a) * 172, -Math.cos(a) * 172]], INK, 8); }
  if (ring > 0) { ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = rc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 226, -Math.PI / 2, -Math.PI / 2 + ring * TAU); ctx.stroke(); ctx.restore(); }
  limb([[0, 0], [Math.sin(ang) * 130, -Math.cos(ang) * 130]], INK, 14); limb([[0, 0], [Math.sin(ang / 12) * 85, -Math.cos(ang / 12) * 85]], INK, 20); ell(0, 0, 16, 16, '#e8484c', 5);
});
const ZCAL = (x, y, s, title, hl = [], col = '#e8484c') => at(x, y, s, () => {
  box(-260, -280, 520, 560, 28, '#fff6e6', 12); box(-260, -280, 520, 110, 28, col, 12); box(-260, -220, 520, 50, 0, col, 0); words(title, 0, -224, 60, '#fff6e6', 8);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const i = r * 7 + c, on = hl.includes(i); box(-226 + c * 70, -140 + r * 84, 58, 66, 10, on ? col : '#e6dfea', on ? 6 : 0); }
});
const ZSWAP = (x, y, s, f, col = '#4c9a72') => at(x, y, s, () => { const r = f * .04; for (const d of [0, Math.PI]) { ctx.save(); ctx.lineWidth = 34; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 130, d + r, d + r + 2.3); ctx.stroke(); ctx.restore(); const a = d + r + 2.3, px = Math.cos(a) * 130, py = Math.sin(a) * 130; poly([[px + Math.cos(a + 1.57) * 50, py + Math.sin(a + 1.57) * 50], [px + Math.cos(a + 1.57 - 2.2) * 60, py + Math.sin(a + 1.57 - 2.2) * 60], [px + Math.cos(a - 1.57 + 2.2) * 60 + 0, py + Math.sin(a - 1.57 + 2.2) * 60]], col, 5); } });
const ZCHECK = (x, y, s, on, bad = 0) => at(x, y, s, () => { box(-48, -48, 96, 96, 16, '#fff6e6', 9); if (on) { if (bad) { limb([[-24, -24], [24, 24]], '#e8484c', 16); limb([[24, -24], [-24, 24]], '#e8484c', 16); } else limb([[-24, 0], [-6, 22], [28, -24]], '#2c8a50', 16); } });
const ZCHIP = (x, y, s, t, col, size = 62, w = 420) => { if (s > 0) at(x, y, s, () => { box(-w / 2, -size * .85, w, size * 1.7, 28, col, 10); words(t, 0, 4, size, INK, 0); }); };
const ZPIN = (x, y, s) => at(x, y, s, () => { poly([[0, 0], [-60, -100], [60, -100]], '#e8484c', 8); ell(0, -130, 70, 70, '#e8484c', 9); ell(0, -130, 26, 26, '#fff6e6', 5); });
const ZPHONE = (x, y, s, f, btn = 1) => at(x, y, s, () => { box(-170, -300, 340, 600, 48, '#2f2430', 10); box(-146, -250, 292, 500, 20, '#fff6e6', 0); words('VÉ TÀU TẾT', 0, -190, 48, INK); box(-110, -140, 220, 110, 14, '#cfeaff', 6); box(-110, -10, 220, 40, 10, '#e6dfea', 0); const pl = 1 + Math.sin(f * .3) * .06; at(0, 140, pl, () => { box(-110, -45, 220, 90, 40, '#4c9a72', 8); words('MUA', 0, 4, 54, '#fff6e6', 8); }); });
const ZCOUNTER = () => { box(-60, 1000, 1200, 340, 22, '#8a5233', 11); box(-60, 980, 1200, 50, 14, '#a8663c', 9); box(540, 380, 440, 340, 18, '#d9c9a8', 10); box(570, 410, 380, 280, 10, '#bfe6f5', 6); };
const ZCAP = (x, y, s) => at(x, y, s, () => { poly([[-110, 0], [0, -34], [110, 0], [0, 30]], '#2f2430', 7); box(-60, 0, 120, 44, 10, '#2f2430', 7); limb([[110, 0], [120, 70]], '#ffd24a', 8); ell(120, 80, 12, 12, '#ffd24a', 4); });

// ---------- cảnh ----------
// 1. móc: vé bị cắn mất 30%
V(null, f => { ZSTN(f, '#7fb8e0', '#f6d9a0'); ZTRAIN(((f * 17) % 3200) - 1000, 1130, .62, f, 4, '#c8433f');
  const sh = f > 22 && f < 36 ? Math.sin(f * 2.2) * 8 : 0; ZTICKET(540 + sh, 930, 1.2, { bite: .3 * easeOut(prog(f, 22, 46)), label: '30%', lsize: 110, rot: -.05 });
  big('TRẢ VÉ TẾT', 540, 440, pop(f, 3), 150, '#fff6e6', -.02); big('MẤT TỚI 30%?', 540, 640, pop(f, 14), 140, '#ffe45e', .02); });
// 2. đổi ý
V('rồi đổi ý', f => { ZSTN(f, '#a9b8e8', '#f2d0b0'); TI(540, 1330, 1.05, { expr: 'sad', arms: 'think', f });
  at(540, 560, pop(f, T('rồi đổi ý') - 2), () => { ell(0, 0, 330, 200, '#fff6e6', 10); ZTICKET(-80, 0, .42, {}); words('?', 190, -10, 150, '#c23b3f', 14); });
  big('ĐỔI Ý!', 540, 290, K(f, 'rồi đổi ý'), 170, '#ffe45e', -.03); });
// 3. vài chục nghìn
V('Bạn nghĩ cùng lắm', f => { ZSTN(f, '#bfe6c8', '#f6e6b0'); TI(300, 1330, 1.05, { expr: 'smug', arms: 'hips', f });
  for (let i = 0; i < 4; i++) { const s = pop(f, T('Bạn nghĩ cùng lắm') + 12 + i * 6); coin(660 + (i % 2) * 140, 1000 - Math.floor(i / 2) * 110 + (i % 2) * 30, 1.4 * s); }
  big('VÀI CHỤC', 540, 430, K(f, 'Bạn nghĩ cùng lắm'), 170, '#fff6e6', -.02); big('NGHÌN ĐỒNG?', 540, 640, K(f, 'mất vài chục', 4), 120, '#ffe45e', .02); });
// 4. nhưng có những ngày: mất 30%
V('Nhưng có những ngày', f => { box(-300, -300, 1700, 2600, 0, '#7a2f3a', 0); sunburst(f, '#a8343a', '#c24048'); const b = .3 * easeOut(prog(f, T('mất tới ba mươi') - 6, T('mất tới ba mươi') + 16));
  big('NHƯNG CÓ NGÀY…', 540, 380, K(f, 'Nhưng có những ngày'), 88, '#fff6e6', -.02);
  ZTICKET(540, 880, 1.3, { bite: b, label: '30%', lsize: 120, head: '#3f74b5' });
  big('MẤT TỚI 30%', 540, 1230, K(f, 'mất tới ba mươi', 2), 130, '#ffe45e', .02); });
// 5. phí đổi trả
V('Vậy phí đổi trả', f => { ZSTN(f, '#b9a8e8', '#f6dcae'); ZSWAP(300, 900, 1.2, f); ZTICKET(640, 900, .75, {});
  big('PHÍ ĐỔI TRẢ?', 540, 420, pop(f, T('Vậy phí đổi trả') - 2), 150, '#fff6e6', -.02); TI(250, 1330, .85, { expr: 'strain', arms: 'shrug', f }); });
// 6. mở bán 300.000 vé
V('Ngành đường sắt mở bán', f => { ZSTN(f, '#ffc98a', '#ffeccf'); ZTRAIN(1500 - prog(f, T('Ngành đường sắt mở bán') - 3, T('Ngành đường sắt mở bán') + 80) * 750 + 0, 1130, .62, f, 4, '#2c6ea8');
  const n = 300000 * easeOut(prog(f, T('Ngành đường sắt mở bán') + 5, T('tám giờ') - 4));
  big(ZFMT(n), 540, 430, pop(f, T('Ngành đường sắt mở bán') - 2), 190, '#fff6e6', -.02); big('VÉ TẾT MỞ BÁN', 540, 620, K(f, 'mở bán khoảng', 6), 105, '#ffe45e', .02);
  const q = K(f, 'tám giờ'); if (q > 0) { ZCLK(300, 910, .85 * q, 8 * TAU / 12 * 1 + .0, '#fff6e6'); G(700, 900, q, '05/09/2026', '#fff6e6', 62); G(700, 1010, q, '8 GIỜ SÁNG', '#ffe45e', 56); } });
// 7. đợt vận tải Tết: lịch
V('Đợt vận tải Tết', f => { ZSTN(f, '#a6c8f0', '#f6e1c0'); G(540, 300, pop(f, T('Đợt vận tải') - 2), 'ĐỢT VẬN TẢI TẾT', '#fff6e6', 66);
  ZCAL(290, 760, .9 * pop(f, T('Đợt vận tải') + 4), 'THÁNG 1', [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34], '#e8484c');
  const q = K(f, 'đến ngày hai mươi lăm'); ZCAL(790, 760, .9 * q, 'THÁNG 2', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24], '#3f74b5');
  const p = prog(f, T('Đợt vận tải') + 20, T('hai nghìn không trăm hai mươi bảy') + 20); box(110, 1170, 860, 60, 30, '#fff6e6', 9); box(116, 1176, 848 * p, 48, 24, '#e8484c', 0); ZTRAIN(116 + 848 * p + 20, 1250, .16, f, 3, '#c8433f');
  big('23/01', 290, 1030 + 10, K(f, 'Đợt vận tải', 6), 90, '#fff6e6'); big('25/02/2027', 790, 1040, q, 90, '#fff6e6'); });
// 8. 57 đoàn tàu, 800 toa
V('Theo các báo', f => { ZSTN(f, '#6a5aa8', '#f2a87a', '#8a7a8a'); ZTRAIN(1900 - (f - T('Theo các báo')) * 7, 1130, .8, f, 6, '#e8484c');
  big('57 ĐOÀN TÀU', 540, 400, K(f, 'có năm mươi bảy'), 150, '#fff6e6', -.02); big('HƠN 800 TOA', 540, 620, K(f, 'với hơn tám trăm'), 150, '#ffe45e', .02); });
// 9. giá vé
V('Trước tiên là chuyện', f => { ZSTN(f, '#9fd8c8', '#f6ecc0'); G(540, 300, pop(f, T('Trước tiên') - 2), 'PHẦN 1', '#fff6e6', 62); big('GIÁ VÉ', 540, 520, pop(f, T('Trước tiên') + 2), 250, '#fff6e6', -.02);
  ZTICKET(540, 920, 1.05, {}); ZSTAMP(800, 1050, K(f, 'chuyện giá vé', 4), 'GIẢM GIÁ', '#2c8a50', 70, .12); });
// 10. điều kiện giảm 5-20%
V('Bạn mua vé có cự ly', f => { ZSTN(f, '#2f3a7c', '#5a60a8', '#4a4f88'); box(60, 330, 960, 920, 40, '#fff6e6', 12); words('ĐỦ ĐIỀU KIỆN', 540, 420, 80, INK, 0);
  const rows = [['TRÊN 900 KM', 'cự ly trên'], ['TRƯỚC 10 NGÀY', 'trước ngày đi ít'], ['ĐÚNG KHUNG GIỜ', 'thuộc những khoảng']];
  rows.forEach(([t, a], i) => { const s = K(f, a); ZCHECK(170, 580 + i * 160, s, 1); at(640, 580 + i * 160, s, () => { words(t, 0, 4, 66, INK, 0); }); });
  const q = K(f, 'thì có thể được giảm'); if (q > 0) at(540, 1140, q, () => { box(-420, -80, 840, 160, 40, '#c9f0c0', 11); words('GIẢM 5–20%', 0, 6, 110, '#1f6a40', 0); }); });
// 11. một số đoàn tàu 3-5%
V('Một số đoàn tàu', f => { ZSTN(f, '#f29a6a', '#ffd8a0', '#a08070'); ZTRAIN(1700 - (f - T('Một số đoàn tàu')) * 5.5, 1060, .85, f, 4, '#3f74b5');
  big('MỘT SỐ ĐOÀN TÀU', 540, 400, pop(f, T('Một số đoàn tàu') - 2), 105, '#fff6e6', -.02); big('GIẢM 3–5%', 540, 1190, K(f, 'được giảm ba đến năm'), 170, '#ffe45e', .02); });
// 12. khứ hồi
V('Mua vé khứ hồi', f => { ZSTN(f, '#bfe0a8', '#f6ecc0'); big('KHỨ HỒI', 540, 400, pop(f, T('Mua vé khứ hồi') - 2), 170, '#fff6e6', -.02);
  const a = pop(f, T('Mua vé khứ hồi') + 4), b = K(f, 'thì được giảm'); ZTICKET(290, 800, .55 * a, { title: 'LƯỢT ĐI' }); ZTICKET(790, 1010, .55 * b, { title: 'LƯỢT VỀ', head: '#4c9a72' });
  if (b > 0) { limb([[400, 900], [520, 1000], [560, 1030]], '#fff6e6', 18); poly([[600, 1050], [540, 1050], [560, 990]], '#fff6e6', 6); }
  ZSTAMP(800, 1180, K(f, 'năm phần trăm giá vé lượt'), '−5%', '#e8484c', 100, .1); });
// 13. sinh viên
V('Sinh viên được giảm', f => { ZSTN(f, '#bfe6ff', '#fff0c0'); TI(330, 1330, 1.1, { expr: 'happy', arms: 'up', f }); const s = pop(f, T('Sinh viên') - 2); ZCAP(330, 640, 1.25 * s);
  big('SINH VIÊN', 700, 400, s, 120, '#fff6e6', -.03); ZTICKET(760, 880, .65 * s, {});
  big('GIẢM 10–20%', 740, 1120, K(f, 'mười đến hai mươi'), 84, '#ffe45e', .02); ZCHIP(700, 1240, K(f, 'tùy trường hợp'), 'TÙY TRƯỜNG HỢP', '#fff6e6', 54, 620); });
// 14. một điều không để ý
V('Nhưng có một điều', f => { box(-300, -300, 1700, 2600, 0, '#5a3a8c', 0); sunburst(f, '#6d4aa8', '#8060bc'); const s = pop(f, T('Nhưng có một điều') - 2); at(540, 800, s, () => { poly([[0, -300], [300, 220], [-300, 220]], '#ffd24a', 14); words('!', 0, 40, 330, INK, 0); });
  big('CÓ MỘT ĐIỀU', 540, 420, s, 130, '#fff6e6', -.02); });
// 15. không cộng dồn
V('Các mức giảm này', f => { box(-300, -300, 1700, 2600, 0, '#7a2f3a', 0); sunburst(f, '#a8343a', '#c24048');
  const s = pop(f, T('Các mức giảm') - 2); big('KHÔNG CỘNG DỒN', 540, 420, s, 92, '#fff6e6', -.02);
  [['5%', 190], ['10%', 540], ['20%', 890]].forEach(([t, x], i) => { const q = pop(f, T('Các mức giảm') + i * 6); at(x, 860, q, () => { ell(0, 0, 150, 150, '#fff6e6', 11); words(t, 0, 8, 100, '#1f6a40', 0); }); });
  for (const x of [365, 715]) at(x, 860, s, () => { limb([[-40, 0], [40, 0]], '#fff6e6', 22); limb([[0, -40], [0, 40]], '#fff6e6', 22); });
  for (const x of [365, 715]) cross(f, T('không cộng dồn') + 8, x, 860, 60); G(540, 1190, s, 'VÍ DỤ MINH HỌA', '#fff6e6', 50); });
// 16. chỉ một mức cao nhất
V('Mỗi hành khách chỉ', f => { ZSTN(f, '#a8e0b8', '#f6f0c0'); const s = pop(f, T('Mỗi hành khách chỉ') - 2); big('CHỈ MỘT MỨC', 540, 380, s, 130, '#fff6e6', -.02);
  const w = prog(f, T('đãi cao nhất') - 6, T('đãi cao nhất') + 14);
  [['5%', 190], ['10%', 540], ['20%', 890]].forEach(([t, x], i) => { const q = pop(f, T('Mỗi hành khách chỉ') + i * 5); ctx.save(); ctx.globalAlpha = i < 2 ? 1 - .65 * w : 1; at(x, 800 - (i === 2 ? 40 * easeOut(w) : 0), q * (i === 2 ? 1 + .25 * easeOut(w) : 1), () => { if (i === 2 && w > 0) ell(0, 0, 200, 200, 'rgba(255,228,94,.7)', 0); ell(0, 0, 150, 150, '#fff6e6', 11); words(t, 0, 8, 100, '#1f6a40', 0); }); ctx.restore(); });
  const q = K(f, 'đãi cao nhất'); G(540, 1130, q, 'CAO NHẤT MÀ BẠN ĐỦ ĐIỀU KIỆN', '#ffe45e', 46); G(540, 1260, s, 'VÍ DỤ MINH HỌA', '#fff6e6', 50); });
// 17. đổi và trả vé
V('Giờ đến phần bạn cần', f => { box(-300, -300, 1700, 2600, 0, '#1f2a5c', 0); sunburst(f, '#26336e', '#33428a'); G(540, 290, pop(f, T('Giờ đến phần') - 2), 'PHẦN 2', '#fff6e6', 62);
  big('ĐỔI', 300, 560, K(f, 'Giờ đến phần'), 200, '#fff6e6', -.04); big('&', 540, 560, K(f, 'Giờ đến phần', 6), 150, '#ffe45e'); big('TRẢ', 780, 560, K(f, 'đổi và trả vé'), 200, '#ffe45e', .04);
  ZSWAP(540, 980, 1.35, f); ZTICKET(540, 980, .6, {}); });
// 18. cao điểm: 30%
V('Trong các ngày cao điểm', f => { ZSTN(f, '#d86a6a', '#f2b08a', '#9a7a7a'); G(540, 300, pop(f, T('Trong các ngày') - 2), 'NGÀY CAO ĐIỂM', '#fff6e6', 66);
  ZCAL(300, 800, .85 * pop(f, T('Trong các ngày') + 2), 'TẾT', [5, 6, 7, 8, 9, 12, 13, 14, 15, 16, 19, 20, 21, 22, 23, 26, 27, 28], '#e8484c');
  const b = .3 * easeOut(prog(f, T('bạn bị khấu trừ') + 4, T('bạn bị khấu trừ') + 26)); ZTICKET(790, 880, .62 * K(f, 'khi trả vé'), { bite: b, label: '30%', lsize: 110, head: '#3f74b5' });
  big('TỚI 30%', 540, 1180, K(f, 'bạn bị khấu trừ'), 190, '#ffe45e', -.02); });
// 19. 24 giờ trước giờ tàu
V('Vé cá nhân phải', f => { ZSTN(f, '#4a4f9a', '#8a78b8', '#5a5a88'); G(540, 300, pop(f, T('Vé cá nhân phải') - 2), 'CHẬM NHẤT 24 GIỜ', '#fff6e6', 66);
  const p = prog(f, T('Vé cá nhân phải') + 6, T('trước giờ tàu chạy.') + 4); ZCLK(540, 700, 1.05, p * TAU * 2 + 1, '#fff6e6', p, '#e8484c');
  box(100, 1120, 880, 56, 28, '#fff6e6', 9); box(104, 1124, 872 * p, 48, 24, '#e8484c', 0); ZTICKET(130, 1050, .26, {}); ZTRAIN(1010, 1196, .14, f, 2, '#c8433f'); G(540, 1260, K(f, 'trước giờ tàu chạy.'), 'TRƯỚC GIỜ TÀU CHẠY', '#ffe45e', 52); });
// 20. ngoài cao điểm
V('Còn ngoài thời gian', f => { ZSTN(f, '#9fd8e8', '#e6f4d8'); big('NGOÀI', 540, 380, pop(f, T('Còn ngoài thời gian') - 2), 190, '#fff6e6', -.03); big('CAO ĐIỂM?', 540, 600, K(f, 'cao điểm thì sao', -4), 170, '#ffe45e', .02);
  TI(540, 1330, 1.05, { expr: 'flat', arms: 'think', f }); });
// 21. đổi vé 5%
V('Đổi vé cá nhân,', f => { ZSTN(f, '#9fe0b8', '#f0f6c8'); G(540, 290, pop(f, T('Đổi vé cá nhân') - 2), 'ĐỔI VÉ', '#fff6e6', 66); ZSWAP(300, 780, 1, f); ZTICKET(720, 780, .72, {});
  big('5%', 540, 1010, K(f, 'phí là năm phần trăm giá vé'), 330, '#fff6e6', -.02); G(540, 1220, K(f, 'Đổi vé cá nhân, trước giờ'), 'TỪ 24 GIỜ TRỞ LÊN', '#fff6e6', 56); });
// 22. trả vé 10%
V('Trả vé trước giờ tàu chạy', f => { ZSTN(f, '#9fc8f0', '#e0ecf8'); G(540, 290, pop(f, T('Trả vé trước giờ') - 2), 'TRẢ VÉ', '#fff6e6', 66); ZTICKET(540, 700, .72, { rot: -.05 }); at(540, 700, .8, () => { limb([[300, 40], [420, 40]], '#e8484c', 22); poly([[420, 0], [420, 80], [480, 40]], '#e8484c', 6); });
  big('10%', 540, 1010, K(f, 'phí là mười phần trăm'), 330, '#fff6e6', -.02); G(540, 1220, K(f, 'từ hai mươi bốn giờ trở lên, phí là mười'), 'TỪ 24 GIỜ TRỞ LÊN', '#fff6e6', 56); });
// 23. 4-24 giờ: 20%
V('Trả vé từ bốn giờ', f => { ZSTN(f, '#f6c47a', '#fbe6b8'); G(540, 290, pop(f, T('Trả vé từ bốn giờ') - 2), 'TỪ 4 ĐẾN DƯỚI 24 GIỜ', '#fff6e6', 58);
  const p = prog(f, T('Trả vé từ bốn giờ'), T('phí tăng lên')); ZCLK(540, 700, 1.0, 1 + p * 3.2, '#fff6e6', .3 + p * .5, '#f08a3c');
  big('20%', 540, 1100, K(f, 'phí tăng lên hai mươi'), 300, '#e8484c', -.02); });
// 24. dưới 4 giờ: không trả
V('Còn dưới bốn giờ', f => { ZSTN(f, '#e87a7a', '#f6c0a8', '#9a7a7a'); G(540, 290, pop(f, T('Còn dưới bốn giờ') - 2), 'DƯỚI 4 GIỜ', '#fff6e6', 66);
  ZTRAIN(1500 - prog(f, T('bạn không được trả') - 6, T('bạn không được trả') + 90) * 1300, 1130, .62, f, 3, '#c8433f'); ZTICKET(540, 700, .85, { rot: -.04 });
  const s = K(f, 'bạn không được trả'); ZSTAMP(540, 720, s, 'KHÔNG TRẢ ĐƯỢC', '#e8484c', 76, -.12); });
// 25. phí tối thiểu 20.000
V('Mức phí đổi trả thấp nhất', f => { ZSTN(f, '#c8b8f0', '#f6e6d0'); G(540, 290, pop(f, T('Mức phí đổi trả') - 2), 'PHÍ THẤP NHẤT', '#fff6e6', 66); ZTICKET(540, 760, .95, {});
  coin(260, 1090, 1.6 * K(f, 'Mức phí đổi trả', 4)); coin(360, 1150, 1.3 * K(f, 'Mức phí đổi trả', 8)); big('20.000 ĐỒNG', 640, 1100, K(f, 'là hai mươi nghìn'), 100, '#fff6e6', -.02); big('MỖI VÉ', 760, 1220, K(f, 'mỗi vé'), 80, '#ffe45e', .02); });
// 26. so sánh các mức
V('Bạn thấy sự khác biệt', f => { ZSTN(f, '#d8d0f0', '#f6ecd0'); G(540, 290, pop(f, T('Bạn thấy sự') - 2), 'NGÀY THƯỜNG', '#fff6e6', 66); words('TRƯỚC GIỜ TÀU CHẠY', 540, 440, 56, INK, 0);
  const blocks = [[50, 400, '#9fe0b8', ['TỪ 24 GIỜ', 'ĐỔI 5%', 'TRẢ 10%']], [470, 270, '#ffd990', ['4–24 GIỜ', 'TRẢ 20%']], [750, 280, '#f29a9a', ['DƯỚI 4 GIỜ', 'KHÔNG TRẢ']]];
  blocks.forEach(([x, w, c, ls], i) => { const s = pop(f, T('Bạn thấy sự') + 4 + i * 10); at(x + w / 2, 820, s, () => { box(-w / 2, -150, w, 330, 20, c, 10); ls.forEach((t, k) => words(t, 0, -90 + k * 80, i === 0 ? 48 : 40, INK, 0)); }); });
  ZTRAIN(1010, 1230, .14, f, 2, '#c8433f'); }); 
// 27. cao điểm đắt hơn
V('Trả vé ngày cao điểm', f => { ZSTN(f, '#f6d0b0', '#fff0dc'); G(540, 290, pop(f, T('Trả vé ngày cao điểm') - 2), 'TRẢ VÉ', '#fff6e6', 66);
  const a = easeOut(prog(f, T('Trả vé ngày cao điểm') + 2, T('Trả vé ngày cao điểm') + 22)), b = easeOut(prog(f, T('đắt hơn nhiều') - 6, T('đắt hơn nhiều') + 20));
  words('NGÀY THƯỜNG', 330, 520, 62, INK, 0); box(110, 570, 20 * 30 * a, 120, 28, '#4c9a72', 10); words('TỚI 20%', 110 + 20 * 30 * a + 150, 630, 62, INK, 0);
  words('NGÀY CAO ĐIỂM', 360, 840, 62, INK, 0); box(110, 890, 30 * 30 * b, 120, 28, '#e8484c', 10); if (b > .5) words('TỚI 30%', 540, 950, 70, '#fff6e6', 0); });
// 28. trước khi bấm mua
V('Vậy bạn nên làm gì', f => { ZSTN(f, '#ffc98a', '#fff0d0'); big('TRƯỚC KHI', 540, 360, pop(f, T('Vậy bạn nên') - 2), 130, '#fff6e6', -.02); big('BẤM MUA', 540, 540, K(f, 'trước khi bấm mua', 4), 190, '#ffe45e', .02);
  TI(270, 1330, 1.0, { expr: 'strain', arms: 'point', f }); ZPHONE(760, 950, 1.0 * pop(f, T('Vậy bạn nên') + 4), f); });
// 29. xác định lịch trình
V('Xác định chắc lịch trình', f => { ZSTN(f, '#b8e0d8', '#f6f0d0'); G(540, 290, pop(f, T('Xác định chắc') - 2), 'BƯỚC 1', '#fff6e6', 66);
  ZCAL(320, 800, .8 * K(f, 'ngày đi và'), 'NGÀY ĐI', [10, 11, 12, 17, 18, 19], '#e8484c'); const q = K(f, 'ga đến.'); ZPIN(790, 920, 1.5 * q); G(790, 1050, q, 'GA ĐẾN', '#fff6e6', 60);
  big('LỊCH TRÌNH', 540, 440, K(f, 'Xác định chắc', 2), 120, '#ffe45e', -.02); });
// 30. kiểm tra thông tin
V('Kiểm tra kỹ thông tin', f => { ZSTN(f, '#bcd0f0', '#f6ecd8'); G(540, 290, pop(f, T('Kiểm tra kỹ') - 2), 'BƯỚC 2', '#fff6e6', 66);
  box(100, 400, 880, 860, 36, '#fff6e6', 12); words('KIỂM TRA KỸ', 540, 480, 74, INK, 0);
  [['HỌ TÊN', 'thông tin cá nhân'], ['GA ĐI', 'ga đi,'], ['GA ĐẾN', 'ga đến,'], ['NGÀY GIỜ TÀU', 'ngày giờ tàu']].forEach(([t, a], i) => { const s = pop(f, T('Kiểm tra kỹ') + 4 + i * 4); at(520, 620 + i * 150, s, () => { words(t, -120, 4, 60, INK, 0); }); ZCHECK(870, 620 + i * 150, AF(f, a) ? K(f, a) : 1, AF(f, a)); }); });
// 31. kênh chính thức
V('Mua vé qua các kênh', f => { ZSTN(f, '#9fe0b8', '#f0f8d0'); G(540, 290, pop(f, T('Mua vé qua') - 2), 'BƯỚC 3', '#fff6e6', 66);
  const s = pop(f, T('Mua vé qua') + 2); at(330, 860, s, () => { poly([[0, -280], [200, -200], [200, 40], [0, 240], [-200, 40], [-200, -200]], '#3f74b5', 13); words('✔', 0, -20, 220, '#fff6e6', 0); }); ZPHONE(780, 860, .8 * s, f);
  big('KÊNH CHÍNH THỨC', 540, 1190, K(f, 'chính thức của ngành'), 100, '#fff6e6', -.02); });
// 32. tối đa 10 vé
V('Mỗi hành khách được mua', f => { ZSTN(f, '#f6d8a8', '#fff2d8'); big('TỐI ĐA', 540, 370, pop(f, T('Mỗi hành khách được') - 2), 170, '#fff6e6', -.02);
  for (const [x, lab, a] of [[290, 'CHIỀU ĐI', 'tối đa mười'], [790, 'CHIỀU VỀ', 'mười vé chiều về']]) { const s0 = T(a); for (let i = 0; i < 10; i++) { const q = pop(f, s0 + i * 2); if (q > 0) ZTICKET(x - 20 + (i % 2) * 40, 1130 - i * 52, .34 * q, { title: '' }); } big('10', x, 500, K(f, a), 150, '#ffe45e'); G(x, 1240, K(f, a), lab, '#fff6e6', 50); } });
// 33. lưu ý
V('Một lưu ý', f => { box(-300, -300, 1700, 2600, 0, '#2f2b52', 0); sunburst(f, '#3a3568', '#4a4585'); const s = pop(f, T('Một lưu ý') - 2); big('LƯU Ý', 540, 360, s, 220, '#ffe45e', -.03);
  at(540, 860, s, () => { box(-300, -230, 600, 460, 24, '#fff6e6', 12); words('BÀI BÁO', 0, -140, 80, INK, 0); words('TỔNG HỢP', 0, -40, 70, INK, 0); words('THÁNG 9/2026', 0, 70, 80, '#c23b3f', 0); box(-200, 150, 400, 24, 10, '#cfc6d8', 0); }, -.03); });
// 34. xem lại tại quầy
V('Trước khi mua, bạn nên', f => { ZSTN(f, '#d8c8f0', '#f6e8d0'); ZCOUNTER(); G(540, 290, pop(f, T('Trước khi mua,') - 2), 'XEM LẠI', '#fff6e6', 66); TI(300, 1320, 1.0, { expr: 'happy', arms: 'up', f });
  at(760, 540, pop(f, T('quầy vé') - 2), () => { words('QUẦY VÉ', 0, 0, 70, INK, 0); }); ZTICKET(300, 700, .55 * K(f, 'quầy vé'), {}); G(540, 880, K(f, 'vé hoặc kênh', 0), 'HOẶC KÊNH CHÍNH THỨC', '#ffe45e', 50); });
// 35. vé rẻ nhất không phải giảm giá
V('Vé rẻ nhất', f => { sunburst(f, '#f6b04a', '#f9c66a'); ZTICKET(540, 800, 1.1, {}); const s = K(f, 'giảm giá', -6); ZSTAMP(540, 800, s, 'GIẢM GIÁ', '#2c8a50', 100, -.1); cross(f, T('giảm giá') + 4, 540, 800, 330);
  big('VÉ RẺ NHẤT', 540, 400, pop(f, T('Vé rẻ nhất') - 2), 150, '#fff6e6', -.02); });
// 36. kết: vé không phải trả lại
V('Mà là vé bạn', f => { ZSTN(f, '#8cc4e8', '#fff0cc'); ZTRAIN(900 + prog(f, T('Mà là vé bạn') + 60, T('Mà là vé bạn') + 150) * 1900 - 500, 1130, .6, f, 4, '#c8433f');
  ZTICKET(540, 960, 1.0, { title: 'VÉ TÀU TẾT', head: '#4c9a72' }); at(800, 700, pop(f, T('Mà là vé bạn') + 6), () => { ell(0, 0, 90, 90, '#c9f0c0', 10); limb([[-40, 0], [-12, 30], [44, -34]], '#2c8a50', 20); });
  at(200, 1210, K(f, 'không phải trả lại', 0), () => { ZSWAP(0, 0, .6, f, '#8a8a9a'); limb([[-110, -110], [110, 110]], '#e8484c', 24); limb([[110, -110], [-110, 110]], '#e8484c', 24); });
  big('KHÔNG PHẢI', 540, 340, pop(f, T('Mà là vé bạn') - 2), 130, '#fff6e6', -.02); big('TRẢ LẠI', 540, 520, K(f, 'không phải trả lại'), 190, '#ffe45e', .02); });

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); ZSRC(f, T('Ngành đường sắt mở bán') - 3, T('Vé rẻ nhất'), 'Nguồn: Báo Gia Lai 09/2026'); }]; });
film(SHOTS, [T('Nhưng có những ngày') - 3, T('Giờ đến phần bạn') - 3, T('Một lưu ý') - 3, T('Mà là vé bạn') - 3]);
