// Style C ("tối giản kể cho người lớn"): near-black ground, cream shapes, ONE accent colour, big flat blocks, stick-and-block people, little detail.
// Loaded after common.js and before film.js when spec "style" is "c". Write film.js with these helpers; the humour comes from faces and layout.
const CC = { BG: '#111114', FLOOR: '#1b1b20', PANEL: '#2a2a31', CREAM: '#f1ece0', ACC: '#ff4a2b', DIM: '#8d8a80' };
const Crect = (x, y, w, h, c, r = 0) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); };
const Ccirc = (x, y, r, c) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = c; ctx.fill(); };
const Cline = (pts, c, w) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(); };
const Ctext = (t, x, y, size, c = CC.CREAM, align = 'center', weight = 900) => { ctx.font = `${weight} ${size}px Arial Narrow, Arial`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = c; ctx.fillText(t, x, y); };
// Ground: whole frame near-black, optional floor band from `floorY` down.
function Cbg(floorY = 0) { Crect(0, 0, W, H, CC.BG); if (floorY) Crect(0, floorY, W, H - floorY, CC.FLOOR); }
// One person, feet at (x, y), s scales (1 is about 640 px tall). arm: down | point | up | hold. look: -1 left, 1 right. brow: raise one eyebrow (the joke). col: body colour.
function Cman(x, y, s, { arm = 'down', look = 1, brow = false, col = CC.CREAM, f = 0 } = {}) {
  const bob = Math.sin(f * .1) * 3;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  Cline([[-34, -250], [-40, -6]], col, 30); Cline([[34, -250], [40, -6]], col, 30);
  ctx.beginPath(); ctx.moveTo(-70, -250); ctx.lineTo(70, -250); ctx.lineTo(54, -470); ctx.lineTo(-54, -470); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  const arms = { point: [[60, -440], [210, -420], [300, -440], [-60, -440], [-84, -300]], up: [[60, -440], [110, -520], [120, -640], [-60, -440], [-84, -300]], hold: [[60, -440], [120, -360], [60, -330], [-60, -440], [-84, -300]], down: [[60, -440], [84, -300], null, [-60, -440], [-84, -300]] }[arm];
  Cline(arms[2] ? [arms[0], arms[1], arms[2]] : [arms[0], arms[1]], col, 26); Cline([arms[3], arms[4]], col, 26);
  Ccirc(0, -540, 68, col);
  const blink = (f % 90) < 4, ey = -548, ex = look * 8;
  if (blink) { Cline([[-34 + ex, ey], [-14 + ex, ey]], CC.BG, 7); Cline([[14 + ex, ey], [34 + ex, ey]], CC.BG, 7); }
  else { Ccirc(-24 + ex, ey, 8, CC.BG); Ccirc(24 + ex, ey, 8, CC.BG); }
  Cline([[-44 + ex, -566], [-6 + ex, -566]], CC.BG, 7); Cline([[6 + ex, brow ? -580 : -566], [44 + ex, brow ? -588 : -566]], CC.BG, 7);   // heavy lid, one brow up when `brow`
  Cline([[-18 + look * 6, -512], [22 + look * 6, -512]], CC.BG, 7);
  ctx.restore();
}
// A row of n small people (a queue, an audience).
const Cqueue = (n, x0, y, gap, s, f = 0) => { for (let i = 0; i < n; i++) Cman(x0 + i * gap, y, s, { look: -1, f: f + i * 9 }); };
// A big flat sign-like block with centred text (ticket, plaque, door).
const Cblock = (x, y, w, h, label, size, { fill = CC.ACC, color = CC.BG, r = 14 } = {}) => { Crect(x, y, w, h, fill, r); Ctext(label, x + w / 2, y + h / 2 + 4, size, color); };
// Strike-out line across a word/area: the accent colour, slanted.
const Ccross = (x1, y1, x2, y2) => Cline([[x1, y1], [x2, y2]], CC.ACC, 26);
// Shop front: awning in the accent colour, a door and a window cut out of the block.
function Cshop(x, y, w, h, label, f = 0) {
  Crect(x, y, w, h, CC.CREAM); Crect(x, y, w, h * .16, CC.ACC);
  for (let i = 0; i < 6; i++) Crect(x + i * (w / 6), y + h * .16, w / 12, h * .08, CC.ACC);
  Ctext(label, x + w / 2, y + h * .08, Math.min(100, w / 7), CC.BG);
  Crect(x + w * .15, y + h * .45, w * .2, h * .55, CC.BG); Crect(x + w * .55, y + h * .4, w * .32, h * .32, CC.BG);
}
// Small grey line above a scene: what it is about, in the dim colour.
const Ccaption = t => Ctext(t, 70, 200, 54, CC.DIM, 'left', 700);
