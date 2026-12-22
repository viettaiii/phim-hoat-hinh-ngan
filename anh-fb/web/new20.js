// Post 51, kiểu 3 (một khung lớn, nền hồng): mặc áo kẻo cảm, đúng một nửa. Góc dưới phải trống cho logo.
const C20 = '#fff6e6', Y20 = '#ffe45e', I20 = '#2f2430';
const virus20 = (x, y) => at(x, y, 1, () => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10; limb([[Math.cos(a) * 70, Math.sin(a) * 70], [Math.cos(a) * 104, Math.sin(a) * 104]], I20, 10); ell(Math.cos(a) * 112, Math.sin(a) * 112, 12, 12, '#e8484c', 5); } ell(0, 0, 76, 76, '#8fd07a', 9); ell(-22, -12, 10, 10, I20, 0); ell(22, -12, 10, 10, I20, 0); limb([[-18, 24], [0, 32], [18, 24]], I20, 5); });
const snow20 = (x, y) => at(x, y, 1, () => { for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; limb([[Math.cos(a) * -100, Math.sin(a) * -100], [Math.cos(a) * 100, Math.sin(a) * 100]], '#cfeaff', 16); } ell(0, 0, 100, 100, 'rgba(207,234,255,.25)', 0); });
window.renderFrame = () => { ctx.setTransform(1, 0, 0, 1, 0, 0); sunburst(0, '#d0366f', '#e8548a');
  big('MẶC ÁO KẺO CẢM?', 540, 150, 1, 92, C20, -.02);
  box(250, 240, 580, 110, 26, Y20, 10); words('ĐÚNG MỘT NỬA', 540, 300, 70, I20);
  virus20(250, 470); big('+', 540, 480, 1, 140, C20); snow20(830, 470);
  TI(480, 1040, .78, { expr: 'smug', arms: 'hips', f: 3 }); };
