window.renderFrame = () => {
  sunburst(0, '#e8484c', '#f06a6e');
  big('PEAK', 540, 300, 1, 330, '#ffe45e', -.04);
  big('CHỈ NHỚ 2 KHÚC?', 540, 560, 1, 96, '#fff0c9', -.03);
  TI(540, 1760, 1.75, { expr: 'shock', arms: 'flail', f: 8 });
  poly([[820, 1620], [960, 1620], [890, 1810]], '#e0a45a', 9);
  ell(890, 1585, 92, 78, '#f4a6b8', 9);
};
