window.renderFrame = () => {
  box(0, 0, W, H, 0, '#bfe0e8', 0); box(0, 1150, W, 800, 0, '#e8d2ae', 8);
  big('HÀNG BÊN', 540, 370, 1, 170, '#fff0c9', -.04);
  big('LUÔN NHANH', 540, 560, 1, 150, '#ffe45e', .02);
  big('HƠN?', 540, 750, 1, 180, '#ff6b6b', -.03);
  TI(540, 1620, 1.15, { expr: 'shock', arms: 'cheek', f: 0 });
  for (const [x, k] of [[170, 'american'], [910, 'farmer']]) { P(x, 1420, .62, k, { expr: 'happy', arms: 'up', f: 0 }); for (let i = 0; i < 3; i++) limb([[x - 70 + i * 70, 1480], [x - 70 + i * 70, 1620 - i % 2 * 40]], '#fff6e6', 14); }
};
