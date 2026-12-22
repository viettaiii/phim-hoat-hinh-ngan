// Posts 37-39, 1080x1080. renderFrame(0) firework distance quiz (style 5), 1 year recap at 2 AM (style 3), 2 tidy up before Tet (style 1).
const Y14 = '#ffe45e', CR14 = '#fff6e6', INK14 = '#2f2430';
function burst14(x, y, r, col) {
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    limb([[x + c * r * .3, y + s * r * .3], [x + c * r, y + s * r]], col, 16);
    ell(x + c * r * 1.2, y + s * r * 1.2, 14, 14, col, 0);
  }
  ell(x, y, 26, 26, CR14, 0);
}
function carton(x, y, w, h) { box(x, y, w, h, 14, '#d9a066', 8); box(x + w / 2 - 18, y, 36, h, 0, '#f0c48a', 0); }
const P14 = [
  () => { sunburst(0, '#5a2bc0', '#7a3fd8');
    big('THẤY SÁNG RỒI…', 540, 120, 1, 105, CR14, -.02); big('6 GIÂY SAU MỚI NỔ', 540, 250, 1, 90, Y14, .01);
    burst14(760, 530, 150, Y14); burst14(930, 390, 62, '#ff8fb1');
    TI(230, 940, .72, { expr: 'shock', arms: 'point', f: 3 });
    ell(560, 700, 105, 105, CR14, 12); limb([[560, 700], [560, 630]], INK14, 10); limb([[560, 700], [610, 725]], '#e8484c', 10); box(535, 570, 50, 30, 8, INK14, 0);
    words('6 GIÂY', 560, 860, 56, CR14);
    box(120, 965, 700, 90, 28, CR14, 8); words('CÁCH BAO NHIÊU KM?', 470, 1028, 56, INK14);
  },
  () => { sunburst(0, '#d0366f', '#e8548a');
    big('TỔNG KẾT NĂM', 540, 140, 1, 130, CR14, -.02);
    box(300, 220, 480, 190, 34, INK14, 10); big('02:00', 540, 320, 1, 160, Y14);
    TI(330, 990, .95, { expr: 'happy', arms: 'hold', f: 3 });
    at(330, 790, 1, () => { box(-60, -95, 120, 190, 20, INK14, 8); box(-48, -80, 96, 150, 8, '#cfeaff', 0); });
    box(540, 520, 460, 170, 50, CR14, 9); words('NĂM SAU', 770, 590, 54, INK14); words('NGỦ SỚM HƠN!', 770, 658, 50, '#d0366f');
    words('z z z', 850, 830, 90, CR14);
  },
  () => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, 1080); ctx.clip(); sunburst(0, '#4c9a72', '#5aab80'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, 1080); ctx.clip(); sunburst(0, '#e8484c', '#f06a6e'); ctx.restore();
    box(532, 0, 16, 1080, 0, CR14, 0);
    words('SÁNG', 270, 110, 70, CR14); words('TỐI', 810, 110, 70, CR14);
    big('VỨT HẾT!', 270, 240, 1, 92, Y14, -.03); big('LỠ CẦN…', 810, 240, 1, 92, Y14, .03);
    ctx.translate(0, -80);
    TI(270, 900, .8, { expr: 'smug', arms: 'thumb', f: 3 });
    carton(580, 800, 200, 180); carton(850, 760, 190, 220); carton(600, 650, 160, 150); carton(870, 620, 150, 140);
    TI(790, 930, .72, { expr: 'sad', arms: 'hold', f: 3 });
    carton(700, 790, 180, 150);
  },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P14[Math.round(n)](); };
