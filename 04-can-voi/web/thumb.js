// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  court(cam, f);
  elephant(480, 1380, 1.3, { f, expr: 'shock' });
  person(300, 1700, 1.05, { kind: 'vinh', expr: 'smug', arms: 'point', f, seed: 3 });
  balance(840, 1650, .8, .12, () => weights(1), () => weights(2));
  at(540, 390, 1, () => words('CÂN VOI', 0, 0, 220, '#fff0c9', 46), -.04);
  at(540, 610, 1, () => words('KIỂU GÌ?', 0, 0, 200, '#ffe45e', 46), -.04);
};
