window.renderFrame = () => {
  ZROOM('#d8b98c', '#a8805a', 1500); ZRAYS(30, 540, 900, .14, 9, .006);
  big('2016', 540, 390, 1, 210, '#fff6e6', -.03);
  big('HỎI', 540, 590, 1, 150, '#ffe45e', .02);
  big('2026', 540, 790, 1, 210, '#ffd9a0', -.02);
  ZSIT(270, 1500, .9, 't16', 1, { f: 0, expr: 'happy', arms: 'hold', tilt: .06 });
  ZSIT(810, 1500, .9, 't26', -1, { f: 0, expr: 'smug', arms: 'hold', tilt: -.06 });
  at(540, 1180, 1, () => words('?', 0, 0, 260, '#ffe45e', 24));
};
