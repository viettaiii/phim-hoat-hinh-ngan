// Shared state, data access and small helpers. Pages register themselves with addPage().
import { NAMES, DUE_DAYS, KINDS } from './config.mjs';

export const state = { videos: [], cleanable: [], page: 'videos', selected: '', search: '', kind: '', status: 'todo', tab: '' };
export const pages = [];
export const addPage = page => pages.push(page);

export const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(k => k !== null && k !== false)); return n; };
export const media = path => '/media/' + path.split('/').map(encodeURIComponent).join('/');
export const today = () => new Date().toLocaleDateString('en-GB');
let timer;
export function toast(text) {
  const t = document.getElementById('toast'); t.textContent = text; t.classList.add('show');
  clearTimeout(timer); timer = setTimeout(() => t.classList.remove('show'), 1800);
}
export async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast('Đã chép'); }
  catch { toast('Không chép được, hãy bôi đen và chép tay'); }
}

// ---------- facts about a video ----------
export const posted = v => NAMES.some(p => v[p] === 'Đã đăng');
export const allPosted = v => NAMES.every(p => v[p] === 'Đã đăng');
export const built = v => !!v._video || posted(v);
export const stage = v => v._video ? 'Đã có video' : posted(v) ? 'Đã dọn file video' : v._voice || v._silent ? 'Chờ dựng' : 'Chờ giọng đọc';
export const kindOf = v => KINDS.includes(v['Dạng video']) ? v['Dạng video'] : '';
// "dd/mm/yyyy" -> sortable "yyyymmdd"
export const dateKey = d => /^\d{1,2}\/\d{1,2}\/\d{4}$/.test((d || '').trim()) ? d.trim().split('/').reverse().map(x => x.padStart(2, '0')).join('') : '';
export const daysSince = d => { const k = dateKey(d); return k ? Math.round((new Date().setHours(0, 0, 0, 0) - new Date(+k.slice(0, 4), k.slice(4, 6) - 1, +k.slice(6))) / 864e5) : NaN; };
// "12.500" -> 12500, "1,2k" -> 1200, "2tr" -> 2000000; anything else (or empty) -> null
export function num(text) {
  const t = (text || '').trim().toLowerCase().replace(/\s/g, '');
  const m = /^(\d+(?:[.,]\d+)?)(k|tr|m)$/.exec(t);
  if (m) return Math.round(parseFloat(m[1].replace(',', '.')) * (m[2] === 'k' ? 1e3 : 1e6));
  return /^\d{1,3}([.,]\d{3})+$|^\d+$/.test(t) ? Number(t.replace(/[.,]/g, '')) : null;
}
export const show = n => n === null ? '–' : Math.round(n).toLocaleString('vi-VN');
export function total(video, metric) {
  const values = NAMES.map(p => num(video[`${metric} ${p}`])).filter(n => n !== null);
  return values.length ? values.reduce((a, b) => a + b, 0) : null;
}
// Platforms posted long enough ago that still have no view count.
export const due = v => NAMES.filter(p => v[p] === 'Đã đăng' && daysSince(v['Ngày đăng ' + p]) >= DUE_DAYS && num(v['Xem ' + p]) === null);
// A later part of a series whose earlier part is already out.
export const nextPart = v => !posted(v) && /phần\s*[2-9]/i.test(v.Video) && state.videos.some(o => Number(o.STT) === Number(v.STT) - 1 && posted(o));
export const table = (head, rows) => el('div', { className: 'panel scroll' }, el('table', {},
  el('thead', {}, el('tr', {}, ...head.map(h => el('th', { textContent: h })))),
  el('tbody', {}, ...rows.map(r => el('tr', {}, ...r.map(c => el('td', { textContent: c })))))));

// ---------- data ----------
let saving = Promise.resolve(), onSaved = () => {};
export const afterSave = fn => { onSaved = fn; };
export function save(video, changes) {
  Object.assign(video, changes);
  saving = saving.then(async () => {
    const r = await fetch('/api/update', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ stt: video.STT, changes }) });
    if (!r.ok) throw new Error((await r.json()).error);
    toast('Đã lưu');
  }).catch(e => toast('Không lưu được: ' + e.message));
  onSaved();
}
let snapshot = '';
// Returns true when something changed on disk.
export async function load() {
  await saving;
  const [r, c] = await Promise.all([fetch('/api/videos'), fetch('/api/clean')]);
  const videos = await r.json(), cleanup = await c.json();
  if (!r.ok) { toast('Không đọc được dữ liệu: ' + videos.error); return false; }
  const next = JSON.stringify([videos, cleanup]);
  if (next === snapshot) return false;
  snapshot = next; state.videos = videos; state.cleanable = cleanup.items || []; state.cleanDays = cleanup.days;
  return true;
}
export const go = (page, selected = '') => { location.hash = `#/${page}${selected ? '/' + selected : ''}`; };
