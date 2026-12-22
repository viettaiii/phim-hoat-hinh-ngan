// Posts 42-44, 1080x1080. 0 quiz (style 5), 1 big number 24 (style 7), 2 before/after share (style 1).
const C17 = '#fff6e6', Y17 = '#ffe45e', I17 = '#2f2430';
function clap17(x, y, s) { at(x, y, s, () => { box(-250, -110, 500, 260, 30, I17, 11); box(-250, -180, 500, 72, 14, C17, 9); for (let i = 0; i < 5; i++) poly([[-215 + i * 100, -176], [-165 + i * 100, -176], [-192 + i * 100, -112], [-242 + i * 100, -112]], I17, 0); words('GIANG HỒ', 0, 45, 80, C17); }); }
function play17(x, y, r) { ell(x, y, r, r, '#e8484c', 9); poly([[x - r * .3, y - r * .45], [x + r * .5, y], [x - r * .3, y + r * .45]], '#fff', 0); }
const P17 = [
  () => { sunburst(0, '#5a2bc0', '#7a3fd8');
    big('ĐÓNG PHIM GIANG HỒ', 540, 130, 1, 82, C17, -.02); big('LÀ PHẠM LUẬT?', 540, 250, 1, 96, Y17, .01);
    clap17(540, 510, 1);
    [['A', 'CÓ', 290], ['B', 'CHƯA CHẮC', 790]].forEach(([l, t, x]) => { box(x - 210, 740, 420, 190, 36, C17, 10); words(l, x, 810, 80, '#e8484c'); words(t, x, 895, 54, I17); });
  },
  () => { sunburst(0, '#1f2a78', '#2f3d9a');
    big('MỘT BỘ PHIM', 540, 130, 1, 96, C17, -.02);
    big('24', 540, 420, 1, 400, Y17, -.02);
    big('CẢNH BẠO LỰC', 540, 670, 1, 110, Y17, .01);
    for (let i = 0; i < 4; i++) { const x = 130 + i * 210; box(x - 85, 800, 170, 130, 20, C17, 8); play17(x, 865, 38); }
    words('THEO CÔNG AN · ĐANG ĐIỀU TRA', 500, 1015, 40, C17);
  },
  () => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, 1080); ctx.clip(); sunburst(0, '#e8484c', '#f06a6e'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, 1080); ctx.clip(); sunburst(0, '#4c9a72', '#5aab80'); ctx.restore();
    box(532, 0, 16, 1080, 0, C17, 0);
    words('THẤY ĐÁNH NHAU', 270, 120, 46, C17); words('KHOAN ĐÃ…', 810, 120, 54, C17);
    big('CHIA SẺ!', 270, 240, 1, 92, Y17, -.03); big('THÔI!', 810, 240, 1, 110, Y17, .03);
    TI(270, 900, .8, { expr: 'shock', arms: 'point', f: 3 }); TI(810, 900, .8, { expr: 'smug', arms: 'hips', f: 3 });
    play17(160, 355, 46); words('➜', 290, 375, 84, C17);
    ell(940, 370, 56, 56, '#e8484c', 10); limb([[918, 348], [962, 392]], '#fff', 16); limb([[962, 348], [918, 392]], '#fff', 16);
  },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P17[Math.round(n)](); };
