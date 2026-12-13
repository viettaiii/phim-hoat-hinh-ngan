// Facebook comic strip, 1080x1080: 3 rows x 2 panels (540x360 each). Original story: "Tập trước gương".
const CPAN = (i, bg, fn) => { const x = (i % 2) * 540, y = Math.floor(i / 2) * 360; ctx.save(); ctx.beginPath(); ctx.rect(x, y, 540, 360); ctx.clip(); ctx.translate(x, y); box(0, 0, 540, 360, 0, bg, 0); fn(); ctx.restore(); box(x, y, 540, 360, 0, 'rgba(0,0,0,0)', 5); };
const CSAY = (x, y, lines, size = 25, w = 330, col = '#fff') => { const h = lines.length * (size + 8) + 24; box(x - w / 2, y - h / 2, w, h, 22, col, 5); lines.forEach((t, i) => words(t, x, y - h / 2 + 12 + size * .85 + i * (size + 8), size, INK)); };
const CFLOOR = (c = '#c99a64') => { box(0, 300, 540, 60, 0, c, 0); limb([[0, 300], [540, 300]], INK, 5); };
window.renderFrame = () => {
  box(0, 0, 1080, 1080, 0, '#2a2236', 0);
  CPAN(0, '#e9c88a', () => { CFLOOR(); TI(150, 335, .36, { expr: 'smug', arms: 'hips', f: 3 }); NA(400, 335, .36, { expr: 'flat', arms: 'cross', f: 3 }); CSAY(270, 60, ['Mai tớ thuyết trình, không run đâu!'], 22, 500); });
  CPAN(1, '#c9e4c8', () => { CFLOOR('#9fc79c'); TI(150, 335, .36, { expr: 'happy', arms: 'thumb', f: 3 }); NA(400, 335, .36, { expr: 'smug', arms: 'point', f: 3 }); CSAY(380, 55, ['Tập trước gương chưa đấy?'], 21, 300); CSAY(150, 115, ['Rồi, hay lắm!'], 21, 200); });
  CPAN(2, '#f4d9e0', () => { CFLOOR('#d9b0b8'); box(300, 40, 200, 260, 18, '#bfe4f4', 8); limb([[330, 80], [420, 70]], '#fff', 8); TI(150, 335, .36, { expr: 'happy', arms: 'up', f: 3 }); TI(400, 300, .26, { expr: 'happy', arms: 'up', f: 3 }); CSAY(150, 50, ['Xin chào mọi người!'], 22, 260); });
  CPAN(3, '#cfd6ec', () => { CFLOOR('#9aa4cc'); box(150, 10, 240, 48, 10, '#fff6e6', 5); words('LỚP 9A', 270, 46, 30, INK); TI(270, 340, .44, { expr: 'strain', arms: 'hang', f: 3 }); for (let i = 0; i < 4; i++) ell(60 + i * 140, 305, 20, 20, ['#4c9a72', '#6fb0d8', '#e8484c', '#f6b04a'][i], 5); CSAY(440, 200, ['...'], 36, 90); });
  CPAN(4, '#f6e2b0', () => { CFLOOR(); TI(320, 340, .44, { expr: 'shock', arms: 'flail', f: 3 }); NA(90, 335, .34, { expr: 'flat', arms: 'point', f: 3 }); CSAY(130, 90, ['Cậu nói đi!', '(thì thầm)'], 21, 200); sweat(370, 140, 3); });
  CPAN(5, '#f4a6b8', () => { CFLOOR('#d98a9c'); TI(270, 340, .44, { expr: 'happy', arms: 'wave', f: 3 }); CSAY(270, 50, ['Xin chào... GƯƠNG!'], 26, 400, '#fff6c0'); for (let i = 0; i < 2; i++) big('HA', 70 + i * 400, 200 + i * 40, 1, 46, '#fff0c9', (i - .5) * .3); });
};
