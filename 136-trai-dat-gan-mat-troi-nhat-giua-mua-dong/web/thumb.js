window.renderFrame = () => {
  ZSPACE(0);
  ZSUN(180, 1000, 230, 0);
  ZEARTH(560, 1000, 1.5, { f: 20 });
  big('GẦN NHẤT', 540, 400, 1, 190, '#fff6e6', -.03);
  big('MÀ VẪN LẠNH', 540, 610, 1, 128, '#ffe45e', .02);
  TI(800, 1620, .9, { expr: 'strain', arms: 'cross', f: 0 }); ZSCARF(804, 1620 - 466 * .9, 1.05);
  ZFLAKE(0, 14, 700, 1500);
};
