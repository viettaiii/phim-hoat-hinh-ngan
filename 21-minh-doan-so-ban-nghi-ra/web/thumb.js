window.renderFrame = () => {
  sunburst(0, '#7d6bb0', '#8f7fc0');
  big('NGHĨ MỘT SỐ', 540, 380, 1, 130, '#fff0c9', -.03); big('1 → 10', 540, 560, 1, 200, '#ffe45e', -.03);
  crystal(540, 1000, 2.4, 20); tile(540, 1000, 1.4, 7, { col: '#ffe45e' });
  NA(540, 1700, .9, { expr: 'wink', arms: 'point', f: 0 });
};
