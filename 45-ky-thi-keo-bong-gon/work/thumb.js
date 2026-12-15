window.renderFrame = () => {
  LBG(0, LO);
  LFLOOR(930, '#c99a64');
  big('CHỜ 15 PHÚT', 1290, 170, 1, 150, '#fff0c9', -.03);
  big('LÀ GIỎI?', 1290, 360, 1, 190, '#ffe45e', -.03);
  big('BỊ NGHI NGỜ!', 1290, 570, 1, 120, '#e8484c', -.03);
  LPLATE(1250, 840, 1.9, 1);
  at(1700, 780, 1.0, () => big('?', 0, 0, 1, 260, '#fff0c9'));
  TI(420, 930, 1.45, { expr: 'smug', arms: 'cheek', f: 6 });
};
