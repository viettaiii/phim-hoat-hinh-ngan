window.renderFrame = () => {
  ZROOM('#f6c47a', '#c99d78', 1500); ZRAYS(0, 540, 1000, .18, 12, 0);
  ZTIRE(740, 1120, 250, 0, { face: 1, rot: .2 }); ZHEART(960, 800, 1.2);
  TI(300, 1640, 1.15, { expr: 'shock', arms: 'point', f: 0 });
  big('LỐP LÀ', 540, 400, 1, 200, '#fff6e6', -.03); big('GÌ?', 540, 620, 1, 250, '#ffe45e', .02);
};
