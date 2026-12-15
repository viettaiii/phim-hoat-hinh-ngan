window.renderFrame = () => {
  sunburst(0, '#2a2a48', '#363658');
  big('KHÔNG CHUYỂN', 540, 250, 1, 118, '#fff0c9', -.04);
  big('VẪN MẤT TIỀN', 540, 410, 1, 118, '#ffe45e', .02);
  at(780, 1000, 1.0, () => { box(-190, -300, 380, 600, 56, '#2f2430', 12); box(-166, -260, 332, 520, 26, '#fff6e6', 0); for (let i = 0; i < 4; i++) box(-104 + i * 56, -60 - (i + 1) * 34, 40, (i + 1) * 34, 8, '#cfc8d6', 7); words('MẤT', 0, 70, 80, '#e8484c'); words('SÓNG', 0, 170, 90, '#e8484c'); }, .08);
  TI(300, 1480, 1.3, { expr: 'shock', arms: 'think', f: 0 });
  at(790, 1630, .9, () => { ctx.beginPath(); ctx.moveTo(-85, -20); ctx.lineTo(-85, -110); ctx.arc(0, -110, 85, Math.PI, 0); ctx.lineTo(85, -90); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 34; ctx.strokeStyle = '#cfd6df'; ctx.stroke(); box(-140, -30, 280, 230, 36, '#ffd24a', 12); ell(0, 62, 34, 34, INK, 0); box(-13, 70, 26, 70, 8, INK, 0); });
};
