import { state, addPage, el, toast, table, built } from '../core.mjs';
import { NAMES, TOPICS } from '../config.mjs';

const STATUS = ['Mới', 'Đã duyệt', 'Đã làm', 'Bỏ'];
const KINDS = ['Trò thử', 'Kiến thức', 'Lịch sử', 'Chuyện thật', 'Khác'];
const TOPIC_NAMES = Object.keys(TOPICS), SCAM = TOPIC_NAMES[0];
const SRC = ['', 'Chưa đọc', 'Cần kiểm', 'Đã đọc đủ'], SRC_CLASS = { 'Chưa đọc': 'bad', 'Cần kiểm': 'warn', 'Đã đọc đủ': 'done' };
const TYPES = ['Video', 'Bài đăng'];
const data = { ideas: [], channels: [] };
let filter = 'Mới', topicFilter = '', byDeadline = true, redraw = () => {};
const DAY = 864e5, today = () => { const d = new Date(); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
const dayLeft = r => r['Đăng đến'] ? Math.round((Date.parse(r['Đăng đến']) - today()) / DAY) : null;
// An approved idea whose video is already built (or posted) counts as done, so "Đã duyệt" only lists work still to do.
const videoOf = r => r.Video && state.videos.find(v => Number(v.STT) === Number(r.Video));
const shown = r => r['Trạng thái'] === 'Đã duyệt' && videoOf(r) && built(videoOf(r)) ? 'Đã làm' : r['Trạng thái'];
const needsSource = r => r['Chủ đề'] === SCAM && r['Kiểm nguồn'] !== 'Đã đọc đủ';
const picked = new Set();

async function send(sheet, op, id, changes) {
  const r = await fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet, op, id, changes }) });
  if (!r.ok) { toast('Không lưu được: ' + (await r.json()).error); return false; }
  toast('Đã lưu');
  return true;
}
async function approve(ids) {
  const r = await fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet: 'ideas', op: 'approve', id: ids }) });
  if (!r.ok) return toast('Không duyệt được: ' + (await r.json()).error), false;
  const { made, blocked = [] } = await r.json();
  if (blocked.length) toast(`Chưa duyệt ${blocked.length} ý lừa đảo/pháp luật: cần Kiểm nguồn = Đã đọc đủ (ID ${blocked.join(', ')})`);
  else toast(made.length ? `Đã tạo ${made.length} thư mục video` : 'Đã duyệt');
  await reload(); document.dispatchEvent(new Event('reload'));
  return true;
}
async function reload() { const r = await fetch('/api/research'); Object.assign(data, await r.json()); redraw(); }
const select = (options, value, onchange) => {
  const s = el('select', {}, ...options.map(o => el('option', { value: o, textContent: o, selected: o === value })));
  s.onchange = () => onchange(s.value); return s;
};
const field = (row, sheet, key, placeholder) => {
  const i = el('input', { value: row[key] || '', placeholder });
  i.style.minWidth = { 'Ý tưởng': '300px', 'Ghi chú': '240px', 'Vì sao hút': '260px', 'Link': '200px', 'Tên': '200px', 'Video': '60px' }[key] || '';
  i.onchange = () => { row[key] = i.value; send(sheet, 'set', row.ID, { [key]: i.value }); };
  return i;
};
function adder(sheet, fields, labelOf) {
  const inputs = fields.map(f => f.options ? select(f.options, f.options[0], () => {}) : el('input', { placeholder: f.label }));
  const add = el('button', { type: 'button', className: 'primary', textContent: 'Thêm', onclick: async () => {
    const changes = Object.fromEntries(fields.map((f, i) => [f.key, inputs[i].value.trim()]));
    if (!changes[fields[0].key]) return toast('Nhập ' + fields[0].label.toLowerCase() + ' trước');
    if (await send(sheet, 'add', '', { ...changes, ...(sheet === 'ideas' ? { 'Trạng thái': 'Mới' } : {}) })) await reload();
  } });
  return el('div', { className: 'actions' }, ...inputs, add);
}
const tint = (node, cls) => { node.className = (node.className + ' wide ' + cls).trim(); return node; };
const dateInput = (row, key) => {
  const i = el('input', { type: 'date', value: row[key] || '', title: key });
  i.setAttribute('aria-label', key + ' của ' + row['Ý tưởng']);
  i.onchange = () => { row[key] = i.value; send('ideas', 'set', row.ID, { [key]: i.value }).then(redraw); };
  return i;
};
function ideas() {
  const counts = Object.fromEntries(STATUS.map(s => [s, data.ideas.filter(r => shown(r) === s).length]));
  const list = data.ideas.filter(r => (!filter || shown(r) === filter) && (!topicFilter || r['Chủ đề'] === topicFilter));
  if (byDeadline) list.sort((a, b) => (a['Đăng đến'] || '9999') < (b['Đăng đến'] || '9999') ? -1 : 1);
  const soon = data.ideas.filter(r => shown(r) !== 'Bỏ' && shown(r) !== 'Đã làm' && dayLeft(r) !== null && dayLeft(r) >= 0 && dayLeft(r) <= 7).length;
  const unread = data.ideas.filter(r => r['Trạng thái'] === 'Mới' && r['Kiểm nguồn'] !== 'Đã đọc đủ').length;
  const topicBtns = el('div', { className: 'pills' }, ...['', ...TOPIC_NAMES].map(t => el('button', { type: 'button', className: 'pill' + (t === topicFilter ? ' on' : ''),
    textContent: (t || 'Mọi chủ đề') + (t ? ' · ' + data.ideas.filter(r => r['Chủ đề'] === t).length : ''), onclick: () => { topicFilter = t; redraw(); } })));
  const mix = el('div', { className: 'mix', title: 'Cơ cấu chủ đề' }, ...TOPIC_NAMES.map(t => {
    const n = data.ideas.filter(r => r['Chủ đề'] === t).length;
    return n ? el('i', { className: 'tp ' + TOPICS[t], style: `flex:${n}`, title: `${t}: ${n}` }) : null;
  }));
  const stats = el('p', { className: 'small muted' },
    'Đã làm gồm cả ý đã duyệt mà video đã dựng xong. ' + `${soon} ý sắp hết hạn trong 7 ngày · ${unread} ý mới chưa đọc xong nguồn · chủ đề lừa đảo, pháp luật cần nguồn chính thống trước khi duyệt`);
  const pills = el('div', { className: 'pills' }, ...['', ...STATUS].map(s => el('button', { type: 'button', className: 'pill' + (s === filter ? ' on' : ''),
    textContent: (s || 'Tất cả') + ' · ' + (s ? counts[s] : data.ideas.length), onclick: () => { filter = s; redraw(); } })));
  const canPick = r => r['Trạng thái'] === 'Mới' && !r.Video;
  const pickable = list.filter(canPick);
  for (const id of [...picked]) if (!data.ideas.some(r => r.ID === id && canPick(r))) picked.delete(id);
  const head = el('input', { type: 'checkbox', checked: pickable.length > 0 && pickable.every(r => picked.has(r.ID)), disabled: !pickable.length, title: 'Chọn tất cả ý mới đang hiện' });
  head.setAttribute('aria-label', 'Chọn tất cả');
  head.onchange = () => { pickable.forEach(r => head.checked ? picked.add(r.ID) : picked.delete(r.ID)); redraw(); };
  const rows = list.map(r => el('tr', {},
    el('td', {}, canPick(r) ? Object.assign(el('input', { type: 'checkbox', checked: picked.has(r.ID), onchange: e => { e.target.checked ? picked.add(r.ID) : picked.delete(r.ID); redraw(); } }), { ariaLabel: 'Chọn ' + r['Ý tưởng'] }) : null),
    el('td', {}, field(r, 'ideas', 'Ý tưởng', 'Ý tưởng'), needsSource(r) ? el('div', { className: 'small bad-text', textContent: 'Cần nguồn công an hoặc văn bản luật trước khi duyệt' }) : null),
    el('td', {}, tint(select([''].concat(TOPIC_NAMES), r['Chủ đề'] || '', v => { r['Chủ đề'] = v; send('ideas', 'set', r.ID, { 'Chủ đề': v }).then(redraw); }), 'tp ' + (TOPICS[r['Chủ đề']] || 'none'))),
    el('td', {}, select(KINDS, r['Dạng'] || 'Khác', v => { r['Dạng'] = v; send('ideas', 'set', r.ID, { 'Dạng': v }); }), select(TYPES, r['Loại'] || 'Video', v => { r['Loại'] = v; send('ideas', 'set', r.ID, { 'Loại': v }); })),
    el('td', {}, dateInput(r, 'Đăng từ'), dateInput(r, 'Đăng đến'), dayLeft(r) === null ? null : el('span', { className: 'tag ' + (dayLeft(r) < 0 ? 'none' : dayLeft(r) <= 7 ? 'bad' : dayLeft(r) <= 21 ? 'warn' : 'none'), textContent: dayLeft(r) < 0 ? 'đã quá hạn' : 'còn ' + dayLeft(r) + ' ngày' })),
    el('td', {}, tint(select(SRC, r['Kiểm nguồn'] || '', v => { r['Kiểm nguồn'] = v; send('ideas', 'set', r.ID, { 'Kiểm nguồn': v }).then(redraw); }), 'tag ' + (SRC_CLASS[r['Kiểm nguồn']] || 'none'))),
    el('td', {}, select(STATUS, shown(r), async v => { if (v === 'Đã duyệt' && !r.Video) { await approve([r.ID]); return; } r['Trạng thái'] = v; if (await send('ideas', 'set', r.ID, { 'Trạng thái': v })) redraw(); })),
    el('td', {}, field(r, 'ideas', 'Video', 'STT')), el('td', {}, field(r, 'ideas', 'Ghi chú', 'Ghi chú')),
    el('td', {}, el('button', { type: 'button', textContent: 'Xóa', onclick: async () => { if (confirm('Xóa ý tưởng "' + r['Ý tưởng'] + '"?') && await send('ideas', 'del', r.ID)) await reload(); } }))));
  const fresh = data.ideas.filter(r => r['Trạng thái'] === 'Mới');
  const all = el('button', { type: 'button', className: 'primary', textContent: `Duyệt tất cả (${fresh.length})`, onclick: async () => {
    if (!fresh.length) return toast('Không có ý tưởng mới để duyệt');
    if (confirm(`Duyệt ${fresh.length} ý tưởng?\n\nMỗi ý tưởng sẽ có một thư mục video và một dòng trong bảng Video (chờ kịch bản).\n\n${fresh.map(r => '- ' + r['Ý tưởng']).join('\n')}`)) await approve(fresh.map(r => r.ID));
  } });
  const chosen = fresh.filter(r => picked.has(r.ID));
  const some = el('button', { type: 'button', className: 'primary', textContent: `Duyệt đã chọn (${chosen.length})`, onclick: async () => {
    if (!chosen.length) return toast('Tick chọn ý tưởng trước');
    if (confirm(`Duyệt ${chosen.length} ý tưởng?\n\nMỗi ý tưởng sẽ có một thư mục video và một dòng trong bảng Video (chờ kịch bản).\n\n${chosen.map(r => '- ' + r['Ý tưởng']).join('\n')}`)) { picked.clear(); await approve(chosen.map(r => r.ID)); }
  } });
  all.className = '';
  return [el('h3', { textContent: 'Kho ý tưởng' }), adder('ideas', [{ key: 'Ý tưởng', label: 'Ý tưởng mới' }, { key: 'Dạng', label: 'Dạng', options: KINDS }, { key: 'Chủ đề', label: 'Chủ đề', options: TOPIC_NAMES }, { key: 'Nguồn', label: 'Nguồn' }]), el('div', { className: 'actions' }, some, all, el('label', { className: 'small' }, Object.assign(el('input', { type: 'checkbox', checked: byDeadline, onchange: e => { byDeadline = e.target.checked; redraw(); } }), {}), ' Xếp theo hạn đăng')), pills, topicBtns, mix, stats,
    list.length ? el('div', { className: 'panel scroll' }, el('table', {}, el('thead', {}, el('tr', {}, el('th', {}, head), ...['Ý tưởng', 'Chủ đề', 'Dạng · Loại', 'Hạn đăng (từ, đến)', 'Kiểm nguồn', 'Trạng thái', 'Video', 'Ghi chú', ''].map(h => el('th', { textContent: h })))), el('tbody', {}, ...rows)))
      : el('div', { className: 'panel empty', textContent: 'Chưa có ý tưởng nào ở mục này.' }),];
}
function channels() {
  const rows = data.channels.map(r => el('tr', {}, el('td', {}, field(r, 'channels', 'Tên', 'Tên')),
    el('td', {}, select(NAMES.concat('Khác'), r['Nền tảng'] || 'Khác', v => { r['Nền tảng'] = v; send('channels', 'set', r.ID, { 'Nền tảng': v }); })),
    el('td', {}, field(r, 'channels', 'Link', 'Dán link'), r['Link'] ? el('a', { href: r['Link'], target: '_blank', rel: 'noopener noreferrer', textContent: 'Mở' }) : null),
    el('td', {}, field(r, 'channels', 'Vì sao hút', 'Vì sao hút')),
    el('td', {}, el('button', { type: 'button', textContent: 'Xóa', onclick: async () => { if (confirm('Xóa "' + r['Tên'] + '"?') && await send('channels', 'del', r.ID)) await reload(); } }))));
  return [el('h3', { textContent: 'Kênh và video tham khảo' }),
    data.channels.length ? el('div', { className: 'panel scroll' }, el('table', {}, el('thead', {}, el('tr', {}, ...['Tên', 'Nền tảng', 'Link', 'Vì sao hút', ''].map(h => el('th', { textContent: h })))), el('tbody', {}, ...rows)))
      : el('div', { className: 'panel empty', textContent: 'Dán link kênh hoặc video bạn thấy hay, ghi một dòng vì sao hút.' }),
    adder('channels', [{ key: 'Tên', label: 'Tên kênh hoặc video' }, { key: 'Nền tảng', label: 'Nền tảng', options: NAMES.concat('Khác') }, { key: 'Link', label: 'Link' }])];
}
function render() {
  const box = el('div');
  redraw = () => box.replaceChildren(...ideas(), el('hr'), ...channels(), el('hr'),
    el('h3', { textContent: 'Rút ra từ số liệu của bạn' }),
    el('p', { className: 'muted', textContent: 'Chưa đủ số liệu để kết luận. Cần ít nhất 3 video có lượt xem sau 7 ngày cho mỗi dạng video; xem trang Số liệu.' }));
  reload();
  return [el('h1', { textContent: 'Nghiên cứu' }), el('p', { className: 'small muted', textContent: 'Tự lưu khi bạn sửa. Dữ liệu nằm ở NGHIEN-CUU-Y-TUONG.csv và NGHIEN-CUU-KENH.csv cạnh QUAN-LY.csv.' }), box];
}
addPage({ id: 'research', title: 'Nghiên cứu', render, count: () => data.ideas.filter(r => r['Trạng thái'] === 'Mới').length });
