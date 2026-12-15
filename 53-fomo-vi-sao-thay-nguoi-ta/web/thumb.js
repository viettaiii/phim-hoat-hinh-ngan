window.renderFrame = () => {
  sunburst(0, '#e8484c', '#f06a6e');
  box(-100, 1330, W + 200, 700, 0, '#c99a64', 0); limb([[-100, 1330], [W + 100, 1330]], INK, 8);
  big('FOMO!', 540, 340, 1, 290, '#ffe45e', -.04);
  big('THẤY NGƯỜI TA MUA', 540, 620, 1, 88, '#fff0c9', -.02);
  big('LÀ PHẢI MUA?', 540, 745, 1, 116, '#fff0c9', -.02);
  STALL(890, 1170, .85, '???');
  QUEUE(520, 1180, 3, 4, 1.05, 120);
  TI(250, 1390, .9, { expr: 'shock', arms: 'cheek', f: 6 });
};
