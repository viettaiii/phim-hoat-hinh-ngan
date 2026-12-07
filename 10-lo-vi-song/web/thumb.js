// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  lab(cam, f, 1380);
  PERCY(500, 1660, 1.6, { expr: 'shock', arms: 'cheek', f });
  pocket(500, 1660, 1.6, f, .55);
  for (const [x, y, k] of [[150, 900, 1], [930, 880, 2], [900, 1260, 3], [160, 1300, 4]]) corn(x, y, 1.5, f, k);
  at(540, 350, 1, () => words('KẸO CHẢY', 0, 0, 180, '#fff0c9', 44), -.04);
  at(540, 560, 1, () => words('RA CÁI GÌ?', 0, 0, 160, '#ffe45e', 42), -.04);
};
