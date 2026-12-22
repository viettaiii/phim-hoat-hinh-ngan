LOOK.boss = { shirt: '#3b2b3f', cloth: '#2f3f5c', hat: () => HATS.hair(), face: () => { for (const d of [-1, 1]) box(d * 52 - 42, -30, 84, 50, 18, '#15101a', 6); limb([[-14, -14], [14, -14]], '#15101a', 10); } };
window.renderFrame = () => {
  sunburst(0, '#2a2a48', '#363658');
  big('ĐĂNG PHIM', 540, 360, 1, 140, '#fff0c9', -.04);
  big('GIANG HỒ', 540, 540, 1, 170, '#ffe45e', .02);
  big('BỊ PHẠT?', 540, 720, 1, 160, '#ff6b6b', -.03);
  P(540, 1620, 1.25, 'boss', { expr: 'shock', arms: 'shrug', f: 0 });
  at(170, 1760, .9, () => { for (const d of [-1, 1]) { ell(d * 80, 0, 62, 62, '#aab3c0', 10); ell(d * 80, 0, 36, 36, '#3b1f3f', 6); } limb([[-20, 0], [20, 0]], '#7b8594', 18); });
};
