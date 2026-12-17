import { state, addPage, remember, el, today, mark, marked, taken, posted, handled, planned, stage, kindOf, namesOf, isWide, built } from '../core.mjs';
import { NAMES, KINDS, WIDE_KIND, TOPICS } from '../config.mjs';
import { row } from '../rows.mjs';
import { detail } from '../detail.mjs';
import { calendarView, calendarRedraw } from './calendar.mjs';

// Three filter groups: shape (9:16 / 16:9), stage, platform. Each button shows how many videos it would give with the other groups applied.
const ORIENT = [['', 'Tất cả', () => true], ['v', 'Dọc 9:16', v => !isWide(v)], ['h', 'Ngang 16:9', isWide]];
const STAGE = [
  ['todo', 'Chưa đăng đủ', v => !handled(v)],
  ['', 'Tất cả', () => true],
  ['voice', 'Chờ giọng đọc', v => stage(v) === 'Chờ giọng đọc'],
  ['build', 'Chờ dựng', v => stage(v) === 'Chờ dựng'],
  ['ready', 'Sẵn sàng đăng', v => built(v) && !handled(v)],
  ['plan', 'Đã hẹn đăng', v => NAMES.some(n => planned(v, n))],
  ['posted', 'Đã đăng', posted],
];
const PLATFORM = [['', 'Chưa đăng ở: mọi nền tảng', () => true], ...NAMES.map(n => [n, 'Chưa đăng ' + n, v => namesOf(v).includes(n) && !marked(v, n)])];
const pick = (list, id) => (list.find(x => x[0] === id) || list[0])[2];
const rest = (v, skip) => (skip === 'o' || pick(ORIENT, state.orient)(v)) && (skip === 's' || pick(STAGE, state.status)(v)) && (skip === 'p' || pick(PLATFORM, state.nop)(v));
const matches = v => rest(v) && (!state.kind || kindOf(v) === state.kind) && (!state.topic || v['Chủ đề'] === state.topic)
  && `${v.STT} ${v.Video} ${v['Tiêu đề']} ${v.Hashtag}`.toLowerCase().includes(state.search.trim().toLowerCase());

let drawList = () => {};
function views() {
  const set = view => () => { state.view = view; remember(); document.dispatchEvent(new Event('reload')); };
  return el('div', { className: 'pills', role: 'group', 'aria-label': 'Cách xem' },
    el('button', { type: 'button', className: 'pill' + (state.view === 'list' ? ' on' : ''), onclick: set('list'), textContent: 'Danh sách' }),
    el('button', { type: 'button', className: 'pill' + (state.view === 'calendar' ? ' on' : ''), onclick: set('calendar'), textContent: 'Lịch đăng' }));
}
function render() {
  if (state.view === 'calendar') return [views(), ...calendarView()];
  const groups = el('div', { className: 'fgroups' }), list = el('div', { className: 'panel' }), side = el('div');
  const kindBox = el('select', { 'aria-label': 'Lọc theo kiểu nội dung', onchange: () => { state.kind = kindBox.value; drawList(); } }, el('option', { value: '', textContent: 'Mọi kiểu nội dung' }), ...KINDS.filter(k => k !== WIDE_KIND).map(k => el('option', { value: k, textContent: k })));
  const topicBox = el('select', { 'aria-label': 'Lọc theo chủ đề', onchange: () => { state.topic = topicBox.value; drawList(); } }, el('option', { value: '', textContent: 'Mọi chủ đề' }), ...Object.keys(TOPICS).map(t => el('option', { value: t, textContent: t })));
  topicBox.value = state.topic;
  const platBox = el('select', { className: 'wide', 'aria-label': 'Lọc theo nền tảng chưa đăng', onchange: () => { state.nop = platBox.value; drawList(); } }, ...PLATFORM.map(([id, text]) => el('option', { value: id, textContent: text })));
  platBox.value = state.nop;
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
    const shown = state.videos.filter(matches).sort((a, b) => Number(b.STT) - Number(a.STT));
    // keep the open video even if an edit moves it out of the filter, so typing is not lost
    const current = state.videos.find(v => v.STT === state.selected) || shown[0];
    state.selected = current?.STT || '';
    const group = (label, items, key, skip) => el('div', { className: 'fgroup' }, el('span', { className: 'flabel', textContent: label }),
      ...items.map(([id, text, test]) => el('button', { type: 'button', className: 'pill' + (state[key] === id ? ' on' : ''), onclick: () => { state[key] = id; drawList(); } },
        text, el('small', { textContent: String(state.videos.filter(v => rest(v, skip) && test(v)).length) }))));
    groups.replaceChildren(group('Định dạng', ORIENT, 'orient', 'o'), group('Giai đoạn', STAGE, 'status', 's'));
    list.replaceChildren(...(shown.length ? shown.map(v => row(v, { selected: v.STT === state.selected, onchip: chip, onclick: () => {
      state.selected = v.STT; state.tab = ''; drawList();
      history.replaceState(null, '', '#/videos/' + v.STT);   // so a reload keeps this video, not an older link
      if (innerWidth <= 1050) side.scrollIntoView({ behavior: 'smooth' });
    } })) : [el('div', { className: 'empty', textContent: 'Không có video nào khớp bộ lọc.' })]));
    remember();
    if ((current?.STT || '') !== shownId) { shownId = current?.STT || ''; side.replaceChildren(...(current ? [detail(current)] : [])); }
  };
  drawList();
  return [views(), groups, el('div', { className: 'toolbar2' }, search, kindBox, topicBox, platBox), el('div', { className: 'split' }, list, side)];
}
addPage({ id: 'videos', title: 'Video', render, saved: () => state.view === 'calendar' ? calendarRedraw() : drawList() });
