// Ảnh bìa trang Facebook 1640x856. Nội dung chính nằm trong vùng giữa x 120-1520, y 116-740 (điện thoại cắt hai bên, máy tính cắt trên dưới).
const IMG = new Image(); IMG.src = window.LOGO;
const chip = (x, y, t, col, w) => { box(x, y, w, 64, 32, col, 6); ctx.save(); ctx.font = '800 34px Arial, sans-serif'; ctx.fillStyle = '#2f2430'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x + w / 2, y + 34); ctx.restore(); return w; };
function cover() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 1640, 856); g.addColorStop(0, '#5b2fd0'); g.addColorStop(.55, '#9b2fc8'); g.addColorStop(1, '#e8458c'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1640, 856);
  const r = ctx.createRadialGradient(360, 430, 20, 360, 430, 520); r.addColorStop(0, 'rgba(255,230,120,.55)'); r.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = r; ctx.fillRect(0, 0, 1640, 856);
  for (const [x, y, d] of [[90, 120, 60], [1560, 700, 80], [700, 790, 40], [1250, 130, 46], [160, 760, 36]]) { ctx.globalAlpha = .12; ell(x, y, d, d, '#fff', 0); ctx.globalAlpha = 1; }
  // biểu tượng bóng đèn
  ell(360, 430, 226, 226, '#2f2430', 0); ctx.save(); ctx.beginPath(); ctx.arc(360, 430, 212, 0, 7); ctx.clip(); ctx.drawImage(IMG, 148, 218, 424, 424); ctx.restore();
  big('?', 200, 215, 1, 120, '#fff', -.2); big('!', 520, 205, 1, 120, '#ffe45e', .2);
  // chữ
  ctx.save(); ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.font = '900 230px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif';
  ctx.lineWidth = 26; ctx.strokeStyle = '#2f2430'; ctx.strokeText('ủa hay', 640, 470); ctx.fillStyle = '#ffe45e'; ctx.fillText('ủa hay', 640, 470); ctx.restore();
  words('Chuyện bạn tưởng biết rồi,', 960, 555, 52, '#fff6e6'); words('kể lại bằng hoạt hình ngắn.', 960, 620, 52, '#fff6e6');
  let x = 650; for (const [t, c, w] of [['Tâm lý', '#fff6e6', 170], ['Khoa học', '#cfeaff', 210], ['Luật mới', '#ffe45e', 190], ['Đời thường', '#f4a6b8', 230]]) x += chip(x, 665, t, c, w) + 18;
}
window.renderFrame = n => { cover(); };
