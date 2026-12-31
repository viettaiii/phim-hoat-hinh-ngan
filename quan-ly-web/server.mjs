// Local-only video manager. Data stays in ../QUAN-LY.csv. No packages needed.
// Run: node server.mjs   (DATA_DIR and PORT can be overridden)
import { createServer } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { appendFileSync, createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, lstatSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FOLDER, load as loadFrom, parse, plan as cleanPlan, clean, DAYS } from './don.mjs';
import { EDITABLE, KINDS } from './js/config.mjs';
import { AFF_FILE, AFF_COLS, AFF_STATUS, checkChanges } from './js/affiliate.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(process.env.DATA_DIR || join(HERE, '..'));
const CSV = join(ROOT, 'QUAN-LY.csv');
const PORT = Number(process.env.PORT || 4321);
const MEDIA = { '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4' };
const VOICE_EXT = ['mp3', 'wav', 'm4a'];

// Research sheets: small CSV files next to QUAN-LY.csv, same format (UTF-8 BOM, CRLF).
const SHEETS = {
  ideas: { file: 'NGHIEN-CUU-Y-TUONG.csv', cols: ['ID', 'Ý tưởng', 'Dạng', 'Nguồn', 'Trạng thái', 'Video', 'Ghi chú', 'Chủ đề', 'Loại', 'Đăng từ', 'Đăng đến', 'Kiểm nguồn'] },
  posts: { file: 'BAI-DANG-FB.csv', cols: ['ID', 'Loại', 'Tiêu đề', 'Nội dung', 'Ảnh', 'Ngày đăng', 'Trạng thái', 'Ghi chú', 'Nền tảng', 'Xem 7 ngày', 'Chia sẻ 7 ngày', 'Lưu 7 ngày', 'Bình luận 7 ngày'] },
  affiliate: { file: AFF_FILE, cols: AFF_COLS },   // written only through /api/san-pham (checked input), never through /api/research
  channels: { file: 'NGHIEN-CUU-KENH.csv', cols: ['ID', 'Tên', 'Nền tảng', 'Link', 'Vì sao hút'] },
};
function readSheet(name) {
  const { file, cols } = SHEETS[name], path = join(ROOT, file);
  if (!existsSync(path)) return [];
  const [head = [], ...body] = parse(readFileSync(path, 'utf8').replace(/^﻿/, ''));
  return body.map(r => Object.fromEntries(cols.map(c => [c, r[head.indexOf(c)] ?? ''])));
}
// Every write keeps a timestamped copy in ../.sao-luu/ (last 30 per sheet) and logs who wrote what, so a vanished
// row can be traced and restored. A write that drops more than one row is refused unless op === 'del'.
const BACKUP_KEEP = 30;
function writeSheet(name, rows, op = '?') {
  const { file, cols } = SHEETS[name], path = join(ROOT, file);
  const before = existsSync(path) ? Math.max(0, parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')).length - 1) : 0;
  if (op !== 'del' && rows.length < before - 1) throw new Error(`Từ chối ghi ${file}: ${before} dòng xuống còn ${rows.length} (thao tác ${op}). Bản gốc giữ nguyên.`);
  const text = [cols, ...rows.map(r => cols.map(c => r[c] ?? ''))].map(r => r.map(quote).join(',')).join('\r\n') + '\r\n';
  if (existsSync(path)) {
    const dir = join(ROOT, '.sao-luu'); mkdirSync(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    writeFileSync(join(dir, `${file}.${stamp}`), readFileSync(path));
    const old = readdirSync(dir).filter(f => f.startsWith(file + '.')).sort();
    for (const f of old.slice(0, Math.max(0, old.length - BACKUP_KEEP))) rmSync(join(dir, f), { force: true });
    appendFileSync(join(dir, 'ghi.log'), `${new Date().toISOString()}\t${file}\t${op}\t${before}->${rows.length}\n`);
  }
  writeFileSync(path + '.tmp', '\uFEFF' + text);
  renameSync(path + '.tmp', path);
}

const slugOf = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 6).join('-');
// Approving an idea: next STT, new numbered folder with a brief, and a row in QUAN-LY.csv (stage "Chờ giọng đọc").
// Scam/law ideas must have their official source fully read before approval (user rule, 16/12/2026).
const needsSource = r => r['Chủ đề'] === 'Lừa đảo, pháp luật' && r['Kiểm nguồn'] !== 'Đã đọc đủ';
function approve(ids) {
  const all = readSheet('ideas'), blocked = all.filter(r => ids.includes(r.ID) && needsSource(r)).map(r => r.ID);
  ids = ids.filter(i => !blocked.includes(i));
  const ideas = readSheet('ideas'), data = load(), made = [];
  const todo = ideas.filter(r => ids.includes(r.ID) && r.Video === '' && r['Trạng thái'] !== 'Đã làm');
  for (const idea of todo) {
    const stt = data.rows.reduce((m, r) => Math.max(m, Number(r.STT) || 0), 0) + 1, num = String(stt).padStart(2, '0');
    const folder = `${num}-${slugOf(idea['Ý tưởng']) || 'video'}`;
    if (existsSync(join(ROOT, folder))) continue;
    mkdirSync(join(ROOT, folder));
    writeFileSync(join(ROOT, folder, 'y-tuong.md'), `# ${idea['Ý tưởng']}\n\n- Dạng: ${idea['Dạng']}\n- Nguồn: ${idea['Nguồn']}\n- Ghi chú: ${idea['Ghi chú']}\n\nChưa có kịch bản. Viết theo skill phim-hoat-hinh-ngan (giai đoạn 3), 2-3 phút, khung dọc 9:16.\n`);
    const row = Object.fromEntries(data.head.map(h => [h, '']));
    Object.assign(row, { STT: String(stt), 'Chủ đề': idea['Chủ đề'] || '', 'Dạng video': KINDS.includes(idea['Dạng']) ? idea['Dạng'] : '', Video: idea['Ý tưởng'], 'Thư mục': folder, 'Ngày làm': new Date().toLocaleDateString('en-GB'), 'Ghi chú': 'Từ kho ý tưởng, chưa có kịch bản' });
    for (const p of ['TikTok', 'Facebook', 'YouTube']) if (p in row) row[p] = 'Chưa';
    data.rows.push(row);
    Object.assign(idea, { 'Trạng thái': 'Đã duyệt', Video: String(stt) });
    made.push({ stt, folder });
  }
  if (made.length) { save(data); writeSheet('ideas', ideas, 'approve'); }
  // ideas without a new folder (already linked) still get their status
  const rest = readSheet('ideas'); let changed = false;
  for (const r of rest) if (ids.includes(r.ID) && r['Trạng thái'] === 'Mới') { r['Trạng thái'] = 'Đã duyệt'; changed = true; }
  if (changed) writeSheet('ideas', rest, 'approve');
  return { made, blocked };
}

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

// Length in seconds, cached per file version so the list stays fast.
const lengths = new Map();
function secondsOf(rel) {
  if (!rel) return 0;
  try {
    const file = join(ROOT, rel), key = rel + statSync(file).mtimeMs;
    if (!lengths.has(key)) lengths.set(key, Math.round(Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' })) || 0));
    return lengths.get(key);
  } catch { return 0; }
}
const readText = path => existsSync(path) ? readFileSync(path, 'utf8') : '';
const voiceOf = folder => { const ext = FOLDER.test(folder) && VOICE_EXT.find(e => existsSync(join(ROOT, folder, `voice.${e}`))); return ext ? `${folder}/voice.${ext}` : ''; };
function details(row) {
  const folder = row['Thư mục'], ok = FOLDER.test(folder), _video = videoOf(folder), _videoNgang = videoOf(folder ? folder + '/ngang' : '');
  return { ...row, _video, _videoNgang, _giay: secondsOf(_video), _giayNgang: secondsOf(_videoNgang), _thumbNgang: folder && existsSync(join(ROOT, folder, 'ngang/out/thumbnail.jpg')) ? folder + '/ngang/out/thumbnail.jpg' : '', _voice: voiceOf(folder), _silent: ok && /"silent"\s*:\s*true/.test(readText(join(ROOT, folder, 'video.json'))), _script: ok ? readText(join(ROOT, folder, 'script.txt')) : '', _tagged: ok ? readText(join(ROOT, folder, 'script-the.txt')) : '' };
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

// Everything needed to post one video, in one zip: video, thumbnails, subtitles and the post text.
function packageOf(res, stt) {
  const row = load().rows.find(r => r.STT === stt);
  if (!row || !FOLDER.test(row['Thư mục'])) return json(res, 404, { error: 'Không tìm thấy video' });
  const dir = join(ROOT, row['Thư mục']), mp4 = videoOf(row['Thư mục']);
  const files = [mp4 && join(ROOT, mp4), join(dir, 'out/thumbnail.jpg'), join(dir, 'dang-bai.md'), ...readdirSync(join(dir, 'out')).filter(n => n.endsWith('.srt')).map(n => join(dir, 'out', n))].filter(f => f && existsSync(f));
  if (!files.length) return json(res, 404, { error: 'Chưa có file nào để đóng gói' });
  const tmp = mkdtempSync(join(tmpdir(), 'goi-')), zip = join(tmp, 'goi.zip');
  try {
    execFileSync('zip', ['-q', '-j', zip, ...files]);
    const buf = readFileSync(zip);
    res.writeHead(200, { 'Content-Type': 'application/zip', 'Content-Length': buf.length, 'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent('goi-dang-bai-' + row['Thư mục'] + '.zip')}` });
    res.end(buf);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

const REPORT = /^\d{4}-\d{2}-\d{2}\.md$/;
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
    // the page's own files only: app.css, agents.json, vendor/pico.min.css and js/**.mjs
    if (req.method === 'GET' && /^\/(app\.css|agents\.json|vendor\/pico\.min\.css|js\/(pages\/)?[a-z-]+\.mjs)$/.test(url.pathname) && existsSync(join(HERE, url.pathname))) {
      res.writeHead(200, { 'Content-Type': url.pathname.endsWith('.css') ? 'text/css; charset=utf-8' : url.pathname.endsWith('.json') ? 'application/json; charset=utf-8' : 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(readFileSync(join(HERE, url.pathname)));
    }
    if (req.method === 'GET' && url.pathname === '/api/package') return packageOf(res, url.searchParams.get('stt'));
    // Agent status board: one small file per agent in trang-thai/ (each agent writes only its own file).
    if (req.method === 'GET' && url.pathname === '/api/trang-thai') {
      const dir = join(HERE, 'trang-thai'), out = {};
      if (existsSync(dir)) for (const f of readdirSync(dir)) if (/^[a-z0-9-]+\.json$/.test(f)) { try { out[f.slice(0, -5)] = JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch { out[f.slice(0, -5)] = { state: 'error', task: 'File trạng thái sai định dạng JSON' }; } }
      return json(res, 200, out);
    }
    // Daily reports written by the Manager into bao-cao/YYYY-MM-DD.md: read-only, strict names, regular files only (no symlinks, no other paths).
    if (req.method === 'GET' && url.pathname === '/api/bao-cao') {
      const dir = join(ROOT, 'bao-cao');
      const days = existsSync(dir) ? readdirSync(dir).filter(n => REPORT.test(n) && lstatSync(join(dir, n)).isFile()).map(n => n.slice(0, -3)).sort().reverse() : [];
      return json(res, 200, { days });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/api/bao-cao/')) {
      let name = ''; try { name = decodeURIComponent(url.pathname.slice('/api/bao-cao/'.length)); } catch { return json(res, 400, { error: 'tên không hợp lệ' }); }
      if (!name.endsWith('.md')) name += '.md';
      if (!REPORT.test(name)) return json(res, 400, { error: 'tên không hợp lệ' });
      const file = join(ROOT, 'bao-cao', name);
      if (!existsSync(file) || !lstatSync(file).isFile()) return json(res, 404, { error: 'Chưa có báo cáo' });
      return json(res, 200, { ngay: name.slice(0, -3), noiDung: readFileSync(file, 'utf8') });
    }
    if (req.method === 'GET' && url.pathname === '/api/videos') return json(res, 200, load().rows.map(details));
    // Disk clean-up (don.mjs): GET lists what would go, POST deletes it. mp4=0 keeps the finished videos.
    if (req.method === 'GET' && url.pathname === '/api/don') return json(res, 200, { days: DAYS, items: cleanPlan(ROOT, url.searchParams.get('mp4') !== '0').map(({ stt, video, folder, files, bytes }) => ({ stt, video, folder, count: files.length, bytes })) });
    if (req.method === 'POST' && url.pathname === '/api/don') {
      if (req.headers.origin !== `http://${host}` || !req.headers['content-type']?.startsWith('application/json')) return json(res, 403, { error: 'forbidden' });
      const chunks = [];
      req.on('data', d => { if (chunks.length < 50) chunks.push(d); });
      return req.on('end', () => {
        try {
          const { mp4 } = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'), items = clean(ROOT, mp4 === true);
          json(res, 200, { ok: true, videos: items.length, files: items.reduce((s, v) => s + v.files.length, 0), bytes: items.reduce((s, v) => s + v.bytes, 0) });
        } catch (e) { json(res, 500, { error: e.message }); }
      });
    }
    if (req.method === 'GET' && url.pathname === '/api/research') return json(res, 200, { ideas: readSheet('ideas'), channels: readSheet('channels'), posts: readSheet('posts') });
    if (req.method === 'POST' && url.pathname === '/api/research') {
      if (req.headers.origin !== `http://${host}` || !req.headers['content-type']?.startsWith('application/json')) return json(res, 403, { error: 'forbidden' });
      const chunks = []; let size = 0;
      req.on('data', d => { size += d.length; if (size > 1e5) req.destroy(); else chunks.push(d); });
      return req.on('end', () => {
        try {
          const { sheet, op, id, changes = {} } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          if (op === 'approve') {
            const all = readSheet('ideas'), ids = Array.isArray(id) ? id : all.filter(r => r['Trạng thái'] === 'Mới').map(r => r.ID);
            return json(res, 200, { ok: true, ...approve(ids) });
          }
          if (!SHEETS[sheet] || sheet === 'affiliate') return json(res, 400, { error: 'Bảng không hợp lệ' });
          const rows = readSheet(sheet), cols = SHEETS[sheet].cols;
          const pick = o => Object.fromEntries(cols.slice(1).filter(c => c in o).map(c => [c, String(o[c]).slice(0, 2000)]));
          if (op === 'add') {
            const next = String(rows.reduce((m, r) => Math.max(m, Number(r.ID) || 0), 0) + 1);
            rows.push({ ID: next, ...pick(changes) });
          } else {
            const row = rows.find(r => r.ID === id);
            if (!row) return json(res, 404, { error: 'Không tìm thấy dòng ' + id });
            if (op === 'del') rows.splice(rows.indexOf(row), 1);
            else {
              const next = { ...row, ...pick(changes) };
              if (sheet === 'ideas' && next['Trạng thái'] === 'Đã duyệt' && row['Trạng thái'] !== 'Đã duyệt' && needsSource(next)) return json(res, 400, { error: 'Chủ đề lừa đảo, pháp luật cần Kiểm nguồn = "Đã đọc đủ" (nguồn công an, bộ ngành, văn bản luật) trước khi duyệt' });
              Object.assign(row, next);
            }
          }
          writeSheet(sheet, rows, op + ' ' + (id ?? ''));
          json(res, 200, { ok: true });
        } catch (e) { json(res, 500, { error: e.message }); }
      });
    }
    // Affiliate products (SAN-PHAM-LIEN-KET.csv): GET lists the rows; POST changes only Link, Sản phẩm and Trạng thái of one video, after checking them.
    if (req.method === 'GET' && url.pathname === '/api/san-pham') return json(res, 200, { rows: readSheet('affiliate'), trangThai: AFF_STATUS });
    if (req.method === 'POST' && url.pathname === '/api/san-pham') {
      if (req.headers.origin !== `http://${host}` || !req.headers['content-type']?.startsWith('application/json')) return json(res, 403, { error: 'forbidden' });
      const chunks = []; let size = 0;
      req.on('data', d => { size += d.length; if (size > 1e4) req.destroy(); else chunks.push(d); });
      return req.on('end', () => {
        try {
          const { stt, changes } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          if (typeof stt !== 'string' || !/^\d{1,4}$/.test(stt) || !load().rows.some(r => r['STT'] === stt)) return json(res, 400, { error: 'Số video không hợp lệ' });
          if (!changes || typeof changes !== 'object' || Array.isArray(changes) || !Object.keys(changes).length) return json(res, 400, { error: 'Không có gì để lưu' });
          const checked = checkChanges(changes);
          if (!checked.ok) return json(res, 400, { error: checked.error });
          const rows = readSheet('affiliate');
          let row = rows.find(r => r['Số video'] === stt);
          if (!row) { row = { 'Số video': stt, 'Trạng thái': 'chưa có' }; rows.push(row); }
          Object.assign(row, checked.value);
          if (!row['Trạng thái']) row['Trạng thái'] = 'chưa có';
          writeSheet('affiliate', rows, 'san-pham ' + stt);
          json(res, 200, { ok: true, row });
        } catch (e) { json(res, e instanceof SyntaxError ? 400 : 500, { error: e instanceof SyntaxError ? 'JSON không hợp lệ' : e.message }); }
      });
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
