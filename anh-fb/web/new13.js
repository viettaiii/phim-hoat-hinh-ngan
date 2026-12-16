// Posts 34-36, 1080x1080. renderFrame(0) reindeer quiz (style 5), 1 leap second 23:59:60 (style 3), 2 Tet 2026 vs 2027 (style 1).
const Y13 = '#ffe45e', CR13 = '#fff6e6', INK13 = '#2f2430', ANT = '#d9a066', HEAD = '#9a6a45';
function antler(sx, dir) { // from the top of the head outwards; dir -1 left, +1 right
  const P = (dx, dy) => [sx + dir * dx, 690 - dy];
  limb([P(0, 0), P(40, 150), P(70, 300)], INK13, 38); limb([P(0, 0), P(40, 150), P(70, 300)], ANT, 24);
  limb([P(35, 130), P(120, 190), P(170, 280)], INK13, 34); limb([P(35, 130), P(120, 190), P(170, 280)], ANT, 20);
  limb([P(60, 250), P(130, 300)], INK13, 30); limb([P(60, 250), P(130, 300)], ANT, 17);
}
const P13 = [
  () => { sunburst(0, '#5a2bc0', '#7a3fd8');
    big('TUẦN LỘC KÉO XE', 540, 130, 1, 110, CR13, -.02); big('ĐỰC HAY CÁI?', 540, 265, 1, 130, Y13, -.02);
    antler(450, -1); antler(630, 1);
    ell(540, 835, 165, 170, HEAD, 10); ell(540, 920, 100, 80, '#c39a74', 8);
    ell(385, 740, 48, 70, HEAD, 9, -.5); ell(695, 740, 48, 70, HEAD, 9, .5);
    ell(485, 785, 26, 30, '#fff', 6); ell(595, 785, 26, 30, '#fff', 6); ell(491, 790, 12, 14, INK13, 0); ell(589, 790, 12, 14, INK13, 0);
    ell(540, 940, 36, 30, '#e8484c', 8);
    words('?', 190, 720, 220, Y13); words('?', 890, 720, 220, Y13);
    [[130, 330], [940, 380], [200, 930], [900, 940], [90, 760], [990, 800]].forEach(([x, y]) => ell(x, y, 9, 9, '#fff', 0));
  },
  () => { sunburst(0, '#d0366f', '#e8548a');
    big('PHÚT DÀI 61 GIÂY', 540, 150, 1, 120, CR13, -.02);
    box(110, 280, 860, 300, 40, INK13, 10); box(135, 305, 810, 250, 26, '#171018', 0);
    big('23:59:60', 540, 500, 1, 200, Y13, -.01);
    words('UTC · 31/12/2016', 540, 660, 56, CR13);
    TI(240, 1075, .55, { expr: 'shock', arms: 'flail', f: 3 });
    words('GIÂY NHUẬN', 700, 860, 80, Y13); words('Ở CUỐI NĂM', 700, 950, 60, CR13);
  },
  () => { ctx.fillStyle = '#fff0c9'; ctx.fillRect(0, 0, 1080, 1080);
    big('TẾT ĐẾN SỚM HƠN', 540, 110, 1, 100, '#5a2bc0', -.01);
    box(50, 190, 470, 640, 36, '#d0366f', 10); box(560, 190, 470, 640, 36, '#2f3d9a', 10);
    words('TẾT 2026', 285, 300, 76, CR13); big('17/2', 285, 590, 1, 170, Y13, -.01); words('THỨ BA', 285, 720, 56, CR13);
    words('TẾT 2027', 795, 300, 76, CR13); big('6/2', 795, 590, 1, 220, Y13, -.01); words('THỨ BẢY', 795, 720, 56, CR13);
    box(80, 870, 740, 110, 30, Y13, 10); words('SỚM HƠN 11 NGÀY', 450, 947, 62, INK13);
  },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P13[Math.round(n)](); };
