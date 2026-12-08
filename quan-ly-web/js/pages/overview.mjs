import { state, addPage, el, go, allPosted, posted, built, due, nextPart } from '../core.mjs';
import { row } from '../rows.mjs';

const section = (title, list, empty, note) => [el('h3', { textContent: `${title}${list.length ? ` (${list.length})` : ''}` }),
  el('div', { className: 'panel' }, ...(list.length ? list.map(v => row(v, { note: note?.(v), onclick: () => go('videos', v.STT) })) : [el('div', { className: 'empty', textContent: empty })]))];

function render() {
  const bySTT = (a, b) => Number(a.STT) - Number(b.STT);
  const ready = state.videos.filter(v => built(v) && !allPosted(v)).sort((a, b) => nextPart(b) - nextPart(a) || posted(b) - posted(a) || bySTT(b, a));
  return [el('h1', { textContent: 'Việc hôm nay' }),
    ...section('Nên đăng tiếp', ready.slice(0, 5), 'Không còn video nào chờ đăng.', v => nextPart(v) ? '' : posted(v) ? 'Đăng chưa đủ nền tảng' : ''),
    ...section('Đang chờ giọng đọc hoặc chờ dựng', state.videos.filter(v => !built(v)).sort(bySTT), 'Không có video nào đang dở.'),
    ...section('Đến hạn nhập số liệu', state.videos.filter(v => due(v).length).sort(bySTT), 'Chưa có bài nào đến hạn.', v => 'Thiếu số: ' + due(v).join(', '))];
}
addPage({ id: 'overview', title: 'Tổng quan', render });
