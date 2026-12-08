import { state, addPage, el, toast, table } from '../core.mjs';

const mb = bytes => Math.round(bytes / 1048576) + ' MB';
async function run() {
  const items = state.cleanable;
  const size = mb(items.reduce((s, v) => s + v.bytes, 0));
  if (!confirm(`Xóa vĩnh viễn video MP4 và file render của ${items.length} video (${size})?\n\n${items.map(v => `${v.stt}. ${v.video}`).join('\n')}\n\nThông tin bài đăng, kịch bản, giọng đọc và thumbnail vẫn được giữ.`)) return;
  const r = await fetch('/api/clean', { method: 'POST' });
  if (!r.ok) return toast('Không dọn được');
  document.dispatchEvent(new Event('reload'));
  toast(`Đã dọn ${items.length} video`);
}
function render() {
  const items = state.cleanable;
  return [el('h1', { textContent: 'Dọn file' }),
    el('p', { className: 'muted', textContent: `Chỉ gồm video đã đăng đủ mọi nền tảng và đã qua ${state.cleanDays} ngày. Xóa vĩnh viễn MP4 và file render; giữ thông tin bài, kịch bản, giọng đọc, thumbnail.` }),
    ...(items.length ? [table(['Video', 'Số file', 'Dung lượng'], items.map(v => [`${v.stt}. ${v.video}`, String(v.count), mb(v.bytes)])),
      el('div', { className: 'actions' }, el('button', { type: 'button', className: 'primary', textContent: `Dọn ${items.length} video`, onclick: run }))]
      : [el('div', { className: 'panel empty', textContent: 'Chưa có video nào đủ điều kiện để dọn.' })])];
}
addPage({ id: 'cleanup', title: 'Dọn file', render, count: () => state.cleanable.length });
