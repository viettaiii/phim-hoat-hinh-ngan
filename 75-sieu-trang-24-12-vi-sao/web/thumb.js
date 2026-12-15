window.renderFrame = () => {
  const f = 20;
  NSKY(f, 1); ROOFS(1350);
  MOONB(540, 1010, 330, 1, f);
  big('SIÊU TRĂNG', 540, 330, 1, 140, '#ffe45e', -.03);
  big('HAY ẢO GIÁC?', 540, 500, 1, 120, '#fff6e6', .03);
  TI(300, 1560, 1.0, { expr: 'shock', arms: 'point', f });
  NA(800, 1560, 1.0, { expr: 'smug', arms: 'think', f });
};
