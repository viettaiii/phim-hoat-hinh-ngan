// Post 33 (style 7, big number): "23 TỶ" from a checked source (VietnamPlus 13/04/2026). 1080x1080. renderFrame(0).
const Y12 = '#ffe45e', CR12 = '#fff6e6', INK12 = '#2f2430';
const P12 = [
  () => { sunburst(0, '#1f2a78', '#2f3d9a');
    big('ĐƯỜNG DÂY ĐỔI SIM', 540, 125, 1, 88, CR12, -.02);
    big('23 TỶ', 540, 370, 1, 300, Y12, -.02);
    words('ĐỒNG BỊ CHIẾM ĐOẠT', 540, 550, 58, CR12);
    // SIM card (left) and phone with no signal (right)
    box(150, 640, 230, 290, 26, '#ffd24a', 10); box(215, 720, 100, 80, 12, '#e8c15a', 6); limb([[215, 760], [315, 760]], INK12, 5); limb([[265, 720], [265, 800]], INK12, 5);
    words('SIM', 265, 880, 56, INK12);
    box(640, 600, 260, 400, 40, INK12, 9); box(662, 640, 216, 320, 18, CR12, 0);
    [[690, 900, 30], [735, 880, 50], [780, 860, 70]].forEach(([x, y, h]) => box(x, 930 - h, 30, h, 4, '#8a8294', 0));
    limb([[705, 680], [835, 800]], '#e8484c', 16); limb([[835, 680], [705, 800]], '#e8484c', 16);
    words('MẤT SÓNG', 755, 1035, 44, Y12);
    limb([[400, 790], [600, 790]], Y12, 12); limb([[552, 750], [604, 790]], Y12, 12); limb([[552, 830], [604, 790]], Y12, 12);
  },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P12[Math.round(n)](); };
