window.renderFrame = () => {
  const f = 20;
  sunburst(0, '#f08a3c', '#f79c52');
  box(-100, 1500, 1300, 500, 0, '#8a5233', 0);
  big('LƯƠNG = ?', 540, 400, 1, 160, '#fff0c9', -.03);
  big('BÁT PHỞ', 540, 620, 1, 185, '#ffe45e', .03);
  const bx = 540, by = 1330; at(bx, by, 2.5, () => {
    ell(0, -70, 118, 50, '#f2d98a', 7);
    for (let i = 0; i < 4; i++) ell(-70 + i * 46, -80 + (i % 2) * 14, 34, 16, '#c9604a', 5);
    for (let i = 0; i < 5; i++) ell(-90 + i * 45, -60 + (i % 2) * 10, 9, 6, '#4c9a72', 0);
    ctx.beginPath(); ctx.moveTo(-135, -70); ctx.bezierCurveTo(-120, 60, 120, 60, 135, -70); ctx.closePath(); paint('#eef4ff', 8);
    limb([[-100, -24], [100, -24]], '#3b7fd4', 12);
    for (let i = 0; i < 3; i++) limb([[-60 + i * 60, -120], [-54 + i * 60 + (i - 1) * 10, -190]], 'rgba(255,255,255,.85)', 14);
  });
  TI(190, 1800, .95, { expr: 'shock', arms: 'cheek', f });
};
