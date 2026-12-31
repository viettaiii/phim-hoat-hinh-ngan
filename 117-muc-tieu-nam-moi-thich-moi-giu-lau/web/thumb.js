window.renderFrame = () => {
  ZROOM('#ffe9b8', '#d8b878', 1500);
  big('VUI HAY', 540, 380, 1, 190, '#fff6e6', -.03);
  big('QUAN TRỌNG?', 540, 610, 1, 116, '#ffe45e', .02);
  ZROCK(240, 1500, 1.1, 0); ZBAL(850, 1500, 1.15, 0);
  TI(540, 1620, .85, { expr: 'happy', arms: 'up', f: 0 });
};
