// Style samples v2, 1080x1080, palette from the logo (purple, pink, yellow). renderFrame(n): 0 style 3 (battery 1%), 1 style 5 (Muller-Lyer quiz), 2 style 7 (14%).
const Y = '#ffe45e', CR = '#fff6e6';
const P11 = [
  () => { sunburst(0, '#d0366f', '#e8548a'); big('PIN 1%!', 540, 175, 1, 200, Y, -.02);
    TI(320, 1050, 1.05, { expr: 'shock', arms: 'flail', f: 3 });
    box(660, 300, 330, 560, 48, '#2f2430', 10); box(688, 340, 274, 480, 26, CR, 0); box(720, 470, 210, 110, 16, '#e8484c', 9); box(930, 505, 20, 40, 6, '#2f2430', 0); words('1%', 825, 700, 110, '#e8484c'); },
  () => { sunburst(0, '#5a2bc0', '#7a3fd8'); big('ĐOẠN NÀO', 540, 130, 1, 120, CR, -.02); big('DÀI HƠN?', 540, 270, 1, 120, Y, -.02);
    ell(140, 440, 55, 55, Y, 9); words('A', 140, 465, 80, INK); limb([[300, 440], [800, 440]], '#2f2430', 24); [[345, 395], [345, 485], [755, 395], [755, 485]].forEach(([x, y], i) => limb([[i < 2 ? 300 : 800, 440], [x, y]], '#2f2430', 24));
    ell(140, 640, 55, 55, '#ff8fb8', 9); words('B', 140, 665, 80, INK); limb([[300, 640], [800, 640]], '#2f2430', 24); [[255, 595], [255, 685], [845, 595], [845, 685]].forEach(([x, y], i) => limb([[i < 2 ? 300 : 800, 640], [x, y]], '#2f2430', 24));
    TI(250, 1060, .5, { expr: 'strain', arms: 'think', f: 3 }); NA(560, 1060, .5, { expr: 'smug', arms: 'cross', f: 3 }); },
  () => { sunburst(0, '#1f2a78', '#2f3d9a'); big('SIÊU TRĂNG', 540, 130, 1, 120, CR, -.02); big('TO HƠN TỚI', 540, 250, 1, 90, CR, -.02); big('14%', 540, 520, 1, 300, Y, -.02);
    ell(250, 790, 120, 120, '#fff0b0', 10); ell(215, 755, 22, 22, '#e8d48a', 0); ell(280, 820, 28, 28, '#e8d48a', 0);
    ell(660, 790, 137, 137, '#fff0b0', 10); ell(620, 750, 25, 25, '#e8d48a', 0); ell(695, 825, 32, 32, '#e8d48a', 0);
    words('TRÒN NHỎ', 250, 960, 46, CR); words('NHẤT NĂM', 250, 1010, 46, CR); words('SIÊU TRĂNG', 660, 985, 48, Y); },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P11[Math.round(n)](); };
