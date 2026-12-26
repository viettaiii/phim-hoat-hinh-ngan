window.renderFrame = () => {
  sunburst(0, '#f6b04a', '#f9c66a');
  ZRIVER(0, 1100);
  big('XÚC XẮC', 540, 400, 1, 190, '#fff6e6', -.03);
  big('ĐÃ GIEO', 540, 620, 1, 150, '#ffe45e', .02);
  ZDICE(820, 1050, 2.0, 6, .2); ZRINGS(280, 1000, 1.2, -.15);
  TI(540, 1640, .8, { expr: 'shock', arms: 'up', f: 0 });
  at(940, 880, 1, () => words('?', 0, 0, 210, '#c23b3f', 24));
};
