window.renderFrame = () => {
  sunburst(0, '#7d6bb0', '#8f7fc0'); box(-100, 1210, W + 200, 800, 0, '#6b4a6e', 0);
  [230, 540, 850].forEach((x, i) => door(x, 1330, .95, { label: String(i + 1), glow: i === 0 ? .9 : 0 }));
  big('GIỮ', 300, 420, 1, 200, '#ffe45e', -.05); big('HAY ĐỔI?', 600, 640, 1, 190, '#fff0c9', -.03);
  goat(860, 1150, .0001); TI(540, 1830, .9, { expr: 'think', arms: 'think', f: 0 });
};
