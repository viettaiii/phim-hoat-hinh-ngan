window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sunburst(0, '#d8323c', '#e8484c'); ZLANTROW(0, -16, 9);
  ZCAL(1570, 600, .86, { n: 29, hi: 29, c30: 2, f: 0 });
  TI(250, 1000, 1.25, { expr: 'shock', arms: 'cheek', f: 0 });
  at(850, 560, 1, () => { box(-340, -310, 680, 620, 44, ZCR, 14); words('KHÔNG CÓ', 0, -190, 104, INK); words('NGÀY 30', 0, -70, 112, INK); words('TẾT?', 0, 125, 220, ZR); }, -.02);
};
