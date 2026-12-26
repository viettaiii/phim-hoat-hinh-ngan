import re, shutil, colorsys, os, sys
ROOT = os.path.dirname(os.path.abspath(__file__))
BASE = f'{ROOT}/base/web'

def copy(name):
    d = f'{ROOT}/{name}/web'
    shutil.rmtree(f'{ROOT}/{name}', ignore_errors=True)
    os.makedirs(f'{ROOT}/{name}'); shutil.copytree(BASE, d); return d
def rd(p): return open(p, encoding='utf-8').read()
def wr(p, t): open(p, 'w', encoding='utf-8').write(t)

# ---------- A: same characters, muted palette ----------
def mapcol(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255); hd = h * 360
    if l > .93: return (241, 234, 216)
    if l < .22 and s > .2: return (29, 36, 48)                     # the old plum ink -> deep navy ink
    if 35 <= hd <= 62 and s > .5 and l > .45: c = colorsys.hls_to_rgb(44 / 360, min(.6, max(.5, l * .75)), .72)   # all yellows -> one mustard accent
    elif (hd < 18 or hd > 335) and s > .45: c = colorsys.hls_to_rgb(12 / 360, .42, .4)                          # reds -> dusty rust
    elif abs(r - 255) < 3 and abs(g - 201) < 3 and abs(b - 160) < 3: c = (230 / 255, 189 / 255, 155 / 255)      # skin
    else:
        warm = hd < 70 or hd > 330
        c = colorsys.hls_to_rgb((24 if warm else 200) / 360, .14 + l * .6, min(s, 1) * .32)
    return tuple(round(x * 255) if isinstance(x, float) else x for x in c)
def recolor(t):
    t = re.sub(r"#([0-9a-fA-F]{6})\b", lambda m: '#%02x%02x%02x' % mapcol(*[int(m.group(1)[i:i + 2], 16) for i in (0, 2, 4)]), t)
    t = re.sub(r"rgba\((\d+),\s*(\d+),\s*(\d+),", lambda m: 'rgba(%d,%d,%d,' % mapcol(*map(int, m.groups())), t)
    return t
d = copy('varA')
for f in os.listdir(d):
    if f.endswith('.js'): wr(f'{d}/{f}', recolor(rd(f'{d}/{f}')))
t = rd(f'{d}/art.js')
t = re.sub(r"\n  ell\(-86, 32, 22, 13, 'rgba\([^)]*\)', 0\); ell\(86, 32, 22, 13, 'rgba\([^)]*\)', 0\);", "", t)   # no blush
wr(f'{d}/art.js', t)
t = rd(f'{d}/film.js')
t = re.sub(r"ZR\('#[0-9a-f]{6}', '#[0-9a-f]{6}'", "ZR('#25333a', '#4a3d34'", t)       # one wall and one floor for the whole video
wr(f'{d}/film.js', t)

# ---------- B: adult proportions, deadpan face, thin outline ----------
d = copy('varB')
t = rd(f'{d}/art.js')
t = t.replace("if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = INK;", "if (lw) { ctx.lineWidth = Math.max(2, lw * .5); ctx.strokeStyle = INK;")
t = t.replace("[[INK, w + 13], [color, w]]", "[[INK, w + 6], [color, w]]")
i, j = t.index("function face("), t.index("function moustache")
NEW = r'''
function face(expr, f, seed) {
  const shut = blink(f, seed);
  for (const side of [-1, 1]) {
    const ex = side * 48;
    if (shut) poly([[ex - 18, -4], [ex + 18, -4]], null, 6, true);
    else if (expr === 'shock') { ell(ex, -8, 22, 26, '#fff', 4); ell(ex, -8, 6, 7, INK, 0); }
    else if (expr === 'strain') poly([[ex - side * -18, -16], [ex - side * 10, -2], [ex - side * -18, 10]], null, 6, true);
    else { ell(ex, -4, 9, 11, INK, 0); if (expr === 'smug' || expr === 'flat' || expr === 'happy') { ctx.fillStyle = SKIN; ctx.fillRect(ex - 14, -18, 28, 11); poly([[ex - 14, -7], [ex + 14, -7]], null, 4, true); } }  // half-closed lid: bored
    const sl = { smug: 8, wink: -4, sad: -14, shock: -6, strain: 12, flat: 0, happy: -2 }[expr] || 0, by = expr === 'shock' ? -50 : -34;
    poly([[ex - 24, by - side * sl * -.5], [ex + 24, by + side * sl * -.5]], null, 6, true);
  }
  if (expr === 'shock') ell(0, 62, 14, 20, '#5a2430', 4);
  else if (expr === 'sad') { ctx.beginPath(); ctx.arc(0, 86, 28, 1.2 * Math.PI, 1.8 * Math.PI); paint(null, 6); }
  else if (expr === 'happy' || expr === 'wink' || expr === 'smug') { ctx.beginPath(); ctx.moveTo(-24, 58); ctx.quadraticCurveTo(10, 70, 34, 48); paint(null, 6); }   // one-sided smirk, no open mouth
  else if (expr === 'strain') poly([[-30, 60], [30, 60]], null, 6, true);
  else poly([[-22, 60], [22, 60]], null, 6, true);
}
// Adult-proportion person (about 5 heads tall), feet at (0,0). Same arguments as the chibi version.
function person(x, y, s, { kind = 'soldier', expr = 'flat', arms = 'hang', walk = null, f = 0, seed = 0, tilt = 0, hat = true, noLegs = false } = {}) {
  at(x, y, s, () => {
    const look = LOOK[kind], shirt = look.shirt, cloth = look.cloth;
    const bob = walk === null ? Math.sin(f * .13 + seed * 2) * 4 : -Math.abs(Math.sin(walk)) * 14;
    if (!noLegs) {
      shadow(0, 0, 110);
      for (const side of [-1, 1]) {
        const a = walk === null ? 0 : Math.sin(walk + (side > 0 ? Math.PI : 0)) * 40;
        const lift = walk === null ? 0 : Math.max(0, Math.cos(walk + (side > 0 ? Math.PI : 0))) * 28;
        limb([[side * 30, -250 + bob], [side * 34 + a, -24 - lift]], cloth, 40);
        ell(side * 38 + a + 12, -14 - lift, 40, 17, '#3a2a22', 5);
      }
    }
    ctx.save(); ctx.translate(0, bob);
    box(-82, -470, 164, 240, 44, shirt, 5);
    const w = Math.sin(f * .55 + seed), sw = walk === null ? 0 : Math.sin(walk) * 40;
    const P = {
      hang: [[[-130, -190], [-122, -130]], [[130, -190], [122, -130]]],
      thumb: [[[-130, -190], [-122, -130]], [[180, -200], [158, -318]]],
      up: [[[-180, -330], [-165, -440]], [[180, -330], [165, -440]]],
      point: [[[-130, -190], [-122, -130]], [[180, -270], [260, -300]]],
      hold: [[[-110, -160], [-30, -190]], [[150, -190], [170, -200]]],
      cross: [[[-100, -160], [50, -205]], [[100, -160], [-50, -215]]],
      cheek: [[[-190, -220], [-118, -355]], [[190, -220], [118, -355]]],
      flail: [[[-200, -300 + w * 90], [-215, -380 - w * 110]], [[200, -300 - w * 90], [215, -380 + w * 110]]],
      hips: [[[-185, -220], [-90, -165]], [[185, -220], [90, -165]]],
      think: [[[-100, -160], [60, -190]], [[165, -190], [58, -280]]],
      shrug: [[[-170, -185], [-210, -272]], [[170, -185], [210, -272]]],
      clap: [[[-135, -170], [-24 - Math.abs(w) * 46, -222]], [[135, -170], [24 + Math.abs(w) * 46, -222]]],
      wave: [[[-130, -190], [-122, -130]], [[190, -290], [178 + w * 38, -408]]],
    }[arms];
    const K = 1.5, map = (p, side) => [side * 66 + (p[0] - side * 74) * K, -432 + (p[1] + 262) * K];   // longer arms from the lower shoulder
    P.forEach(([elbow, hand], i) => {
      const side = i ? 1 : -1, hd = [hand[0] + (arms === 'hang' ? sw * side : 0), hand[1]], e2 = map(elbow, side), h2 = map(hd, side);
      limb([[side * 66, -432], e2, h2], shirt, 30); ell(h2[0], h2[1], 19, 19, SKIN, 5);
    });
    ctx.save(); ctx.translate(0, -538); ctx.rotate(tilt + Math.sin(f * .08 + seed) * .02); ctx.scale(.47, .47);
    ell(-134, 5, 24, 30, SKIN, 7); ell(134, 5, 24, 30, SKIN, 7);
    ell(0, 0, 138, 134, SKIN, 8);
    face(expr, f, seed);
    look.face?.(); if (hat) look.hat(); else HATS.hair();
    ctx.restore();
    ctx.restore();
  });
}

'''
t = t[:i] + NEW.lstrip('\n') + t[j:]
wr(f'{d}/art.js', t)
print('ok')

# ---------- D: B + A together (muted palette and adult proportions) ----------
d = copy('varD')
shutil.copytree(f'{ROOT}/varB/web', d, dirs_exist_ok=True)
for f in os.listdir(d):
    if f.endswith('.js'): wr(f'{d}/{f}', recolor(rd(f'{d}/{f}')))
t = rd(f'{d}/film.js')
t = re.sub(r"ZR\('#[0-9a-f]{6}', '#[0-9a-f]{6}'", "ZR('#25333a', '#4a3d34'", t)
wr(f'{d}/film.js', t)
print('D ok')
