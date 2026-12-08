import { state, addPage, el, posted, allPosted, stage, kindOf, due } from '../core.mjs';
import { NAMES, KINDS } from '../config.mjs';
import { row } from '../rows.mjs';
import { detail } from '../detail.mjs';

const STATUS = [
  ['todo', 'Chưa đăng đủ', v => !allPosted(v)],
  ['', 'Mọi trạng thái', () => true],
  ['voice', 'Chờ giọng đọc', v => stage(v) === 'Chờ giọng đọc'],
  ['build', 'Chờ dựng', v => stage(v) === 'Chờ dựng'],
  ['posted', 'Đã đăng', posted],
  ['due', 'Cần nhập số', v => due(v).length > 0],
  ...NAMES.map(n => ['no-' + n, 'Chưa đăng ' + n, v => v[n] !== 'Đã đăng']),
];
const matches = v => STATUS.find(s => s[0] === state.status)[2](v)
  && (!state.kind || kindOf(v) === state.kind)
  && `${v.STT} ${v.Video} ${v['Tiêu đề']} ${v.Hashtag}`.toLowerCase().includes(state.search.trim().toLowerCase());

let drawList = () => {};
function render() {
  const cards = el('div', { className: 'cards' }), list = el('div', { className: 'panel' }), side = el('div');
  const statusBox = el('select', { onchange: () => { state.status = statusBox.value; drawList(); } }, ...STATUS.map(([id, text]) => el('option', { value: id, textContent: text })));
  const kindBox = el('select', { onchange: () => { state.kind = kindBox.value; drawList(); } }, el('option', { value: '', textContent: 'Mọi dạng' }), ...KINDS.map(k => el('option', { value: k, textContent: k })));
  const search = el('input', { type: 'search', placeholder: 'Tìm theo tên, tiêu đề, hashtag', value: state.search, oninput: () => { state.search = search.value; drawList(); } });
  kindBox.value = state.kind;
  let shownId = null;
  drawList = () => {
    statusBox.value = state.status;
    const shown = state.videos.filter(matches).sort((a, b) => Number(b.STT) - Number(a.STT));
    // keep the open video even if an edit moves it out of the filter, so typing is not lost
    const current = state.videos.find(v => v.STT === state.selected) || shown[0];
    state.selected = current?.STT || '';
    cards.replaceChildren(...[['todo', 'Chưa đăng đủ'], ['voice', 'Chờ giọng đọc'], ['due', 'Cần nhập số']].map(([id, text]) =>
      el('button', { type: 'button', className: 'card' + (state.status === id ? ' on' : ''), onclick: () => { state.status = id; drawList(); } }, text, el('b', { textContent: String(state.videos.filter(STATUS.find(s => s[0] === id)[2]).length) }))),
      el('button', { type: 'button', className: 'card', onclick: () => { location.hash = '#/cleanup'; } }, 'Dọn được', el('b', { textContent: String(state.cleanable.length) })));
    list.replaceChildren(...(shown.length ? shown.map(v => row(v, { selected: v.STT === state.selected, onclick: () => {
      state.selected = v.STT; state.tab = ''; drawList();
      history.replaceState(null, '', '#/videos/' + v.STT);   // so a reload keeps this video, not an older link
      if (innerWidth <= 1050) side.scrollIntoView({ behavior: 'smooth' });
    } })) : [el('div', { className: 'empty', textContent: 'Không có video nào khớp bộ lọc.' })]));
    if ((current?.STT || '') !== shownId) { shownId = current?.STT || ''; side.replaceChildren(...(current ? [detail(current)] : [])); }
  };
  drawList();
  return [el('h1', { textContent: 'Video' }), cards, el('div', { className: 'toolbar' }, search, kindBox, statusBox), el('div', { className: 'split' }, list, side)];
}
addPage({ id: 'videos', title: 'Video', render, saved: () => drawList() });
