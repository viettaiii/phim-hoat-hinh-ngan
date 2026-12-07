window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sunburst(10, '#f6b04a', '#f9c66a');
  big('TRẠNG QUỲNH', 540, 340, 1, 128, '#fff0c9');
  big('LỪA CẢ VUA!', 540, 520, 1, 140, '#ffe45e', -.04);
  Q(430, 1640, 1.65, { expr: 'wink', arms: 'thumb', f: 10 });
  POOR_CAT(850, 1620, .95, { f: 10, expr: 'shock', goggles: false });
};
