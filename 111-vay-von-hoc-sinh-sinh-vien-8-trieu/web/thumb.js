window.renderFrame = () => {
  sunburst(0, '#f6b04a', '#f9c66a');
  big('TỐI ĐA', 540, 420, 1, 200, '#fff6e6', -.03);
  big('8 TRIỆU?', 540, 640, 1, 190, '#c23b3f', .02);
  ZBILL(300, 1000, 1.2, '8 TRIỆU', '#9fd8a0', -.1);
  ZBILL(780, 1040, 1.1, '4 TRIỆU', '#cfe9d0', .12);
  TI(540, 1640, .8, { expr: 'smug', arms: 'think', f: 0 });
};
