// Local-only video manager. Data stays in ../QUAN-LY.csv. No packages needed.
// Run: node server.mjs   (DATA_DIR and PORT can be overridden)
import { createServer } from 'node:http';
import { createReadStream, existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(process.env.DATA_DIR || join(HERE, '..'));
const CSV = join(ROOT, 'QUAN-LY.csv');
const PORT = Number(process.env.PORT || 4321);
const MEDIA = { '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4' };
const EDITABLE = ['Tiêu đề', 'Mô tả', 'Hashtag', 'TikTok', 'Ngày đăng TikTok', 'Link TikTok', 'Facebook', 'Ngày đăng Facebook', 'Link Facebook', 'YouTube', 'Ngày đăng YouTube', 'Link YouTube', 'Lượt xem sau 7 ngày', 'Ghi chú'];

function parse(text) {
  const rows = [[]]; let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ',' || c === ';' && rows.length === 1 && !text.slice(0, i).includes(',')) { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  if (cell || rows.at(-1).length) rows.at(-1).push(cell);
  return rows.filter(r => r.some(v => v !== ''));
}
const quote = v => /[",\r\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
function load() {
  const [head, ...body] = parse(readFileSync(CSV, 'utf8').replace(/^﻿/, ''));
  return { head, rows: body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']))) };
}
function save({ head, rows }) {
  const text = [head, ...rows.map(r => head.map(h => r[h] ?? ''))].map(r => r.map(quote).join(',')).join('\r\n') + '\r\n';
  writeFileSync(CSV + '.tmp', '﻿' + text);
  renameSync(CSV + '.tmp', CSV);
}
// Prefer the subtitled cut.
function videoOf(folder) {
  const out = join(ROOT, folder || '', 'out');
  if (!folder || !existsSync(out)) return '';
  const mp4 = readdirSync(out).filter(n => n.endsWith('.mp4')).sort();
  const pick = mp4.find(n => n.endsWith('-sub.mp4')) || mp4[0];
  return pick ? `${folder}/out/${pick}` : '';
}

const json = (res, code, body) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };

createServer((req, res) => {
  // Only answer requests addressed to this machine (blocks other websites from reaching it by DNS tricks).
  const host = req.headers.host;
  if (host !== `localhost:${PORT}` && host !== `127.0.0.1:${PORT}`) return json(res, 403, { error: 'forbidden' });
  try {
    const url = new URL(req.url, `http://${host}`);
    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(readFileSync(join(HERE, 'index.html')));
    }
    if (req.method === 'GET' && url.pathname === '/api/videos') return json(res, 200, load().rows.map(r => ({ ...r, _video: videoOf(r['Thư mục']) })));
    if (req.method === 'POST' && url.pathname === '/api/update') {
      if (req.headers.origin !== `http://${host}` || !req.headers['content-type']?.startsWith('application/json')) return json(res, 403, { error: 'forbidden' });
      const chunks = []; let size = 0;
      req.on('data', d => { size += d.length; if (size > 1e5) req.destroy(); else chunks.push(d); });
      return req.on('end', () => {
        try {
          const { stt, changes } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          const data = load(), row = data.rows.find(r => r.STT === stt);
          if (!row) return json(res, 404, { error: 'Không tìm thấy video ' + stt });
          for (const [k, v] of Object.entries(changes)) if (EDITABLE.includes(k) && data.head.includes(k)) row[k] = String(v);
          save(data);
          json(res, 200, { ok: true });
        } catch (e) { json(res, 500, { error: e.message }); }
      });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/media/')) {
      const path = resolve(ROOT, decodeURIComponent(url.pathname.slice(7))), type = MEDIA[extname(path)];
      if (!type || !path.startsWith(ROOT + sep) || !existsSync(path)) return json(res, 404, { error: 'not found' });
      const size = statSync(path).size, range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
      const head = { 'Content-Type': type, 'Accept-Ranges': 'bytes' };
      if (url.searchParams.has('download')) head['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(path.split(sep).pop())}`;
      let start = 0, end = size - 1;
      if (range && (range[1] || range[2])) {
        if (range[1]) { start = Number(range[1]); if (range[2]) end = Math.min(end, Number(range[2])); }
        else start = Math.max(0, size - Number(range[2]));
        if (start > end) { res.writeHead(416); return res.end(); }
        head['Content-Range'] = `bytes ${start}-${end}/${size}`;
      }
      res.writeHead(head['Content-Range'] ? 206 : 200, { ...head, 'Content-Length': end - start + 1 });
      return createReadStream(path, { start, end }).pipe(res);
    }
    json(res, 404, { error: 'not found' });
  } catch (e) { json(res, 500, { error: e.message }); }
}).listen(PORT, '127.0.0.1', () => console.log(`Quản lý video: http://localhost:${PORT}  (Ctrl+C để tắt)`));
