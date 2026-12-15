window.renderFrame = () => {
  LBG(0, LN);
  LSTARS2(0, 40);
  big('APOLLO 13', 1290, 190, 1, 190, '#fff0c9', -.03);
  big('BÌNH OXY NỔ!', 1290, 420, 1, 150, '#ffe45e', -.03);
  big('LÀM SAO VỀ?', 1290, 620, 1, 150, '#ff6a6a', -.03);
  LCSM(1300, 860, .85, 0, 1);
  LFLASH(1320, 790, .45, 0);
  TI(420, 1000, 1.5, { expr: 'shock', arms: 'flail', f: 6 });
};
