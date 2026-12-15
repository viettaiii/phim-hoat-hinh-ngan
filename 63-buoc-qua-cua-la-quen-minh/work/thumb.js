window.renderFrame = () => {
  sunburst(0, '#b9403f', '#c75250');
  big('QUA CỬA', 540, 290, 1, 190, '#fff0c9', -.03);
  big('LÀ QUÊN?', 540, 500, 1, 190, '#ffe45e', -.03);
  box(470, 640, 470, 860, 14, '#3b1f3f', 10); box(490, 660, 430, 830, 8, '#a8663c', 9);
  for (const d of [-1, 1]) { ell(705 + d * 75, 910, 46, 54, '#fff', 9); ell(705 + d * 62, 924, 18, 20, INK, 0); limb([[705 + d * 140, 800], [705 + d * 35, 845]], INK, 22); }
  ctx.beginPath(); ctx.moveTo(595, 1070); ctx.quadraticCurveTo(705, 1200, 815, 1070); ctx.closePath(); paint('#7a2c3a', 10);
  TI(310, 1580, 1.55, { expr: 'shock', arms: 'think', f: 5 });
};
