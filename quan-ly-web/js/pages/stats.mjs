import { state, addPage, el, save, live, posted, kindOf, num, show, total, table, shortDate, dateKey } from '../core.mjs';
import { NAMES, TOPICS, METRICS } from '../config.mjs';

const average = values => { const v = values.filter(n => n !== null); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; };
// One platform at a time, one line per post: type, Tab, type; Enter goes down. Each cell saves itself.
function entry() {
  const p = state.platform;
  const list = state.videos.filter(v => live(v, p)).sort((a, b) => dateKey(a['Ngày đăng ' + p]).localeCompare(dateKey(b['Ngày đăng ' + p])) || Number(a.STT) - Number(b.STT));
  const grid = [];
  const rows = list.map((v, y) => {
    grid.push(METRICS.map((m, x) => {
      const key = `${m} ${p}`, input = el('input', { value: v[key] || '', inputMode: 'numeric' });
      input.setAttribute('aria-label', `${key} của video ${v.STT}`);
      const check = () => input.classList.toggle('bad', !!input.value.trim() && num(input.value) === null);
      input.onchange = () => { check(); save(v, { [key]: input.value.trim() }); };
      input.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); grid[y + (e.shiftKey ? -1 : 1)]?.[x].focus(); } };
      check();
      return input;
    }));
    return el('tr', { },
      el('td', {}, el('a', { href: '#/videos/' + v.STT, textContent: `${v.STT}. ${v.Video}`, onclick: () => { state.selected = v.STT; state.tab = 'numbers'; state.status = ''; } })),
      el('td', { textContent: v['Ngày đăng ' + p] ? shortDate(v['Ngày đăng ' + p]) : '–' }),
      ...grid[y].map(input => el('td', {}, input)));
  });
  if (!list.length) return el('div', { className: 'panel empty', textContent: `Chưa có bài nào đã đăng trên ${p}.` });
  return el('div', { className: 'panel scroll' }, el('table', { className: 'bulk' },
    el('thead', {}, el('tr', {}, ...['Video', 'Ngày đăng', ...METRICS].map(h => el('th', { textContent: h })))), el('tbody', {}, ...rows)));
}
function summary() {
  const out = state.videos.filter(posted);
  const byKind = [...Object.keys(TOPICS), ''].filter(k => out.some(v => (v['Chủ đề'] || '') === k)).map(k => {
    const list = out.filter(v => (v['Chủ đề'] || '') === k);
    return [k || '(chưa chọn)', String(list.length), String(list.filter(v => total(v, 'Xem') !== null).length),
      ...NAMES.map(p => show(average(list.map(v => num(v['Xem ' + p]))))),
      show(average(list.map(v => total(v, 'Thích')))), show(average(list.map(v => total(v, 'Bình luận'))))];
  });
  const ranked = out.filter(v => total(v, 'Xem') !== null).sort((a, b) => total(b, 'Xem') - total(a, 'Xem'));
  return [el('h3', { textContent: 'So sánh theo chủ đề (trung bình mỗi video)' }),
    table(['Chủ đề', 'Đã đăng', 'Có số liệu', ...NAMES.map(p => 'Xem ' + p), 'Thích', 'Bình luận'], byKind),
    el('p', { className: 'small muted', textContent: 'Chỉ tính video đã nhập số. Chủ đề có dưới 3 video có số liệu thì chưa nên kết luận.' }),
    el('h3', { textContent: 'Xếp hạng theo tổng lượt xem' }),
    ranked.length ? table(['Video', 'Chủ đề', 'Xem', 'Thích', 'Bình luận'], ranked.map(v => [`${v.STT}. ${v.Video}`, v['Chủ đề'] || '–', show(total(v, 'Xem')), show(total(v, 'Thích')), show(total(v, 'Bình luận'))]))
      : el('div', { className: 'panel empty', textContent: 'Chưa có số liệu nào.' })];
}
let redrawSummary = () => {};
function render() {
  const pills = el('div', { className: 'pills' }), box = el('div'), below = el('div');
  const draw = () => {
    pills.replaceChildren(...NAMES.map(p => {
      return el('button', { type: 'button', className: 'pill' + (p === state.platform ? ' on' : ''), textContent: p, onclick: () => { state.platform = p; draw(); } });
    }));
    box.replaceChildren(entry());
  };
  // saving must not rebuild the entry table, or the cursor would jump out while typing
  redrawSummary = () => below.replaceChildren(...summary());
  draw(); redrawSummary();
  return [el('h1', { textContent: 'Số liệu' }), pills,
    el('p', { className: 'small muted', textContent: `Tab sang ô kế, Enter xuống dòng, tự lưu. Nhập được 12.500, 1,2k hoặc 2tr.` }),
    box, below];
}
addPage({ id: 'stats', title: 'Số liệu', render, saved: () => redrawSummary() });
