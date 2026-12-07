// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  outdoors(cam, f, { hz: 1150, blur: 8 });
  flag(90, 1180, 1.35, 'us', f); flag(780, 1180, 1.35, 'uk', f);
  man(230, 1290, 1.0, { kind: 'american', expr: 'strain', arms: 'cross', f, seed: 2 }, 1);
  man(850, 1290, 1.0, { kind: 'british', expr: 'strain', arms: 'cross', f, seed: 4 }, -1);
  pig(500, 1650, 1.7, { f });
  at(540, 390, 1, () => words('ĐÁNH NHAU', 0, 0, 160, '#fff0c9', 44), -.04);
  at(540, 580, 1, () => words('VÌ LỢN?', 0, 0, 215, '#ffe45e', 50), -.04);
};
