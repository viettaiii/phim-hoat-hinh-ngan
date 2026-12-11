// Local-only video manager. Data stays in ../QUAN-LY.csv. No packages needed.
// Run: node server.mjs   (DATA_DIR and PORT can be overridden)
import { createServer } from 'node:http';
import { createReadStream, existsSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DAYS, FOLDER, clean, load as loadFrom, plan } from './don.mjs';
import { EDITABLE } from './js/config.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(process.env.DATA_DIR || join(HERE, '..'));
const CSV = join(ROOT, 'QUAN-LY.csv');
const PORT = Number(process.env.PORT || 4321);
const MEDIA = { '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4' };
const VOICE_EXT = ['mp3', 'wav', 'm4a'];

const quote = v => /[",\r\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v;
const load = () => loadFrom(ROOT);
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

const readText = path => existsSync(path) ? readFileSync(path, 'utf8') : '';
const voiceOf = folder => { const ext = FOLDER.test(folder) && VOICE_EXT.find(e => existsSync(join(ROOT, folder, `voice.${e}`))); return ext ? `${folder}/voice.${ext}` : ''; };
function details(row) {
  const folder = row['Thư mục'], ok = FOLDER.test(folder);
  return { ...row, _video: videoOf(folder), _videoNgang: videoOf(folder ? folder + '/ngang' : ''), _thumbNgang: folder && existsSync(join(ROOT, folder, 'ngang/out/thumbnail.jpg')) ? folder + '/ngang/out/thumbnail.jpg' : '', _voice: voiceOf(folder), _silent: ok && /"silent"\s*:\s*true/.test(readText(join(ROOT, folder, 'video.json'))), _script: ok ? readText(join(ROOT, folder, 'script.txt')) : '', _tagged: ok ? readText(join(ROOT, folder, 'script-the.txt')) : '' };
}
// Check the first bytes so only real audio is stored.
const looksLike = { mp3: b => b.subarray(0, 3).toString() === 'ID3' || b[0] === 0xff && (b[1] & 0xe0) === 0xe0, wav: b => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WAVE', m4a: b => b.subarray(4, 8).toString() === 'ftyp' };
function receiveVoice(req, res, url) {
  const ext = url.searchParams.get('ext'), row = load().rows.find(r => r.STT === url.searchParams.get('stt'));
  if (!VOICE_EXT.includes(ext)) return json(res, 400, { error: 'Chỉ nhận file mp3, wav hoặc m4a' });
  if (!row || !FOLDER.test(row['Thư mục']) || !existsSync(join(ROOT, row['Thư mục']))) return json(res, 404, { error: 'Không tìm thấy thư mục video' });
  const chunks = []; let size = 0;
  req.on('data', d => { size += d.length; if (size > 30e6) req.destroy(); else chunks.push(d); });
  req.on('end', () => {
    try {
      const data = Buffer.concat(chunks), dir = join(ROOT, row['Thư mục']);
      if (!looksLike[ext](data)) return json(res, 400, { error: 'File này không phải ' + ext });
      // keep earlier takes instead of overwriting them
      for (const e of VOICE_EXT) if (existsSync(join(dir, `voice.${e}`))) renameSync(join(dir, `voice.${e}`), join(dir, `voice-cu-${Date.now()}.${e}`));
      writeFileSync(join(dir, `voice.${ext}`), data);
      json(res, 200, { ok: true });
    } catch (e) { json(res, 500, { error: e.message }); }
  });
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
    // the page's own files only: app.css and js/**.mjs
    if (req.method === 'GET' && /^\/(app\.css|js\/(pages\/)?[a-z-]+\.mjs)$/.test(url.pathname) && existsSync(join(HERE, url.pathname))) {
      res.writeHead(200, { 'Content-Type': url.pathname.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(readFileSync(join(HERE, url.pathname)));
    }
    if (req.method === 'GET' && url.pathname === '/api/videos') return json(res, 200, load().rows.map(details));
    if (req.method === 'GET' && url.pathname === '/api/clean') return json(res, 200, { days: DAYS, items: plan(ROOT).map(({ files, ...v }) => ({ ...v, count: files.length })) });
    if (req.method === 'POST' && url.pathname === '/api/clean') {
      if (req.headers.origin !== `http://${host}`) return json(res, 403, { error: 'forbidden' });
      return json(res, 200, { items: clean(ROOT).map(({ files, ...v }) => v) });
    }
    if (req.method === 'POST' && url.pathname === '/api/voice') {
      if (req.headers.origin !== `http://${host}`) return json(res, 403, { error: 'forbidden' });
      return receiveVoice(req, res, url);
    }
    if (req.method === 'POST' && url.pathname === '/api/update') {
      if (req.headers.origin !== `http://${host}` || !req.headers['content-type']?.startsWith('application/json')) return json(res, 403, { error: 'forbidden' });
      const chunks = []; let size = 0;
      req.on('data', d => { size += d.length; if (size > 1e5) req.destroy(); else chunks.push(d); });
      return req.on('end', () => {
        try {
          const { stt, changes } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          const data = load(), row = data.rows.find(r => r.STT === stt);
          if (!row) return json(res, 404, { error: 'Không tìm thấy video ' + stt });
          for (const [k, v] of Object.entries(changes)) if (EDITABLE.includes(k)) {
            if (!data.head.includes(k)) data.head.push(k);
            row[k] = String(v);
          }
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
