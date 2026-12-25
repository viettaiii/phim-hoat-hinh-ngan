// Pure logic for the to-do page, the Video page and the posting calendar (no DOM, so node can test it).
import { marked, planned, dateKey, platformsOf, isWide, built, handled } from './core.mjs';

const pad = n => String(n).padStart(2, '0');
export const keyOf = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
export const textOf = k => `${k.slice(6)}/${k.slice(4, 6)}/${k.slice(0, 4)}`;
export const monday = now => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
export const weekKeys = now => { const m = monday(now), s = new Date(m); s.setDate(s.getDate() + 6); return { from: keyOf(m), to: keyOf(s) }; };

// ---------- the posting log: one entry per published video (all platforms out) or per day of a partial one, plus Facebook posts ----------
// videos: rows with the helpers' fields; fbPosts: rows of BAI-DANG-FB.csv. Returns { list, undated }.
export function collectPosts(videos, fbPosts, todayKey) {
  const list = [], undated = [];
  for (const v of videos) {
    const all = platformsOf(v), wide = isWide(v), marks = all.filter(p => marked(v, p.name));
    if (!marks.length) continue;
    const title = `${v.STT}. ${v.Video}`, missing = all.filter(p => !marked(v, p.name)).map(p => p.short);
    const dated = marks.map(p => ({ p, k: dateKey(v['Ngày đăng ' + p.name]) }));
    for (const d of dated.filter(d => !d.k)) undated.push({ title, plat: d.p.short });
    const ok = dated.filter(d => d.k);
    if (!missing.length && ok.length === dated.length) {
      const last = ok.map(d => d.k).sort().pop();
      list.push({ key: last, type: 'video', title, stt: v.STT, plat: ok.map(d => `${d.p.short} ${d.k.slice(6)}/${d.k.slice(4, 6)}`).join(' · '), status: marks.some(p => planned(v, p.name)) ? 'plan' : 'done', video: v, wide, count: all.length });
    } else for (const k of [...new Set(ok.map(d => d.k))]) {
      const here = ok.filter(d => d.k === k).map(d => d.p);
      list.push({ key: k, type: 'video', title, stt: v.STT, plat: here.map(p => p.short).join(' · '), status: here.some(p => planned(v, p.name)) ? 'plan' : 'part', missing, video: v, wide, count: all.length });
    }
  }
  for (const r of fbPosts || []) {
    const k = dateKey(r['Ngày đăng']), st = r['Trạng thái'] || 'Nháp';
    if (!k) continue;
    list.push({ key: k, type: 'fb', title: `#${r.ID} ${r['Tiêu đề']}`, id: r.ID, plat: r['Nền tảng'] || 'Facebook', status: st === 'Nháp' ? 'draft' : k > todayKey ? 'plan' : 'ok' });
  }
  return { list, undated };
}
export const isOut = e => e.status === 'ok' || e.status === 'done';
// Counts for one day and for the week that contains `now`.
export function dayStats(list, todayKey) {
  const out = list.filter(e => isOut(e) && e.key === todayKey);
  return { video: out.filter(e => e.type === 'video' && !e.wide).length, wide: out.filter(e => e.wide).length, post: out.filter(e => e.type === 'fb').length };
}
export function weekCount(list, now) {
  const { from, to } = weekKeys(now);
  return list.filter(e => isOut(e) && e.key >= from && e.key <= to).length;
}
// Goal strip: each item { id, label, n, goal, done }.
export function goalStrip(list, goals, now) {
  const t = dayStats(list, keyOf(now)), week = weekCount(list, now);
  const item = (id, label, n, goal) => ({ id, label, n, goal, done: goal > 0 && n >= goal });
  return [item('video', 'Video', t.video, goals.video), item('post', 'Bài Facebook', t.post, goals.post), item('wide', 'Video ngang', t.wide, goals.wide), item('week', 'Tuần này', week, goals.week)];
}

// ---------- stage of a video, worked out from its files ----------
// script.txt only -> script waiting for approval; voice (or silent) without mp4 -> waiting to be built; mp4 -> ready; nothing left to post -> posted.
// "Chờ giọng" (script approved, voice not made yet) has no marker on disk yet, so it is not guessed: see stageOf's 'voice' note.
export const STAGES = [['script', 'Kịch bản chờ duyệt'], ['build', 'Chờ dựng'], ['ready', 'Sẵn sàng đăng'], ['posted', 'Đã đăng']];
export function stageOf(v) {
  if (handled(v)) return 'posted';
  if (built(v)) return 'ready';
  if (v._voice || v._silent) return 'build';
  if (v._script) return 'script';
  return 'none';
}
export const STAGE_NAME = { script: 'Kịch bản chờ duyệt', voice: 'Chờ giọng', build: 'Chờ dựng', ready: 'Sẵn sàng đăng', posted: 'Đã đăng', none: 'Chưa có kịch bản' };
export const STEP_ORDER = ['script', 'voice', 'build', 'ready', 'posted'];

// Progress bar of one video: Viết > Duyệt > Giọng > Dựng > Đăng. "Duyệt" is inferred (a voice exists only after approval), there is no separate marker yet.
export const PROGRESS = [['write', 'Viết'], ['approve', 'Duyệt'], ['voice', 'Giọng'], ['build', 'Dựng'], ['post', 'Đăng']];
export function progressOf(v) {
  const voice = !!(v._voice || v._silent) || built(v);
  const done = [!!v._script || voice, voice, voice, built(v), handled(v)], open = done.indexOf(false);
  return PROGRESS.map(([id, label], i) => ({ id, label, state: done[i] ? 'done' : i === open ? 'current' : 'todo' }));
}

// ---------- ideas (NGHIEN-CUU-Y-TUONG.csv) joined to videos by number ----------
const live = i => !/^(Đã làm|Bỏ)$/.test(i['Trạng thái'] || '');
export function ideaByVideo(ideas) {
  const map = {};
  for (const i of ideas || []) { const n = Number(i.Video); if (n && !map[n]) map[n] = i; }
  return map;
}
// 'checked' | 'needs' | '' (no data, so no label)
export function sourceState(idea) {
  const t = (idea?.['Kiểm nguồn'] || '').trim();
  // The sheet has four real values: Đã đọc, Đã đọc đủ (checked) and Chưa đọc, Cần kiểm (still to check).
  return t === 'Đã đọc' || t === 'Đã đọc đủ' ? 'checked' : t === 'Chưa đọc' || t === 'Cần kiểm' ? 'needs' : '';
}
export const SOURCE_TEXT = { checked: 'Nguồn: đã đọc', needs: 'Nguồn: cần kiểm' };
// Posting window of an idea: { from, to, hard } as yyyy-mm-dd. "Hạn cứng" is optional and never guessed.
export const windowOf = idea => idea ? { from: idea['Đăng từ'] || '', to: idea['Đăng đến'] || '', hard: idea['Hạn cứng'] || '' } : { from: '', to: '', hard: '' };
export const openIdeas = ideas => (ideas || []).filter(i => !i.Video && live(i));

// ---------- posting window (Đăng từ - Đăng đến) ----------
// "2027-01-10" -> "20270110"; anything else gives ''.
export const isoKey = s => /^\d{4}-\d{2}-\d{2}$/.test((s || '').trim()) ? s.trim().replaceAll('-', '') : '';
const dayNumber = k => Math.round(Date.UTC(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6, 8)) / 864e5);
export const daysBetween = (fromKey, toKey) => dayNumber(toKey) - dayNumber(fromKey);

// Videos not posted yet that have a window. warn = the window closes in <= 3 days (or already closed) and the video is not ready,
// or its source is still unchecked. Only the "Đăng từ/Đăng đến" columns are used; no deadline is guessed from notes.
export function planBars(videos, byVideo, todayKey) {
  const bars = [];
  for (const v of videos) {
    const idea = byVideo[Number(v.STT)], w = windowOf(idea), from = isoKey(w.from), to = isoKey(w.to), st = stageOf(v);
    if (st === 'posted' || !from || !to || to < from) continue;
    const left = daysBetween(todayKey, to), src = sourceState(idea), reasons = [];
    if (st === 'script') reasons.push('kịch bản chưa duyệt'); else if (st === 'none') reasons.push('chưa có kịch bản'); else if (st === 'build') reasons.push('chưa dựng');
    if (src === 'needs') reasons.push('nguồn cần kiểm');
    bars.push({ stt: v.STT, title: v.Video, from, to, stage: st, left, source: src, reasons, warn: left <= 3 && reasons.length > 0 });
  }
  return bars.sort((a, b) => a.to.localeCompare(b.to));
}

// Per Monday-first week of a month: total counted posts (same rule as weekCount) for the right-hand column.
export function weekTotal(list, mondayDate) { return weekCount(list, mondayDate); }

// ---------- video-making performance ----------
// "Tạo được" = the video is built and has a "Ngày làm" in QUAN-LY.csv. Script and voice have no date, so they are not measured.
// madeOn(v): date key of "Ngày làm", '' when missing.
// "Ngày tạo" counts only once the video is finished (has its mp4 or was taken): an unfinished video has no creation date even if a date was typed.
const madeOn = v => built(v) ? dateKey(v['Ngày làm']) : '';
export const createdOn = madeOn;
// madeMatch(v, mode, day, todayKey): the "Ngày tạo" filter. mode '' all, 'today', 'yesterday', 'week' (last 7 days incl. today), 'none' (no date), 'day' (one yyyymmdd).
export function madeMatch(v, mode, day, todayKey) {
  const k = madeOn(v); if (!mode) return true;
  if (mode === 'none') return !k;
  if (!k) return false;
  if (mode === 'today') return k === todayKey;
  if (mode === 'yesterday') return daysBetween(k, todayKey) === 1;
  if (mode === 'week') { const a = daysBetween(k, todayKey); return a >= 0 && a <= 6; }
  if (mode === 'day') return k === day;
  return true;
}
// today = made today; avg7 = made in the last 7 calendar days (today included) / 7, one decimal; stock = videos in "Sẵn sàng đăng";
// stockDays = whole days the stock lasts at `perDay` videos per day (null when perDay is 0); level = 'red' < 2 days, 'yellow' < 5 days, '' otherwise.
export function makingStats(videos, perDay, todayKey) {
  const ago = k => (k ? daysBetween(k, todayKey) : -1);
  const dated = videos.map(madeOn).filter(Boolean);
  const today = dated.filter(k => k === todayKey).length;
  const last7 = dated.filter(k => ago(k) >= 0 && ago(k) <= 6).length;
  const stock = videos.filter(v => stageOf(v) === 'ready').length;
  const stockDays = perDay > 0 ? Math.floor(stock / perDay) : null;
  const level = stockDays === null ? '' : stockDays < 2 ? 'red' : stockDays < 5 ? 'yellow' : '';
  return { today, avg7: Math.round(last7 / 7 * 10) / 10, last7, stock, stockDays, level };
}

// ---------- daily log: which videos were made on each of the last `days` days ----------
// Newest day first, empty days included so a gap is visible. Each entry: { key, videos: [{ v, newTopic }] }.
// newTopic = the video's "Chủ đề" had not appeared in any video made on an earlier day (or on the same day, earlier in the list),
// so it answers "did that day add something new". Videos without a "Ngày làm" are not in the log; a video without a topic is never "new".
const keyPlus = (k, n) => { const d = new Date(Date.UTC(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6, 8) + n)); return d.toISOString().slice(0, 10).replaceAll('-', ''); };
export function dailyLog(videos, todayKey, days = 7) {
  const dated = videos.map(v => ({ v, key: madeOn(v) })).filter(x => x.key).sort((a, b) => a.key.localeCompare(b.key) || Number(a.v.STT) - Number(b.v.STT));
  const seen = new Set(), flagged = new Map();
  for (const { v } of dated) { const t = (v['Chủ đề'] || '').trim(); flagged.set(v, !!t && !seen.has(t)); if (t) seen.add(t); }
  const out = [];
  for (let i = 0; i < days; i++) {
    const key = keyPlus(todayKey, -i);
    out.push({ key, videos: dated.filter(x => x.key === key).map(x => ({ v: x.v, newTopic: flagged.get(x.v) })) });
  }
  return out;
}
