// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  outdoors(cam, f, { hz: 1200, blur: 8 });
  person(840, 1590, 1.0, { kind: 'postman', expr: 'shock', arms: 'cheek', f, seed: 2 });
  person(400, 1680, 1.5, { kind: 'may', expr: 'happy', arms: 'up', f, seed: 5 });
  stamp(400, 1330, 1.25, .1);
  at(540, 340, 1, () => words('GỬI BÉ', 0, 0, 210, '#fff0c9', 46), -.04);
  at(540, 560, 1, () => words('BẰNG TEM?!', 0, 0, 160, '#ffe45e', 40), -.04);
};
