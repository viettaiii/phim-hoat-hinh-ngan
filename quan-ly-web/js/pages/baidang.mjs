// Standalone Facebook posts about the channel (not made from a video). Data: BAI-DANG-FB.csv.
import { state, addPage, el, toast, copy, media, dateKey, today } from '../core.mjs';
import { findBait } from '../bait.mjs';

const TYPES = ['Giới thiệu kênh', 'Hỏi ý kiến', 'Đố vui', 'Hậu trường', 'Tổng kết', 'Khác'];
const STATUS = ['Nháp', 'Đã hẹn', 'Đã đăng'];
const PLATFORMS = ['Facebook', 'TikTok', 'YouTube', 'Instagram'];
let posts = [], filter = 'Nháp', redraw = () => {};

async function send(op, id, changes) {
  const r = await fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet: 'posts', op, id, changes }) });
  if (!r.ok) { toast('Không lưu được: ' + (await r.json()).error); return false; }
  toast('Đã lưu'); return true;
}
async function reload() { const r = await fetch('/api/research'); posts = (await r.json()).posts || []; redraw(); }
const select = (options, value, onchange) => {
  const s = el('select', {}, ...options.map(o => el('option', { value: o, textContent: o, selected: o === value })));
  s.onchange = () => onchange(s.value); return s;
};
const input = (row, key, placeholder, width) => {
  const i = el('input', { value: row[key] || '', placeholder, style: width ? `width:${width}` : '' });
  i.onchange = () => { row[key] = i.value; send('set', row.ID, { [key]: i.value }); };
  return i;
};
// A scheduled date that has passed counts as posted once the day comes, like the video pages.
const shown = r => r['Trạng thái'] === 'Đã hẹn' && dateKey(r['Ngày đăng']) && dateKey(r['Ngày đăng']) <= dateKey(today()) ? 'Đã đăng' : r['Trạng thái'];
function card(r) {
  const body = el('textarea', { value: r['Nội dung'] || '', rows: 9, 'aria-label': 'Nội dung bài đăng', style: 'width:100%;font:inherit;line-height:1.5' });
  body.onchange = () => { r['Nội dung'] = body.value; send('set', r.ID, { 'Nội dung': body.value }); };
  const warn = el('p', { className: 'small warn', style: 'margin:6px 0 0' });
  const check = () => {
    const found = shown(r) === 'Đã đăng' ? [] : findBait(body.value);
    warn.hidden = !found.length;
    warn.textContent = '⚠ Câu xin tương tác, Facebook có thể hạn chế bài: ' + found.map(t => `“${t}”`).join(', ') + '. Nên đổi thành một câu hỏi thật về trải nghiệm hoặc lý do của người đọc.';
  };
  body.oninput = check;
  check();
  const side = el('div', { className: 'actions' },
    select(TYPES, r['Loại'] || 'Khác', v => { r['Loại'] = v; send('set', r.ID, { 'Loại': v }); }),
    select(STATUS, r['Trạng thái'] || 'Nháp', async v => { r['Trạng thái'] = v; if (v === 'Đã đăng' && !r['Ngày đăng']) r['Ngày đăng'] = today(); if (await send('set', r.ID, { 'Trạng thái': v, 'Ngày đăng': r['Ngày đăng'] })) redraw(); }),
    select(PLATFORMS, r['Nền tảng'] || 'Facebook', v => { r['Nền tảng'] = v; send('set', r.ID, { 'Nền tảng': v }); }),
    input(r, 'Ngày đăng', 'dd/mm/yyyy', '110px'));
  return el('div', { className: 'panel', style: 'padding:14px;margin-bottom:14px' },
    el('div', { className: 'actions' }, el('strong', { textContent: '#' + r.ID }), input(r, 'Tiêu đề', 'Tên gọi nội bộ', '320px'), shown(r) !== r['Trạng thái'] ? el('span', { className: 'chip ok', textContent: 'đến ngày đăng' }) : null),
    side,
    el('div', { style: 'display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap' },
      r['Ảnh'] ? el('div', {}, el('img', { src: media(r['Ảnh']), alt: '', style: 'width:200px;height:200px;border-radius:10px;display:block', loading: 'lazy', onerror: e => e.target.remove() }), el('a', { className: 'btn', textContent: 'Tải ảnh', href: media(r['Ảnh']) + '?download', style: 'display:inline-block;margin-top:6px' })) : null,
      el('div', { style: 'flex:1;min-width:300px' }, body, warn)),
    el('div', { className: 'actions' },
      el('button', { type: 'button', className: 'primary', textContent: 'Chép nội dung', onclick: () => copy(body.value) }),
      shown(r) === 'Đã đăng'
        ? el('button', { type: 'button', className: 'chip ok', textContent: '✓ Đã đăng ' + (r['Ngày đăng'] || '') + ' · bấm để bỏ', onclick: async () => { Object.assign(r, { 'Trạng thái': 'Nháp', 'Ngày đăng': '' }); if (await send('set', r.ID, { 'Trạng thái': 'Nháp', 'Ngày đăng': '' })) redraw(); } })
        : el('button', { type: 'button', className: 'primary', textContent: 'Đánh dấu đã đăng hôm nay', onclick: async () => { Object.assign(r, { 'Trạng thái': 'Đã đăng', 'Ngày đăng': today() }); if (await send('set', r.ID, { 'Trạng thái': 'Đã đăng', 'Ngày đăng': today() })) redraw(); } }),
      input(r, 'Ảnh', 'Ảnh kèm (đường dẫn trong thư mục dự án)', '300px'),
      input(r, 'Ghi chú', 'Ghi chú', '260px'),
      el('button', { type: 'button', textContent: 'Xóa', onclick: async () => { if (confirm('Xóa bài #' + r.ID + '?') && await send('del', r.ID)) await reload(); } })));
}
function view() {
  const count = s => posts.filter(r => (r['Trạng thái'] || 'Nháp') === s).length;
  const pills = el('div', { className: 'pills' }, ...['', ...STATUS].map(s => el('button', { type: 'button', className: 'pill' + (s === filter ? ' on' : ''),
    textContent: (s || 'Tất cả') + ' · ' + (s ? count(s) : posts.length), onclick: () => { filter = s; redraw(); } })));
  const list = posts.filter(r => !filter || (r['Trạng thái'] || 'Nháp') === filter);
  const add = el('button', { type: 'button', className: 'primary', textContent: 'Thêm bài mới', onclick: async () => { if (await send('add', '', { 'Loại': 'Khác', 'Tiêu đề': 'Bài mới', 'Trạng thái': 'Nháp' })) await reload(); } });
  return [el('div', { className: 'actions' }, add), pills, ...(list.length ? list.map(card) : [el('div', { className: 'panel empty', textContent: 'Chưa có bài nào ở mục này.' })])];
}
function render() {
  const box = el('div');
  redraw = () => box.replaceChildren(...view());
  reload();
  return [el('h1', { textContent: 'Bài đăng Facebook' }),
    el('p', { className: 'small muted', textContent: 'Bài đăng riêng về kênh, không làm từ video. Nên đăng 2–3 bài mỗi tuần, xen giữa các ngày có video, và trả lời bình luận trong vài giờ đầu. Dữ liệu ở BAI-DANG-FB.csv.' }), box];
}
addPage({ id: 'baidang', title: 'Bài đăng Facebook', render, count: () => posts.filter(r => (r['Trạng thái'] || 'Nháp') === 'Nháp').length });
