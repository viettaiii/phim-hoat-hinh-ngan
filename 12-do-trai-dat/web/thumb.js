// Cover image, 1080x1920. Text and faces stay inside the central 3:4 area (y 240..1680).
window.renderFrame = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  const f = 10;
  night(f);
  globe(540, 2150, 900, .1);
  limb([[780, 1300], [990, 1345]], '#3b1f3f', 34);
  pole(780, 1300, 520);
  ERA(400, 1560, 1.45, { expr: 'shock', arms: 'cheek', f, seed: 1 });
  at(540, 360, 1, () => words('ĐO TRÁI ĐẤT', 0, 0, 142, '#fff0c9', 38), -.04);
  at(540, 560, 1, () => words('BẰNG BÓNG?', 0, 0, 150, '#ffe45e', 40), -.04);
};
