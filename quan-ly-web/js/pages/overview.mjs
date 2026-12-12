import { state, addPage, el, go, handled, taken, built, due, nextPart } from '../core.mjs';
import { row } from '../rows.mjs';

const section = (title, list, empty, note) => [el('h3', { textContent: `${title}${list.length ? ` (${list.length})` : ''}` }),
  el('div', { className: 'panel' }, ...(list.length ? list.map(v => row(v, { note: note?.(v), onclick: () => go('videos', v.STT) })) : [el('div', { className: 'empty', textContent: empty })]))];

// ElevenLabs allowance panel: numbers are typed in from account_get_usage; the need is computed from scripts without a voice yet.
function budget() {
  const box = el('div', { className: 'panel', style: 'padding:14px' }, el('span', { className: 'muted', textContent: 'Đang đọc hạn mức giọng…' }));
  const draw = b => {
    const enough = b.left >= b.need * 1.1;
    const num = (key, label) => { const i = el('input', { type: 'number', value: b[key] || 0, style: 'width:100px' }); i.onchange = async () => { const r = await fetch('/api/voice-budget', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...b, [key]: i.value }) }); draw(await r.json()); }; return el('label', { className: 'small', textContent: label + ' ' }, i); };
    box.replaceChildren(
      el('div', { className: 'actions' }, num('used', 'Đã dùng'), num('limit', 'Hạn mức'), el('span', { className: 'small muted', textContent: b.reset ? 'reset ' + b.reset : '' })),
      el('div', { textContent: `Còn ${b.left.toLocaleString('vi')} credit. ${b.waiting.length} video chờ giọng cần khoảng ${b.need.toLocaleString('vi')}` + (b.waiting.length ? (enough ? ': đủ.' : ': KHÔNG ĐỦ.') : '.'), style: enough || !b.waiting.length ? '' : 'color:#c33;font-weight:700' }),
      el('div', { className: 'small muted', textContent: 'Số liệu lấy từ account_get_usage (nhờ Claude cập nhật); ước tính = ký tự bản gắn thẻ / 2 (đang khuyến mãi 50%).' }));
  };
  fetch('/api/voice-budget').then(r => r.json()).then(draw);
  return box;
}
function render() {
  const bySTT = (a, b) => Number(a.STT) - Number(b.STT);
  const ready = state.videos.filter(v => built(v) && !handled(v)).sort((a, b) => nextPart(b) - nextPart(a) || taken(b) - taken(a) || bySTT(b, a));
  return [el('h1', { textContent: 'Việc hôm nay' }), el('h3', { textContent: 'Hạn mức giọng ElevenLabs' }), budget(),
    ...section('Nên đăng tiếp', ready.slice(0, 5), 'Không còn video nào chờ đăng.', v => nextPart(v) ? '' : taken(v) ? 'Đăng chưa đủ nền tảng' : ''),
    ...section('Đang chờ giọng đọc hoặc chờ dựng', state.videos.filter(v => !built(v)).sort(bySTT), 'Không có video nào đang dở.'),
    ...section('Đến hạn nhập số liệu', state.videos.filter(v => due(v).length).sort(bySTT), 'Chưa có bài nào đến hạn.', v => 'Thiếu số: ' + due(v).join(', '))];
}
addPage({ id: 'overview', title: 'Tổng quan', render });
