window.renderFrame = () => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZB('PIN TỤT', 540, 420, 1, 230, '#fff6e6', -.03);
  ZB('SAU TẾT', 540, 650, 1, 190, '#ffe45e', .02);
  ZBAT(540, 940, 1.35, .18, {});
  TI(250, 1680, .85, { expr: 'strain', arms: 'hang', f: 0 });
  at(850, 1400, 1, () => words('?', 0, 0, 240, '#ffe45e', 24));
};
