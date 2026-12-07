// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10;
  sunburst(f, '#f6b04a', '#f9c66a');
  emu(750, 1500, .92, { f: 20, dir: -1, seed: 2 });
  P(300, 1470, 1.0, 'emperor', { expr: 'shock', arms: 'cheek', f, seed: 1 });
  pot(250, 1680, .8, f, { hole: true });
  pig(790, 1690, .85, { f, dir: -1 });
  at(540, 330, 1, () => words('5 CUỘC CHIẾN', 0, 0, 132, '#fff0c9', 36), -.03);
  at(540, 500, 1, () => words('KỲ QUẶC', 0, 0, 200, '#ffe45e', 50), -.03);
  at(540, 670, 1, () => words('NHẤT!', 0, 0, 180, '#ffe45e', 46), -.03);
};
