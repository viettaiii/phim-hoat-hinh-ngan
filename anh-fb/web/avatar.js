// Avatar kiểu giáo dục, 1080x1080 (Facebook cắt tròn: giữ nội dung trong vòng tròn bán kính 480 quanh tâm). renderFrame(n): 0 Thầy Tí, 1 sách mở và bóng đèn, 2 Tí và Na.
const IMG = new Image(); IMG.src = window.LOGO;
const bg = (a, b) => { const g = ctx.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1080); };
const glow = (x, y, r) => { const q = ctx.createRadialGradient(x, y, 10, x, y, r); q.addColorStop(0, 'rgba(255,230,120,.5)'); q.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = q; ctx.fillRect(0, 0, 1080, 1080); };
const headOf = (who, cx, cy, s, expr) => (who === 'TI' ? TI : NA)(cx, cy + 370 * s, s, { expr, arms: 'hips', f: 3 });
const cap = (x, y, s) => at(x, y, s, () => { // mũ cử nhân
  poly([[-170, 20], [0, -50], [170, 20], [0, 90]], '#2f2430', 8);
  box(-95, 62, 190, 70, 18, '#3d3050', 8);
  limb([[150, 30], [150, 130]], '#ffe45e', 10); ell(150, 140, 16, 20, '#ffe45e', 6);
});
const book = (x, y, s) => at(x, y, s, () => { // sách mở
  poly([[-260, -70], [0, -20], [0, 150], [-260, 100]], '#fff6e6', 9); poly([[260, -70], [0, -20], [0, 150], [260, 100]], '#fff6e6', 9);
  for (const k of [0, 1, 2]) { limb([[-220, -30 + k * 40], [-40, 10 + k * 38]], '#cdbbe6', 7); limb([[220, -30 + k * 40], [40, 10 + k * 38]], '#cdbbe6', 7); }
  poly([[-270, 100], [0, 160], [270, 100], [270, 125], [0, 190], [-270, 125]], '#7d4fc0', 8);
});
const A = [
  () => { bg('#5b2fd0', '#e8458c'); glow(540, 520, 520); ctx.save(); ctx.beginPath(); ctx.arc(540, 540, 500, 0, 7); ctx.clip(); headOf('TI', 540, 740, 1.9, 'happy'); ctx.restore(); cap(540, 205, 1.5);
    ell(850, 870, 112, 112, '#2f2430', 0); ctx.save(); ctx.beginPath(); ctx.arc(850, 870, 100, 0, 7); ctx.clip(); ctx.drawImage(IMG, 750, 770, 200, 200); ctx.restore(); },
  () => { bg('#4a2bb8', '#c43aa8'); glow(540, 420, 500); ell(540, 400, 250, 250, '#2f2430', 0); ctx.save(); ctx.beginPath(); ctx.arc(540, 400, 236, 0, 7); ctx.clip(); ctx.drawImage(IMG, 304, 164, 472, 472); ctx.restore();
    big('?', 250, 250, 1, 150, '#fff', -.2); big('!', 840, 240, 1, 150, '#ffe45e', .2); book(540, 700, 1.15); },
  () => { bg('#5b2fd0', '#e8458c'); glow(540, 520, 520); ctx.save(); ctx.beginPath(); ctx.arc(540, 540, 470, 0, 7); ctx.clip(); headOf('TI', 390, 735, 1.4, 'happy'); headOf('NA', 700, 735, 1.4, 'wink'); ctx.restore();
    cap(390, 400, .85); big('?', 800, 220, 1, 140, '#fff', .2); big('!', 270, 200, 1, 130, '#ffe45e', -.2); },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); A[Math.round(n)](); };
