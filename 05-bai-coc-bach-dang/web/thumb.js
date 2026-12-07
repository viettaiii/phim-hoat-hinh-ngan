// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 25, cam = { x: 540, y: 960, z: 1 };
  estuary(cam, f, { light: 'gold' });
  stakes(f, 7, null, 170);
  ship(500, 1390, 1.6, { f, rot: -.09, crew: [[40, HAN({ expr: 'shock', arms: 'cheek' }), .74], [-180, HAN({ expr: 'shock', arms: 'flail', seed: 8 }), .42]] });
  river(1590, f, .85);
  at(540, 340, 1, () => words('THUA VÌ', 0, 0, 190, '#fff0c9', 44), -.04);
  at(540, 530, 1, () => words('CON NƯỚC?', 0, 0, 160, '#ffe45e', 42), -.04);
};
