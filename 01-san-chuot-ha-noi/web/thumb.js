// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10, cam = { x: 540, y: 960, z: 1 };
  town(cam, f, { hz: 1150, blur: 10 });
  person(560, 1350, 1.15, { kind: 'official', expr: 'shock', arms: 'cheek', f, seed: 1, noLegs: true });
  rat(450, 1640, 2.7, { f, seed: 2, noTail: true, expr: 'smug' });
  ctx.setLineDash([40, 28]); ctx.beginPath(); ctx.arc(155, 1456, 130, 0, TAU); ctx.lineWidth = 22; ctx.strokeStyle = '#e8303a'; ctx.stroke(); ctx.setLineDash([]);
  at(540, 390, 1, () => words('ĐUÔI ĐÂU', 0, 0, 190, '#fff0c9', 44), -.04);
  at(540, 590, 1, () => words('RỒI?', 0, 0, 230, '#ffe45e', 50), -.04);
};
