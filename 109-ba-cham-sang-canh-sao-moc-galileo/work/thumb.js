const ZNT = () => { const g = ctx.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, '#10163f'); g.addColorStop(1, '#4a3f8a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 40; i++) ell(rnd(i * 3) * 1080, 120 + rnd(i * 3 + 1) * 1500, 3 + rnd(i * 3 + 2) * 5, 3 + rnd(i * 3 + 2) * 5, '#fff6d0', 0); };
window.renderFrame = () => {
  ZNT();
  big('3 CHẤM', 540, 380, 1, 190, '#fff6e6', -.03);
  big('SÁNG', 540, 590, 1, 200, '#ffe45e', .02);
  ctx.save(); ctx.translate(640, 960); ctx.beginPath(); ctx.arc(0, 0, 230, 0, TAU); ctx.fillStyle = '#e8c48a'; ctx.fill(); ctx.clip();
  for (let i = -3; i <= 3; i++) box(-240, i * 62 - 18, 480, 34, 10, i % 2 ? '#c9945a' : '#f2d9a6', 0);
  ctx.restore(); ell(640, 960, 230, 230, null, 10);
  for (const dx of [-440, -340, 330]) { ell(640 + dx, 960, 62, 62, 'rgba(255,240,170,.3)', 0); ell(640 + dx, 960, 26, 26, '#fff6c0', 7); }
  TI(300, 1580, .95, { expr: 'shock', arms: 'point', f: 0 });
  at(790, 1480, 1, () => { box(-230, -34, 460, 68, 30, '#c9945a', 9); box(200, -42, 40, 84, 8, '#3f74b5', 8); limb([[-40, 34], [-110, 190]], '#6d4226', 14); limb([[40, 34], [110, 190]], '#6d4226', 14); }, -.35);
};
