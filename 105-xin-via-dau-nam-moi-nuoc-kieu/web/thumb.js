window.renderFrame = () => {
  ZCITY(0, '#262a5c', '#5a4c8c', .6, 0);
  big('XIN VÍA', 540, 400, 1, 190, '#fff6e6', -.03);
  big('BẰNG QUẢ GÌ?', 540, 620, 1, 116, '#ffe45e', .02);
  ZBUNCH(240, 960, 1.5, -.15); ZPOM(560, 960, 2.0, .1); ZFRU(840, 980, 2.2, 0, .2);
  TI(540, 1640, .8, { expr: 'happy', arms: 'up', f: 0 });
  at(850, 1330, 1, () => words('?', 0, 0, 240, '#ffe45e', 24));
};
