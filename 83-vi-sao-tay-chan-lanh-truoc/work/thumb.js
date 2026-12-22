window.renderFrame = () => {
  ZGRAD('#7fa6cf', '#dbe9f6');
  ZWIND(0, 800, 6, .6);
  ZT('TAY CHÂN', 540, 360, 190, '#fff6e6', 1, -.04);
  ZT('LẠNH TRƯỚC?', 540, 600, 125, '#ffe45e', 1, .03);
  ZHD(300, 1400, 1.1, COLD, 0, 0); ZFROST(300, 1200, 0, 6, 200);
  ZHEART(790, 1300, 1.2, '#ff5a4a'); ell(790, 1300, 280, 280, 'rgba(255,170,60,.25)', 0);
  P(790, 1850, .75, 'ti', { expr: 'shock', arms: 'cheek', f: 20 });
};
