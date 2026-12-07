// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  museum(cam, f, { floor: 1420 });
  emptySpot(540, 1010, 1.05);
  person(280, 1650, 1.05, { kind: 'thief', expr: 'wink', arms: 'hold', f, seed: 2 });
  mona(300, 1420, .5);
  person(810, 1650, 1.0, { kind: 'police', expr: 'shock', arms: 'cheek', f, seed: 6 });
  at(540, 1000, 1, () => words('?', 0, 0, 280, '#fff0c9', 40));
  at(540, 370, 1, () => words('TRỘM XONG', 0, 0, 160, '#fff0c9', 40), -.04);
  at(540, 580, 1, () => words('NỔI TIẾNG?', 0, 0, 165, '#ffe45e', 42), -.04);
};
