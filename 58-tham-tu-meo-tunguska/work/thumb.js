window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  forest(40, 'dawn', 1); for (let i = 0; i < 4; i++) pine(820 + i * 110, 940, 1.5, { dead: true });
  fireball(1500, 420, 1.15, 40);
  mun(300, 1130, 1.5, 40, { mouth: .8, arm: 'glass' });
  words('NỔ TUNG RỪNG', 1170, 150, 145, '#ffe45e', 28);
  words('MÀ KHÔNG CÓ HỐ?', 1180, 325, 115, '#fff6e6', 24);
  at(1620, 960, 1, () => { box(-250, -65, 500, 130, 22, '#d8323c', 10); words('VỤ ÁN SỐ 2', 0, 5, 70, '#fff6e6', 10); }, -.06);
};
