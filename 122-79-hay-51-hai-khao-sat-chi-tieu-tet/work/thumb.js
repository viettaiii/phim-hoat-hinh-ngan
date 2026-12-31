window.renderFrame = () => {
  ZROOM('#fbeed2', '#d9b98a', 1400);
  ZBARP(270, 1380, .79, ZBLUE, '79%', 'A', 520);
  ZBARP(810, 1380, .51, ZORG, '51%', 'B', 520);
  big('79% HAY', 540, 320, 1, 190, '#fff6e6', -.03);
  big('51%?', 540, 520, 1, 200, '#ffe45e', .02);
  ZENV(540, 1130, 1.3, .12);
  TI(540, 1690, .6, { expr: 'shock', arms: 'up', f: 0 });
};
