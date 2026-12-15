window.renderFrame = () => {
  SPOT(8);
  big('AI CŨNG', 540, 260, 1, 180, '#fff0c9', -.03);
  big('NHÌN MÌNH?', 540, 470, 1, 160, '#ffe45e', -.03);
  STAINED(540, 1600, 1.62, { expr: 'shock', arms: 'cheek' }, 8);
  for (const [x, y] of [[150, 720], [930, 760], [130, 1060], [950, 1100]]) EYE(x, y, 1.1, 8, x < 540 ? 1 : -1);
};
