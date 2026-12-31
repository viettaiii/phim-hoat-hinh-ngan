// "Sản phẩm liên kết": pure rules shared by the server (what may be written), the page and the tests. No DOM, no node imports.
export const AFF_FILE = 'SAN-PHAM-LIEN-KET.csv';
export const AFF_COLS = ['Số video', 'Loại sản phẩm hợp', 'Từ khóa Shopee', 'Dòng bình luận mẫu', 'Link tiếp thị', 'Sản phẩm đã chọn', 'Trạng thái', 'Ghi chú'];
export const AFF_STATUS = ['chưa có', 'đã gắn', 'bỏ qua'];
// The CEO edits only these three on the web. The other columns come from Topic Research, straight into the file.
export const AFF_EDITABLE = { 'Link tiếp thị': 500, 'Sản phẩm đã chọn': 200, 'Trạng thái': 20 };
const SHOPEE_HOST = /(^|\.)(shopee\.vn|shope\.ee|shp\.ee)$/;
const BAD_CHARS = /[\u0000-\u001f\u007f<>"'`\\]/;       // control characters, HTML/script and quote characters
const FORMULA = /^[=+\-@\t\r]/;                          // a spreadsheet would run this as a formula

// Returns { ok: true, value } or { ok: false, error }. Empty is fine (it clears the field).
export function checkField(col, raw) {
  if (!Object.hasOwn(AFF_EDITABLE, col)) return { ok: false, error: 'Không được sửa cột này: ' + col };
  const value = String(raw ?? '').normalize('NFC').trim();
  if (value.length > AFF_EDITABLE[col]) return { ok: false, error: `${col} dài quá ${AFF_EDITABLE[col]} ký tự` };
  if (!value) return { ok: true, value };
  if (BAD_CHARS.test(value)) return { ok: false, error: `${col} có ký tự không cho phép` };
  if (col === 'Trạng thái') return AFF_STATUS.includes(value) ? { ok: true, value } : { ok: false, error: 'Trạng thái chỉ là: ' + AFF_STATUS.join(' | ') };
  if (col === 'Link tiếp thị') {
    let u; try { u = new URL(value); } catch { return { ok: false, error: 'Link không hợp lệ' }; }
    if (u.protocol !== 'https:' || u.username || u.password || /\s/.test(value)) return { ok: false, error: 'Link phải bắt đầu bằng https:// và không có khoảng trắng' };
    if (!SHOPEE_HOST.test(u.hostname)) return { ok: false, error: 'Chỉ nhận link Shopee (shopee.vn, shope.ee, shp.ee)' };
    return { ok: true, value };
  }
  if (FORMULA.test(value)) return { ok: false, error: `${col} không được bắt đầu bằng = + - @` };
  return { ok: true, value };
}
export function checkChanges(changes) {
  const out = {};
  for (const [col, raw] of Object.entries(changes || {})) { const r = checkField(col, raw); if (!r.ok) return r; out[col] = r.value; }
  return { ok: true, value: out };
}

export const keywordsOf = text => String(text || '').split(';').map(s => s.trim()).filter(Boolean);

// A sample comment line must say it is an affiliate link and must not push anyone to buy, share or tag.
const CTA = /(?<![\p{L}\p{N}])(mua|chia sẻ|share|tag|gắn thẻ|đặt hàng|chốt đơn|săn sale|order)(?![\p{L}\p{N}])/iu;
export function checkComment(text) {
  const t = String(text || '').normalize('NFC'), problems = [];
  if (!t.trim()) return problems;
  if (!/tiếp thị liên kết/i.test(t)) problems.push('Thiếu chữ "tiếp thị liên kết"');
  const m = CTA.exec(t); if (m) problems.push(`Có từ kêu gọi: "${m[1]}"`);
  return problems;
}
// The text to paste into the pinned comment: {link} is replaced by the real link once the CEO has pasted it.
export const commentText = row => String(row?.['Dòng bình luận mẫu'] || '').replaceAll('{link}', row?.['Link tiếp thị'] || '{link}');
