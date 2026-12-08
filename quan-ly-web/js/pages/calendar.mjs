import { state, addPage, el, go, dateKey, total, show } from '../core.mjs';
import { NAMES } from '../config.mjs';
import { row } from '../rows.mjs';

function render() {
  const days = new Map();
  for (const v of state.videos) for (const p of NAMES) if (v[p] === 'Đã đăng') {
    const day = (v['Ngày đăng ' + p] || '').trim() || 'Chưa ghi ngày';
    if (!days.has(day)) days.set(day, new Map());
    if (!days.get(day).has(v)) days.get(day).set(v, []);
    days.get(day).get(v).push(p);
  }
  const sorted = [...days].sort(([a], [b]) => dateKey(b).localeCompare(dateKey(a)));
  return [el('h1', { textContent: 'Lịch đăng' }),
    ...(sorted.length ? [] : [el('p', { className: 'muted', textContent: 'Chưa có bài nào được đánh dấu đã đăng.' })]),
    ...sorted.flatMap(([day, list]) => [el('h3', { textContent: `${day} · ${list.size} video` }),
      el('div', { className: 'panel' }, ...[...list].sort(([a], [b]) => Number(a.STT) - Number(b.STT)).map(([v, names]) =>
        row(v, { plain: true, onclick: () => go('videos', v.STT), note: names.join(', ') + (total(v, 'Xem') !== null ? ` · ${show(total(v, 'Xem'))} lượt xem` : '') })))])];
}
addPage({ id: 'calendar', title: 'Lịch đăng', render });
