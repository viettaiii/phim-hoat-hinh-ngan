window.renderFrame = () => {
  sunburst(0, '#3f6fa8', '#4c82bd');
  SNOW(8, 46);
  big('LẠNH LÀ', 540, 300, 1, 170, '#fff0c9', -.03);
  big('BỊ CẢM?', 540, 500, 1, 200, '#ffe45e', -.03);
  TI(360, 1500, 1.35, { expr: 'strain', arms: 'hold', f: 20 });
  COAT(360, 1500, 1.35, 2);
  VIRUS(810, 960, 1.4, 6);
};
