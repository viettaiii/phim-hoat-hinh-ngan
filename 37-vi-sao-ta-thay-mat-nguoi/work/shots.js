// Video 37: pareidolia (thấy mặt người trong đồ vật). Frames locked to work/phrases.json (3200 frames, 3 s silence at 610-700).
const MSK = '#f6c9a0', MCR = '#fff6e6', MDK = '#2f2430';
const MBG = {
  teal: ['#2f8f9d', '#3fa6b3', 'dots'], navy: ['#243b6b', '#34508c', 'stars'], coral: ['#e0644f', '#ee7d68', 'grid'],
  indigo: ['#4b4fa8', '#6064c2', 'diag'], forest: ['#2f7a55', '#3f966a', 'dots'], plum: ['#6d3f86', '#8450a0', 'diag'],
  steel: ['#4a6a8a', '#5e82a6', 'grid'], rings: ['#3a2350', '#52306e', 'rings'],
};
const mWall = (f, key) => {
  const [a, b, kind] = MBG[key];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
  ctx.save(); ctx.globalAlpha = .16; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff';
  if (kind === 'dots') { for (let i = -1; i < 9; i++) for (let j = -1; j < 14; j++) { ctx.beginPath(); ctx.arc(i * 150 + (j % 2) * 75 + (f * .3) % 150, j * 150, 22, 0, TAU); ctx.fill(); } }
  else if (kind === 'stars') { for (let i = 0; i < 40; i++) { const x = rnd(i) * W, y = rnd(i + 50) * H, r = 3 + rnd(i + 99) * 6 * (.6 + .4 * Math.sin(f * .08 + i)); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); } }
  else if (kind === 'grid') { ctx.lineWidth = 6; for (let i = -1; i < 12; i++) { ctx.beginPath(); ctx.moveTo(i * 120 + (f * .4) % 120, -10); ctx.lineTo(i * 120 + (f * .4) % 120, H + 10); ctx.stroke(); } for (let j = 0; j < 17; j++) { ctx.beginPath(); ctx.moveTo(0, j * 120 + (f * .4) % 120); ctx.lineTo(W, j * 120 + (f * .4) % 120); ctx.stroke(); } }
  else if (kind === 'diag') { for (let i = -6; i < 16; i++) { const x = i * 170 + (f * .8) % 170; poly([[x, -20], [x + 70, -20], [x + 70 - H * .55, H + 20], [x - H * .55, H + 20]], '#fff', 0); } }
  else if (kind === 'rings') { ctx.lineWidth = 26; for (let i = 0; i < 9; i++) { const r = ((i * 150 + f * 1.6) % 1350) + 20; ctx.beginPath(); ctx.arc(540, 850, r, 0, TAU); ctx.stroke(); } }
  ctx.restore();
};
const mSc = (a, b, key, fn) => [a, f => { const cam = zoom(f, a, b, 1.0, 1.05, 540, 900); mWall(f, key); view(cam, 1, () => fn(f, a)); }];
const mFit = (lines, size) => Math.min(size, Math.floor(1480 / Math.max(...lines.map(l => l.length))));
const mSg = (f, t0, lines, size = 84, y = 250) => sign(540, y, pop(f, t0), lines, mFit(lines, size));
const mTag = (f, t0, x, y, t, col = '#fff6e6', size = 56) => { const s = pop(f, t0); if (s <= 0) return; const sz = Math.min(size, Math.floor(900 / t.length / .62)); const w = Math.min(1000, t.length * sz * .62 + 70); at(x, y, s, () => { box(-w / 2, -50, w, 100, 20, col, 8); words(t, 0, 4, sz, INK, 0); }); };
const mEye = (x, y, r, dx = 0, dy = 0, pr = .45) => { ell(x, y, r, r * 1.1, '#fff', 6); ell(x + dx, y + dy, r * pr, r * pr * 1.1, MDK, 0); };
const mHead = (x, y, s, col = MDK, hl = 0, mood = 'smile') => at(x, y, s, () => {
  if (hl) { ctx.globalAlpha = .55; ell(0, 0, 78, 82, '#ffe45e', 0); ctx.globalAlpha = 1; }
  ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, MSK, 7); ell(-17, 6, 5, 6, MDK, 0); ell(17, 6, 5, 6, MDK, 0);
  if (mood === 'smile') limb([[-14, 26], [0, 33], [14, 26]], MDK, 4); else ell(0, 30, 6, 8, MDK, 0);
});
const MHAIR = ['#2f2430', '#7a4a2a', '#a8663c', '#2f2430', '#5a3a22', '#2f2430'];
// two-dot + bar plate. t: 0 = dots on top (face), 1 = dots below. blank: show "?"
const mFig = (x, y, s, o = {}) => at(x, y, s, () => {
  const t = o.t || 0, k = smooth(clamp(t));
  if (o.glow) { ctx.globalAlpha = .7; ell(0, 0, 250, 250, '#ffe45e', 0); ctx.globalAlpha = 1; }
  box(-180, -180, 360, 360, 40, MCR, 9);
  if (o.blank) { big('?', 0, 20, 1, 240, '#8a909c'); return; }
  const dy = lerp(-70, 80, k), by = lerp(80, -80, k);
  ell(-70, dy, 30, 30, MDK, 0); ell(70, dy, 30, 30, MDK, 0); box(-80, by - 13, 160, 26, 13, MDK, 0);
});
const mOutlet = (x, y, s, o = {}) => at(x, y, s, () => {
  const { eyes = false, look = [0, 0], mood = 'flat', pr = .45 } = o;
  box(-130, -170, 260, 340, 50, '#f4efe2', 9); ell(0, -135, 9, 9, '#a8997a', 4); ell(0, 135, 9, 9, '#a8997a', 4);
  if (eyes) { mEye(-52, -40, 34, look[0], look[1], pr); mEye(52, -40, 34, look[0], look[1], pr); }
  else { ell(-52, -40, 24, 28, MDK, 0); ell(52, -40, 24, 28, MDK, 0); }
  if (mood === 'smile') { ctx.beginPath(); ctx.arc(0, 30, 62, .2 * Math.PI, .8 * Math.PI); paint(null, 12); }
  else if (mood === 'wink') { ctx.beginPath(); ctx.arc(0, 30, 62, .2 * Math.PI, .8 * Math.PI); paint(null, 12); }
  else box(-62, 62, 124, 24, 12, MDK, 0);
  if (mood === 'surprise') { limb([[-86, -92], [-52, -112], [-20, -92]], MDK, 6); limb([[20, -92], [52, -112], [86, -92]], MDK, 6); }
});
const mTap = (x, y, s, o = {}) => at(x, y, s, () => {
  box(-120, -130, 240, 90, 30, '#b9c4d2', 9); box(-30, -140, 60, 30, 8, '#8a909c', 7); box(-80, -45, 160, 30, 12, '#b9c4d2', 8);
  mEye(-45, -92, 20, 0, 4); mEye(45, -92, 20, 0, 4); ell(0, -50, 10, 6, MDK, 0);
  box(-26, -20, 52, 70, 20, '#b9c4d2', 8); ell(0, 22, 10, 10, MDK, 0);
  if (o.f !== undefined) for (let i = 0; i < 3; i++) { const q = ((o.f * 2 + i * 20) % 60) / 60; ell(0, 70 + q * 110, 8 * (1 - q * .5), 12, '#8fd0e8', 4); }
});
const mToast = (x, y, s) => at(x, y, s, () => {
  poly([[-110, 100], [-110, -40], [-130, -70], [-100, -120], [-40, -105], [0, -125], [40, -105], [100, -120], [130, -70], [110, -40], [110, 100]], '#e9b86a', 9);
  box(-86, -68, 172, 150, 28, '#f6dc9a', 0);
  ell(-38, -20, 12, 14, MDK, 0); ell(38, -20, 12, 14, MDK, 0); ell(-62, 14, 14, 9, '#f59ba8', 0); ell(62, 14, 14, 9, '#f59ba8', 0);
  ctx.beginPath(); ctx.arc(0, 4, 36, .15 * Math.PI, .85 * Math.PI); paint(null, 8);
});
const mCloud = (x, y, s) => at(x, y, s, () => {
  for (const [cx, cy, r] of [[-110, 20, 80], [-30, -40, 100], [70, -20, 90], [140, 30, 70], [0, 40, 110]]) ell(cx, cy, r, r * .85, '#fff', 0);
  ell(-110, 20, 80, 68, '#fff', 8); ell(-30, -40, 100, 85, '#fff', 8); ell(70, -20, 90, 76, '#fff', 8); ell(140, 30, 70, 60, '#fff', 8); box(-130, 30, 290, 90, 45, '#fff', 8);
  for (const [cx, cy, r] of [[-110, 20, 80], [-30, -40, 100], [70, -20, 90], [140, 30, 70]]) ell(cx, cy, r - 4, (r - 4) * .85, '#fff', 0);
  box(-120, 35, 270, 80, 40, '#fff', 0);
  ell(-45, 20, 12, 14, MDK, 0); ell(45, 20, 12, 14, MDK, 0); ctx.beginPath(); ctx.arc(0, 40, 40, .15 * Math.PI, .85 * Math.PI); paint(null, 8);
});
const mBrain = (x, y, s, o = {}) => at(x, y, s, () => {
  ell(0, 0, 200, 150, '#f4a6b8', 10); for (let i = 0; i < 4; i++) limb([[-110 + i * 70, -90], [-90 + i * 70, 0], [-120 + i * 70, 90]], '#d9879c', 6);
  if (o.face) { ell(-50, -10, 22, 24, '#fff', 6); ell(50, -10, 22, 24, '#fff', 6); ell(-50, -6, 9, 10, MDK, 0); ell(50, -6, 9, 10, MDK, 0); ctx.beginPath(); ctx.arc(0, 30, 40, .15 * Math.PI, .85 * Math.PI); paint(null, 8); }
});
const mBulb = (x, y, s) => at(x, y, s, () => { ell(0, -20, 70, 76, '#fff1a6', 8); box(-34, 42, 68, 50, 12, '#a8997a', 8); });
const mMug = (x, y, s) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(76, 0, 36, -1.4, 1.4); paint(null, 22); box(-70, -70, 140, 140, 24, '#cfeaff', 9); });
const mClock = (x, y, s) => at(x, y, s, () => { ell(0, 0, 84, 84, MCR, 9); limb([[0, 0], [0, -48]], MDK, 8); limb([[0, 0], [34, 12]], MDK, 8); });
const mItemFace = (x, y, s, f, t0, dy = -4) => { const k = pop(f, t0); if (k > 0) at(x, y + dy * s, s * k, () => { mEye(-26, 0, 14, 0, 3); mEye(26, 0, 14, 0, 3); ctx.beginPath(); ctx.arc(0, 22, 20, .15 * Math.PI, .85 * Math.PI); paint(null, 6); }); };
const mCar = (x, y, s, f) => at(x, y, s, () => {
  box(-150, -60, 300, 130, 40, '#4a6a8a', 9); box(-110, -130, 220, 90, 30, '#cfeaff', 9); box(-80, 30, 160, 34, 10, '#2f2430', 0);
  for (const d of [-1, 1]) { ell(d * 85, -10, 36, 36, '#fff1a6', 8); ell(d * 85, -6, 12, 12, MDK, 0); limb([[d * 85 + d * 44, -52], [d * 85 - d * 40, -34]], MDK, 10); }
  for (const d of [-1, 1]) ell(d * 100, 76, 28, 28, MDK, 7);
});
const mBush = (x, y, s, o = {}) => at(x, y, s, () => {
  if (o.head) mHead(0, -40, 1.5, MHAIR[1]);
  for (const [cx, cy, r] of [[-120, 40, 90], [0, 0, 110], [120, 40, 90], [-50, 70, 90], [60, 70, 90]]) ell(cx, cy, r, r * .85, '#2f7a55', 8);
  for (const [cx, cy, r] of [[-120, 40, 90], [0, 0, 110], [120, 40, 90], [-50, 70, 90], [60, 70, 90]]) ell(cx, cy, r - 5, (r - 5) * .85, '#3f966a', 0);
  if (!o.head) { mEye(-34, -8, 16, 0, 0, .5); mEye(34, -8, 16, 0, 0, .5); }
});
const mBell = (x, y, s, f) => at(x, y, s, () => {
  const sw = Math.sin(f * 1.1) * .22; at(0, -90, 1, () => { poly([[-100, 90], [-60, -40], [0, -80], [60, -40], [100, 90]], '#ffd24a', 9); box(-120, 80, 240, 30, 15, '#ffd24a', 9); ell(0, -86, 18, 18, '#ffd24a', 8); ell(0, 128, 24, 24, '#a8663c', 8); }, sw);
  for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.globalAlpha = .6 - i * .2; ctx.beginPath(); ctx.arc(d * 10, -90, 150 + i * 50 + (f % 12) * 2, d > 0 ? -.5 : Math.PI - .5, d > 0 ? .5 : Math.PI + .5); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.stroke(); ctx.globalAlpha = 1; }
});
const mBaby = (x, y, s, f, gaze) => at(x, y, s, () => {
  ell(0, 0, 130, 125, MSK, 9); limb([[0, -120], [10, -165], [30, -150]], MDK, 8);
  mEye(-48, -5, 28, gaze[0], gaze[1], .5); mEye(48, -5, 28, gaze[0], gaze[1], .5); ell(-80, 45, 20, 12, '#f59ba8', 0); ell(80, 45, 20, 12, '#f59ba8', 0);
  ctx.beginPath(); ctx.arc(0, 52, 22, .1 * Math.PI, .9 * Math.PI); paint(null, 8);
});
const mMoon = (x, y, s, o = {}) => at(x, y, s, () => {
  ell(0, 0, 300, 300, '#fff1c9', 10);
  for (const [cx, cy, r] of [[-110, -90, 56], [100, -60, 46], [-60, 120, 40], [120, 130, 34]]) ell(cx, cy, r, r, '#e2d4a8', 0);
  if (o.tree) {
    ctx.globalAlpha = o.tree; box(-12, 30, 24, 120, 8, '#8a5a33', 7); ell(0, -10, 120, 88, '#4c9a72', 8); ell(-70, 20, 60, 44, '#4c9a72', 8); ell(70, 20, 60, 44, '#4c9a72', 8);
    for (const d of [-90, -40, 40, 90]) limb([[d, 40], [d, 100]], '#8a5a33', 5); ctx.globalAlpha = 1;
  }
});
const mRing = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const mHeart = (x, y, s) => big('♥', x, y, s, 110, '#e8484c');

film([
  // 1 hook: outlet with a face
  mSc(0, 242, 'teal', (f) => { mSg(f, -10, ['BẠN CÓ THẤY', 'MẶT NGƯỜI?'], 104);
    const lk = f >= 176 ? 1 : 0; mOutlet(540, 830, 2.0 + Math.sin(f * .08) * .03, { mood: f >= 176 ? 'surprise' : 'flat' });
    if (f >= 78 && f < 115) for (const d of [-1, 1]) { ctx.globalAlpha = .6 + Math.sin(f * .5) * .2; ell(540 + d * 104, 750, 70, 74, '#ffe45e', 0); ctx.globalAlpha = 1; }
    if (f >= 115 && f < 176) { ctx.globalAlpha = .6 + Math.sin(f * .5) * .2; box(540 - 140, 960, 280, 80, 40, '#ffe45e', 0); ctx.globalAlpha = 1; }
    if (f >= 78) mOutlet(540, 830, 2.0, { mood: f >= 176 ? 'surprise' : 'flat' });
    mTag(f, 78, 540, 1230, f < 115 ? 'HAI LỖ NHỎ Ở TRÊN' : f < 176 ? 'MỘT KHE DÀI Ở DƯỚI' : 'TRÔNG NHƯ ĐANG NGẠC NHIÊN', f < 176 ? '#fff6e6' : '#ffe45e', 56); }),
  // 2 title
  mSc(242, 343, 'navy', (f) => { mSg(f, 246, ['VÌ SAO NÃO TA', 'THẤY MẶT KHẮP NƠI?'], 88); mBrain(540, 950, 1.5 * pop(f, 256), { face: true });
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + f * .03; mHead(540 + Math.cos(a) * 400, 950 + Math.sin(a) * 300, .9, MHAIR[i], 0, i % 2 ? 'smile' : 'o'); } }),
  // 3 two figures introduced
  mSc(343, 578, 'coral', (f) => { mSg(f, 347, f < 397 ? ['THỬ VỚI HAI HÌNH', 'RẤT ĐƠN GIẢN'] : ['HAI HÌNH THỬ'], f < 397 ? 84 : 100);
    mFig(290, 800, .9 * pop(f, 350), { blank: f < 397 }); mFig(790, 800, .9 * pop(f, 353), { blank: f < 476, t: 1 });
    if (f >= 397) { mTag(f, 400, 290, 1090, 'HÌNH 1', '#ffe45e', 60); mTag(f, 420, 290, 1200, 'HAI CHẤM TRÊN', '#fff6e6', 42); mTag(f, 436, 290, 1310, 'MỘT VẠCH DƯỚI', '#fff6e6', 42); }
    if (f >= 476) { mTag(f, 478, 790, 1090, 'HÌNH 2', '#ffe45e', 60); mTag(f, 515, 790, 1200, 'MỘT VẠCH TRÊN', '#fff6e6', 42); mTag(f, 530, 790, 1310, 'HAI CHẤM DƯỚI', '#fff6e6', 42); } }),
  // 4 question + silent count 610-700
  mSc(578, 704, 'indigo', (f) => { mSg(f, 582, f < 610 ? ['BẠN THẤY MẶT', 'Ở HÌNH NÀO?'] : ['IM LẶNG 3 GIÂY'], f < 610 ? 96 : 92);
    mFig(300, 600, .5, {}); mFig(780, 600, .5, { t: 1 }); big('1', 300, 790, 1, 80, '#fff0c9'); big('2', 780, 790, 1, 80, '#fff0c9');
    if (f < 610) big('?', 540, 1080, pop(f, 590), 420, '#ffe45e', Math.sin(f * .2) * .05);
    else { const n = Math.min(2, Math.floor((f - 610) / 30)), d = 3 - n; mRing(f, 610, 700, 540, 1080, 190); big(String(d), 540, 1090, pop(f, 610 + n * 30, 6), 300, '#fff0c9', .02); } }),
  // 5 done
  mSc(704, 781, 'forest', (f) => { mSg(f, 706, f < 750 ? ['MÌNH IM LẶNG', '3 GIÂY'] : ['XONG RỒI!'], f < 750 ? 96 : 130); TI(540, 1260, 1.1, { expr: f < 750 ? 'flat' : 'happy', arms: f < 750 ? 'hold' : 'wave', f }); if (f >= 750) for (let i = 0; i < 5; i++) big('✨', 140 + i * 200, 560 + Math.sin(f * .1 + i) * 25, 1, 80, '#ffe45e'); }),
  // 6 results
  mSc(781, 897, 'teal', (f) => { mSg(f, 785, f < 832 ? ['NHIỀU NGƯỜI THẤY', 'MẶT Ở HÌNH 1'] : ['HÌNH 2: CHỈ LÀ', 'BA NÉT LỘN XỘN'], 80);
    mFig(290, 850, .9 * pop(f, 788), { glow: 1 }); at(290, 850, 1, () => { ctx.beginPath(); ctx.arc(0, 40, 60, .15 * Math.PI, .85 * Math.PI); paint(null, 0); }); big('✔', 290, 1150, pop(f, 800), 150, '#9fe8b0');
    mFig(790, 850, .9 * pop(f, 834), { t: 1 }); if (f >= 840) big('✖', 790, 1150, pop(f, 842), 150, '#ffb5b5');
    if (f >= 790) mTag(f, 790, 290, 1290, 'GIỐNG MẶT', '#9fe8b0', 52); if (f >= 836) mTag(f, 836, 790, 1290, 'KHÔNG GIỐNG', '#ffb5b5', 52); }),
  // 7 same strokes, different place
  mSc(897, 1036, 'plum', (f) => { mSg(f, 901, f < 926 ? ['CÙNG NHỮNG NÉT ẤY'] : ['CHỈ KHÁC CHỖ ĐẶT'], 80);
    const t = f < 926 ? 0 : .5 - .5 * Math.cos((f - 926) / 55 * Math.PI); mFig(540, 760, 1.4 * pop(f, 903), { t, glow: t < .15 });
    mTag(f, 905, 540, 1130, t < .5 ? 'GIỐNG MẶT' : 'KHÔNG GIỐNG', t < .5 ? '#9fe8b0' : '#ffb5b5', 60);
    if (f >= 963) big('⚡', 920, 560, pop(f, 965), 130, '#ffe45e'); if (f >= 963) mTag(f, 970, 540, 1250, 'NÃO PHÂN BIỆT TỨC THÌ', '#ffe45e', 48); }),
  // 8 pareidolia
  mSc(1036, 1188, 'steel', (f) => { mSg(f, 1040, ['HIỆN TƯỢNG NÀY CÓ TÊN'], 62); big('PAREIDOLIA', 540, 560, pop(f, 1044, 8), 150, '#ffe45e', -.03);
    if (f >= 1098) { mCloud(540, 880, 1.3 * pop(f, 1100)); mTag(f, 1110, 540, 1170, 'THẤY HÌNH QUEN', '#fff6e6', 56); mTag(f, 1125, 540, 1290, 'TRONG THỨ VÔ NGHĨA', '#ffe45e', 52); } }),
  // 9 outlet, tap, toast
  mSc(1188, 1334, 'coral', (f) => { mSg(f, 1192, ['MẶT NGƯỜI', 'Ở KHẮP NƠI'], 96);
    if (f >= 1190) mOutlet(190, 770, 1.0 * pop(f, 1192), { mood: 'surprise' }); if (f >= 1238) mTap(540, 800, 1.2 * pop(f, 1240), { f }); if (f >= 1263) mToast(890, 790, 1.2 * pop(f, 1265));
    mTag(f, 1200, 190, 1100, 'Ổ ĐIỆN', '#fff6e6', 46); if (f >= 1240) mTag(f, 1242, 540, 1100, 'VÒI NƯỚC', '#fff6e6', 46); if (f >= 1265) mTag(f, 1267, 890, 1100, 'BÁNH MÌ', '#fff6e6', 46); }),
  // 10 moon + Cuoi
  mSc(1334, 1517, 'navy', (f) => { mSg(f, 1338, f < 1376 ? ['CÒN CÓ CẢ', 'ÔNG TRĂNG'] : f < 1400 ? ['Ở VIỆT NAM'] : ['CHÚ CUỘI', 'DƯỚI GỐC ĐA'], 92);
    mMoon(540, 860, 1.0 * pop(f, 1340), { tree: f < 1400 ? 0 : pop(f, 1402) });
    if (f >= 1400) TI(730, 1090, .3 * pop(f, 1410), { expr: 'happy', arms: 'hold', f });
    if (f >= 1450) mTag(f, 1455, 540, 1290, 'TRUYỀN THUYẾT, KHÔNG PHẢI SỰ THẬT', '#ffe45e', 50); }),
  // 11 why
  mSc(1517, 1571, 'plum', (f) => { mSg(f, 1521, ['VÌ SAO NÃO TA', 'LÀM THẾ?'], 100); big('?', 540, 880, pop(f, 1530), 440, '#ffe45e', Math.sin(f * .2) * .06); }),
  // 12 hypothesis
  mSc(1571, 1660, 'forest', (f) => { mSg(f, 1575, ['MỘT GIẢ THUYẾT'], 100); big('💡', 540, 700, pop(f, 1580, 8), 360, '#fff'); mTag(f, 1614, 540, 1100, 'CHỈ LÀ GIẢ THUYẾT', '#ffe45e', 60); mTag(f, 1630, 540, 1230, 'CHƯA CHẮC CHẮN', '#fff6e6', 56); }),
  // 13 faces matter, bush
  mSc(1660, 1896, 'rings', (f) => { mSg(f, 1664, f < 1732 ? ['KHUÔN MẶT RẤT', 'QUAN TRỌNG'] : f < 1855 ? ['XƯA: BỤI RẬM', 'CÓ THỂ CÓ MẶT'] : ['NGƯỜI HAY THÚ DỮ?'], f < 1732 ? 90 : 84);
    if (f < 1732) { mHead(540, 860, 3.2 * pop(f, 1668), MHAIR[1], 1); mHeart(860, 560, pop(f, 1690)); mHeart(220, 600, pop(f, 1700)); }
    else { mBush(540, 880, 2.0 * pop(f, 1734), {}); if (f >= 1790) big('❗', 880, 560, pop(f, 1792), 160, '#e8484c'); if (f >= 1855) { mTag(f, 1858, 290, 1290, 'NGƯỜI?', '#fff6e6', 56); mTag(f, 1866, 790, 1290, 'THÚ DỮ?', '#ffb5b5', 56); } } }),
  // 14 mistake vs miss
  mSc(1896, 2052, 'steel', (f) => { mSg(f, 1900, f < 1987 ? ['NHẦM BỤI CÂY', 'KHÔNG MẤT GÌ'] : ['BỎ SÓT MẶT THẬT', 'MỚI NGUY HIỂM'], 88);
    if (f < 1987) { mBush(540, 880, 2.0 * pop(f, 1902), {}); big('✔', 540, 540, pop(f, 1930), 190, '#9fe8b0'); mTag(f, 1940, 540, 1290, 'KHÔNG SAO', '#9fe8b0', 60); }
    else { mBush(540, 880, 2.0, { head: true }); big('⚠', 880, 560, pop(f, 1990), 190, '#ffe45e'); mTag(f, 1995, 540, 1290, 'NGUY HIỂM', '#ffb5b5', 60); } }),
  // 15 bell
  mSc(2052, 2159, 'coral', (f) => { mSg(f, 2056, ['THÀ NHẦM', 'CÒN HƠN SÓT'], 100); mBell(540, 900, 2.4 * pop(f, 2060), f); mTag(f, 2070, 540, 1290, 'BÁO ĐỘNG SỚM', '#ffe45e', 62); }),
  // 16 baby
  mSc(2159, 2402, 'teal', (f) => { mSg(f, 2163, f < 2298 ? ['TRẺ SƠ SINH', 'VÀI NGÀY TUỔI'] : f < 2366 ? ['CHÚ Ý HƠN TỚI HÌNH', 'NHIỀU CHI TIẾT Ở TRÊN'] : ['NHƯ HAI CON MẮT'], 80);
    mBaby(270, 960, 1.35 * pop(f, 2166), f, f < 2208 ? [0, 0] : [24, -22]); mFig(790, 720, .6 * pop(f, 2208), {}); mFig(790, 1110, .6 * pop(f, 2214), { t: 1 });
    if (f >= 2230) { mHeart(960, 520, pop(f, 2232)); big('✔', 590, 720, pop(f, 2236), 110, '#9fe8b0'); } if (f >= 2298) mTag(f, 2300, 540, 1290, 'HÌNH CÓ "MẮT" Ở TRÊN', '#ffe45e', 50); }),
  // 17 brain areas
  mSc(2402, 2543, 'navy', (f) => { mSg(f, 2406, f < 2467 ? ['NÃO CÓ VÙNG', 'XỬ LÝ KHUÔN MẶT'] : ['NGUỒN GỐC VẪN', 'CÒN ĐƯỢC BÀN'], 86); mBrain(540, 900, 1.5 * pop(f, 2410), {});
    if (f >= 2420 && f < 2467) { ctx.globalAlpha = .6 + Math.sin(f * .4) * .2; ell(640, 940, 100, 70, '#ffe45e', 0); ctx.globalAlpha = 1; mBrain(540, 900, 1.5, {}); } if (f >= 2467) big('?', 880, 640, pop(f, 2470), 300, '#ffe45e', Math.sin(f * .2) * .06); }),
  // 18 not an illness
  mSc(2543, 2621, 'forest', (f) => { mSg(f, 2547, ['ĐÂY KHÔNG', 'PHẢI BỆNH'], 100); for (let i = 0; i < 6; i++) mHead(250 + (i % 3) * 290, 760 + Math.floor(i / 3) * 280, 1.9 * pop(f, 2550 + i * 4), MHAIR[i]); big('✔', 540, 1200, pop(f, 2556), 150, '#9fe8b0'); mTag(f, 2576, 540, 1320, 'HẦU NHƯ AI CŨNG GẶP', '#ffe45e', 50); }),
  // 19 emotions on objects
  mSc(2621, 2776, 'plum', (f) => { mSg(f, 2625, ['TA CÒN GÁN', 'CẢM XÚC CHO ĐỒ VẬT'], 80);
    mOutlet(290, 820, 1.2 * pop(f, 2628), { eyes: f >= 2677, mood: f >= 2677 ? 'surprise' : 'flat', look: [0, 0] }); if (f >= 2677) mTag(f, 2680, 290, 1150, 'NGẠC NHIÊN', '#fff6e6', 52);
    if (f >= 2713) { mCar(790, 840, 1.15 * pop(f, 2715), f); mTag(f, 2718, 790, 1150, 'CAU CÓ', '#ffb5b5', 52); } }),
  // 20 try finding faces
  mSc(2776, 2976, 'steel', (f) => { mSg(f, 2780, f < 2883 ? ['VÀI NGÀY TỚI,', 'THỬ TÌM MẶT NGƯỜI'] : ['ĐÃ THẤY RỒI', 'THÌ KHÓ MÀ QUÊN'], 80);
    TI(280, 1270, .85, { expr: f < 2883 ? 'happy' : 'shock', arms: f < 2883 ? 'point' : 'hold', f });
    mMug(760, 600, 1.0 * pop(f, 2800)); mClock(760, 900, 1.0 * pop(f, 2822)); mBulb(760, 1180, 1.0 * pop(f, 2845));
    mItemFace(760, 600, 1.1, f, 2890); mItemFace(760, 900, 1.2, f, 2900, 0); mItemFace(760, 1180, 1.2, f, 2910, -20); }),
  // 21 ending: the outlet looks back
  mSc(2976, 3200, 'rings', (f) => { mSg(f, 2980, f < 3085 ? ['NẾU Ổ ĐIỆN', 'NHÌN LẠI MÌNH...'] : f < 3114 ? ['KHÔNG SAO ĐÂU'] : ['LÀ NÃO BẠN ĐANG', 'LÀM VIỆC CHĂM CHỈ'], f < 3085 ? 90 : f < 3114 ? 110 : 76);
    const side = f < 3029 ? [Math.sin(f * .12) * 22, 0] : [0, 0], pr = f < 3029 ? .45 : .7;
    if (f < 3114) mOutlet(540, 860, 2.0, { eyes: true, look: side, pr, mood: f >= 3085 ? 'smile' : 'flat' });
    else { mOutlet(300, 930, 1.4, { eyes: true, mood: 'smile' }); mBrain(790, 930, 1.1 * pop(f, 3116), { face: true }); big('✨', 790, 700, pop(f, 3130), 90, '#ffe45e'); big('♥', 540, 940, pop(f, 3140), 100, '#e8484c'); mTag(f, 3150, 540, 1250, 'MỘT BỘ NÃO CHĂM CHỈ', '#ffe45e', 56); }
    if (f >= 3029 && f < 3085) { big('👀', 860, 520, pop(f, 3031), 150, '#fff'); mTag(f, 3040, 540, 1250, 'NÓ ĐANG NHÌN BẠN?', '#fff6e6', 56); } }),
], [242, 343, 578, 704, 897, 1036, 1334, 1660, 2159, 2976]);
