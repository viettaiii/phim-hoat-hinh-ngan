window.renderFrame = () => {
  LBG(0, LP);
  LFLOOR(930, '#5a4a7a');
  LSPOT(420, 0, 520);
  big('VÌ SAO TA SỢ', 1290, 175, 1, 130, '#fff0c9', -.03);
  big('NÓI TRƯỚC', 1290, 360, 1, 175, '#ffe45e', -.03);
  big('ĐÁM ĐÔNG?', 1290, 565, 1, 165, '#e8484c', -.03);
  LROW(1020, 800, 5, 1.0, 200, 0, -1, 0);
  LPAPER(560, 690, 1.5, 3, 6);
  NA(420, 930, 1.5, { expr: 'strain', arms: 'hold', f: 6 });
  sweat(470, 480, 6);
};
