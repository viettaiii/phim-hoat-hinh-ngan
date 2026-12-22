window.renderFrame = () => {
  LOOK.zyou = { shirt: '#2f8f8a', cloth: '#33405c', hat: () => HATS.hair() };
  sunburst(0, '#3f3a6c', '#524c86');
  big('VIDEO NÀY', 540, 380, 1, 160, '#fff0c9', -.04);
  big('THẬT HAY AI?', 540, 590, 1, 145, '#ffe45e', .03);
  at(540, 940, 1, () => { box(-330, -250, 660, 500, 40, '#2f2430', 12); box(-296, -216, 592, 432, 20, '#a6dcf5', 0); ell(0, 0, 96, 96, '#e8484c', 10); poly([[-28, -48], [54, 0], [-28, 48]], '#fff6e6', 8); });
  P(540, 1760, 1.05, 'zyou', { expr: 'shock', arms: 'cheek', f: 20 });
};
