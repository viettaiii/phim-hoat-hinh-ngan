// Facebook meme-style 2-panel posts 29..31, 1080x1080. renderFrame(n): 0 sleep early, 1 long message sent as "ok", 2 fridge.
function pane(y, bg) { box(20, y, 1040, 505, 28, bg, 9); }
function bub(x, y, w, h, lines, size) { box(x, y, w, h, 30, '#fff6e6', 8); lines.forEach((t, i) => words(t, x + w / 2, y + h / 2 + (i - (lines.length - 1) / 2) * (size + 10), size, INK)); }
function clock(x, y, hx, hy, mx, my, label) { ell(x, y, 70, 70, '#fff6e6', 8); limb([[x, y], [x + hx, y + hy]], '#2f2430', 9); limb([[x, y], [x + mx, y + my]], '#2f2430', 7); ell(x, y, 7, 7, '#2f2430', 0); words(label, x, y + 120, 40, '#fff6e6'); }
const P9 = [
  () => { ctx.fillStyle = '#16193a'; ctx.fillRect(0, 0, 1080, 1080);
    pane(20, '#34407a'); clock(900, 130, -30, -38, 0, -52, '22:00'); TI(260, 495, .55, { expr: 'happy', arms: 'hips', f: 3 }); bub(430, 90, 330, 150, ['TỐI NAY', 'NGỦ SỚM!'], 42);
    pane(555, '#0b0d22'); clock(900, 665, 30, 4, -10, -50, '02:07'); TI(260, 1030, .55, { expr: 'strain', arms: 'hold', f: 3 }); box(330, 870, 90, 140, 16, '#cfeaff', 7); bub(450, 640, 340, 150, ['THÊM 1 VIDEO', 'NỮA THÔI...'], 38); },
  () => { ctx.fillStyle = '#12303a'; ctx.fillRect(0, 0, 1080, 1080);
    pane(20, '#2e9a9a'); TI(250, 495, .55, { expr: 'strain', arms: 'think', f: 3 }); box(500, 70, 500, 330, 30, '#fff6e6', 8);
    [130, 190, 250, 310].forEach((y, i) => limb([[540, y], [540 + [380, 420, 340, 200][i], y]], '#b9bfcf', 16)); words('SOẠN 5 PHÚT, SỬA 3 LẦN', 750, 440, 36, '#fff6e6');
    pane(555, '#e8484c'); TI(250, 1030, .55, { expr: 'happy', arms: 'hips', f: 3 }); box(520, 620, 300, 220, 36, '#fff6e6', 8); words('ok', 670, 730, 110, INK); words('ĐÃ GỬI ✓', 670, 880, 40, '#fff6e6'); },
  () => { ctx.fillStyle = '#251a3d'; ctx.fillRect(0, 0, 1080, 1080);
    pane(20, '#3f6fa8'); TI(250, 495, .55, { expr: 'smug', arms: 'think', f: 3 }); box(690, 60, 200, 420, 26, '#cfeaff', 8); limb([[715, 200], [715, 260]], '#8a96b8', 14); words('TỦ LẠNH', 790, 310, 30, INK); bub(400, 90, 270, 140, ['CÓ GÌ', 'ĂN KHÔNG NHỈ?'], 28);
    pane(555, '#7d6bb0'); words('5 PHÚT SAU', 210, 610, 40, '#ffe45e'); TI(250, 1030, .55, { expr: 'wink', arms: 'hips', f: 3 }); box(690, 595, 200, 420, 26, '#cfeaff', 8); limb([[715, 740], [715, 800]], '#8a96b8', 14); words('TỦ LẠNH', 790, 850, 30, INK); bub(400, 640, 270, 150, ['BIẾT ĐÂU', 'CÓ GÌ MỚI'], 32); },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P9[Math.round(n)](); };
