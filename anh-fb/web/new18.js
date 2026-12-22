// Posts 45-49, 1080x1080. Góc dưới phải (x>880, y>890) để trống cho logo.
const C18 = '#fff6e6', Y18 = '#ffe45e', I18 = '#2f2430';
const T18 = (x, y, t, col = C18, size = 56, w = 420) => { box(x - w / 2, y - 52, w, 104, 22, col, 9); words(t, x, y + 4, size, I18); };
const phone18 = (x, y, s, fn) => at(x, y, s, () => { box(-150, -270, 300, 540, 44, '#2f2430', 10); box(-126, -228, 252, 456, 18, C18, 0); fn && fn(); });
const moon18 = (x, y, r) => { ell(x, y, r, r, '#fff0b0', 9); ell(x - r * .3, y - r * .2, r * .2, r * .2, '#e6d487', 0); ell(x + r * .25, y + r * .3, r * .28, r * .28, '#e6d487', 0); ell(x + r * .3, y - r * .4, r * .12, r * .12, '#e6d487', 0); };
const P18 = [
  // 45 kiểu 7: 58%
  () => { sunburst(0, '#1f2a78', '#2f3d9a');
    big('ĐOÁN VIDEO GIẢ', 540, 130, 1, 100, C18, -.02);
    big('58%', 540, 410, 1, 380, Y18, -.02);
    big('ĐOÁN ĐÚNG', 540, 650, 1, 110, Y18, .01);
    coin(215, 840, 2.2); big('≈', 400, 850, 1, 140, C18); big('50%', 590, 850, 1, 150, C18);
    words('TUNG ĐỒNG XU CŨNG ĐƯỢC 50%', 440, 960, 46, C18);
    words('NGHIÊN CỨU 2021 · 210 NGƯỜI', 440, 1030, 38, '#cfd6ff'); },
  // 46 kiểu 1: hai ô, gửi vào nhóm nhà
  () => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, 1080); ctx.clip(); sunburst(0, '#f6b04a', '#f9c66a'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, 1080); ctx.clip(); sunburst(0, '#7d6bb0', '#8f7fc0'); ctx.restore();
    box(532, 0, 16, 1080, 0, C18, 0);
    words('10 PHÚT TRƯỚC', 270, 110, 50, I18); words('10 PHÚT SAU', 810, 110, 54, C18);
    phone18(270, 520, 1.15, () => { box(-126, -228, 252, 64, 18, '#3f74b5', 0); words('NHÀ MÌNH ♥', 0, -196, 28, C18); box(-90, -110, 180, 130, 20, '#f6c56f', 7); ell(0, -45, 34, 34, '#e8484c', 7); poly([[-10, -62], [22, -45], [-10, -28]], C18, 0); T18(30, 90, 'ĐÃ GỬI ✔', '#c9f0c0', 34, 190); });
    big('GỬI!', 270, 900, 1, 110, Y18, -.03);
    phone18(780, 500, 1.0, () => { box(-126, -228, 252, 64, 18, '#3f74b5', 0); words('NHÀ MÌNH ♥', 0, -196, 28, C18); box(-110, -110, 220, 120, 40, '#e6dfea', 7); words('CÁI NÀY', 0, -78, 36, I18); words('AI LÀM!', 0, -34, 40, '#e8484c'); });
    TI(640, 1010, .62, { expr: 'shock', arms: 'cheek', f: 3 }); },
  // 47 kiểu 7: 200 triệu, vé xe Tết
  () => { sunburst(0, '#1f2a78', '#2f3d9a');
    big('VÉ XE TẾT "MIỄN PHÍ"', 540, 125, 1, 84, C18, -.02);
    big('200', 540, 400, 1, 400, Y18, -.02);
    big('TRIỆU ĐỒNG', 540, 650, 1, 120, Y18, .01);
    at(250, 860, 1, () => { box(-190, -80, 380, 150, 34, '#f6b04a', 10); box(-160, -52, 90, 60, 8, '#cfeaff', 6); box(-50, -52, 90, 60, 8, '#cfeaff', 6); box(60, -52, 90, 60, 8, '#cfeaff', 6); ell(-110, 70, 36, 36, I18, 8); ell(110, 70, 36, 36, I18, 8); });
    words('HƠN 200 TRIỆU TỪ HÀNG TRĂM NGƯỜI BỊ LỪA', 440, 975, 38, C18);
    words('THEO CẢNH BÁO CỦA CÔNG AN', 340, 1035, 34, '#cfd6ff'); },
  // 48 kiểu 5: hai vầng trăng
  () => { sunburst(0, '#5a2bc0', '#7a3fd8');
    big('HAI VẦNG TRĂNG', 540, 130, 1, 100, C18, -.02); big('VẦNG NÀO TO HƠN?', 540, 250, 1, 96, Y18, .01);
    moon18(250, 520, 120);
    poly([[-30, 720], [-30, 690], [110, 650], [250, 680], [390, 640], [540, 690], [540, 720]], '#2a1b52', 6); moon18(790, 440, 120);
    for (const [sx, sy] of [[620, 340], [930, 360], [880, 560], [650, 560]]) star(sx, sy, 14, Y18, 3);
    [['A', 'THẤP', 190], ['B', 'BẰNG NHAU', 540], ['C', 'CAO', 890]].forEach(([l, t, x]) => { box(x - 150, 780, 300, 100, 24, C18, 9); words(l, x - 105, 832, 56, '#e8484c'); words(t, x + 35, 832, t.length > 5 ? 30 : 44, I18); }); },
  // 49 kiểu 1: bỏ hay làm
  () => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, 1080); ctx.clip(); sunburst(0, '#e8484c', '#f06a6e'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, 1080); ctx.clip(); sunburst(0, '#4c9a72', '#5aab80'); ctx.restore();
    box(532, 0, 16, 1080, 0, C18, 0);
    words('KIỂU "BỎ"', 270, 100, 56, C18); words('KIỂU "LÀM"', 810, 100, 56, C18);
    big('ĐỪNG', 270, 270, 1, 130, Y18, -.03); big('THỨC KHUYA', 270, 400, 1, 62, C18, -.02);
    big('ĐI NGỦ', 810, 270, 1, 130, Y18, .03); big('LÚC 11 GIỜ', 810, 400, 1, 62, C18, .02);
    ell(270, 560, 75, 75, '#fff6e6', 10); limb([[236, 526], [304, 594]], '#e8484c', 22); limb([[304, 526], [236, 594]], '#e8484c', 22);
    ell(810, 560, 75, 75, '#fff6e6', 10); limb([[777, 565], [800, 592], [846, 532]], '#4c9a72', 22);
    TI(270, 1010, .62, { expr: 'sad', arms: 'cross', f: 3 }); TI(720, 1010, .62, { expr: 'smug', arms: 'hips', f: 3 }); },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P18[Math.round(n)](); };
