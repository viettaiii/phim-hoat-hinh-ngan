window.renderFrame = () => {
  sunburst(0, '#c23b3f', '#d9534a');
  big('NO CĂNG', 540, 340, 1, 180, '#fff0c9', -.04);
  big('VẪN ĂN', 540, 540, 1, 200, '#ffe45e', .03);
  big('MỨT?', 540, 750, 1, 210, '#fff0c9', -.02);
  TI(380, 1800, 1.45, { expr: 'happy', arms: 'hang', f: 0 });
  at(380, 1800, 1.45, () => { ell(0, -170, 135, 100, '#f08a3c', 9); ell(0, -150, 10, 14, INK, 0); limb([[-128, -108], [-40, -84], [30, -86]], '#6d4226', 30); box(20, -106, 52, 46, 8, '#ffd24a', 7); limb([[72, -86], [150, -60], [164, -16]], '#6d4226', 26); });
  limb([[520, 1400], [660, 1340], [760, 1440]], '#f08a3c', 56); ell(770, 1450, 44, 38, SKIN, 8);
  at(840, 1570, 1.45, () => { ell(0, 6, 150, 51, '#b9c4d8', 7); ell(0, -4, 150, 48, '#eef4ff', 7); const C = ['#ffffff', '#f7a8bd', '#bfe59a', '#fff1a6']; for (let i = 0; i < 14; i++) { const px = -90 + (i % 5) * 45 + (i > 9 ? 22 : 0), py = -14 - Math.floor(i / 5) * 34; ctx.lineCap = 'round'; for (const [w, c] of [[26, INK], [15, C[i % 4]]]) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(px, py, 27, rnd(i) * 6, rnd(i) * 6 + 3.9); ctx.stroke(); } } });
};
