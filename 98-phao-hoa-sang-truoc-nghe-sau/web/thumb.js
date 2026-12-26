window.renderFrame = () => {
  ZSKY(0, '#141a45', '#5a3f93'); ZCITYLINE(1500, '#221c46', .5, 0); ZGROUND(1500, '#2a2352');
  ZBURST(540, 1000, 400, .5, '#ffe45e', '#ff6fa8', 22);
  big('THẤY TRƯỚC,', 540, 380, 1, 118, '#fff6e6', -.03);
  big('NGHE SAU?', 540, 590, 1, 140, '#ffe45e', .02);
  at(300, 1500, .5, () => TI(0, 0, 1, { expr: 'shock', arms: 'hang', f: 0 }));
};
