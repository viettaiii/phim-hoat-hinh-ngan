window.renderFrame = () => {
  LBG(0, LO);
  LFLOOR(930, '#c99a64');
  // title, 3 lines, right side
  big('VÌ SAO TA', 1270, 175, 1, 140, '#fff0c9', -.03);
  big('CỨ ĐỂ MAI', 1270, 345, 1, 170, '#ffe45e', -.03);
  big('LÀM?', 1270, 530, 1, 200, '#e8484c', -.03);
  // five calendar pages, all saying MAI
  for (let i = 0; i < 5; i++) {
    at(1000 + i * 190, 800 + (i % 2) * 14, 1, () => {
      box(-80, -100, 160, 200, 16, '#fff6e6', 8); box(-80, -100, 160, 48, 16, '#e8484c', 8);
      words('NGÀY', 0, -76, 28, '#fff'); words('MAI', 0, 22, 62, INK);
    }, (i - 2) * .05);
  }
  TI(450, 930, 1.45, { expr: 'sad', arms: 'cheek', f: 6 });
  sweat(640, 400, 1.4, 6);
  // badge
  at(110, 120, .8, () => { ell(0, 0, 120, 120, '#e8484c', 10); words('LẦN', 0, 46, 44, '#fff'); words('40', 0, -18, 100, '#fff'); }, -.12);
};
