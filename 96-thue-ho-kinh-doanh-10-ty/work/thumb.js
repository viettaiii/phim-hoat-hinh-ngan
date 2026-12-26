window.renderFrame = () => {
  ZSKY('#9fd0ea', '#fde7bf', 1500, '#c9b58a');
  ZBAR(840, 1500, 150, 600, '10 TỶ', 1);
  ZTI(300, 1450, 1.0, { expr: 'shock', arms: 'up', f: 0 });
  big('MIỄN THUẾ', 540, 420, 1, 170, '#fff6e6', -.03);
  big('KHÔNG PHẢI!', 540, 640, 1, 150, '#ffe45e', .02);
};
