// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  outdoors(cam, f, { hz: 1050, trees: false, blur: 6 });
  caneRow(1180, 9, 560, f, 3);
  toad(540, 1520, 2.5, { f, seed: 1, expr: 'smug' });
  beetle(900, 900, 1.6, f, 2, .35);
  at(540, 370, 1, () => words('CÓC LƯỜI', 0, 0, 190, '#fff0c9', 44), -.04);
  at(540, 590, 1, () => words('VIỆC?', 0, 0, 220, '#ffe45e', 50), -.04);
};
