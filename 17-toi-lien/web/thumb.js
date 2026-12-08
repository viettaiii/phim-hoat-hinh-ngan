window.renderFrame = () => {
  const cam = { x: 540, y: 960, z: 1, r: 0 };
  bedroom(cam, 0, 'day');
  inBed(10, { expr: 'smug' }, 1110);
  phone(850, 1330, .6, ['Đang', 'tới!'], .18);
  big('"ĐANG TRÊN', 540, 330, 1, 130, '#fff0c9');
  big('ĐƯỜNG!"', 540, 495, 1, 150, '#ffe45e', -.03);
};
