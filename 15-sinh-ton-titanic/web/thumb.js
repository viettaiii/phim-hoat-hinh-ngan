// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 20;
  night(f);
  titanic(560, 1000, .95, f, -.18);
  ocean(1040, f, '#1d4468');
  P(540, 1690, 1.15, 'you', { expr: 'shock', arms: 'cheek', f, seed: 2 });
  at(540, 350, 1, () => words('BẠN SỐNG', 0, 0, 170, '#fff0c9', 44), -.03);
  at(540, 550, 1, () => words('ĐƯỢC KHÔNG?', 0, 0, 130, '#ffe45e', 38), -.03);
};
