// Post 41, 1080x1080, style 3 (one big frame): "Bạn và Bè" case, objects only, no likenesses.
window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sunburst(0, '#d0366f', '#e8548a');
  big('PHIM LÀM NĂM 2019', 540, 140, 1, 88, '#fff6e6', -.02);
  box(190, 340, 700, 410, 36, '#2f2430', 12); box(190, 250, 700, 100, 16, '#fff6e6', 10);
  for (let i = 0; i < 6; i++) poly([[230 + i * 115, 255], [285 + i * 115, 255], [250 + i * 115, 345], [195 + i * 115, 345]], '#2f2430', 0);
  big('“BẠN VÀ BÈ”', 540, 470, 1, 100, '#ffe45e');
  ell(540, 640, 68, 68, '#e8484c', 10); poly([[518, 604], [576, 640], [518, 676]], '#fff', 0);
  big('2026: KHỞI TỐ', 540, 850, 1, 100, '#ffe45e', .01);
  words('ĐANG ĐIỀU TRA', 470, 985, 58, '#fff6e6', 10);
};
