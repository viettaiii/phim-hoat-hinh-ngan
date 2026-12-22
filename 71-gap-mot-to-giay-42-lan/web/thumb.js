window.renderFrame = () => {
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#141a3a'); g.addColorStop(1, '#3a4480'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 80; i++) ell(rnd(i) * 1080, rnd(i + 31) * 1500, 4 + rnd(i + 5) * 4, 4 + rnd(i + 5) * 4, '#fff6d0', 0);
  ell(820, 1030, 190, 190, '#f4ecd0', 10); for (const [x, y, r] of [[760, 980, 40], [880, 1060, 52], [790, 1130, 28]]) ell(x, y, r, r, '#d8cfae', 0);
  for (let i = 0; i < 27; i++) box(450 + Math.sin(i * 1.7) * 14, 1920 - (i + 1) * 34, 220, 36, 7, i % 2 ? '#fffdf4' : '#dfe6f2', 5);
  big('GẤP GIẤY', 540, 390, 1, 180, '#fff0c9', -.04);
  big('42 LẦN', 540, 580, 1, 220, '#ffe45e', .02);
  big('= TỚI TRĂNG?', 540, 750, 1, 116, '#ff8a8a', -.02);
  TI(230, 1780, 1.25, { expr: 'shock', arms: 'up', f: 0 });
};
