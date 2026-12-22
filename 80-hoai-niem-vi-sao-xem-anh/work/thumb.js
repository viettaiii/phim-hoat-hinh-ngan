window.renderFrame = () => {
  sunburst(0, '#4a3a6c', '#5b4880');
  big('ẢNH CŨ', 540, 370, 1, 190, '#fff0c9', -.04);
  big('SAO NHÓI?', 540, 590, 1, 170, '#ffe45e', .03);
  at(720, 1130, .9, () => { box(-260, -220, 520, 470, 14, '#fffaf0', 10); box(-230, -190, 460, 350, 4, '#e9d3a0', 6); for (let i = 0; i < 3; i++) { const x = -130 + i * 130; box(x - 40, 40, 80, 120, 30, ['#f08a3c', '#4c9a72', '#f06d85'][i], 6); ell(x, 0, 54, 52, '#ffc9a0', 6); for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(x + d * 19, 0, 11, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 6); } ctx.beginPath(); ctx.arc(x, 14, 18, 0, Math.PI); paint('#7a2c3a', 5); } words('LỚP MÌNH', 0, 205, 48, '#8a5233'); }, .08);
  TI(300, 1620, 1.25, { expr: 'sad', arms: 'cheek', f: 0 });
  at(300, 1330, 1.1, () => { ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-120, -20, -70, -110, 0, -45); ctx.bezierCurveTo(70, -110, 120, -20, 0, 60); ctx.closePath(); paint('#e8484c', 8); });
};
