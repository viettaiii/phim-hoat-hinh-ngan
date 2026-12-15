// ---------- video 50 timing: scenes are anchored on the spoken text ----------
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = (s, from = 0) => { const i = DTEXT.indexOf(s, from); if (i < 0) throw new Error('no anchor: ' + s); return DAT[i]; };
const KA = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const AF = (f, s) => f >= T(s) - 2;
const TW = '#fff6e6', TY = '#ffe9b0', TG = '#c9f0c0', TR = '#ffd6d6';
const TAGX = (f, t0, x, y, text, col = TW, size = 52, w = 420) => LTAG(x, y, pop(f, t0), text, col, size, w);

// ---------- video 50 props ----------
// The phone narrator: body 300x540 centred on (x,y), with a face on the screen.
function PHX(x, y, s, f, mood = 'happy', { gray = false, night = false, buzz = 0, arms = true, rot = 0 } = {}) {
  if (s <= 0) return;
  const shk = mood === 'shout' || buzz ? Math.sin(f * 2.1) * .07 : Math.sin(f * .08) * .025;
  const body = gray ? '#77737c' : '#5a4a8a', scr = gray ? '#d4d4d4' : night ? '#4a4a7a' : '#cfeaff', ink = night ? '#fff6e6' : INK;
  at(x, y + Math.sin(f * .11) * 6, s, () => {
    if (arms) for (const d of [-1, 1]) {
      const up = mood === 'shout' || mood === 'happy' && d > 0;
      limb([[d * 150, 20], [d * 215, up ? -30 : 80], [d * 225, up ? -100 + Math.sin(f * .4) * 16 : 150]], body, 30); ell(d * 225, up ? -100 + Math.sin(f * .4) * 16 : 150, 24, 24, '#fff6e6', 7);
    }
    box(-150, -270, 300, 540, 48, body, 10); box(-126, -232, 252, 456, 22, scr, 6); box(-44, -256, 88, 14, 7, INK, 0); ell(0, 247, 14, 14, '#fff6e6', 5);
    const eyesShut = mood === 'sleep' || (mood !== 'shock' && blink(f, 6));
    for (const d of [-1, 1]) {
      const ex = d * 56;
      if (eyesShut) limb([[ex - 24, -60], [ex + 24, -60]], ink, 9);
      else if (mood === 'shock' || mood === 'worry') { ell(ex, -66, 34, 38, '#fff', 6); ell(ex, -62, 12, 13, INK, 0); }
      else if (mood === 'wink' && d > 0) limb([[ex - 26, -54], [ex, -76], [ex + 26, -54]], ink, 9);
      else { ell(ex, -62, 19, 24, ink, 0); ell(ex + 6, -70, 6, 6, night ? '#4a4a7a' : '#fff', 0); }
      if (mood === 'sad' || mood === 'worry') limb([[ex - 28, -108 + d * -14], [ex + 28, -108 - d * -14]], ink, 9);
      if (mood === 'smug') limb([[ex - 28, -106 + d * -12], [ex + 28, -106 - d * -12]], ink, 9);
    }
    if (mood === 'shout') ell(0, 50, 62, 50 + Math.abs(Math.sin(f * .9)) * 22, '#7a2c3a', 8);
    else if (mood === 'shock') ell(0, 50, 30, 38, '#7a2c3a', 7);
    else if (mood === 'sad' || mood === 'worry') limb([[-44, 66], [0, 34], [44, 66]], ink, 10);
    else if (mood === 'smug') limb([[-44, 50], [12, 62], [50, 28]], ink, 10);
    else if (mood === 'sleep') ell(0, 46, 16, 16, '#7a2c3a', 6);
    else { ctx.beginPath(); ctx.moveTo(-52, 26); ctx.quadraticCurveTo(0, 112, 52, 26); ctx.closePath(); paint('#7a2c3a', 7); }
    if (!gray) { ell(-92, 6, 20, 12, 'rgba(240,110,110,.5)', 0); ell(92, 6, 20, 12, 'rgba(240,110,110,.5)', 0); }
  }, shk + rot);
  if (buzz) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) limb([[x + d * (270 + i * 10) * s, y + (-160 + i * 90) * s], [x + d * (325 + i * 10) * s, y + (-190 + i * 100) * s]], '#ffe45e', 12 * s);
}
const PFLAT = (x, y, s, up = false, gray = false) => at(x, y, s, () => { box(-110, -24, 220, 40, 16, gray ? '#77737c' : '#5a4a8a', 8); if (up) box(-86, -18, 172, 12, 6, '#cfeaff', 0); else { ell(-70, -8, 9, 7, INK, 0); ell(-44, -8, 9, 7, INK, 0); } });
const ZZZ = (x, y, f) => { for (let i = 0; i < 3; i++) { const q = ((f * .6 + i * 20) % 60) / 60; at(x + i * 36 + q * 20, y - q * 90, .6 + q * .5, () => words('Z', 0, 0, 56, '#fff6e6', 10)); } };
const WALL = (col, floorCol, floorY = 860) => { box(-100, -100, W + 220, H + 200, 0, col, 0); box(-100, floorY, W + 220, H, 0, floorCol, 0); limb([[-100, floorY], [W + 100, floorY]], INK, 8); };
const WINDOWX = (x, y, night, f) => { box(x - 160, y - 140, 320, 280, 18, night ? '#2a2a55' : '#ffd9a0', 10); if (night) { ell(x + 70, y - 60, 40, 40, '#fff1a6', 0); ell(x + 88, y - 72, 36, 36, '#2a2a55', 0); for (let i = 0; i < 7; i++) ell(x - 130 + rnd(i) * 200, y - 110 + rnd(i + 7) * 200, 4 + Math.sin(f * .1 + i), 4 + Math.sin(f * .1 + i), '#fff6e6', 0); } else ell(x - 40, y + 40 - prog(f % 900, 0, 900) * 50, 56, 56, '#ffb648', 0); limb([[x, y - 136], [x, y + 136]], INK, 8); limb([[x - 156, y], [x + 156, y]], INK, 8); };
const RBED = night => f => { WALL(night ? '#3b3b66' : '#f2c9a0', night ? '#2c2a4a' : '#b98258'); WINDOWX(1620, 330, night, f); };
const RDESK = f => { WALL('#a9d4c4', '#b98258'); WINDOWX(1630, 310, false, f); box(120, 250, 380, 26, 8, '#8a5a34', 7); for (let i = 0; i < 6; i++) box(145 + i * 54, 150 + (i % 2) * 20, 40, 100 - (i % 2) * 20, 6, ['#e8484c', '#6fb0d8', '#f6b04a', '#7d6bb0'][i % 4], 6); };
const RDINE = f => { WALL('#f6d99a', '#a8663c'); for (const x of [260, 1660]) { limb([[x, -20], [x, 130]], INK, 7); poly([[x - 90, 200], [x - 40, 124], [x + 40, 124], [x + 90, 200]], '#e8484c', 8); ell(x, 212, 36, 20, '#fff1a6', 0); } };
const RSOFA = night => f => { WALL(night ? '#4a3f72' : '#c9b8e8', night ? '#3a2e52' : '#8a6a9a'); WINDOWX(260, 310, true, f); box(1590, 560, 130, 300, 10, '#8a5a34', 8); ell(1655, 470, 110, 90, '#5e9c4a', 8); };
const BEDX = (f, x, y, expr, { awake = true, arms = false, blanket = '#6fb0d8', kind = 'ti' } = {}) => { // bed with a head on the pillow, feet of frame at y
  box(x - 420, y - 260, 70, 270, 24, '#8a5a34', 9); box(x - 360, y - 110, 780, 110, 26, '#fff6e6', 9); box(x - 340, y - 180, 240, 90, 40, '#ffffff', 8);
  at(x - 220, y - 250, .92, () => { ell(-134, 5, 24, 30, SKIN, 7); ell(134, 5, 24, 30, SKIN, 7); ell(0, 0, 138, 134, SKIN, 8); face(expr, f, 4); HATS.cowlick(); }, -.08);
  box(x - 140, y - 190 + Math.sin(f * .07) * 4, 570, 180, 60, blanket, 9); if (arms) { limb([[x - 100, y - 150], [x + 40, y - 250], [x + 180, y - 290]], '#f08a3c', 38); ell(x + 180, y - 290, 27, 27, SKIN, 7); }
};
const DESKX = (x, y) => { box(x - 520, y, 1040, 46, 14, '#a8663c', 9); limb([[x - 470, y + 46], [x - 470, 900]], '#8a4e2a', 26); limb([[x + 470, y + 46], [x + 470, 900]], '#8a4e2a', 26); };
const BOOKX = (x, y, s) => at(x, y, s, () => { poly([[-170, -10], [0, -40], [0, 30], [-170, 60]], '#fff6e6', 8); poly([[170, -10], [0, -40], [0, 30], [170, 60]], '#fff6e6', 8); for (let i = 0; i < 3; i++) { limb([[-140, 5 + i * 17], [-30, -15 + i * 17]], '#8a7a6a', 5); limb([[30, -15 + i * 17], [140, 5 + i * 17]], '#8a7a6a', 5); } });
const BRUSH = (x, y, s, f, sad = true) => at(x, y, s, () => { box(-18, -40, 36, 220, 16, '#6fb0d8', 8); box(-34, -130, 68, 90, 16, '#fff6e6', 8); for (let i = 0; i < 4; i++) limb([[-22 + i * 15, -130], [-22 + i * 15, -168]], '#8fd0e8', 9); ell(-7, 10, 6, 8, INK, 0); ell(9, 10, 6, 8, INK, 0); limb(sad ? [[-10, 46], [1, 34], [12, 46]] : [[-10, 36], [1, 48], [12, 36]], INK, 5); if (sad) sweat(34, -30, f); }, sad ? .25 + Math.sin(f * .07) * .05 : 0);
const CATPIANO = (x, y, s, f) => at(x, y, s, () => { box(-150, 40, 300, 90, 12, '#2f2430', 8); box(-132, 52, 264, 44, 4, '#fff6e6', 0); for (let i = 1; i < 9; i++) limb([[-132 + i * 30, 52], [-132 + i * 30, 96]], INK, 4); LCAT(0, -50, 1); for (const d of [-1, 1]) ell(d * 55, 42 + Math.abs(Math.sin(f * .4 + d)) * -18, 24, 18, '#f4a640', 6); });
const SCREENX = (x, y, s, f, fn, night = false) => at(x, y, s, () => { box(-230, -340, 460, 680, 52, '#2f2430', 10); ctx.save(); ctx.beginPath(); ctx.roundRect(-204, -300, 408, 590, 20); ctx.clip(); box(-210, -310, 420, 610, 0, night ? '#3b3b60' : '#fff6e6', 0); fn(); ctx.restore(); ell(0, 316, 13, 13, '#fff6e6', 4); });
const FEED = (f, speed = 5, gray = false) => { const cols = gray ? ['#9a9a9a', '#b4b4b4', '#808080', '#c8c8c8'] : ['#f6b04a', '#6fb0d8', '#f4a6b8', '#5aab80', '#8f7fc0']; const off = (f * speed) % 210; for (let i = -1; i < 5; i++) { const n = i + Math.floor(f * speed / 210); const yy = -300 + i * 210 - off + 210; box(-180, yy, 360, 185, 20, cols[((n % cols.length) + cols.length) % cols.length], 7); ell(-135, yy + 40, 24, 24, '#fff6e6', 5); limb([[-95, yy + 40], [60, yy + 40]], '#fff6e6', 12); if (n % 2) ell(0, yy + 115, 42, 42, '#fff6e6', 6); else poly([[-30, yy + 80], [45, yy + 118], [-30, yy + 156]], '#fff6e6', 6); } };
const NOTI = (f, t0, x, y, text, col = TW) => at(x, y, pop(f, t0), () => { box(-260, -55, 520, 110, 34, col, 9); ell(-205, 0, 30, 30, '#e8484c', 6); words('!', -205, 2, 40, '#fff'); words(text, 30, 4, 40, INK); });
const BARS2 = (f, t0, x, items, base = 800, hMax = 420) => items.forEach(([v, label, col], i) => { const bx = x + (i - (items.length - 1) / 2) * 380, h = hMax * v * easeOut(prog(f, t0 + i * 8, t0 + i * 8 + 25)); box(bx - 100, base - h, 200, h + 2, 16, col, 9); words(label, bx, base + 45, 38, INK); });
const SHEETX = (x, y, s) => at(x, y, s, () => { box(-55, -70, 110, 140, 8, '#fff6e6', 7); for (let i = 0; i < 4; i++) limb([[-32, -40 + i * 28], [32, -40 + i * 28]], '#8a7a6a', 5); });
const PIGEON = (x, y, s, f, peck = 0) => at(x, y, s, () => { limb([[-20, 40], [-24, 110]], '#e8843c', 10); limb([[30, 40], [34, 110]], '#e8843c', 10); ell(0, 0, 110, 70, '#9aa3b8', 9, -.15); poly([[-90, -5], [-190, -30], [-175, 30]], '#7f889e', 8); ell(-20, 0, 62, 36, '#7f889e', 7, .2); at(75, -55, 1, () => { const p = peck ? Math.max(0, Math.sin(f * peck)) : 0; at(p * 45, p * 60, 1, () => { ell(0, 0, 50, 48, '#9aa3b8', 8); ell(14, -10, 9, 10, INK, 0); poly([[44, -6], [86, 8], [42, 18]], '#ffb648', 6); }); }); });
const SKBOX = (x, y, s, f, on) => at(x, y, s, () => { box(-130, -180, 260, 360, 24, '#c8c4d8', 10); ell(0, -80, 52, 52, on ? '#e8484c' : '#8a8fa8', 8); box(-70, 60, 140, 70, 14, '#3a3a5a', 7); if (on) for (let i = 0; i < 5; i++) ell(-40 + i * 20, 100 + Math.sin(i * 3) * 10, 10, 8, '#ffd24a', 4); });
const SLOT = (x, y, s, f, spin = true, pull = 0) => at(x, y, s, () => { box(-200, -200, 400, 400, 36, '#e8484c', 10); box(-170, -130, 340, 170, 16, '#fff6e6', 8); const sym = ['♥', '!', '✦', '★']; for (let i = 0; i < 3; i++) { const k = spin ? Math.floor(f / 4 + i * 1.7) % 4 : 0; words(sym[k], -110 + i * 110, -42, 90, ['#e8484c', '#3b7fd4', '#5aab80', '#f08a3c'][k]); } for (const d of [-55, 55]) limb([[d, -126], [d, 36]], INK, 6); box(-110, 90, 220, 56, 14, '#ffd24a', 8); limb([[200, -40], [262, -40 - 90 + pull * 170]], '#8a8fa8', 18); ell(262, -40 - 90 + pull * 170, 34, 34, '#ffd24a', 8); });
const MONKEY = (x, y, s, f, mood = 'calm') => at(x, y, s, () => { for (const d of [-1, 1]) { ell(d * 135, -10, 52, 56, '#8a5a34', 8); ell(d * 135, -10, 26, 30, '#f0c49a', 0); } ell(0, 0, 135, 130, '#8a5a34', 9); ell(0, 30, 96, 80, '#f0c49a', 0); for (const d of [-1, 1]) { ell(d * 40, -20, 30, 34, '#f0c49a', 0); if (mood === 'wow') { ell(d * 40, -20, 22, 26, '#fff', 6); ell(d * 40, -18, 9, 10, INK, 0); } else ell(d * 40, -18, 11, 14, INK, 0); } if (mood === 'wow') ell(0, 62, 26, 32, '#7a2c3a', 7); else limb([[-36, 60], [0, 72], [36, 60]], INK, 7); });
const PHO = (x, y, s, f, hot = true) => at(x, y, s, () => { if (hot) for (let i = 0; i < 3; i++) { const q = ((f * 1.1 + i * 15) % 45) / 45; ell(-60 + i * 60 + Math.sin(q * 6) * 12, -90 - q * 130, 18, 24, 'rgba(255,255,255,' + (.75 - q * .7) + ')', 0); } limb([[30, -60], [190, -150]], '#a8663c', 10); limb([[70, -50], [215, -130]], '#a8663c', 10); ell(0, -50, 170, 38, '#f6e2b8', 8); for (let i = 0; i < 6; i++) ell(-100 + i * 40, -52 + (i % 2) * 10, 22, 10, i % 3 ? '#fff6e6' : '#5e9c4a', 4); ctx.beginPath(); ctx.moveTo(-175, -48); ctx.bezierCurveTo(-150, 100, 150, 100, 175, -48); ctx.quadraticCurveTo(0, 6, -175, -48); ctx.closePath(); paint('#eef4ff', 9); limb([[-130, 8], [0, 30], [130, 8]], '#3b7fd4', 12); });
const GOLDF = (x, y, s, f, happy = false) => at(x, y, s, () => { ell(0, 0, 250, 220, 'rgba(190,230,250,.85)', 10); box(-110, -240, 220, 40, 20, '#bfe4f4', 8); const sx = Math.sin(f * .06) * 60, dir = Math.cos(f * .06) >= 0 ? 1 : -1; at(sx, 20, 1, () => { poly([[-60, 0], [-130, -55], [-130, 55]], '#ff8a2a', 8); ell(0, 0, 80, 55, '#ff8a2a', 9); ell(40, -14, 14, 16, '#fff', 5); ell(44, -13, 7, 8, INK, 0); limb(happy ? [[34, 20], [52, 30], [68, 14]] : [[38, 24], [64, 24]], INK, 6); }, 0, dir); for (let i = 0; i < 4; i++) { const q = ((f * .8 + i * 25) % 100) / 100; ell(120 - i * 30, 120 - q * 250, 9, 9, '#fff', 4); } });
const SOUP = (x, y, s, level, f) => at(x, y, s, () => { ell(0, -50, 170, 40, '#eef4ff', 8); ell(0, -46, 148 * (.55 + level * .45), 28 * (.55 + level * .45), '#f08a3c', 5); ctx.beginPath(); ctx.moveTo(-170, -48); ctx.bezierCurveTo(-140, 90, 140, 90, 170, -48); ctx.quadraticCurveTo(0, 8, -170, -48); ctx.closePath(); paint('#eef4ff', 9); });
const BATT = (x, y, s, lv, f) => at(x, y, s, () => { box(-200, -90, 390, 180, 26, '#fff6e6', 10); box(195, -40, 34, 80, 8, INK, 0); box(-180, -70, 350 * lv, 140, 14, lv < .2 ? '#e8484c' : '#5aab80', 0); });
const DUCK = (x, y, s, f) => at(x + Math.sin(f * .07) * 60, y - Math.abs(Math.sin(f * .14)) * 40, s, () => { box(-130, 80, 260, 26, 13, '#e8484c', 7); ell(-80, 120, 20, 20, INK, 0); ell(80, 120, 20, 20, INK, 0); limb([[-30, 40], [-34, 80]], '#e8843c', 12); limb([[30, 40], [34, 80]], '#e8843c', 12); ell(0, 0, 100, 68, '#ffe45e', 9); poly([[-90, -10], [-140, -50], [-95, 30]], '#ffe45e', 8); ell(60, -76, 56, 52, '#ffe45e', 9); ell(76, -90, 9, 11, INK, 0); poly([[108, -80], [158, -66], [106, -52]], '#ff8a2a', 7); }, Math.sin(f * .14) * .15);
const ICON_MOON = (x, y, s) => at(x, y, s, () => { ell(0, 0, 80, 80, '#ffd24a', 9); ell(36, -26, 66, 66, '#3b3b60', 0); });
const LISTX = (f, x, y, s, items, n) => at(x, y, s, () => { box(-330, -60, 660, 120 + items.length * 100, 30, '#fff6e6', 10); words('DÙNG TỈNH TÁO HƠN', 0, 0, 46, INK); items.forEach((t, i) => { const yy = 100 + i * 100; box(-290, yy - 32, 64, 64, 12, i < n ? '#5aab80' : '#e8e0d0', 7); if (i < n) limb([[-276, yy], [-262, yy + 14], [-240, yy - 16]], '#fff', 10); words(t, 40, yy + 2, 40, i <= n ? INK : '#8a7a8a'); }); });
const DOORX = (x, y, open) => { box(x - 130, y - 600, 260, 600, 8, '#2a2040', 10); box(x - 120, y - 590, 240, 590, 4, '#ffd98a', 0); at(x - 120, y - 590, 1, () => box(0, 0, 240 * (1 - open * .75), 590, 4, '#8a5a34', 9)); };
const HANDPH = (x, y, s, f, mood) => at(x, y, s, () => { box(-190, 160, 380, 600, 120, SKIN, 10); PHX(0, 0, 1, f, mood, { arms: false }); for (let i = 0; i < 4; i++) box(-196, -20 + i * 82, 74, 66, 32, SKIN, 8); box(120, 60, 76, 170, 38, SKIN, 8); });
const YEAR = (f, t0, x, y, txt) => at(x, y, pop(f, t0), () => { box(-200, -80, 400, 160, 24, '#e8484c', 10); words(txt, 0, 6, 92, '#fff'); });
const V = (anchor, bg, fn, z = [1.0, 1.05]) => ({ a: anchor === null ? 0 : T(anchor) - 3, bg, fn, z });
const G = (f, s, x, y, text, col = TW, size = 52, w = 420, d = 0) => LTAG(x, y, KA(f, s, d), text, col, size, w);
const CH = (anchor, n, title, c) => ({ a: T(anchor) - 3, bg: c, fn: (f, a) => LCHAPTER(f, a, n, title, c), z: [1.0, 1.0], chap: true });
function RUN(list) {
  const shots = list.map((s, i) => {
    const b = i + 1 < list.length ? list[i + 1].a : TOTAL;
    if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a);
    return [s.a, f => { const cam = LCAM(f, s.a, b, s.z[0], s.z[1]); if (typeof s.bg !== 'function') LBG(f, s.bg); view(cam, 1, () => { if (typeof s.bg === 'function') s.bg(f); s.fn(f, s.a, b); }); }];
  });
  film(shots, list.filter(s => s.chap).map(s => s.a));
}
// ---------- video 50 props: sleep paralysis ----------
// Shadow visitor: origin at the feet; a = opacity.
const SHADOW = (x, y, s, f, a = 1) => { if (s <= 0 || a <= 0) return; at(x + Math.sin(f * .05) * 8, y, s, () => {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(-170, 0); ctx.bezierCurveTo(-150, -260, -120, -330, -70, -350); ctx.bezierCurveTo(-130, -400, -100, -520, 0, -525); ctx.bezierCurveTo(100, -520, 130, -400, 70, -350); ctx.bezierCurveTo(120, -330, 150, -260, 170, 0); ctx.closePath(); ctx.fillStyle = '#181428'; ctx.fill();
  for (const d of [-1, 1]) { ell(d * 34, -430, 16, 11 + Math.sin(f * .2) * 2, '#fff1a6', 0); }
  ctx.restore(); }); };
// Small night creature that sits on a chest (original design).
const IMP = (x, y, s, f) => at(x, y + Math.abs(Math.sin(f * .12)) * -10, s, () => {
  for (const d of [-1, 1]) { poly([[d * 40, -150], [d * 105, -215], [d * 92, -115]], '#4a3a6a', 8); ell(d * 62, 6, 38, 22, '#4a3a6a', 7); }
  ell(0, -50, 90, 70, '#5d4a82', 9); ell(0, -130, 78, 70, '#5d4a82', 9);
  for (const d of [-1, 1]) { ell(d * 28, -138, 19, 22, '#ffe45e', 5); ell(d * 28, -134, 6, 9, INK, 0); }
  limb([[-34, -94], [0, -82], [34, -94]], INK, 7); poly([[-14, -90], [-6, -72], [2, -88]], '#fff', 3);
});
// Head only. who 'ti'|'na'; expr 'sleep' draws closed eyes.
const HEADX = (x, y, s, who, expr, f, rot = 0) => at(x, y, s, () => {
  ell(-134, 5, 24, 30, SKIN, 7); ell(134, 5, 24, 30, SKIN, 7); ell(0, 0, 138, 134, SKIN, 8);
  if (expr === 'sleep') { for (const d of [-1, 1]) { limb([[d * 46 - 22, -6], [d * 46, 8], [d * 46 + 22, -6]], INK, 9); ell(d * 86, 32, 22, 13, 'rgba(240,110,110,.5)', 0); } ell(0, 58, 16, 14, '#7a2c3a', 6); }
  else face(expr, f, who === 'na' ? 7 : 4);
  (who === 'na' ? HATS.bob : HATS.cowlick)();
}, rot);
// Bed with Tí lying; expr as HEADX.
const BEDS = (f, x, y, expr, blanket = '#6fb0d8', side = false) => { box(x - 420, y - 260, 70, 270, 24, '#8a5a34', 9); box(x - 360, y - 110, 780, 110, 26, '#fff6e6', 9); box(x - 340, y - 180, 240, 90, 40, '#ffffff', 8); HEADX(x - 220, y - 250, .92, 'ti', expr, f, side ? -.6 : -.08); box(x - 140, y - (side ? 230 : 190) + Math.sin(f * .07) * 4, 570, side ? 220 : 180, side ? 110 : 60, blanket, 9); };
const EEGX = (x, y, w, h, f, mode, col = '#7dffa0') => { box(x - w / 2, y - h / 2, w, h, 20, '#20263a', 9); const p = []; for (let i = 0; i <= 90; i++) { const u = i * .9 + f * .35, a = mode === 'deep' ? Math.sin(u * .45) * .38 : mode === 'flat' ? Math.sin(u * 1.7) * .04 : Math.sin(u * 2.3) * .14 + Math.sin(u * 5.1) * .09; p.push([x - w / 2 + 20 + (w - 40) * i / 90, y + a * h]); } limb(p, col, 6); };
// Electrodes and wires around a head of radius 138*s at (x,y).
const WIRES = (x, y, s, f) => [[-95, -95, -250], [-35, -132, -90], [35, -132, 90], [95, -95, 250]].forEach(([dx, dy, ex], i) => { limb([[x + dx * s, y + dy * s], [x + dx * s * 1.5, y + dy * s - 70], [x + ex * s, y - 300 * s]], ['#e8484c', '#6fb0d8', '#ffd24a', '#5aab80'][i], 7); ell(x + dx * s, y + dy * s, 15 * s, 15 * s, '#c8c4d8', 6); });
// Night of sleep: steps up/down, later REM blocks grow longer. p 0..1 draws it.
const HYPNO = (x, y, p, hi) => { box(x - 700, y - 260, 1400, 520, 34, '#fff6e6', 10); ['THỨC', 'REM', 'NGỦ NÔNG', 'NGỦ SÂU'].forEach((t, i) => words(t, x - 580, y - 170 + i * 115, 36, INK));
  const lv = v => y - 170 + v * 115, seq = [[0, 0], [.03, 2], [.1, 3], [.18, 2], [.2, 1], [.23, 2], [.3, 3], [.37, 2], [.42, 1], [.48, 2], [.55, 3], [.59, 2], [.64, 1], [.73, 2], [.8, 1], [.95, 2], [1, 0]];
  const X = u => x - 450 + u * 1100;
  for (let i = 0; i < seq.length - 1; i++) { const [u, v] = seq[i], [u2] = seq[i + 1]; if (u > p) break; const e = Math.min(u2, p); if (v === 1) box(X(u), lv(1) - 26, X(e) - X(u), 52, 10, hi ? '#e8484c' : '#f6b04a', 6); else limb([[X(u), lv(v)], [X(e), lv(v)]], '#5a4a8a', 14); if (u2 <= p) limb([[X(u2), lv(v)], [X(u2), lv(seq[i + 1][1])]], '#5a4a8a', 8); } };
const FACEPAD = (x, y, s, f, expr, who = 'ti') => at(x, y, s, () => { box(-190, -200, 380, 400, 40, '#fff6e6', 10); HEADX(0, 20, 1, who, expr, f); });
const FRAMEX = (x, y, s, fn) => at(x, y, s, () => { box(-290, -250, 580, 500, 20, '#d9a93a', 10); box(-250, -210, 500, 420, 6, '#3a2f48', 8); ctx.save(); ctx.beginPath(); ctx.rect(-246, -206, 492, 412); ctx.clip(); fn(); ctx.restore(); });
const LOOPX = (x, y, r, f, labels, n) => { const pts = [[0, -r], [r * 1.6, 0], [0, r], [-r * 1.6, 0]]; for (let i = 0; i < 4; i++) { if (n <= i) continue; const [a, b] = pts[i], [c, d] = pts[(i + 1) % 4]; if (n > i + 1) LARROW(x + a + (c - a) * .34, y + b + (d - b) * .34, x + a + (c - a) * .62, y + b + (d - b) * .62, '#ffe45e', 18); } for (let i = 0; i < 4; i++) if (n > i) LTAG(x + pts[i][0], y + pts[i][1], 1, labels[i], '#fff6e6', 48, 380); };

// ---------- video 51 props: manifest ----------
const NOTEBOOK = (x, y, s, lines, n = 99, rot = 0) => at(x, y, s, () => { box(-260, -300, 520, 600, 18, '#fff6e6', 10); box(-260, -300, 56, 600, 10, '#e8484c', 8); for (let i = 0; i < 7; i++) limb([[-180, -190 + i * 72], [230, -190 + i * 72]], '#c9b8a0', 4); lines.slice(0, n).forEach((t, i) => words(t, 25, -215 + i * 72, 34, '#3b4a9a')); }, rot);
const MIRRORX = (x, y, s, fn) => at(x, y, s, () => { box(-200, -320, 400, 620, 190, '#d9a93a', 10); box(-170, -290, 340, 560, 165, '#cfeaff', 8); ctx.save(); ctx.beginPath(); ctx.roundRect(-166, -286, 332, 552, 160); ctx.clip(); fn(); ctx.restore(); limb([[-110, -160], [-40, -230]], 'rgba(255,255,255,.8)', 16); });
const STARS = (x, y, r, f, n = 7) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + f * .02, k = .8 + .3 * Math.sin(f * .15 + i), px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .55; words('✦', px, py, 70 * k, '#ffe45e', 8); } };
const TROPHY = (x, y, s, f = 0) => at(x, y, s, () => { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 100, -70, 50, 0, TAU); ctx.lineWidth = 20; ctx.strokeStyle = '#e0a82a'; ctx.stroke(); } poly([[-110, -140], [110, -140], [70, 20], [-70, 20]], '#ffd24a', 10); box(-20, 15, 40, 70, 6, '#e0a82a', 7); box(-90, 80, 180, 46, 8, '#8a5a34', 8); words('★', 0, -55, 66, '#fff6e6', 6); }, Math.sin(f * .1) * .05);
const DREAM = (x, y, s, fn) => at(x, y, s, () => { for (const [a, b, r] of [[-170, 20, 140], [-40, -70, 170], [130, -40, 150], [190, 70, 110], [10, 80, 180], [-160, 110, 100]]) ell(a, b, r + 9, r * .8 + 9, INK, 0); for (const [a, b, r] of [[-170, 20, 140], [-40, -70, 170], [130, -40, 150], [190, 70, 110], [10, 80, 180], [-160, 110, 100]]) ell(a, b, r, r * .8, '#fff6e6', 0); ell(-250, 230, 34, 28, '#fff6e6', 8); ell(-300, 290, 18, 15, '#fff6e6', 7); fn(); });
const HEEL = (x, y, s) => at(x, y, s, () => { poly([[-150, -40], [-60, -80], [20, 20], [150, 40], [150, 80], [-10, 80], [-90, 0], [-100, 80], [-130, 80]], '#e8484c', 10); });
const GLASSW = (x, y, s, f, level = 1) => at(x, y, s, () => { poly([[-90, -140], [90, -140], [65, 110], [-65, 110]], 'rgba(220,245,255,.9)', 10); poly([[-90 + 25 * (1 - level), -140 + 250 * (1 - level) + 20], [90 - 25 * (1 - level), -140 + 250 * (1 - level) + 20], [65, 108], [-65, 108]], '#6fb0d8', 0); box(-30, -60, 46, 46, 8, '#e8f8ff', 5); box(0, 10, 40, 40, 8, '#e8f8ff', 5); });
const CUPX = (x, y, s) => at(x, y, s, () => { poly([[-80, -90], [80, -90], [56, 120], [-56, 120]], '#f4e4c8', 10); box(-95, -120, 190, 34, 12, '#a8663c', 8); limb([[20, -120], [50, -210]], '#e8484c', 18); for (let i = 0; i < 5; i++) ell(-36 + i * 18, 92 - (i % 2) * 20, 12, 12, '#3a2430', 0); });
const PIG = (x, y, s, f, drop = 0) => at(x, y, s, () => { for (const d of [-1, 1]) { box(d * 80 - 25, 60, 50, 70, 16, '#f4a6b8', 8); } ell(0, 0, 170, 120, '#f4a6b8', 10); ell(150, -10, 55, 48, '#f8bccb', 8); for (const d of [-1, 1]) ell(150 + d * 18, -10, 8, 12, INK, 0); poly([[60, -100], [100, -170], [130, -80]], '#f4a6b8', 8); ell(90, -45, 11, 13, INK, 0); box(-50, -122, 90, 18, 9, INK, 0); if (drop) { const q = (f % 30) / 30; ell(-5, -260 + q * 120, 40, 40, '#ffd24a', 8); } });
const GUITAR = (x, y, s) => at(x, y, s, () => { ell(0, 90, 130, 115, '#c97a3a', 10); ell(0, -50, 95, 85, '#c97a3a', 10); box(-32, -360, 64, 300, 10, '#8a5a34', 9); box(-52, -420, 104, 80, 16, '#5a3a2a', 9); ell(0, 30, 44, 44, '#3a2430', 0); box(-60, 130, 120, 24, 8, '#3a2430', 0); for (const d of [-14, 0, 14]) limb([[d, -350], [d, 140]], '#fff6e6', 3); }, .35);
const HOUR = (f, t0, x, y, h, n) => at(x, y, pop(f, t0), () => { box(-190, -170, 380, 340, 34, '#fff6e6', 10); words(h, 0, -85, 60, INK); words(n + ' LẦN', 0, 55, 96, '#e8484c'); });
const CARDN = (f, t0, x, y, n, title, col) => at(x, y, pop(f, t0), () => { box(-190, -230, 380, 460, 34, col, 10); words(n, 0, -100, 140, '#fff0c9', 14); words(title, 0, 110, 52, INK); });
