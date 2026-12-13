import { state, addPage, remember, el, today, mark, marked, taken, posted, handled, planned, stage, kindOf, due, namesOf } from '../core.mjs';
import { NAMES, KINDS } from '../config.mjs';
import { row } from '../rows.mjs';
import { detail } from '../detail.mjs';

// [id, label, test, shown as a quick button]
const STATUS = [
  ['todo', 'Chưa đăng đủ', v => !handled(v), true],
  ['', 'Tất cả', () => true, true],
  ['plan', 'Đang hẹn', v => NAMES.some(n => planned(v, n)), true],
  ['wait', 'Chờ làm', v => !v._video && !taken(v), true],
  ['due', 'Cần nhập số', v => due(v).length > 0, true],
  ['posted', 'Đã đăng', posted],
  ['voice', 'Chờ giọng đọc', v => stage(v) === 'Chờ giọng đọc'],
  ['build', 'Chờ dựng', v => stage(v) === 'Chờ dựng'],
  ...NAMES.map(n => ['no-' + n, 'Chưa đăng ' + n, v => namesOf(v).includes(n) && !marked(v, n)]),
];
const matches = v => STATUS.find(s => s[0] === state.status)[2](v)
  && (!state.kind || kindOf(v) === state.kind)
  && `${v.STT} ${v.Video} ${v['Tiêu đề']} ${v.Hashtag}`.toLowerCase().includes(state.search.trim().toLowerCase());

let drawList = () => {};
function render() {
  const pills = el('div', { className: 'pills' }), list = el('div', { className: 'panel' }), side = el('div');
  const more = el('select', { onchange: () => { state.status = more.value; drawList(); } },
    el('option', { value: 'none', textContent: 'Lọc thêm', disabled: true }), ...STATUS.filter(s => !s[3]).map(([id, text]) => el('option', { value: id, textContent: text })));
  const kindBox = el('select', { onchange: () => { state.kind = kindBox.value; drawList(); } }, el('option', { value: '', textContent: 'Mọi dạng' }), ...KINDS.map(k => el('option', { value: k, textContent: k })));
  const search = el('input', { type: 'search', placeholder: 'Tìm theo tên, tiêu đề, hashtag', value: state.search, oninput: () => { state.search = search.value; drawList(); } });
  kindBox.value = state.kind;
  let shownId = null;
  const chip = (v, name) => {
    if (marked(v, name)) {
      if (!confirm(`Bỏ đánh dấu ${name} của video ${v.STT} (${v['Ngày đăng ' + name] || 'chưa ghi ngày'})?`)) return;
      mark(v, name, '');
    } else mark(v, name, today());
    if (v.STT === state.selected) shownId = null;
    drawList();
  };
  drawList = () => {
    more.value = STATUS.find(s => s[0] === state.status)[3] ? 'none' : state.status;
    const shown = state.videos.filter(matches).sort((a, b) => Number(b.STT) - Number(a.STT));
    // keep the open video even if an edit moves it out of the filter, so typing is not lost
    const current = state.videos.find(v => v.STT === state.selected) || shown[0];
    state.selected = current?.STT || '';
    pills.replaceChildren(...STATUS.filter(s => s[3]).map(([id, text, test]) =>
      el('button', { type: 'button', className: 'pill' + (state.status === id ? ' on' : ''), textContent: `${text} ${state.videos.filter(test).length}`, onclick: () => { state.status = id; drawList(); } })));
    list.replaceChildren(...(shown.length ? shown.map(v => row(v, { selected: v.STT === state.selected, onchip: chip, onclick: () => {
      state.selected = v.STT; state.tab = ''; drawList();
      history.replaceState(null, '', '#/videos/' + v.STT);   // so a reload keeps this video, not an older link
      if (innerWidth <= 1050) side.scrollIntoView({ behavior: 'smooth' });
    } })) : [el('div', { className: 'empty', textContent: 'Không có video nào khớp bộ lọc.' })]));
    remember();
    if ((current?.STT || '') !== shownId) { shownId = current?.STT || ''; side.replaceChildren(...(current ? [detail(current)] : [])); }
  };
  drawList();
  return [pills, el('div', { className: 'toolbar' }, search, kindBox, more), el('div', { className: 'split' }, list, side)];
}
addPage({ id: 'videos', title: 'Video', render, saved: () => drawList() });
