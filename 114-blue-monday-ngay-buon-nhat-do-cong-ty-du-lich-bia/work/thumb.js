window.renderFrame = () => {
  ZROOM('#56636e', '#394650', 1500);
  big('NGÀY BUỒN', 540, 330, 1, 160, '#fff6e6', -.03);
  big('NHẤT?', 540, 520, 1, 170, '#ffe45e', .02);
  ZCAL(600, 1060, 1.0, 20, 2);
  TI(150, 1620, .8, { expr: 'sad', arms: 'hang', f: 0 });
  ZRAIN(150, 1060, 0, .6);
};
