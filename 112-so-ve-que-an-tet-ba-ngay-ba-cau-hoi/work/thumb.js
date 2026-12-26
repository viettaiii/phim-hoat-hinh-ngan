window.renderFrame = () => {
  sunburst(0, '#f6b04a', '#f9c66a');
  big('3 NGÀY', 540, 400, 1, 200, '#fff6e6', -.03);
  big('3 CÂU HỎI', 540, 620, 1, 150, '#ffe45e', .02);
  ZBUB(230, 770, 340, ['LƯƠNG?'], '#f3e0ff', 1, 56);
  ZBUB(850, 770, 340, ['CƯỚI?'], '#fde3e3', 1, 56);
  ZBUB(540, 840, 440, ['CÔNG TY?'], '#c9f0c0', 1, 56);
  TI(540, 1650, 1.15, { expr: 'strain', arms: 'cheek', f: 0 });
  sweat(660, 1010, 0, 1);
};
