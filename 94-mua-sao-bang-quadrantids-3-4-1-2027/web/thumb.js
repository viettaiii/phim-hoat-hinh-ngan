window.renderFrame = () => {
  ZSKY(0, '#0b1033', '#4a3a86', 70); ZSUN(540, 760, 1.5, 0); ZCLK(540, 760, 1.25, 10, 30);
  ctx.save(); ctx.globalAlpha = .9; ZSTREAK(14, 0, 960, 280, -700, 760, 60, 18); ZSTREAK(30, 0, 1010, 520, -600, 520, 60, 12); ctx.restore();
  big('SAO BĂNG', 540, 330, 1, 150, '#fff6e6', -.03); big('10:30', 540, 1230, 1, 250, '#ffe45e', .02); big('SÁNG?', 540, 1470, 1, 200, '#fff6e6', -.02);
};
