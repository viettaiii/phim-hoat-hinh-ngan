// Shared state, data access and small helpers. Pages register themselves with addPage().
import { NAMES, PLATFORMS, KINDS, WIDE_KIND, WIDE_PLATFORMS } from './config.mjs';

export const state = { videos: [], topic: '', view: 'list', page: 'videos', selected: '', search: '', kind: '', status: 'todo', orient: '', nop: '', tab: '', platform: 'TikTok' };
// Remember where the user was (page, open video, tab, filters) so a reload comes back to the same place.
const KEEP = ['view', 'page', 'selected', 'search', 'kind', 'status', 'orient', 'nop', 'tab', 'platform'], STORE = 'quan-ly-vi-tri';
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch { /* ignore a broken saved state */ }
export const remember = () => { try { localStorage.setItem(STORE, JSON.stringify(Object.fromEntries(KEEP.map(k => [k, state[k]])))); } catch { /* storage may be blocked */ } };
// 179 -> "2:59"
export const clock = s => s > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '';
export const pages = [];
export const addPage = page => pages.push(page);

export const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) k.includes('-') ? n.setAttribute(k, v) : (n[k] = v); n.append(...kids.filter(k => k !== null && k !== false)); return n; };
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
// "dd/mm/yyyy" -> sortable "yyyymmdd"
export const dateKey = d => /^\d{1,2}\/\d{1,2}\/\d{4}$/.test((d || '').trim()) ? d.trim().split('/').reverse().map(x => x.padStart(2, '0')).join('') : '';
// "Đã đăng" with a date after today means scheduled: it turns into posted when the day comes.
export const marked = (v, p) => v[p] === 'Đã đăng';
export const planned = (v, p) => marked(v, p) && dateKey(v['Ngày đăng ' + p]) > dateKey(today());
export const live = (v, p) => marked(v, p) && !planned(v, p);
// Landscape videos go to Facebook and YouTube only; every other video goes to all three platforms.
export const isWide = v => v['Dạng video'] === WIDE_KIND;
export const namesOf = v => isWide(v) ? WIDE_PLATFORMS : NAMES;
export const platformsOf = v => PLATFORMS.filter(p => namesOf(v).includes(p.name));
export const posted = v => namesOf(v).some(p => live(v, p));          // at least one post is out
export const taken = v => namesOf(v).some(p => marked(v, p));         // out or scheduled
export const handled = v => namesOf(v).every(p => marked(v, p));      // nothing left to post
export const built = v => !!v._video || taken(v);
// A script with no voice yet is waiting for approval; "Chờ giọng" (approved, voice not made) has no marker on disk, so it is not guessed here.
export const stage = v => v._video ? 'Đã có video' : taken(v) ? 'Đã dọn file video' : v._voice || v._silent ? 'Chờ dựng' : v._script ? 'Kịch bản chờ duyệt' : 'Chưa có kịch bản';
export const shortDate = d => d.split('/').slice(0, 2).map(Number).join('/');
export function dayFromNow(days) { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString('en-GB'); }
// Mark a platform posted (or scheduled) on a date; an empty date removes the mark.
export const mark = (video, p, date) => save(video, { [p]: date ? 'Đã đăng' : 'Chưa', ['Ngày đăng ' + p]: date });
export const kindOf = v => KINDS.includes(v['Dạng video']) ? v['Dạng video'] : '';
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
  const values = namesOf(video).map(p => num(video[`${metric} ${p}`])).filter(n => n !== null);
  return values.length ? values.reduce((a, b) => a + b, 0) : null;
}
// A later part of a series whose earlier part is already out.
export const nextPart = v => !taken(v) && /phần\s*[2-9]/i.test(v.Video) && state.videos.some(o => Number(o.STT) === Number(v.STT) - 1 && posted(o));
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
    const s = document.getElementById('saved'); if (s) s.textContent = 'Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  }).catch(e => toast('Không lưu được: ' + e.message));
  onSaved();
}
let snapshot = '';
// Returns true when something changed on disk.
export async function load() {
  await saving;
  const r = await fetch('/api/videos');
  const videos = await r.json();
  if (!r.ok) { toast('Không đọc được dữ liệu: ' + videos.error); return false; }
  const next = JSON.stringify(videos);
  if (next === snapshot) return false;
  snapshot = next; state.videos = videos;
  return true;
}
export const go = (page, selected = '') => { location.hash = `#/${page}${selected ? '/' + selected : ''}`; };
