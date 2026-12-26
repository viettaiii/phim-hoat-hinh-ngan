// Find on-screen text that is cut by the frame edge or painted over.
// Run inside a video folder: node check.mjs [step=10]   |   PAGE=web/thumb.html node check.mjs
// Report: stills/check/*.jpg (the problem text boxed in red). Exit code 1 if anything is found.
// Only text drawn with fillText on the main canvas is seen; faces or props hidden by other art are not.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const page = process.env.PAGE || 'web/index.html';
const still = page.endsWith('thumb.html');
const step = Number(process.argv[2]) || 10;
const total = still ? 1 : Number(readFileSync('sound.mjs', 'utf8').match(/TOTAL = (\d+)/)[1]);
const frames = [];
for (let f = 0; f < total; f += step) frames.push(f);
const out = still ? 'stills/check-thumb' : 'stills/check';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// Runs in the page.
function hook() {
  const main = document.getElementById('c'), W = main.width, H = main.height;
  const P = CanvasRenderingContext2D.prototype, fill = P.fillText;
  const mask = document.createElement('canvas'); mask.width = W; mask.height = H;
  const mx = mask.getContext('2d', { willReadFrequently: true });
  let log = null;
  // Heads of characters (top 40% of the pixels each person() call changed), to catch text painted over a face.
  const heads = [], origPerson = window.person;
  if (typeof origPerson === 'function') window.person = function (...a) {
    if (!log) return origPerson.apply(this, a);
    const c = main.getContext('2d'), before = c.getImageData(0, 0, W, H).data;
    const r = origPerson.apply(this, a), after = c.getImageData(0, 0, W, H).data;
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
      const i = (y * W + x) * 4;
      if (Math.abs(before[i] - after[i]) + Math.abs(before[i + 1] - after[i + 1]) > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 > x0) heads.push([x0, y0, x1, y0 + (y1 - y0) * .4]);
    return r;
  };
  P.fillText = function (t, x, y, ...rest) {
    fill.call(this, t, x, y, ...rest);
    if (!log || this.canvas !== main || this.globalAlpha < .6 || !String(t).trim()) return;
    const m = this.measureText(t), T = this.getTransform();
    const pts = [[-m.actualBoundingBoxLeft, -m.actualBoundingBoxAscent], [m.actualBoundingBoxRight, -m.actualBoundingBoxAscent],
      [-m.actualBoundingBoxLeft, m.actualBoundingBoxDescent], [m.actualBoundingBoxRight, m.actualBoundingBoxDescent]]
      .map(([dx, dy]) => T.transformPoint(new DOMPoint(x + dx, y + dy)));
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    if (box[3] - box[1] < 30) return;  // coin faces, cartoon eyes: decoration, not reading text
    let over = 0;
    for (const h of heads) {
      const iw = Math.min(box[2], h[2]) - Math.max(box[0], h[0]), ih = Math.min(box[3], h[3]) - Math.max(box[1], h[1]);
      if (iw > 0 && ih > 0) over = Math.max(over, iw * ih / ((h[2] - h[0]) * (h[3] - h[1])));
    }
    const x0 = Math.max(0, Math.floor(box[0])), y0 = Math.max(0, Math.floor(box[1]));
    const w = Math.min(W, Math.ceil(box[2])) - x0, h = Math.min(H, Math.ceil(box[3])) - y0;
    if (w < 2 || h < 2) return;  // fully off screen: nobody sees it
    mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, W, H); mx.setTransform(T);
    mx.font = this.font; mx.textAlign = this.textAlign; mx.textBaseline = this.textBaseline;
    fill.call(mx, t, x, y, ...rest);
    const a = mx.getImageData(x0, y0, w, h).data, now = this.getImageData(x0, y0, w, h).data;
    const solid = [];
    for (let i = 3; i < a.length; i += 4) if (a[i] === 255) solid.push(i - 3);
    const every = Math.max(1, Math.floor(solid.length / 400));
    const samples = solid.filter((_, i) => i % every === 0).map(i => [i, now[i], now[i + 1], now[i + 2]]);
    // A drop shadow or outline pass of the same word is not "covering" it.
    log = log.filter(r => !(r.t === String(t) && Math.abs(r.box[0] - box[0]) < 30 && Math.abs(r.box[1] - box[1]) < 30));
    log.push({ t: String(t), box, rect: [x0, y0, w, h], samples, over });
  };
  window.checkFrame = f => {
    log = []; heads.length = 0;
    renderFrame(f);
    const ctx = main.getContext('2d'), found = [];
    for (const r of log) {
      const d = ctx.getImageData(...r.rect).data;
      const gone = r.samples.filter(([i, R, G, B]) => Math.abs(d[i] - R) + Math.abs(d[i + 1] - G) + Math.abs(d[i + 2] - B) > 120).length;
      const covered = r.samples.length ? gone / r.samples.length : 0;
      const cut = Math.max(-r.box[0], -r.box[1], r.box[2] - W, r.box[3] - H);
      if (cut > 6) found.push({ t: r.t, kind: 'cut', amount: Math.round(cut), box: r.box });
      if (r.over > .15) found.push({ t: r.t, kind: 'overlap', amount: Math.round(r.over * 100), box: r.box });
      if (covered > .12) found.push({ t: r.t, kind: 'covered', amount: Math.round(covered * 100), box: r.box });
    }
    log = null;
    return found;
  };
  window.markFrame = (f, [a, b, c, d]) => {
    renderFrame(f);
    const ctx = main.getContext('2d');
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = '#ff0033'; ctx.lineWidth = 10;
    ctx.strokeRect(Math.max(5, a - 8), Math.max(5, b - 8), Math.min(W - 5, c + 8) - Math.max(5, a - 8), Math.min(H - 5, d + 8) - Math.max(5, b - 8));
    ctx.restore();
    return main.toDataURL('image/jpeg', .8);
  };
}

const profile = mkdtempSync(join(tmpdir(), 'check-chrome-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-networking', 'about:blank',
], { stdio: ['ignore', 'ignore', 'pipe'] });

try {
  const port = await new Promise((ok, fail) => {
    let log = '';
    chrome.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/127\.0\.0\.1:(\d+)\//); if (m) ok(m[1]); });
    chrome.on('exit', () => fail(new Error('Chrome exited: ' + log.slice(-800))));
    setTimeout(() => fail(new Error('Chrome did not start')), 30000);
  });
  const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(ok => ws.addEventListener('open', ok, { once: true }));
  let id = 0; const pending = new Map();
  ws.addEventListener('message', e => { const m = JSON.parse(e.data); pending.get(m.id)?.(m); pending.delete(m.id); });
  const send = (method, params) => new Promise((ok, fail) => {
    pending.set(++id, m => m.error ? fail(new Error(m.error.message)) : ok(m.result));
    ws.send(JSON.stringify({ id, method, params }));
  });
  const run = async expression => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  await send('Page.enable', {});
  await send('Page.navigate', { url: pathToFileURL(resolve(page)).href });
  for (let i = 0; !(await run('typeof window.renderFrame === "function" && document.readyState === "complete"')); i++) {
    if (i > 100) throw new Error('Page did not load (script error?)');
    await new Promise(ok => setTimeout(ok, 100));
  }
  await run(`(${hook})()`);

  // Same text, same problem, on neighbouring samples = one run.
  const open = new Map(), runs = [];
  for (const f of frames) {
    for (const p of await run(`checkFrame(${f})`)) {
      const key = p.kind + '|' + p.t;
      let r = open.get(key);
      if (!r || f - r.last > step) { r = { ...p, from: f, last: f, count: 0, at: f }; open.set(key, r); runs.push(r); }
      r.last = f; r.count++;
      if (p.amount >= r.amount) Object.assign(r, { amount: p.amount, box: p.box, at: f });
    }
  }
  // One sample only is usually a pop-in, a flash or a transition.
  const real = runs.filter(r => still || r.count > 1);
  for (const [n, r] of real.entries()) {
    const file = `${out}/${String(n + 1).padStart(2, '0')}-f${r.at}.jpg`;
    writeFileSync(file, Buffer.from((await run(`markFrame(${r.at}, ${JSON.stringify(r.box)})`)).split(',')[1], 'base64'));
    const what = r.kind === 'cut' ? `bị cắt ${r.amount}px ở mép khung` : r.kind === 'overlap' ? `đè lên đầu nhân vật ${r.amount}%` : `bị che ${r.amount}%`;
    console.log(`${n + 1}. "${r.t}" ${what}, khung ${r.from}-${r.last} -> ${file}`);
  }
  console.log(real.length ? `${real.length} chỗ cần xem (${frames.length} khung đã kiểm tra)` : `Không thấy chữ bị cắt hay che (${frames.length} khung)`);
  process.exitCode = real.length ? 1 : 0;
  ws.close();
} finally {
  chrome.kill();
  await new Promise(ok => chrome.exitCode !== null ? ok() : chrome.once('exit', ok));
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
