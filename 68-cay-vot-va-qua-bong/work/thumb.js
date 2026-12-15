window.renderFrame = () => {
  sunburst(0, '#e59a3c', '#f0ac52');
  big('VỢT + BÓNG', 540, 230, 1, 124, '#fff6e6', -.03);
  big('= 110.000đ', 540, 410, 1, 124, '#ffe45e', -.03);
  RACKET(300, 820, 1.3, -.2); BALLP(790, 840, 1.6);
  big('BÓNG GIÁ?', 540, 1120, 1, 130, '#fff6e6', -.03);
  NA(540, 1830, .9, { expr: 'smug', arms: 'cross', f: 20 });
};
