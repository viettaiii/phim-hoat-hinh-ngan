// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 12;
  sky('day', f + 200);
  canopy(1830, '#5fa564', f, 3, 190); palm(90, 1880, 1.1, f, 1); palm(990, 1860, 1.2, f, 4); canopy(1990, '#3f8a4c', f, 11, 170);
  dropCat(180, 1050, .32, { f, seed: 2, col: 1, chuteCol: 2, expr: 'happy' });
  dropCat(920, 1180, .36, { f, seed: 5, col: 3, chuteCol: 3, expr: 'happy' });
  dropCat(540, 1580, 1.12, { f, seed: 0, col: 0, chuteCol: 0, expr: 'shock' });
  at(540, 360, 1, () => words('MÈO', 0, 0, 220, '#fff0c9', 48), -.04);
  at(540, 560, 1, () => words('NHẢY DÙ?!', 0, 0, 180, '#ffe45e', 44), -.04);
};
