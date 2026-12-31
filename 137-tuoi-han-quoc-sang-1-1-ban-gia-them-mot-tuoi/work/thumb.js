window.renderFrame = () => {
  sunburst(0, '#f6b04a', '#f9c66a');
  big('SÁNG 1/1', 540, 430, 1, 210, '#fff6e6', -.03);
  big('GIÀ THÊM TUỔI', 540, 660, 1, 112, '#fff6e6', .02);
  ZCAL(800, 1260, 1, 'THÁNG 1', '1', .06);
  TI(290, 1500, 1.1, { expr: 'shock', arms: 'up', f: 0 });
  ZNUM(540, 960, 1, '+1', '#ffe45e', 100, -.08);
};
