window.renderFrame = () => {
  sunburst(0, '#d9484c', '#e8666a');
  box(-60, 1400, 1200, 700, 0, '#4fa377', 0);
  ctx.save(); ctx.globalAlpha = .55; for (let x = 90; x <= 990; x += 75) limb([[x, 720], [x, 1400]], '#fff6e6', 4); for (let j = 720; j <= 1400; j += 75) limb([[90, j], [990, j]], '#fff6e6', 4); ctx.restore();
  limb([[90, 1400], [90, 720], [990, 720], [990, 1400]], '#ffffff', 30);
  at(660, 1210, 1, () => TI(0, 0, 1.25, { expr: 'shock', arms: 'flail', f: 4 }), -1.1);
  at(840, 1320, 1, () => { ell(0, 0, 100, 100, '#fff', 10); poly([0, 1, 2, 3, 4].map(i => { const a = i / 5 * TAU - 1.57; return [Math.cos(a) * 40, Math.sin(a) * 40]; }), INK, 0); });
  big('CỨ PHẢI', 540, 330, 1, 170, '#fff0c9', -.03); big('BAY NGƯỜI?', 540, 550, 1, 150, '#ffe45e', -.03);
};
