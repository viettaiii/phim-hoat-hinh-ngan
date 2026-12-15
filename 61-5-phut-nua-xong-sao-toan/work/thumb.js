window.renderFrame = () => {
  sunburst(0, '#d9534a', '#e6695f');
  big('5 PHÚT NỮA?', 540, 300, 1, 150, '#fff0c9', -.03);
  big('2 TIẾNG!', 540, 500, 1, 200, '#ffe45e', -.03);
  CLK(540, 900, 250, 21 * 60 + 2);
  TI(330, 1520, 1.3, { expr: 'shock', arms: 'cheek', f: 20 });
  NA(790, 1520, 1.3, { expr: 'smug', arms: 'think', f: 20 });
};
