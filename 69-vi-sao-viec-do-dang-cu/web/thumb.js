window.renderFrame = () => {
  const g = ctx.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, '#141838'); g.addColorStop(1, '#3d4580'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1920);
  for (let i = 0; i < 50; i++) ell(rnd(i) * 1080, rnd(i + 9) * 1900, 4, 4, '#fff6e6', 0);
  big('VIỆC DỞ', 540, 400, 1, 210, '#fff0c9', -.04);
  big('ÁM BẠN?', 540, 660, 1, 210, '#ffe45e', .03);
  const sheet = (x, y, r) => at(x, y, .7, () => { box(-200, -240, 400, 480, 18, '#fff6e6', 11); words('BÁO CÁO', 0, -165, 66, INK); for (let i = 0; i < 6; i++) limb([[-140, -70 + i * 52], [140, -70 + i * 52]], i < 3 ? '#6a5a70' : '#e3dbcf', 14); }, r);
  sheet(190, 1100, -.25); sheet(900, 1060, .22);
  P(540, 1730, 1.4, 'ti', { expr: 'shock', arms: 'flail', f: 24 });
};
