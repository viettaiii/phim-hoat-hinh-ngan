// Video 59 (vertical): New Year resolutions, "quit" vs "do". Scenes are anchored on the spoken text.
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const i = DTEXT.indexOf(s); if (i < 0) throw new Error('no anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const TAG = (x, y, s, t, col = '#fff6e6', size = 56, w = 500) => { if (s <= 0) return; at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const ww = Math.min(1010, Math.max(w, ctx.measureText(t).width + 64)); box(-ww / 2, -size * .9, ww, size * 1.8, 28, col, 9); words(t, 0, 4, size, INK); }); };
const G = (f, s, x, y, t, col, size, w) => TAG(x, y, K(f, s), t, col, size, w);
const HD = (f, s, lines, size = 84, y = 290) => sign(540, y, K(f, s), lines, size);
const TEA = (x, y, s, fill = .8) => at(x, y, s, () => {
  limb([[18, -120], [52, -230]], '#e8484c', 22);
  poly([[-80, -110], [80, -110], [58, 120], [-58, 120]], '#fff6e6', 9);
  if (fill > 0) { const top = 116 - 190 * fill; poly([[-58 - 18 * fill * .9, top], [58 + 18 * fill * .9, top], [56, 116], [-56, 116]], '#c99363', 0); for (let i = 0; i < 7; i++) ell(-40 + (i % 4) * 27 + (i > 3 ? 12 : 0), 98 - (i > 3 ? 24 : 0), 12, 12, '#3a2420', 0); }
  box(-92, -130, 184, 26, 12, '#f4a6b8', 8);
});
const WATER = (x, y, s) => at(x, y, s, () => { box(-55, -100, 110, 220, 30, '#cfeaff', 9); box(-28, -140, 56, 46, 10, '#3f74b5', 8); box(-55, -10, 110, 80, 0, '#6fb0d8', 6); });
const BOOM = (x, y, f, col, seed = 0) => { const q = ((f + seed) % 46) / 46; if (q > .85) return; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r = 40 + q * 170; limb([[x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55], [x + Math.cos(a) * r, y + Math.sin(a) * r + q * q * 60]], col, 12 * (1 - q) + 3); } };
const PARTY = f => { view({ x: 540, y: 960, z: 1, r: 0 }, 1, () => {
  box(-100, -100, 1280, 2100, 0, '#2a2750', 0);
  box(90, 190, 900, 720, 24, '#161b3f', 14);
  BOOM(300, 470, f, '#ffd24a'); BOOM(760, 400, f, '#f4a6b8', 17); BOOM(560, 650, f, '#8fd0f5', 31);
  limb([[540, 190], [540, 910]], '#fff6e6', 16); limb([[90, 560], [990, 560]], '#fff6e6', 16);
  floorBoards(1260, '#6d5470');
}); };
const DAY = (f, lt = 'day') => bedroom({ x: 540, y: 960, z: 1.04, r: 0 }, f, lt);
const CLOCK12 = (x, y, s) => at(x, y, s, () => { ell(0, 0, 110, 110, '#fff6e6', 12); limb([[0, 0], [0, -82]], INK, 12); limb([[0, 0], [0, -60]], '#e8484c', 16); ell(0, 0, 14, 14, INK, 0); });
const CAL = (x, y, s, top, big_) => at(x, y, s, () => { box(-210, -230, 420, 460, 30, '#fff6e6', 11); box(-210, -230, 420, 120, 30, '#e8484c', 9); words(top, 0, -168, 62, '#fff'); words(big_, 0, 90, 230, INK); });
const NOTE = (x, y, s, lines, rot = 0, col = '#fff6e6') => at(x, y, s, () => { box(-300, -230, 600, 460, 20, col, 11); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * 90 + 4, 66, INK)); }, rot);
const CHOICE = (x, y, s, letter, t1, col, hot = false) => at(x, y, s * (hot ? 1.06 : 1), () => { box(-225, -210, 450, 420, 40, col, hot ? 18 : 11); words(letter, 0, -80, 170, '#fff', 26); words(t1, 0, 110, 66, INK); });
const BAR = (x, base, h, p, col, label, val) => { const hh = h * p; box(x - 140, base - hh, 280, hh + 4, 24, col, 11); words(label, x, base + 70, 60, '#fff6e6', 12); if (p > .95) words(val, x, base - hh - 55, 90, '#fff6e6', 18); };
const HEADS = (f, n, y0, col) => { for (let i = 0; i < n; i++) { const x = 110 + (i % 9) * 108, y = y0 + Math.floor(i / 9) * 130 + Math.sin(f * .1 + i) * 6; ell(x, y, 36, 36, SKIN, 6); box(x - 44, y + 30, 88, 66, 26, col[i % col.length], 6); } };
const BL = ['#3f6fa8', '#4c82bd'], GR = ['#3f8f66', '#4fa377'], VI = ['#6a4a92', '#7d5ba8'], OR = ['#e59a3c', '#f0ac52'], RD = ['#d9534a', '#e6695f'], NV = ['#2f2f4f', '#3b3b60'], TE = ['#2f8a92', '#3f9ca4'];
const BG = (f, c) => sunburst(f, c[0], c[1]);

const SHOTS = [
  // hook: the oath with the cup still in hand
  [0, f => { PARTY(f); TI(540, 1500, 1.45, { expr: 'happy', arms: 'wave', f }); TEA(350, 1290, 1.05); confetti(f, 0, 70); big('BỎ TRÀ SỮA!', 540, 310, 1, 130, '#ffe45e', -.04); }],
  [T('Tí tuyên bố'), f => { PARTY(f); TI(540, 1500, 1.35, { expr: 'smug', arms: 'wave', f }); TEA(365, 1300, 1); CLOCK12(900, 720, K(f, 'mười hai')); confetti(f, 0, 50); G(f, 'mười hai', 540, 320, '12 GIỜ ĐÚNG', '#ffe45e', 80); }],
  [T('Tay trái giơ'), f => { PARTY(f); TI(540, 1620, 1.85, { expr: 'strain', arms: 'wave', f }); G(f, 'Tay trái giơ', 540, 330, 'TAY THỀ...', '#c9f0c0', 80); }],
  [T('Tay phải vẫn'), f => { PARTY(f); TI(620, 1620, 1.85, { expr: 'wink', arms: 'wave', f }); TEA(390, 1390, 1.7); G(f, 'Tay phải vẫn', 540, 330, '...TAY KIA VẪN CẦM LY', '#f4a6b8', 66); }],
  [T('Na hỏi'), f => { PARTY(f); NA(300, 1500, 1.2, { expr: 'smug', arms: 'cross', f }); TI(780, 1500, 1.2, { expr: AF(f, 'Tí đáp') ? 'happy' : 'flat', arms: AF(f, 'Tí đáp') ? 'up' : 'hold', f }); TEA(985, 1260, .75); bubble(320, 640, K(f, 'Na hỏi'), 'GIỮ ĐƯỢC BAO LÂU?', 46); if (AF(f, 'Tí đáp')) big('CẢ ĐỜI!', 700, 330, K(f, 'Tí đáp'), 150, '#ffe45e', .04); }],
  [T('Đến mùng ba'), f => { DAY(f); CAL(760, 620, K(f, 'Đến mùng ba'), 'THÁNG 1', '3'); TI(350, 1500, 1.25, { expr: AF(f, 'cả đời đã hết') ? 'sad' : 'flat', arms: 'hold', f }); TEA(560, 1250, .95, AF(f, 'cả đời đã hết') ? .25 : .8); G(f, 'cả đời đã hết', 540, 270, '"CẢ ĐỜI" = 3 NGÀY', '#ffd0d0', 68); }],
  // the question
  [T('Vì sao mục tiêu'), f => { BG(f, VI); HD(f, 'Vì sao mục tiêu', ['SAO CHẾT YỂU?'], 90, 320); NOTE(540, 850, K(f, 'Vì sao mục tiêu'), ['MỤC TIÊU', 'NĂM MỚI', 'R.I.P.'], -.05, '#d8d4e4'); TI(230, 1500, .95, { expr: 'sad', arms: 'think', f }); NA(850, 1500, .95, { expr: 'flat', arms: 'think', f }); }],
  [T('Có phải do'), f => { BG(f, NV); TI(540, 1500, 1.6, { expr: 'sad', arms: 'cheek', f }); HD(f, 'Có phải do', ['DO TÍ YẾU ĐUỐI?'], 74); }],
  [T('Khoan đã.'), f => { BG(f, RD); NA(540, 1500, 1.6, { expr: 'smug', arms: 'point', f }); big('KHOAN ĐÃ!', 540, 330, K(f, 'Khoan đã.'), 150, '#ffe45e', -.04); G(f, 'Có thể còn do', 540, 560, 'CÒN DO CÁCH ĐẶT CÂU', '#fff6e6', 60); }],
  // the study
  [T('Một nhóm nhà'), f => { BG(f, BL); HD(f, 'Một nhóm nhà', ['THỤY ĐIỂN'], 90); HEADS(f, Math.min(45, Math.floor((f - T('Một nhóm nhà')) / 2)), 560, ['#f08a2c', '#6fb0d8', '#4c9a72', '#f4a6b8', '#ffd24a']); G(f, 'hơn một nghìn', 540, 1330, 'HƠN 1.000 NGƯỜI', '#ffe45e', 72); G(f, 'suốt một năm', 540, 1450, 'THEO DÕI 1 NĂM', '#c9f0c0', 56); }],
  [T('Ai cũng tự viết'), f => { BG(f, TE); NOTE(540, 660, 1, ['MỤC TIÊU', 'CỦA TÔI:', '........'], .03); G(f, 'Phổ biến nhất', 540, 1010, 'SỨC KHỎE', '#c9f0c0', 66); G(f, 'giảm cân', 540, 1150, 'GIẢM CÂN', '#ffd9a0', 66); G(f, 'chuyện ăn uống', 540, 1290, 'ĂN UỐNG', '#f4a6b8', 66); NA(150, 1500, .65, { expr: 'happy', arms: 'point', f }); TI(930, 1500, .65, { expr: 'flat', arms: 'think', f }); }],
  [T('Sau đó các'), f => { BG(f, VI); HD(f, 'Sau đó các', ['HAI KIỂU'], 100, 300); if (AF(f, 'Kiểu thứ nhất')) { card(540, 620, K(f, 'Kiểu thứ nhất'), ['TRÁNH ĐI', '"bỏ cái này"', '"ngưng cái kia"'], { w: 860, size: 70, fill: '#ffd0d0' }); } if (AF(f, 'Kiểu thứ hai')) card(540, 990, K(f, 'Kiểu thứ hai'), ['HƯỚNG TỚI', '"làm thêm một việc"'], { w: 860, size: 70, fill: '#c9f0c0' }); TI(150, 1520, .55, { expr: 'flat', arms: 'think', f }); NA(930, 1520, .55, { expr: 'happy', arms: 'hang', f }); }],
  [T('Theo bạn,'), f => { BG(f, OR); HD(f, 'Theo bạn,', ['KIỂU NÀO DỄ GIỮ?'], 78, 320); CHOICE(290, 700, K(f, 'A, tránh đi.'), 'A', 'TRÁNH ĐI', '#e8736a'); CHOICE(790, 700, K(f, 'B, hướng tới.'), 'B', 'HƯỚNG TỚI', '#6cbf7f'); TI(300, 1500, .9, { expr: 'strain', arms: 'think', f }); NA(780, 1500, .9, { expr: 'wink', arms: 'thumb', f }); }],
  [T('Hết một năm'), f => { BG(f, NV); HD(f, 'Hết một năm', ['TỰ THẤY GIỮ ĐƯỢC'], 68, 290); const p1 = prog(f, T('gần năm mươi') - 8, T('gần năm mươi') + 14), p2 = prog(f, T('chỉ khoảng') - 8, T('chỉ khoảng') + 14); BAR(770, 1300, 760, p1, '#6cbf7f', 'HƯỚNG TỚI', 'gần 59%'); BAR(310, 1300, 610, p2, '#e8736a', 'TRÁNH ĐI', '~47%'); }],
  [T('B thắng.'), f => { BG(f, GR); confetti(f, T('B thắng.'), 80); CHOICE(540, 760, K(f, 'B thắng.'), 'B', 'THẮNG!', '#6cbf7f', true); NA(540, 1500, .95, { expr: 'happy', arms: 'up', f }); }],
  [T('Na giải thích'), f => { DAY(f, 'day'); NA(290, 1500, 1.2, { expr: 'smug', arms: AF(f, 'đừng nghĩ tới') ? 'point' : 'think', f }); TI(790, 1500, 1.2, { expr: AF(f, 'trong đầu cậu') ? 'shock' : 'flat', arms: 'hang', f }); if (AF(f, 'Bảo cậu')) bubble(320, 640, K(f, 'Bảo cậu'), 'ĐỪNG NGHĨ TỚI TRÀ SỮA', 42); if (AF(f, 'trong đầu cậu')) { const k = K(f, 'trong đầu cậu'); ell(790, 620, 190 * k, 190 * k, '#fff6e6', 11); ell(800, 850, 34 * k, 30 * k, '#fff6e6', 8); TEA(790, 650, 1.25 * k); } G(f, 'Na giải thích', 540, 280, 'NA GIẢI THÍCH', '#fff6e6', 60); }],
  [T('Tí nuốt'), f => { BG(f, OR); TI(540, 1620, 1.9, { expr: 'shock', arms: 'cheek', f }); for (let i = 0; i < 3; i++) sweat(330 + i * 210, 760, f, i); big('ỰC!', 540, 330, K(f, 'Tí nuốt'), 160, '#fff', -.05); }],
  [T('Còn "uống'), f => { BG(f, TE); WATER(540, 570, 1.9 * K(f, 'Còn "uống')); G(f, 'sau bữa trưa', 540, 870, 'SAU BỮA TRƯA', '#ffe45e', 74); G(f, 'làm được', 540, 1010, 'LÀM ĐƯỢC ✓', '#c9f0c0', 66); G(f, 'đánh dấu được', 540, 1150, 'ĐÁNH DẤU ĐƯỢC ✓', '#c9f0c0', 66); NA(540, 1530, .62, { expr: 'happy', arms: 'thumb', f }); }],
  // caveats
  [T('Nhưng đừng vội'), f => { BG(f, RD); big('KHOAN TIN HẾT!', 540, 320, K(f, 'Nhưng đừng vội'), 108, '#ffe45e', -.03); NA(540, 1500, 1.45, { expr: 'flat', arms: 'cross', f }); }],
  [T('Đây là người'), f => { BG(f, NV); HD(f, 'Đây là người', ['TỰ CHẤM MÌNH'], 82); NOTE(540, 720, 1, ['TỰ CHẤM:', '10 / 10'], -.04); TI(330, 1500, 1, { expr: 'smug', arms: 'thumb', f }); G(f, 'không ai đi theo', 700, 1150, 'KHÔNG AI KIỂM TRA', '#ffd0d0', 48); }],
  [T('Người tham gia cũng'), f => { BG(f, BL); HD(f, 'Người tham gia cũng', ['TỰ ĐĂNG KÝ'], 86); for (let i = 0; i < 3; i++) NA(230 + i * 310, 1250, .85, { expr: 'happy', arms: 'up', f: f + i * 9, seed: i * 3 }); G(f, 'quyết tâm hơn', 540, 1400, 'CÓ LẼ QUYẾT TÂM HƠN', '#ffe45e', 58); }],
  [T('Họ tự chọn'), f => { BG(f, VI); HD(f, 'Họ tự chọn', ['TỰ CHỌN KIỂU'], 86); CHOICE(290, 800, 1, 'A', 'TRÁNH ĐI', '#e8736a'); CHOICE(790, 800, 1, 'B', 'HƯỚNG TỚI', '#6cbf7f'); G(f, 'không phải bốc thăm', 540, 1090, 'KHÔNG BỐC THĂM', '#fff6e6', 66); TI(540, 1520, .65, { expr: 'flat', arms: 'shrug', f }); }],
  [T('Và chênh lệch'), f => { BG(f, NV); HD(f, 'Và chênh lệch', ['CHÊNH KHÔNG LỚN'], 76); BAR(770, 1100, 560, 1, '#6cbf7f', 'B', '59%'); BAR(310, 1100, 450, 1, '#e8736a', 'A', '47%'); G(f, 'Đổi câu chữ', 540, 1340, 'KHÔNG PHẢI PHÉP MÀU', '#ffe45e', 62); }],
  // surprise: the most-coached group
  [T('Nghiên cứu còn'), f => { BG(f, OR); big('CHỖ BẤT NGỜ', 540, 340, K(f, 'Nghiên cứu còn'), 118, '#fff', -.04); TI(330, 1500, 1.15, { expr: 'shock', arms: 'up', f }); NA(760, 1500, 1.15, { expr: 'smug', arms: 'hips', f }); big('?!', 540, 720, K(f, 'bất ngờ'), 260, '#ffe45e'); }],
  [T('Một nhóm được dạy'), f => { BG(f, TE); HD(f, 'Một nhóm được dạy', ['DẠY RẤT KỸ'], 90); NOTE(540, 690, K(f, 'đặt mục tiêu, chia'), ['MỤC TIÊU LỚN', 'mốc 1 · 2 · 3', 'mốc 4 · 5 · 6'], .02); TI(540, 1500, 1.05, { expr: 'strain', arms: 'cheek', f }); }],
  [T('Kết quả lại'), f => { BG(f, TE); HD(f, 'Kết quả lại', ['KẾT QUẢ'], 90); card(540, 560, 1, ['DẠY KỸ'], { w: 640, size: 84, fill: '#ffd9a0' }); big('≈', 540, 770, K(f, 'không hơn'), 190, '#fff'); card(540, 970, K(f, 'không hơn'), ['KHÔNG GIÚP GÌ'], { w: 640, size: 74, fill: '#d8d4e4' }); TI(540, 1520, .6, { expr: 'sad', arms: 'shrug', f }); }],
  [T('Nhóm làm tốt'), f => { BG(f, GR); HD(f, 'Nhóm làm tốt', ['TỐT NHẤT'], 100); card(540, 540, K(f, 'giúp vừa phải'), ['GIÚP VỪA PHẢI'], { w: 800, size: 84, fill: '#c9f0c0' }); TI(360, 1500, 1.05, { expr: 'happy', arms: 'wave', f }); if (AF(f, 'Họ chỉ ra')) NA(740, 1500, 1.05, { expr: 'happy', arms: 'thumb', f }); G(f, 'một người sẽ ủng hộ', 540, 730, '1 NGƯỜI ỦNG HỘ', '#fff6e6', 66); G(f, 'hỏi thăm hằng', 540, 845, 'HỎI THĂM HẰNG THÁNG', '#ffe45e', 58); }],
  [T('Còn vì sao'), f => { BG(f, NV); NA(540, 1500, 1.4, { expr: 'flat', arms: 'shrug', f }); HD(f, 'Còn vì sao', ['VÌ SAO?'], 100); G(f, 'chưa thể nói', 540, 560, 'CHƯA THỂ NÓI CHẮC', '#fff6e6', 60); }],
  // what to try
  [T('Vậy thử thế'), f => { BG(f, OR); HD(f, 'Vậy thử thế', ['THỬ THẾ NÀY'], 90, 280); if (AF(f, 'Một: viết')) card(540, 500, K(f, 'Một: viết'), ['1. VIẾT VIỆC SẼ LÀM'], { w: 940, size: 62, fill: '#c9f0c0' }); if (AF(f, 'Hai: rủ')) card(540, 670, K(f, 'Hai: rủ'), ['2. RỦ MỘT NGƯỜI HỎI THĂM'], { w: 940, size: 56, fill: '#cfeaff' }); if (AF(f, 'Ba: lỡ')) card(540, 840, K(f, 'Ba: lỡ'), ['3. LỠ QUÊN, MAI LÀM TIẾP'], { w: 940, size: 56, fill: '#ffd9a0' }); TI(300, 1500, .85, { expr: 'happy', arms: 'thumb', f }); NA(780, 1500, .85, { expr: 'wink', arms: 'clap', f }); }],
  [T('Còn bạn,'), f => { PARTY(f); HD(f, 'Còn bạn,', ['NĂM NGOÁI...'], 96, 310); NOTE(540, 800, K(f, 'mục tiêu năm ngoái'), ['MỤC TIÊU', 'NĂM NGOÁI'], .06, '#e9dfc6'); G(f, 'đang ở đâu', 540, 1100, 'GIỜ Ở ĐÂU?', '#ffe45e', 74); TI(540, 1540, .6, { expr: 'sad', arms: 'think', f }); }],
  // punchline
  [T('Tí xé tờ'), f => { BG(f, VI); const k = prog(f, T('Tí xé tờ'), T('Tí xé tờ') + 16); for (const d of [-1, 1]) NOTE(540 + d * (20 + k * 260), 720 + k * 120, .62, d < 0 ? ['BỎ', 'TRÀ'] : ['SỮA', ''], d * k * .35, '#e9dfc6'); TI(540, 1500, 1.25, { expr: 'strain', arms: 'flail', f }); G(f, 'viết lại câu', 540, 300, 'VIẾT CÂU MỚI!', '#ffe45e', 80); }],
  [T('Mỗi ngày, tớ'), f => { BG(f, GR); NOTE(540, 620, 1.2 * K(f, 'Mỗi ngày, tớ'), ['MỖI NGÀY:', 'UỐNG THÊM', 'MỘT THỨ TỐT', 'CHO TINH THẦN'], -.02); TI(540, 1520, 1.05, { expr: 'smug', arms: 'hips', f }); }],
  [T('Na gật gù'), f => { BG(f, GR); NA(540, 1500, 1.55, { expr: 'happy', arms: 'think', f }); bubble(540, 560, K(f, 'thứ gì thế'), 'THỨ GÌ THẾ?', 76); }],
  [T('Tí hút một'), f => { const hit = AF(f, 'trà sữa.') || f >= T('Tí hút một') + 26; PARTY(f); TI(560, 1620, 1.85, { expr: hit ? 'happy' : 'flat', arms: 'hold', f }); TEA(830, 1230, 1.8, clamp(.85 - (f - T('Tí hút một')) * .012, .2, .85)); if (hit) { confetti(f, T('Tí hút một') + 26, 90); big('TRÀ SỮA!', 540, 340, pop(f, T('Tí hút một') + 24), 170, '#ffe45e', -.05); } }],
];
film(SHOTS, [T('Vì sao mục tiêu') - 3, T('Một nhóm nhà') - 3, T('Hết một năm') - 3, T('Nhưng đừng vội') - 3, T('Vậy thử thế') - 3, T('Tí xé tờ') - 3]);
