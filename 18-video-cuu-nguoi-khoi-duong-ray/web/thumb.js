window.renderFrame = () => {
  const f = 20, c = zoom(f, 0, 1, 1.12, 1.12, 540, 1100);
  ctx.setTransform(1, 0, 0, 1, 0, 0); track(c, f);
  view(c, 1, () => { train(.68, f); lying(540, 1440, .78, f); person(870, 1540, .85, { kind: 'ong', expr: 'strain', arms: 'flail', walk: 2, f }); signal(130, 1200, 1, f); });
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#d8b9b4'; ctx.fillRect(0, 0, W, H); ctx.restore();
  const g = ctx.createRadialGradient(540, 960, 480, 540, 960, 1150); g.addColorStop(0, 'rgba(130,0,10,0)'); g.addColorStop(1, 'rgba(130,0,10,.7)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  big('TRƯỚC MŨI', 540, 400, 1, 130, '#fff', -.03); big('TÀU!', 540, 560, 1, 190, '#ffe45e', -.03);
};
