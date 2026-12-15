window.renderFrame = () => {
  sunburst(0, '#6a4a92', '#7d5ba8');
  big('ĐIỆN THOẠI RUNG?', 540, 300, 1, 104, '#fff0c9', -.03);
  big('MÀ KHÔNG HỀ!', 540, 480, 1, 128, '#ffe45e', -.03);
  TI(340, 1520, 1.4, { expr: 'shock', arms: 'hips', f: 7 });
  at(805, 1010, .9, () => { box(-150, -270, 300, 540, 52, '#2f2430', 11); box(-124, -228, 248, 440, 22, '#cfeaff', 0); words('?', 0, 0, 230, INK); }, .16);
  for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const r = 160 + i * 36; limb([[805 + d * r, 940 - i * 14], [805 + d * (r + 30), 985], [805 + d * r, 1020], [805 + d * (r + 30), 1065 + i * 14]], '#ffe45e', 16); }
};
