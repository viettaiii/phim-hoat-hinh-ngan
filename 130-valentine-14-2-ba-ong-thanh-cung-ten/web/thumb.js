window.renderFrame = () => {
  ZROOM('#6b5a8a', '#3d3354', 1500);
  big('BA ÔNG,', 540, 360, 1, 190, '#fff6e6', -.03);
  big('MỘT TÊN', 540, 570, 1, 190, '#ffe45e', .02);
  [[860, -.04], [1090, .03], [1320, -.02]].forEach(([y, r]) => ZTAG(600, y, 1, 'VALENTINE', 640, r));
  TI(150, 1560, .85, { expr: 'shock', arms: 'think', f: 0 });
};
