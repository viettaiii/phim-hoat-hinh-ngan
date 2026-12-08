import { state, addPage, el, go, posted, kindOf, num, show, total, due, table } from '../core.mjs';
import { NAMES, KINDS, DUE_DAYS } from '../config.mjs';

const average = values => { const v = values.filter(n => n !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
function render() {
  const live = state.videos.filter(posted);
  const byKind = [...KINDS, ''].filter(k => live.some(v => kindOf(v) === k)).map(k => {
    const list = live.filter(v => kindOf(v) === k);
    return [k || '(chưa chọn)', String(list.length), String(list.filter(v => total(v, 'Xem') !== null).length),
      ...NAMES.map(p => show(average(list.map(v => num(v['Xem ' + p]))))),
      show(average(list.map(v => total(v, 'Thích')))), show(average(list.map(v => total(v, 'Bình luận'))))];
  });
  const ranked = [...live].sort((a, b) => (total(b, 'Xem') ?? -1) - (total(a, 'Xem') ?? -1) || Number(a.STT) - Number(b.STT));
  const waiting = live.filter(v => due(v).length);
  return [el('h1', { textContent: 'Số liệu' }),
    el('h3', { textContent: 'So sánh theo dạng video (trung bình mỗi video)' }),
    table(['Dạng', 'Đã đăng', 'Có số liệu', ...NAMES.map(p => 'Xem ' + p), 'Thích', 'Bình luận'], byKind),
    el('p', { className: 'small muted', textContent: 'Chỉ tính video đã nhập số. Dạng có dưới 3 video có số liệu thì chưa nên kết luận.' }),
    el('h3', { textContent: waiting.length ? `Đến hạn nhập số (đăng từ ${DUE_DAYS} ngày): ${waiting.length}` : 'Chưa có bài nào đến hạn nhập số' }),
    el('div', { className: 'actions' }, ...waiting.map(v => el('button', { type: 'button', textContent: `${v.STT}. ${v.Video}`, onclick: () => { state.tab = ''; go('videos', v.STT); } }))),
    el('h3', { textContent: 'Xếp hạng theo tổng lượt xem' }),
    table(['Video', 'Dạng', 'Xem', 'Thích', 'Bình luận'], ranked.map(v => [`${v.STT}. ${v.Video}`, kindOf(v) || '–', show(total(v, 'Xem')), show(total(v, 'Thích')), show(total(v, 'Bình luận'))]))];
}
addPage({ id: 'stats', title: 'Số liệu', render });
