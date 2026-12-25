import { state, addPage, remember, el, today, dateKey, mark, marked, namesOf, isWide } from '../core.mjs';
import { NAMES, TOPICS } from '../config.mjs';
import { row } from '../rows.mjs';
import { detail } from '../detail.mjs';
import { calendarView, calendarRedraw } from './calendar.mjs';
import { stageOf, STAGES, madeMatch } from '../logic.mjs';
import { loadIdeas } from '../ideas.mjs';

// One stage bar (counts follow the search and the filters, so every number adds up) + a "Bộ lọc" box for shape, topic and platform.
const STAGE_BAR = [['', 'Tất cả'], ...STAGES];
const ORIENT = [['', 'Dọc và ngang', () => true], ['v', 'Dọc 9:16', v => !isWide(v)], ['h', 'Ngang 16:9', isWide]];
const PLATFORM = [['', 'Chưa đăng ở: mọi nền tảng', () => true], ...NAMES.map(n => [n, 'Chưa đăng ' + n, v => namesOf(v).includes(n) && !marked(v, n)])];
const pick = (list, id) => (list.find(x => x[0] === id) || list[0])[2];
if (!STAGE_BAR.some(s => s[0] === state.status)) state.status = '';   // an old saved filter ("Chưa đăng đủ", "Chờ giọng đọc") no longer exists
const MADE = [['', 'Mọi ngày tạo'], ['today', 'Tạo hôm nay'], ['yesterday', 'Tạo hôm qua'], ['week', 'Tạo trong 7 ngày gần nhất'], ['none', 'Chưa có ngày tạo (chưa dựng xong)']];
const dayKey = () => state.madeDay ? state.madeDay.replaceAll('-', '') : '';
const madeOk = v => madeMatch(v, state.madeDay ? 'day' : state.made, dayKey(), dateKey(today()));
const rest = v => pick(ORIENT, state.orient)(v) && madeOk(v) && pick(PLATFORM, state.nop)(v) && (!state.topic || v['Chủ đề'] === state.topic)
  && `${v.STT} ${v.Video} ${v['Tiêu đề']} ${v.Hashtag}`.toLowerCase().includes(state.search.trim().toLowerCase());
const activeFilters = () => [state.orient, state.topic, state.nop, state.made, state.madeDay].filter(Boolean).length;

let drawList = () => {};
function views() {
  const set = view => () => { state.view = view; remember(); document.dispatchEvent(new Event('reload')); };
  return el('div', { className: 'pills', role: 'group', 'aria-label': 'Cách xem' },
    el('button', { type: 'button', className: 'pill' + (state.view === 'list' ? ' on' : ''), onclick: set('list'), textContent: 'Danh sách' }),
    el('button', { type: 'button', className: 'pill' + (state.view === 'calendar' ? ' on' : ''), onclick: set('calendar'), textContent: 'Lịch đăng' }));
}
function render() {
  if (state.view === 'calendar') return [views(), ...calendarView()];
  const bar = el('div', { className: 'stagebar' }), list = el('div', { className: 'panel' }), side = el('div');
  const select = (label, options, key) => { const s = el('select', { 'aria-label': label, onchange: () => { state[key] = s.value; drawList(); } }, ...options.map(([id, text]) => el('option', { value: id, textContent: text }))); s.value = state[key]; return s; };
  const filterBadge = el('span', { className: 'badge' });
  const filters = el('details', { className: 'filterbox' }, el('summary', { className: 'btn' }, 'Bộ lọc ', filterBadge),
    el('div', { className: 'filterpop panel pad' }, el('label', { className: 'small muted' }, 'Định dạng', select('Lọc theo định dạng', ORIENT, 'orient')),
      el('label', { className: 'small muted' }, 'Chủ đề', select('Lọc theo chủ đề', [['', 'Mọi chủ đề'], ...Object.keys(TOPICS).map(t => [t, t])], 'topic')),
      el('label', { className: 'small muted' }, 'Ngày tạo', select('Lọc theo ngày tạo video', MADE, 'made')),
      el('label', { className: 'small muted' }, 'Hoặc một ngày cụ thể', el('input', { type: 'date', 'aria-label': 'Lọc theo một ngày tạo cụ thể', value: state.madeDay || '', onchange: e => { state.madeDay = e.target.value; drawList(); } })),
      el('label', { className: 'small muted' }, 'Nền tảng', select('Lọc theo nền tảng chưa đăng', PLATFORM, 'nop')),
      el('button', { type: 'button', textContent: 'Bỏ hết bộ lọc', onclick: () => { state.orient = ''; state.topic = ''; state.nop = ''; state.made = ''; state.madeDay = ''; filters.querySelectorAll('input[type=date]').forEach(i => { i.value = ''; }); filters.querySelectorAll('select').forEach(s => { s.value = ''; }); drawList(); } })));
  const search = el('input', { type: 'search', placeholder: 'Tìm theo tên, tiêu đề, hashtag', value: state.search, oninput: () => { state.search = search.value; drawList(); } });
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
    const base = state.videos.filter(rest), shown = base.filter(v => !state.status || stageOf(v) === state.status).sort((a, b) => Number(b.STT) - Number(a.STT));
    // keep the open video even if an edit moves it out of the filter, so typing is not lost
    const current = state.videos.find(v => v.STT === state.selected) || shown[0];
    state.selected = current?.STT || '';
    bar.replaceChildren(...STAGE_BAR.map(([id, text]) => el('button', { type: 'button', className: 'pill' + (state.status === id ? ' on' : ''), onclick: () => { state.status = id; drawList(); } },
      text, el('small', { textContent: String(id ? base.filter(v => stageOf(v) === id).length : base.length) }))),
      el('span', { className: 'small muted stagecount', textContent: `Hiện ${shown.length} / ${state.videos.length} video` }));
    const n = activeFilters(); filterBadge.textContent = n ? String(n) : ''; filterBadge.hidden = !n;
    list.replaceChildren(...(shown.length ? shown.map(v => row(v, { selected: v.STT === state.selected, onchip: chip, onclick: () => {
      state.selected = v.STT; state.tab = ''; drawList();
      history.replaceState(null, '', '#/videos/' + v.STT);   // so a reload keeps this video, not an older link
      if (innerWidth <= 1050) side.scrollIntoView({ behavior: 'smooth' });
    } })) : [el('div', { className: 'empty', textContent: 'Không có video nào khớp bộ lọc.' })]));
    remember();
    list.querySelector('.row.on')?.scrollIntoView({ block: 'nearest' });
    if ((current?.STT || '') !== shownId) { shownId = current?.STT || ''; side.replaceChildren(...(current ? [detail(current)] : [])); }
  };
  drawList(); loadIdeas().then(drawList);
  return [views(), bar, el('div', { className: 'toolbar3' }, search, filters), el('div', { className: 'split' }, list, side)];
}
addPage({ id: 'videos', title: 'Video', render, saved: () => state.view === 'calendar' ? calendarRedraw() : drawList() });
