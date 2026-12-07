// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 20;
  night(f);
  titanic(660, 1060, .7, f, -.6);
  ocean(1100, f, '#1d4468');
  myBoat(540, 1500, 1.45, f);
  ocean(1540, f, '#1d4468');
  at(540, 340, 1, () => words('PHẦN 2', 0, 0, 130, '#fff0c9', 36), -.03);
  at(540, 520, 1, () => words('QUAY LẠI?', 0, 0, 180, '#ffe45e', 48), -.03);
};
