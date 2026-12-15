window.renderFrame = () => {
  sunburst(0, '#6a4a92', '#7d5ba8');
  confetti(40, 0, 60);
  big('MỤC TIÊU', 540, 250, 1, 150, '#fff6e6', -.03);
  big('"BỎ" HAY "LÀM"?', 540, 460, 1, 112, '#ffe45e', -.03);
  TI(390, 1540, 1.5, { expr: 'strain', arms: 'hold', f: 20 });
  TEA(840, 1200, 1.7);
  cross(20, 0, 840, 1200, 160);
};
