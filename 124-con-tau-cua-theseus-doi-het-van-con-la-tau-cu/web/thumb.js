const ZOLDT = '#7d6048', ZNEWT = '#e8b070';
const ZSHIPT = (x, y, s, v) => at(x, y, s, () => {
  box(-10, -440, 20, 240, 6, '#6d4226', 8); poly([[10, -430], [210, -320], [10, -230]], '#fff6e6', 8);
  box(-250, -232, 500, 26, 10, '#6d4226', 8); box(-262, -280, 26, 70, 8, '#6d4226', 7); box(236, -280, 26, 70, 8, '#6d4226', 7);
  for (let r = 0; r < 3; r++) { const pw = [88, 76, 64][r]; for (let c = 0; c < 5; c++) box((c - 2.5) * pw + 2, -210 + r * 70, pw - 4, 66, 8, v ? ZNEWT : ZOLDT, 7); }
});
window.renderFrame = () => {
  const g = ctx.createLinearGradient(0, -200, 0, 960); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#e8f4d8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 1300);
  ell(900, 330, 70, 70, '#fff1a6', 0);
  box(-300, 960, 1700, 420, 0, '#4aa0c0', 8); box(-300, 1300, 1700, 900, 0, '#b98a5a', 8);
  ZSHIPT(270, 1180, .78, 1); ZSHIPT(810, 1180, .78, 0);
  for (let i = -1; i < 7; i++) ell(i * 200, 1182 + (i % 2) * 8, 120, 24, '#3d8fb0', 0);
  big('TÀU NÀO', 540, 430, 1, 200, '#fff6e6', -.03);
  big('LÀ THẬT?', 540, 650, 1, 190, '#ffe45e', .02);
  at(540, 900, 1, () => words('?', 0, 0, 300, '#ffe45e', 30));
  TI(540, 1640, .7, { expr: 'shock', arms: 'point', f: 0 });
};
