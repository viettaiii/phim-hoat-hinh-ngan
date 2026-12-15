// Facebook post images 12..16, 1080x1080. renderFrame(n): 0 comic, 1 candy, 2 pills, 3 phone, 4 memory.
const NPAN = (i, bg, fn) => { const x = (i % 2) * 540, y = Math.floor(i / 2) * 360; ctx.save(); ctx.beginPath(); ctx.rect(x, y, 540, 360); ctx.clip(); ctx.translate(x, y); box(0, 0, 540, 360, 0, bg, 0); fn(); ctx.restore(); box(x, y, 540, 360, 0, 'rgba(0,0,0,0)', 5); };
const NSAY = (x, y, t, size = 25, w = 330, col = '#fff') => { box(x - w / 2, y - 30, w, 60, 22, col, 5); words(t, x, y + size * .36, size, INK); };
const NFLOOR = c => { box(0, 300, 540, 60, 0, c, 0); limb([[0, 300], [540, 300]], INK, 5); };
const NSHADOW = (x, y, s) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.bezierCurveTo(-150, -260, -120, -330, -70, -350); ctx.bezierCurveTo(-130, -400, -100, -520, 0, -525); ctx.bezierCurveTo(100, -520, 130, -400, 70, -350); ctx.bezierCurveTo(120, -330, 150, -260, 170, 0); ctx.closePath(); ctx.fillStyle = '#181428'; ctx.fill(); for (const d of [-1, 1]) ell(d * 34, -430, 17, 12, '#fff1a6', 0); });
const NPILE = (x, y, s) => at(x, y, s, () => { box(-110, -40, 220, 26, 8, '#a8663c', 8); box(-100, -230, 24, 200, 8, '#a8663c', 8); limb([[-90, -14], [-90, 80]], '#8a4e2a', 18); limb([[90, -14], [90, 80]], '#8a4e2a', 18); const c = ['#e8484c', '#6fb0d8', '#f6b04a', '#4c9a72', '#7d6bb0', '#f4a6b8']; for (let i = 0; i < 9; i++) box(-108 + (i % 3) * 66, -88 - Math.floor(i / 3) * 44, 96, 48, 14, c[i % 6], 6); });
const NBED = (expr) => { box(20, 190, 40, 140, 16, '#8a5a34', 6); box(40, 260, 320, 70, 18, '#fff6e6', 6); at(130, 215, .5, () => { ell(0, 0, 138, 134, SKIN, 10); face(expr, 3, 4); HATS.cowlick(); }); box(160, 235, 230, 90, 40, '#6fb0d8', 6); };
const NCANDY = (x, y, s) => at(x, y, s, () => { box(-80, -62, 160, 124, 52, '#fff6e6', 10); ell(-26, -14, 9, 11, INK, 0); ell(26, -14, 9, 11, INK, 0); limb([[-18, 20], [0, 32], [18, 20]], INK, 7); ell(-48, 10, 13, 8, '#f4a6b8', 0); ell(48, 10, 13, 8, '#f4a6b8', 0); });
const NPILL = (x, y, s) => at(x, y, s, () => { box(-120, -55, 240, 110, 55, '#fff6e6', 10); box(-120, -55, 120, 110, 55, '#e8484c', 10); limb([[0, -55], [0, 55]], INK, 9); }, -.35);
const CARDS = (list, y) => list.forEach(([l, t], i) => { const x = 280 + (i % 2) * 520, yy = y + Math.floor(i / 2) * 190; box(x - 240, yy - 75, 480, 150, 28, '#fff6e6', 9); ell(x - 170, yy, 46, 46, '#e8484c', 8); words(l, x - 170, yy + 20, 56, '#fff'); words(t, x + 50, yy + 16, 44, INK); });
const NPOSTS = [
  () => { box(0, 0, 1080, 1080, 0, '#2a2236', 0);
    NPAN(0, '#3b3b66', () => { NFLOOR('#2c2a4a'); NBED('shock'); NSHADOW(450, 320, .42); NSAY(270, 50, '3 giờ sáng... AI ĐẤY?!', 27, 400); });
    NPAN(1, '#45457a', () => { NFLOOR('#2c2a4a'); NBED('strain'); NSHADOW(440, 330, .5); NSAY(250, 50, 'Tay chân không nhúc nhích!', 25, 420); });
    NPAN(2, '#3b3b66', () => { NFLOOR('#2c2a4a'); NBED('sad'); NSHADOW(430, 340, .56); NSAY(270, 50, 'Làm ơn đừng đè tớ...', 26, 360); });
    NPAN(3, '#e9c88a', () => { NFLOOR('#c99a64'); NA(410, 335, .36, { expr: 'flat', arms: 'point', f: 3 }); NBED('shock'); NSAY(360, 50, 'Tớ bật đèn đây.', 25, 260); });
    NPAN(4, '#f6e2b0', () => { NFLOOR('#c99a64'); NPILE(280, 290, .85); NSAY(270, 50, '. . . quần áo?', 28, 300); });
    NPAN(5, '#f4a6b8', () => { NFLOOR('#d98a9c'); TI(400, 340, .36, { expr: 'sad', arms: 'think', f: 3 }); NA(130, 340, .36, { expr: 'smug', arms: 'cross', f: 3 }); NSAY(270, 40, 'Thứ đang đè cậu', 28, 340, '#fff6c0'); NSAY(270, 105, 'là việc nhà.', 28, 260, '#fff6c0'); }); },
  () => { sunburst(0, ['#e8484c', '#f06a6e'][0], '#f06a6e'); big('CHỌN ĐI!', 540, 130, 1, 130, '#fff0c9', -.02);
    box(50, 260, 470, 450, 36, '#fff6e6', 10); box(560, 260, 470, 450, 36, '#fff6e6', 10); NCANDY(285, 465, 1.2); NCANDY(700, 465, 1.0); NCANDY(890, 465, 1.0);
    words('1 VIÊN', 285, 610, 68, INK); words('NGAY BÂY GIỜ', 285, 670, 42, INK); words('2 VIÊN', 795, 610, 68, INK); words('NẾU CHỊU CHỜ', 795, 670, 42, INK);
    big('A', 285, 325, 1, 80, '#e8484c'); big('B', 795, 325, 1, 80, '#e8484c'); TI(230, 1070, .45, { expr: 'happy', arms: 'point', f: 3 }); NA(850, 1070, .45, { expr: 'smug', arms: 'think', f: 3 }); big('BẠN CHỌN A HAY B?', 540, 765, 1, 56, '#ffe45e'); },
  () => { sunburst(0, '#4c9a72', '#5aab80'); big('THÀNH PHẦN Y HỆT', 540, 130, 1, 90, '#fff0c9', -.02); big('VIÊN NÀO GIẢM ĐAU HƠN?', 540, 250, 1, 62, '#ffe45e');
    for (const [x, l, p, c] of [[285, 'A', 'GIÁ 10 XU', '#fff6e6'], [795, 'B', 'GIÁ 2,5 ĐÔ', '#ffe9b0']]) { box(x - 235, 340, 470, 440, 36, c, 10); words(l, x, 450, 100, '#e8484c'); NPILL(x, 570, 1.25); words(p, x, 735, 56, INK); }
    TI(540, 1070, .55, { expr: 'shock', arms: 'think', f: 3 }); },
  () => { sunburst(0, '#7d6bb0', '#8f7fc0'); big('MỞ MẮT RA,', 540, 130, 1, 105, '#fff0c9', -.02); big('BẠN LÀM GÌ TRƯỚC?', 540, 255, 1, 76, '#ffe45e');
    at(540, 520, 1, () => { box(-110, -190, 220, 380, 40, '#5a4a8a', 10); box(-90, -160, 180, 310, 18, '#cfeaff', 6); ell(-36, -40, 14, 18, INK, 0); ell(36, -40, 14, 18, INK, 0); ctx.beginPath(); ctx.moveTo(-42, 20); ctx.quadraticCurveTo(0, 90, 42, 20); ctx.closePath(); paint('#7a2c3a', 7); });
    TI(220, 700, .55, { expr: 'happy', arms: 'wave', f: 3 }); NA(860, 700, .55, { expr: 'flat', arms: 'cross', f: 3 });
    CARDS([['A', 'XEM GIỜ'], ['B', 'TIN NHẮN'], ['C', 'LƯỚT TIẾP'], ['D', 'DẬY LUÔN']], 815); },
  () => { sunburst(0, '#6fb0d8', '#82c0e4'); big('THỬ TRÍ NHỚ', 540, 120, 1, 115, '#fff0c9', -.02); big('NHÌN 10 GIÂY RỒI LƯỚT QUA', 540, 235, 1, 54, '#ffe45e');
    ['GIƯỜNG', 'GỐI', 'CHĂN', 'ĐÊM', 'MƠ', 'NGÁY', 'BUỒN', 'TỐI'].forEach((t, i) => { const x = 290 + (i % 2) * 500, y = 345 + Math.floor(i / 2) * 120; box(x - 200, y - 50, 400, 100, 24, '#fff6e6', 9); words(t, x, y + 20, 58, INK); });
    TI(200, 1075, .36, { expr: 'strain', arms: 'think', f: 3 }); NA(880, 1075, .36, { expr: 'wink', arms: 'hips', f: 3 }); big('CÂU HỎI Ở DƯỚI BÀI', 540, 910, 1, 46, '#fff0c9'); },
];
window.renderFrame = n => NPOSTS[n]();
