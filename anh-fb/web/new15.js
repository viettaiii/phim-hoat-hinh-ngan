// Post 40, 1080x1080, style 7 (big number): fine for posting weapon videos.
window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sunburst(0, '#1f2a78', '#2f3d9a');
  big('ĐĂNG VIDEO HUNG KHÍ', 540, 130, 1, 82, '#fff6e6', -.02);
  big('7,5', 540, 390, 1, 350, '#ffe45e', -.02);
  big('TRIỆU', 540, 620, 1, 160, '#ffe45e', .01);
  box(100, 790, 270, 220, 36, '#2f2430', 10); box(120, 808, 230, 184, 18, '#fff6e6', 0);
  ell(235, 900, 62, 62, '#e8484c', 9); poly([[215, 865], [268, 900], [215, 935]], '#fff', 0);
  at(640, 900, 1, () => { box(-220, -110, 440, 220, 24, '#fff6e6', 10); words('QUYẾT ĐỊNH PHẠT', 0, -48, 40, '#2f2430'); for (let i = 0; i < 3; i++) limb([[-160, 4 + i * 34], [i === 2 ? 10 : 90, 4 + i * 34]], '#c9bfae', 12); ell(150, 55, 34, 34, '#e8484c', 0); }, -.04);
};
