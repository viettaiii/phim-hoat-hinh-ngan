window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sea(40, 'night', 660, 26);
  ship(1420, 700, 1.3, 40, { sails: 'part' });
  rain(40, 90, .35);
  mun(330, 1120, 1.55, 40, { mouth: .8, arm: 'glass', mood: 'flat' });
  words('10 NGƯỜI', 1180, 150, 180, '#ffe45e', 30);
  words('BIẾN MẤT?', 1180, 335, 160, '#fff6e6', 30);
  at(1620, 960, 1, () => { box(-250, -65, 500, 130, 22, '#d8323c', 10); words('VỤ ÁN SỐ 1', 0, 5, 70, '#fff6e6', 10); }, -.06);
};
