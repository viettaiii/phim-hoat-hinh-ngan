// Daily and weekly posting goals, kept in this browser. One place, read by "Việc cần làm" and the posting calendar.
const KEYS = { video: 'quan-ly-muc-tieu-ngay', post: 'quan-ly-muc-tieu-fb-ngay', wide: 'quan-ly-muc-tieu-ngang-ngay', week: 'quan-ly-muc-tieu-tuan' };
const DEFAULTS = { video: 3, post: 1, wide: 1, week: 20 };
const LEGACY = 'quan-ly-nen-dang';   // the old "Số video / Số bài ảnh" boxes on the to-do page
const read = key => { try { const v = localStorage.getItem(key); return v === null || v === '' ? null : Number(v); } catch { return null; } };
export function getGoals() {
  let legacy = {}; try { legacy = JSON.parse(localStorage.getItem(LEGACY) || '{}'); } catch { /* none */ }
  const pick = (name, old) => { const v = read(KEYS[name]); return Number.isFinite(v) && v !== null ? v : (Number.isFinite(old) ? old : DEFAULTS[name]); };
  return { video: pick('video', legacy.video), post: pick('post', legacy.post), wide: pick('wide'), week: pick('week') };
}
export function setGoal(name, value) {
  const n = Math.max(0, Math.min(99, Math.round(Number(value) || 0)));
  try { localStorage.setItem(KEYS[name], String(n)); } catch { /* storage may be blocked */ }
  return n;
}
export const GOAL_LABELS = { video: 'Video mỗi ngày', post: 'Bài Facebook mỗi ngày', wide: 'Video ngang mỗi ngày', week: 'Bài mỗi tuần (cả ba loại)' };
