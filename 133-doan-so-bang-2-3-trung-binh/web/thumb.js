window.renderFrame = () => {
  ZROOM('#3a3a68', '#25234a', 1500);
  const g = ctx.createRadialGradient(540, 1000, 80, 540, 1000, 900); g.addColorStop(0, 'rgba(255,228,94,.35)'); g.addColorStop(1, 'rgba(255,228,94,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920);
  big('CHỌN SỐ', 540, 420, 1, 190, '#fff6e6', -.03);
  big('MẤY?', 540, 650, 1, 230, '#ffe45e', .02);
  [['50', 190, 930, -.12], ['33', 880, 900, .1], ['22', 130, 1130, .08], ['7', 940, 1160, -.1]].forEach(([t, x, y, r]) => at(x, y, 1, () => { box(-100, -100, 200, 200, 30, '#fff6e6', 10); words(t, 0, 6, 120, INK); }, r));
  TI(540, 1580, 1.05, { expr: 'think', arms: 'think', f: 0 });
  at(540, 850, 1, () => words('?', 0, 0, 200, '#ffe45e', 24));
  at(850, 1400, 1, () => words('0', 0, 0, 200, '#e8484c', 22));
};
