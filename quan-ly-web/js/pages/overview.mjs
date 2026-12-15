import { state, addPage, el, go, handled, taken, built, due, nextPart, planned } from '../core.mjs';
import { NAMES } from '../config.mjs';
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
      el('div', { textContent: `Còn ${b.left.toLocaleString('vi')} credit. ${b.waiting.length} video chờ giọng cần khoảng ${b.need.toLocaleString('vi')}` + (b.waiting.length ? (enough ? ': đủ.' : ': KHÔNG ĐỦ.') : '.'), className: enough || !b.waiting.length ? '' : 'bad-text' }),
      el('div', { className: 'small muted', textContent: 'Số liệu lấy từ account_get_usage (nhờ Claude cập nhật); ước tính = ký tự bản gắn thẻ / 2 (đang khuyến mãi 50%).' }));
  };
  fetch('/api/voice-budget').then(r => r.json()).then(draw);
  return box;
}
let pickedCard = '';
function render() {
  const bySTT = (a, b) => Number(a.STT) - Number(b.STT);
  const all = state.videos;
  const ready = all.filter(v => built(v) && !handled(v)).sort((a, b) => nextPart(b) - nextPart(a) || taken(b) - taken(a) || bySTT(b, a));
  const making = all.filter(v => !built(v)).sort(bySTT);
  const numbers = all.filter(v => due(v).length).sort(bySTT);
  const hen = all.filter(v => NAMES.some(n => planned(v, n))).sort(bySTT);
  // [id, label, hint, kind of colour, videos, note per video, empty text]
  const CARDS = [
    ['ready', 'Cần đăng', 'có video, còn nền tảng chưa đăng', ready.length ? 'wait' : '', ready, v => nextPart(v) ? '' : taken(v) ? 'Đăng chưa đủ nền tảng' : '', 'Không còn video nào chờ đăng.'],
    ['making', 'Đang làm dở', 'chờ giọng đọc hoặc chờ dựng', '', making, null, 'Không có video nào đang dở.'],
    ['numbers', 'Cần nhập số', 'đã đăng đủ 7 ngày, chưa có lượt xem', numbers.length ? 'bad' : '', numbers, v => 'Thiếu số: ' + due(v).join(', '), 'Chưa có bài nào đến hạn.'],
    ['planned', 'Đã hẹn đăng', 'sẽ tự thành đã đăng khi đến ngày', '', hen, v => NAMES.filter(n => planned(v, n)).map(n => `${n} ${v['Ngày đăng ' + n]}`).join(', '), 'Chưa hẹn bài nào.'],
  ];
  if (!CARDS.some(c => c[0] === pickedCard)) pickedCard = (CARDS.find(c => c[4].length) || CARDS[0])[0];
  const box = el('div'), cards = el('div', { className: 'todo' });
  const draw = () => {
    cards.replaceChildren(...CARDS.map(([id, label, hint, kind, list]) => el('button', { type: 'button', className: `tcard ${kind}${id === pickedCard ? ' on' : ''}`, onclick: () => { pickedCard = id; draw(); } },
      el('span', { className: 'small muted', textContent: label }), el('b', { textContent: String(list.length) }), el('span', { className: 'small muted', textContent: hint }))));
    const [, label, , , list, note, empty] = CARDS.find(c => c[0] === pickedCard);
    box.replaceChildren(...section(label, list.slice(0, pickedCard === 'ready' ? 8 : 30), empty, note));
  };
  draw();
  return [el('h1', { textContent: 'Việc hôm nay' }), cards, box,
    el('details', { className: 'fold' }, el('summary', { textContent: 'Hạn mức giọng ElevenLabs (không cần nếu dùng tts-voice)' }), budget())];
}
addPage({ id: 'overview', title: 'Tổng quan', render });
