window.renderFrame = () => {
  ZNIGHT(0);
  big('300 GIẤC', 540, 400, 1, 210, '#fff6e6', -.03);
  big('MỖI ĐÊM', 540, 620, 1, 150, '#ffe45e', .02);
  ZLIZ(660, 1230, 1.45, { f: 0, sleep: true });
  at(930, 1000, 1, () => words('z', 0, 0, 120, '#ffe45e', 20)); at(850, 900, 1, () => words('Z', 0, 0, 160, '#ffe45e', 24));
};
