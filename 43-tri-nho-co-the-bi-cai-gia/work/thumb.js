window.renderFrame = () => {
  LBG(0, LO);
  LFLOOR(930, '#c99a64');
  big('TRÍ NHỚ CỦA BẠN', 1290, 170, 1, 125, '#fff0c9', -.03);
  big('CÓ THỂ BỊ', 1290, 350, 1, 170, '#ffe45e', -.03);
  big('CÀI GIẢ?', 1290, 555, 1, 175, '#e8484c', -.03);
  LVASE(1000, 905, 1.2, 1);
  LVASE(1500, 905, 1.2, 0);
  at(1250, 800, 1.0, () => big('≠', 0, 0, 1, 150, '#fff0c9'));
  TI(420, 930, 1.45, { expr: 'shock', arms: 'think', f: 6 });
};
