// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  hall(cam, f, 1350);
  person(540, 1620, 1.45, { kind: 'lord', expr: 'shock', arms: 'cheek', f, seed: 1, noLegs: true });
  box(-80, 1500, 1240, 600, 20, '#8a3b34', 10);
  ell(540, 1550, 300, 70, '#eef4ff', 9);
  stone(540, 1475, 2.2, 1);
  at(540, 350, 1, () => words('CHÚA ĂN', 0, 0, 180, '#fff0c9', 44), -.04);
  at(540, 560, 1, () => words('ĐÁ?!', 0, 0, 230, '#ffe45e', 54), -.04);
};
