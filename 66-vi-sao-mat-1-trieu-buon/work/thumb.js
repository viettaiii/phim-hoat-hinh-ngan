window.renderFrame = () => {
  sunburst(0, '#2f8a92', '#3f9ca4');
  big('MẤT 1 TRIỆU', 540, 230, 1, 128, '#ffe45e', -.03);
  big('BUỒN GẤP ĐÔI?', 540, 420, 1, 112, '#fff6e6', -.03);
  SCALE(540, 760, 1.05, .36, PAN('+1 TRIỆU', '#9fdc9a'), PAN('-1 TRIỆU', '#ffb0a8'));
  TI(540, 1600, 1.05, { expr: 'sad', arms: 'cheek', f: 20 });
};
