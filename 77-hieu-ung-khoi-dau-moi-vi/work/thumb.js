const ZT = (x, y, s, day, num, col) => at(x, y, s, () => { box(-190, -200, 380, 400, 30, '#fff6e6', 11); box(-190, -200, 380, 120, 30, col, 11); words(day, 0, -136, 62, '#fff6e6'); words(num, 0, 60, 170, INK); });
window.renderFrame = () => {
  sunburst(0, '#2a2a48', '#363658');
  big('ĐỢI ĐẾN', 540, 370, 1, 170, '#fff0c9', -.04);
  big('THỨ HAI?', 540, 600, 1, 200, '#ffe45e', .03);
  ZT(300, 1150, 1.0, 'THỨ HAI', 'T2', '#e8484c');
  TI(770, 1540, 1.15, { expr: 'smug', arms: 'shrug', f: 0 });
};
