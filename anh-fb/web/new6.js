// Facebook post images 17..21, 1080x1080. renderFrame(n): 0 ship, 1 fomo, 2 penalty, 3 chatbot, 4 cold.
const P6 = [
  () => { sea(40, 'night', 600, 18); rain(40, 70, .3); ship(690, 640, .95, 40, { sails: 'part' });
    big('10 NGƯỜI RỜI TÀU', 540, 110, 1, 88, '#ffe45e'); big('VÌ SỢ ĐIỀU GÌ?', 540, 225, 1, 76, '#fff6e6');
    mun(175, 930, .72, 40, { mouth: .6, arm: 'glass' }); vet(920, 935, .72, 40, { mouth: .6, flap: true });
    for (const [x, L, t, c] of [[320, 'A', 'TÀU NỔ', '#e8784c'], [760, 'B', 'TÀU CHÌM', '#3f86b8']]) { box(x - 190, 945, 380, 110, 30, c, 10); words(`${L}. ${t}`, x, 1003, 56, '#fff6e6', 10); } },
  () => { sunburst(0, '#e8484c', '#f06a6e'); big('CẢ LỚP MUA RỒI...', 540, 120, 1, 90, '#fff0c9', -.02); big('CÒN BẠN?', 540, 250, 1, 100, '#ffe45e');
    for (let i = 0; i < 5; i++) { const x = 130 + i * 90, y = 640 - (i % 2) * 40; box(x - 55, y - 60, 110, 130, 18, ['#6fb0d8', '#ffd24a', '#7d6bb0', '#4c9a72', '#f4a6b8'][i], 8); limb([[x - 25, y - 58], [x - 25, y - 95], [x + 25, y - 95], [x + 25, y - 58]], INK, 8); }
    TI(790, 920, .85, { expr: 'shock', arms: 'think', f: 3 }); NA(250, 1010, .5, { expr: 'flat', arms: 'cross', f: 3 }); box(330, 940, 400, 90, 28, '#fff6e6', 8); words('CẬU CẦN NÓ À?', 530, 1000, 44, INK); },
  () => { sunburst(0, '#4c9a72', '#5aab80'); big('SÚT PHẠT ĐỀN!', 540, 115, 1, 100, '#fff0c9', -.02); big('BẠN LÀ THỦ MÔN, CHỌN GÌ?', 540, 235, 1, 54, '#ffe45e');
    for (const [a, b] of [[[150, 640], [150, 320]], [[150, 320], [930, 320]], [[930, 320], [930, 640]]]) limb([a, b], '#fff6e6', 26);
    for (let i = 1; i < 10; i++) line([[150 + i * 78, 330], [150 + i * 78, 640]], 'rgba(255,255,255,.35)', 4);
    TI(540, 660, .5, { expr: 'strain', arms: 'flail', f: 3 }); ell(540, 750, 52, 52, '#fff6e6', 9); ell(540, 750, 18, 18, INK, 0);
    for (const [x, L, t] of [[220, 'A', 'BAY TRÁI'], [540, 'B', 'ĐỨNG GIỮA'], [860, 'C', 'BAY PHẢI']]) { box(x - 145, 850, 290, 170, 30, '#fff6e6', 10); words(L, x, 925, 70, '#e8484c'); words(t, x, 990, 40, INK); } },
  () => { sunburst(0, '#7d6bb0', '#8f7fc0'); big('AI TRẢ LỜI SAI', 540, 115, 1, 96, '#fff0c9', -.02); big('MÀ VẪN CHẮC NỊCH?', 540, 240, 1, 70, '#ffe45e');
    box(90, 340, 620, 120, 40, '#fff6e6', 9); words('1 + 1 bằng mấy?', 400, 415, 50, INK);
    box(330, 500, 660, 190, 40, '#cfeaff', 9); words('Chắc chắn là 3 ạ!', 660, 580, 56, INK); words('(rất tự tin)', 660, 650, 40, '#5a4a8a', 0);
    TI(280, 990, .72, { expr: 'shock', arms: 'think', f: 3 }); at(800, 870, 1, () => { box(-120, -110, 240, 200, 50, '#cfd6df', 10); ell(-45, -30, 26, 30, '#3f86b8', 7); ell(45, -30, 26, 30, '#3f86b8', 7); limb([[-50, 40], [0, 62], [50, 40]], INK, 9); limb([[0, -112], [0, -165]], INK, 10); ell(0, -175, 20, 20, '#e8484c', 7); }); },
  () => { sunburst(0, '#6fb0d8', '#82c0e4'); big('ĐÚNG HAY SAI?', 540, 120, 1, 110, '#fff0c9', -.02); box(110, 225, 860, 200, 40, '#fff6e6', 10); words('BỊ LẠNH', 540, 305, 70, INK); words('THÌ DỄ BỊ CẢM', 540, 385, 70, INK);
    for (let i = 0; i < 16; i++) ell(rnd(i) * 1080, 450 + rnd(i + 5) * 380, 9, 9, '#fff', 0);
    TI(300, 925, .72, { expr: 'sad', arms: 'cross', f: 3 }); NA(790, 925, .72, { expr: 'smug', arms: 'hips', f: 3 });
    for (const [x, t, c] of [[300, 'ĐÚNG', '#4c9a72'], [780, 'SAI', '#e8484c']]) { box(x - 190, 945, 380, 110, 30, c, 10); words(t, x, 1003, 62, '#fff6e6', 10); } },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P6[Math.round(n)](); };
