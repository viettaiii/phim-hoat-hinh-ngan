// Tab "Sản phẩm liên kết" of the video panel: suggestions from Topic Research (read-only here) and the three fields the CEO fills in.
import { el, toast, copy } from './core.mjs';
import { AFF_STATUS, checkField, keywordsOf, checkComment, commentText } from './affiliate.mjs';

let rows = null, failed = '';
async function loadRows(draw) {
  try { rows = (await (await fetch('/api/san-pham', { cache: 'no-store' })).json()).rows || []; failed = ''; }
  catch { rows = []; failed = 'Không đọc được dữ liệu (server cần chạy lại sau khi cập nhật?).'; }
  draw();
}
async function post(stt, changes) {
  const r = await fetch('/api/san-pham', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ stt, changes }) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || 'Không lưu được');
  const i = rows.findIndex(x => x['Số video'] === stt); i < 0 ? rows.push(j.row) : (rows[i] = j.row); return j.row;
}

export function sanPham(video, draw) {
  if (rows === null) { loadRows(draw); return [el('p', { className: 'muted small', textContent: 'Đang tải…' })]; }
  const stt = String(video.STT), row = rows.find(r => r['Số video'] === stt);
  const note = el('div', { className: 'small muted', textContent: 'Link đặt trong bình luận ghim Facebook, không đặt trong video. Gợi ý do Topic Research ghi; bạn tự kiểm sản phẩm trên Shopee.' });
  if (failed) return [note, el('p', { className: 'small', textContent: failed })];
  if (!row) return [note, el('div', { className: 'empty', textContent: 'Chưa có gợi ý cho video này.' }),
    el('button', { type: 'button', textContent: 'Tạo dòng trống để tự nhập', onclick: async () => { try { await post(stt, { 'Trạng thái': 'chưa có' }); draw(); } catch (e) { toast(e.message); } } })];
  const kw = keywordsOf(row['Từ khóa Shopee']), line = commentText(row), problems = checkComment(row['Dòng bình luận mẫu']);
  const shopee = k => 'https://shopee.vn/search?keyword=' + encodeURIComponent(k);
  const input = (col, label, type = 'text') => {
    const i = el('input', { type, value: row[col] || '', placeholder: col === 'Link tiếp thị' ? 'Dán link tiếp thị Shopee (https://…)' : '', maxLength: col === 'Link tiếp thị' ? 500 : 200 }); i.setAttribute('aria-label', label);
    const err = el('div', { className: 'small bad', textContent: '' });
    i.onchange = async () => {
      const c = checkField(col, i.value); if (!c.ok) { err.textContent = c.error; return; }
      err.textContent = '';
      try { await post(stt, { [col]: c.value }); toast('Đã lưu'); draw(); } catch (e) { err.textContent = e.message; }
    };
    return el('div', { className: 'field' }, el('div', { className: 'line' }, label), i, err);
  };
  const status = el('select', { 'aria-label': 'Trạng thái' }, ...AFF_STATUS.map(s => el('option', { value: s, textContent: s })));
  status.value = AFF_STATUS.includes(row['Trạng thái']) ? row['Trạng thái'] : 'chưa có';
  status.onchange = async () => { try { await post(stt, { 'Trạng thái': status.value }); toast('Đã lưu'); draw(); } catch (e) { toast(e.message); } };
  return [note,
    el('div', { className: 'field' }, el('div', { className: 'line' }, 'Loại sản phẩm hợp'), el('div', { textContent: row['Loại sản phẩm hợp'] || '(chưa ghi)' })),
    el('div', { className: 'field' }, el('div', { className: 'line' }, 'Từ khóa Shopee', el('button', { type: 'button', textContent: 'Chép tất cả', onclick: () => copy(kw.join('; ')) })),
      kw.length ? el('div', { className: 'kws' }, ...kw.map(k => el('span', { className: 'kw' }, el('a', { href: shopee(k), target: '_blank', rel: 'noopener noreferrer', textContent: k }), el('button', { type: 'button', textContent: 'Chép', onclick: () => copy(k) })))) : el('div', { className: 'muted', textContent: '(chưa có)' })),
    el('div', { className: 'field' }, el('div', { className: 'line' }, 'Dòng bình luận mẫu', row['Dòng bình luận mẫu'] ? el('button', { type: 'button', textContent: 'Chép dòng bình luận', onclick: () => copy(line) }) : null),
      el('pre', { textContent: line || '(chưa có)' }),
      ...problems.map(p => el('div', { className: 'small bad', textContent: '⚠ ' + p + ' (dòng này cần sửa trong SAN-PHAM-LIEN-KET.csv)' })),
      row['Link tiếp thị'] ? null : el('div', { className: 'small muted', textContent: '{link} sẽ tự thay bằng link tiếp thị khi bạn dán link bên dưới.' })),
    input('Link tiếp thị', 'Link tiếp thị (bạn dán)', 'url'), input('Sản phẩm đã chọn', 'Sản phẩm đã chọn (bạn nhập)'),
    el('div', { className: 'field' }, el('div', { className: 'line' }, 'Trạng thái'), status),
    row['Ghi chú'] ? el('p', { className: 'small muted', textContent: 'Ghi chú: ' + row['Ghi chú'] }) : null];
}
