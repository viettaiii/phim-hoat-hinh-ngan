window.renderFrame = () => {
  ZROOM('#f6c47a', '#c99d78', 1500);
  big('VÌ SAO TA', 540, 360, 1, 140, '#fff6e6', -.03);
  big('TỔNG KẾT', 540, 570, 1, 170, '#ffe45e', .02);
  big('NĂM?', 540, 790, 1, 210, '#fff6e6', -.02);
  ZCAL(760, 1190, .8, 0);
  TI(270, 1630, .75, { expr: 'happy', arms: 'think', f: 0 });
  NA(560, 1630, .6, { expr: 'happy', arms: 'wave', f: 0 });
};
