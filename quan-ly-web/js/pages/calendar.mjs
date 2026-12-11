import { state, addPage, el, go, dateKey, marked, planned, total, show } from '../core.mjs';
import { NAMES } from '../config.mjs';
import { row } from '../rows.mjs';

// date -> video -> platforms
function group(want) {
  const days = new Map();
  for (const v of state.videos) for (const p of NAMES) if (want(v, p)) {
    const day = (v['Ngày đăng ' + p] || '').trim() || 'Chưa ghi ngày';
    if (!days.has(day)) days.set(day, new Map());
    if (!days.get(day).has(v)) days.get(day).set(v, []);
    days.get(day).get(v).push(p);
  }
  return [...days].sort(([a], [b]) => dateKey(a).localeCompare(dateKey(b)));
}
const block = (title, list) => [el('h3', { textContent: `${title} · ${list.size} video` }),
  el('div', { className: 'panel' }, ...[...list].sort(([a], [b]) => Number(a.STT) - Number(b.STT)).map(([v, names]) =>
    row(v, { plain: true, onclick: () => go('videos', v.STT), note: names.join(', ') + (total(v, 'Xem') !== null ? ` · ${show(total(v, 'Xem'))} lượt xem` : '') })))];
function render() {
  const next = group(planned), past = group((v, p) => marked(v, p) && !planned(v, p)).reverse();
  return [el('h1', { textContent: 'Lịch đăng' }),
    ...(next.length || past.length ? [] : [el('p', { className: 'muted', textContent: 'Chưa có bài nào được đánh dấu đã đăng.' })]),
    ...next.flatMap(([day, list]) => block('Sắp đăng ' + day, list)),
    ...past.flatMap(([day, list]) => block(day, list))];
}
addPage({ id: 'calendar', title: 'Lịch đăng', render });
