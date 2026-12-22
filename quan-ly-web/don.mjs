// Frees disk space for videos posted on all platforms at least DAYS days ago.
// Deletes only rendered files; the CSV row, script, voice, code, subtitles and thumbnail stay.
// Run: node don.mjs          (list only)
//      node don.mjs --xoa    (delete)
//      node don.mjs --xoa --giu-mp4   (delete frames, stills and temporary audio, keep the MP4)
import { existsSync, lstatSync, readdirSync, readFileSync, unlinkSync, rmdirSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NAMES as PLATFORMS, WIDE_KIND, WIDE_PLATFORMS } from './js/config.mjs';

export const DAYS = 2;
export const FOLDER = /^\d{2}-[a-z0-9-]+$/;


export function parse(text) {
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
export function load(root) {
  const [head, ...body] = parse(readFileSync(join(root, 'QUAN-LY.csv'), 'utf8').replace(/^﻿/, ''));
  return { head, rows: body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? '']))) };
}

// dd/mm/yyyy -> day number; NaN for anything else, so an unclear date never leads to deletion.
function dayNumber(text) {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec((text || '').trim());
  if (!m) return NaN;
  const [d, mo, y] = m.slice(1).map(Number), t = new Date(Date.UTC(y, mo - 1, d));
  return t.getUTCDate() === d && t.getUTCMonth() === mo - 1 ? t.getTime() / 864e5 : NaN;
}
// Landscape videos are never posted to TikTok, so they are done once Facebook and YouTube are.
const platformsOf = row => row['Dạng video'] === WIDE_KIND ? WIDE_PLATFORMS : PLATFORMS;
function oldEnough(row, now = new Date()) {
  const names = platformsOf(row);
  if (!names.every(p => row[p] === 'Đã đăng')) return false;
  const days = names.map(p => dayNumber(row['Ngày đăng ' + p]));
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5;
  return today - Math.max(...days) >= DAYS;
}
function rendered(dir, mp4, inside = false, found = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, e.name);
    if (e.isDirectory()) rendered(path, mp4, inside || e.name === 'frames' || e.name === 'stills', found);
    else if (e.isFile() && (inside || mp4 && e.name.endsWith('.mp4') && (basename(dir) === 'out' || e.name.endsWith('-sub.mp4')) || e.name.endsWith('.wav') && basename(dir) === 'work')) found.push(path);
  }
  return found;
}
function removeEmpty(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) if (e.isDirectory()) {
    const path = join(dir, e.name);
    removeEmpty(path);
    if ((e.name === 'frames' || e.name === 'stills') && !readdirSync(path).length) rmdirSync(path);
  }
}

// mp4 = false keeps the finished video and only removes what can be rebuilt (frames, stills, temporary audio).
export function plan(root, mp4 = true) {
  return load(root).rows.filter(r => oldEnough(r) && FOLDER.test(r['Thư mục']) && existsSync(join(root, r['Thư mục']))).map(r => {
    const files = rendered(join(root, r['Thư mục']), mp4);
    return { stt: r.STT, video: r.Video, folder: r['Thư mục'], files, bytes: files.reduce((s, f) => s + lstatSync(f).size, 0) };
  }).filter(v => v.files.length);
}
export function clean(root, mp4 = true) {
  const items = plan(root, mp4);
  for (const v of items) { v.files.forEach(f => unlinkSync(f)); removeEmpty(join(root, v.folder)); }
  return items;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(process.env.DATA_DIR || join(dirname(fileURLToPath(import.meta.url)), '..'));
  const keep = !process.argv.includes('--giu-mp4'), items = process.argv.includes('--xoa') ? clean(root, keep) : plan(root, keep);
  for (const v of items) console.log(`${v.stt}. ${v.video}: ${v.files.length} file, ${(v.bytes / 1048576).toFixed(0)} MB`);
  console.log(!items.length ? `Không có video nào đăng đủ ${DAYS} ngày còn file để dọn.` : process.argv.includes('--xoa') ? 'Đã xóa.' : 'Chưa xóa gì. Thêm --xoa để xóa.');
}
