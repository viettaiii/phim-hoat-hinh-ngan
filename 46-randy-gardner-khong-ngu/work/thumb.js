window.renderFrame = () => {
  LBG(0, LP);
  LSTARS(0, 14, 40, 500);
  LFLOOR(930, '#4a3a6a');
  big('11 NGÀY', 1290, 210, 1, 190, '#fff0c9', -.03);
  big('KHÔNG NGỦ', 1290, 420, 1, 170, '#ffe45e', -.03);
  big('ĐỪNG THỬ!', 1290, 620, 1, 150, '#e8484c', -.03);
  LCLOCK(1620, 800, 1.1, 3, 0);
  LMOON(1100, 800, 0.9, 0);
  TI(420, 930, 1.45, { expr: 'shock', arms: 'flail', f: 6 });
};
