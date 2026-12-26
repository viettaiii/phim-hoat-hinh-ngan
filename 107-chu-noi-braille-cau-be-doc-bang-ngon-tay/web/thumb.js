window.renderFrame = () => {
  ZROOM('#3a3f58', '#262a40', 1300);
  big('ĐỌC BẰNG', 540, 400, 1, 160, '#fff6e6', -.03);
  big('NGÓN TAY', 540, 600, 1, 170, '#ffe45e', .02);
  ZCELL(540, 1010, 1.9, 3, [1, 0, 1, 1, 0, 1], 1);
  ZFING(760, 1260, 1.5, -.5);
  TI(230, 1620, 1.2, { expr: 'smug', arms: 'hold', f: 0 });
};
