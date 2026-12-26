const ZCITYT = () => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, '#262a5c'); g.addColorStop(1, '#5a4c8c'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140, h = 300 + rnd(i + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd(i * 20 + k) < .6) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); ell(930, 200, 60, 60, '#fff1c0', 8); };
window.renderFrame = () => {
  ZCITYT();
  big('GIAO THỪA', 540, 420, 1, 140, '#fff6e6', -.03);
  big('THỪA GÌ?', 540, 600, 1, 165, '#ffe45e', .02);
  TI(470, 1510, 1.1, { expr: 'strain', arms: 'hold', f: 0 });
  ZCRATE(470 + 80, 1510 - 215, 1.15, 'ĐỒ THỪA', '#d9a566', 50);
  at(900, 1230, 1, () => words('?', 0, 0, 260, '#ffe45e', 26));
};
