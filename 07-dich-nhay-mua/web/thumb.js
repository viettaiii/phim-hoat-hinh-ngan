// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 11, cam = { x: 540, y: 960, z: 1 };
  town(cam, f, { hz: 1180 });
  dancer(170, 1400, .7, 'manA', f, 2); dancer(930, 1420, .7, 'manC', f, 5);
  dancer(540, 1640, 1.4, 'lady', 4, 3, { expr: 'strain' });
  for (const [x, y, s] of [[150, 800, 1.2], [920, 860, 1.4], [880, 1080, .9], [180, 1060, .9]]) note(x, y, s);
  at(540, 370, 1, () => words('NHẢY MÃI', 0, 0, 190, '#fff0c9', 44), -.04);
  at(540, 590, 1, () => words('KHÔNG NGỪNG?', 0, 0, 112, '#ffe45e', 34), -.04);
};
