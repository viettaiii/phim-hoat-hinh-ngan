const SKN = '#f6c9a0';
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
// One big cartoon eye. look/lookY in -1..1, blink 0..1.
function bigEye(x, y, s, { look = 0, lookY = 0, blink = 0, iris = '#7a4a2a', wide = 1 } = {}) {
  at(x, y, s, () => {
    ell(0, 0, 150 * wide, 110 * wide, '#ffffff', 9);
    if (blink > .5) { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(0, 46, 150, 0); paint(null, 12); return; }
    const px = look * 58, py = lookY * 36;
    ell(px, py, 62, 62, iris, 7); ell(px, py, 30, 30, INK, 0); ell(px + 18, py - 20, 13, 13, '#fff', 0);
  });
}
const blinkAt = f => ((f % 110) > 104) ? 1 : 0;

// Video 24: why recorded voice sounds strange. Frames locked to work/phrases.json (4787 frames).
const ear = (x, y, s, col = SKN) => at(x, y, s, () => { ell(0, 0, 70, 110, col, 9); ell(6, 0, 38, 70, '#e8b089', 6); ell(10, 6, 14, 32, '#c88a66', 0); });
const waves = (x, y, f, n = 4, dir = 1, col = '#fff6e6', gap = 60, w = 12) => { for (let i = 0; i < n; i++) { const r = 50 + ((f * 1.6 + i * gap) % (n * gap)); ctx.globalAlpha = 1 - r / (50 + n * gap) * .8; ctx.beginPath(); ctx.arc(x, y, r, dir > 0 ? -.8 : Math.PI - .8, dir > 0 ? .8 : Math.PI + .8); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); } ctx.globalAlpha = 1; };
const mic = (x, y, s) => at(x, y, s, () => { ell(0, -60, 50, 60, '#9aa7b4', 8); for (let i = -2; i <= 2; i++) limb([[i * 16, -100], [i * 16, -24]], '#6b7782', 4); limb([[0, 0], [0, 90]], '#6b7782', 18); box(-60, 86, 120, 24, 10, '#6b7782', 7); });
const phoneRec = (x, y, s, f, on = 1) => at(x, y, s, () => { box(-120, -230, 240, 460, 36, '#2f2430', 9); box(-100, -200, 200, 400, 14, '#cfeaff', 0); for (let i = 0; i < 11; i++) { const h = on ? 20 + Math.abs(Math.sin(f * .2 + i * 1.3)) * 90 : 14; box(-80 + i * 16, -h / 2, 10, h, 5, '#e8484c', 0); } ell(0, 170, 22, 22, '#fff6e6', 5); });
const bone = (x, y, s) => at(x, y, s, () => { ell(0, 0, 150, 170, '#f2e9d0', 10); ell(-52, -20, 34, 40, '#2f2430', 0); ell(40, -20, 34, 40, '#2f2430', 0); poly([[-14, 34], [14, 34], [0, 64]], '#2f2430', 0); for (let i = 0; i < 5; i++) box(-60 + i * 26, 100, 18, 44, 6, '#fff6e6', 6); });
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const stage = (f, c1, c2) => sunburst(f, c1, c2);
const lowWave = (x, y, w, amp, f, col, lw = 14) => { ctx.beginPath(); for (let i = 0; i <= 60; i++) { const px = x - w / 2 + i / 60 * w, py = y + Math.sin(i / 60 * TAU * (amp > 40 ? 1.5 : 4) - f * .1) * amp; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); };

film([
  [0, f => { const cam = zoom(f, 0, 219, 1.0, 1.08, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 260, pop(f, 4), f < 108 ? ['NGHE LẠI GIỌNG MÌNH', 'TRONG GHI ÂM'] : ['ỦA? GIỌNG MÌNH?'], f < 108 ? 76 : 90);
    phoneRec(300, 960, 1.4, f); TI(790, 1300, 1.4, { expr: f < 108 ? 'smug' : 'shock', arms: f < 108 ? 'hips' : 'cheek', f });
    if (f >= 108) big('?!', 790, 700, pop(f, 110), 220, '#e8484c', .06);
  }); }],
  [219, f => { const cam = zoom(f, 219, 549, 1.0, 1.05, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 250, pop(f, 223), f < 285 ? ['HƠI NGƯỢNG'] : f < 380 ? ['KHÔNG AI NÓI KIỂU ĐÓ?'] : ['NHƯNG THẬT RA...'], 84);
    TI(540, 1400, 1.5, { expr: f < 380 ? 'sad' : 'smug', arms: f < 380 ? 'cheek' : 'point', f }); if (f < 380) for (let i = 0; i < 2; i++) ell(430 + i * 220, 1090, 46, 26, '#ff8fa3', 0);
    if (f >= 422) bubble(540, 700, pop(f, 424), 'Người ta vẫn nghe vậy từ trước tới giờ', 50);
  }); }],
  [549, f => { const cam = zoom(f, 549, 629, 1.0, 1.1, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 300, pop(f, 552), ['ĐIỀU GÌ ĐANG', 'XẢY RA?'], 100); big('?', 540, 1000, pop(f, 556), 500, '#ffe45e', Math.sin(f * .2) * .06);
  }); }],
  [629, f => { const cam = zoom(f, 629, 1151, 1.0, 1.04, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 633), f < 734 ? ['HAI ĐƯỜNG VÀO TAI'] : ['ĐƯỜNG 1: KHÔNG KHÍ'], 80);
    if (f >= 827) { NA(220, 1250, 1.2, { expr: 'happy', arms: 'point', f }); waves(330, 1030, f, 4, 1, '#fff6e6'); }
    ear(860, 1000, 1.8); if (f >= 894) { arrowTo(560, 1040, 780, 1040, '#ffe45e', 16); } if (f >= 993) { for (let i = 0; i < 4; i++) { ctx.globalAlpha = .6; ctx.beginPath(); ctx.arc(860, 1000, 40 + ((f * 2 + i * 14) % 56), 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = '#e8484c'; ctx.stroke(); } ctx.globalAlpha = 1; big('MÀNG NHĨ RUNG', 540, 1200, pop(f, 995), 80, '#fff0c9', -.03); }
    if (f >= 1066) big('NGHE NGƯỜI KHÁC', 540, 1290, pop(f, 1068), 70, '#fff0c9');
  }); }],
  [1151, f => { const cam = zoom(f, 1151, 1295, 1.0, 1.06, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1155), f < 1200 ? ['KHI BẠN TỰ NÓI'] : ['QUA KHÔNG KHÍ'], 100);
    TI(300, 1250, 1.3, { expr: 'happy', arms: 'hang', f }); waves(420, 1020, f, 4, 1, '#fff6e6'); ear(860, 1000, 1.8);
  }); }],
  [1295, f => { const cam = zoom(f, 1295, 1573, 1.0, 1.05, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1299), f < 1373 ? ['CÒN ĐƯỜNG THỨ HAI'] : ['ĐƯỜNG 2: XƯƠNG'], 84);
    bone(540, 860, 1.6); if (f >= 1373) { const t = smooth(prog(f, 1380, 1500)); arrowTo(540, 1130, lerp(540, 330, t), lerp(1130, 880, t), '#ffe45e', 18); ear(260, 880, 1.2); for (let i = 0; i < 3; i++) { ctx.globalAlpha = .6; ctx.beginPath(); ctx.arc(540, 1120, 40 + ((f * 2 + i * 18) % 60), -.2, Math.PI + .2); ctx.lineWidth = 8; ctx.strokeStyle = '#ffe45e'; ctx.stroke(); } ctx.globalAlpha = 1; big('DÂY THANH QUẢN', 540, 1250, pop(f, 1376), 70, '#fff0c9', -.03); }
  }); }],
  [1573, f => { const cam = zoom(f, 1573, 2015, 1.0, 1.04, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1577), f < 1690 ? ['DẪN TRUYỀN QUA XƯƠNG'] : f < 1784 ? ['XƯƠNG TRUYỀN ÂM TRẦM'] : ['GIỌNG BẠN NGHE LÀ...'], 72);
    bone(300, 860, 1); lowWave(740, 860, 420, 70, f, '#e8484c', 18);
    if (f >= 1845) big('TRẦM HƠN', 540, 1060, pop(f, 1847), 100, '#7a4a2a', -.03); if (f >= 1910) big('ĐẦY HƠN', 540, 1170, pop(f, 1912), 100, '#7a4a2a', .03); if (f >= 1945) big('VANG HƠN', 540, 1280, pop(f, 1947), 100, '#e8484c', -.03);
  }); }],
  [2015, f => { const cam = zoom(f, 2015, 2271, 1.0, 1.05, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2019), f < 2088 ? ['CÒN BẢN GHI ÂM?'] : ['MICRO CHỈ THU'], 90);
    if (f >= 2088) { TI(220, 1200, 1.2, { expr: 'happy', arms: 'hang', f }); waves(340, 980, f, 4, 1, '#fff6e6'); mic(800, 940, 2); sign(540, 1250, pop(f, 2190), ['GIỐNG HỆT NGƯỜI KHÁC NGHE'], 60, { fill: '#ffe45e' }); }
    else mic(540, 900, 3);
  }); }],
  [2271, f => { const cam = zoom(f, 2271, 2477, 1.0, 1.06, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2275), f < 2345 ? ['GIỌNG TRONG GHI ÂM'] : ['LÀ GIỌNG MỌI NGƯỜI NGHE'], f < 2345 ? 90 : 72);
    phoneRec(540, 900, 1.5, f); TI(200, 1500, .9, { expr: 'smug', arms: 'point', f }); NA(880, 1500, .9, { expr: 'wink', arms: 'wave', f });
  }); }],
  [2477, f => { const cam = zoom(f, 2477, 2853, 1.0, 1.04, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2481), f < 2536 ? ['THỬ NGAY NHÉ'] : f < 2648 ? ['ÁP HAI TAY LÊN TAI'] : ['NÓI CHẬM'], 90);
    TI(540, 1450, 1.6, { expr: f < 2716 ? 'flat' : 'happy', arms: f >= 2536 ? 'up' : 'point', f });
    if (f >= 2716) bubble(540, 760, pop(f, 2718), f < 2769 ? 'Xin chào' : 'Mình đang thử giọng', 64);
  }); }],
  [2853, f => { const cam = zoom(f, 2853, 3241, 1.0, 1.03, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 2857), f < 3100 ? ['BỊT TAI, NÓI CHẬM'] : ['ĐANG THỬ...'], 90);
    if (f < 3100) { const n = f < 2905 ? '1' : f < 2960 ? '2' : f < 3018 ? '3' : f < 3076 ? '4' : '5'; big(n, 540, 700, pop(f, [2853, 2905, 2960, 3018, 3076][['1', '2', '3', '4', '5'].indexOf(n)], 6), 330, '#ffe45e', .04); }
    else { ring(f, 3100, 3241, 540, 640, 200); big('?', 540, 650, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); }
    TI(540, 1560, .8, { expr: 'flat', arms: 'up', f });
  }); }],
  [3241, f => { const cam = zoom(f, 3241, 3469, 1.0, 1.06, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3245), f < 3297 ? ['NGHE THẤY CHƯA?'] : ['TAI BỊ CHE'], 90);
    if (f >= 3297) { lowWave(540, 600, 700, 80, f, '#e8484c', 20); } 
    if (f >= 3343) big('TRẦM HƠN', 540, 880, pop(f, 3345), 100, '#7a4a2a', -.03); if (f >= 3393) big('DÀY HƠN', 540, 1010, pop(f, 3395), 100, '#7a4a2a', .03); if (f >= 3422) big('ĐÚNG KHÔNG?', 540, 1140, pop(f, 3424), 90, '#e8484c');
  }); }],
  [3469, f => { const cam = zoom(f, 3469, 3607, 1.0, 1.06, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3473), ['XƯƠNG DẪN ÂM TRẦM', 'ĐẾN TAI BẠN'], 80); bone(380, 900, 1.2); arrowTo(520, 960, 720, 920, '#ffe45e', 16); ear(850, 900, 1.5);
  }); }],
  [3607, f => { const cam = zoom(f, 3607, 3864, 1.0, 1.04, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3611), f < 3679 ? ['CÁCH THỨ HAI'] : f < 3735 ? ['MẶT GẦN BỨC TƯỜNG'] : ['NÓI, RỒI LÙI RA XA'], 80);
    box(700, 560, 340, 900, 10, '#c98a55', 8); for (let i = 0; i < 6; i++) limb([[700, 640 + i * 140], [1040, 640 + i * 140]], 'rgba(90,50,30,.3)', 6);
    const t = f < 3777 ? 0 : smooth(prog(f, 3777, 3850)); TI(lerp(560, 220, t), 1400, 1.3, { expr: 'happy', arms: 'hang', f });
    if (f >= 3735) waves(lerp(640, 300, t), 1100, f, 3, 1, '#fff6e6');
  }); }],
  [3864, f => { const cam = zoom(f, 3864, 4163, 1.0, 1.03, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 3868), f < 3990 ? ['THỬ TẠI CHỖ'] : ['ĐANG THỬ...'], 100);
    if (f < 3990) { const n = f < 3909 ? '1' : f < 3961 ? '2' : '3'; big(n, 540, 700, pop(f, n === '1' ? 3864 : n === '2' ? 3909 : 3961, 6), 330, '#ffe45e', .04); }
    else { ring(f, 3990, 4163, 540, 640, 200); big('?', 540, 650, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); }
    TI(540, 1560, .8, { expr: 'flat', arms: 'think', f });
  }); }],
  [4163, f => { const cam = zoom(f, 4163, 4503, 1.0, 1.04, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 4167), f < 4296 ? ['MỖI LẦN ĐỔI CHỖ', 'GIỌNG KHÁC ĐI'] : ['TAI NHẬN CẢ HAI'], 76);
    if (f >= 4296) { ear(540, 880, 2.1); sign(220, 1300, pop(f, 4299), ['KHÔNG', 'KHÍ'], 64, { fill: '#cfeaff' }); sign(860, 1300, pop(f, 4399), ['CƠ', 'THỂ'], 64, { fill: '#f2e9d0' }); arrowTo(300, 1180, 450, 980, '#4c9a72', 16); arrowTo(790, 1180, 650, 980, '#e8484c', 16); }
    else TI(540, 1400, 1.5, { expr: 'think', arms: 'think', f });
  }); }],
  [4503, f => { const cam = zoom(f, 4503, 4787, 1.0, 1.08, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 260, pop(f, 4507), f < 4620 ? ['NGHE GIỌNG GHI ÂM', 'THẤY LẠ?'] : ['ĐỪNG BUỒN'], 84);
    phoneRec(540, 940, 1.5, f); if (f >= 4676) big('GIỌNG CẢ THẾ GIỚI NGHE', 540, 1260, pop(f, 4678, 6), 72, '#ffe45e', -.03);
  }); }],
], [219, 549, 629, 1295, 2015, 2477, 3241, 4503]);
