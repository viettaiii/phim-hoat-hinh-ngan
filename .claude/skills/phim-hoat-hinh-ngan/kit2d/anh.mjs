// Facebook square images from a spec, no per-image code.
// Usage: node anh.mjs <spec.json> <out dir>             spec = [{"mau": "tieude", "tieu_de": "...", ...}, ...]  (templates in anh/mau.js)
//        node anh.mjs --carousel <video folder> <out dir>   builds slides from the folder's script.txt (hook, 2 sentences per slide, closing)
// Output: <out dir>/01.jpg, 02.jpg ... (1080x1080). Look at them yourself before posting.
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const KIT = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
let spec, outDir;
if (args[0] === '--carousel') {
  outDir = resolve(args[2]);
  const text = readFileSync(join(args[1], 'script.txt'), 'utf8').replace(/\n+/g, ' ').trim();
  const sentences = text.match(/[^.!?]+[.!?]+/g)?.map(s => s.trim()) || [text];
  const body = []; for (let i = 1; i < sentences.length; i += 2) body.push(sentences.slice(i, i + 2).join(' '));
  const keep = body.length > 6 ? body.filter((_, i) => i % Math.ceil(body.length / 6) === 0).slice(0, 6) : body;
  spec = [{ mau: 'tieude', tieu_de: sentences[0].replace(/[.!?]+$/, '').toUpperCase(), phu_de: 'Vuốt để xem →', mau_nen: 'p' },
    ...keep.map((t, i) => ({ mau: 'cau', chu: t, so: i + 1, tong: keep.length, mau_nen: 'bgop'[i % 4] })),
    { mau: 'tieude', tieu_de: 'XEM VIDEO ĐẦY ĐỦ', phu_de: 'Trên kênh Tí và Na', mau_nen: 'o' }];
} else { spec = JSON.parse(readFileSync(args[0], 'utf8')); outDir = resolve(args[1]); }
const tmp = mkdtempSync(join(tmpdir(), 'anh-')); mkdirSync(join(tmp, 'web'));
for (const f of ['art', 'rats', 'cats', 'common', 'props', 'scenes']) copyFileSync(`${KIT}/web/${f}.js`, `${tmp}/web/${f}.js`);
copyFileSync(`${KIT}/anh/prelude.js`, `${tmp}/web/prelude.js`); copyFileSync(`${KIT}/anh/mau.js`, `${tmp}/web/mau.js`);
writeFileSync(`${tmp}/web/spec.js`, 'window.SPEC = ' + JSON.stringify(spec) + ';');
writeFileSync(`${tmp}/web/anh.html`, `<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;background:#000}canvas{height:100vh}</style><canvas id="c" width="1080" height="1080"></canvas>
<script>window.VW = 1080; window.VH = 1080;</script>${['art', 'rats', 'cats', 'common', 'props', 'scenes', 'prelude', 'spec', 'mau'].map(f => `<script src="${f}.js"></script>`).join('')}`);
copyFileSync(`${KIT}/render.mjs`, `${tmp}/render.mjs`);
const r = spawnSync('node', ['render.mjs', 'out', `0-${spec.length - 1}`], { cwd: tmp, env: { ...process.env, PAGE: 'web/anh.html' }, encoding: 'utf8' });
if (r.status) { console.error(r.stdout, r.stderr); process.exit(1); }
mkdirSync(outDir, { recursive: true });
spec.forEach((_, i) => renameSync(`${tmp}/out/f${String(i).padStart(4, '0')}.jpg`, join(outDir, String(i + 1).padStart(2, '0') + '.jpg')));
console.log(`Đã tạo ${spec.length} ảnh 1080x1080 trong ${outDir}`);
