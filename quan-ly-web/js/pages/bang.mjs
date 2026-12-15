// Progress board for every video, vertical 9:16 and landscape 16:9 side by side. The stage is derived from files and posting marks.
import { state, addPage, el, go, media, clock, isWide, built, handled, taken, marked, planned, platformsOf, shortDate } from '../core.mjs';

const COLS = [
  ['Chờ giọng đọc', v => !built(v) && !v._voice && !v._silent],
  ['Chờ dựng', v => !built(v) && (v._voice || v._silent)],
  ['Sẵn sàng đăng', v => built(v) && !handled(v)],
  ['Đã đăng đủ', v => built(v) && handled(v)],
];
const LIMIT = { v: { max: 240, mark: 180, ok: n => n <= 180, rule: 'Short: tối đa 3:00, đăng TikTok, Facebook, YouTube' }, h: { max: 600, mark: 510, ok: n => n >= 510, rule: 'Ngang: trên 8:30, đăng Facebook, YouTube' } };
let filter = 'all';

function card(v) {
  const k = isWide(v) ? 'h' : 'v', L = LIMIT[k], n = v._giay || 0;
  const chips = platformsOf(v).map(p => {
    const d = v['Ngày đăng ' + p.name] || '', cls = planned(v, p.name) ? 'plan' : marked(v, p.name) ? 'ok' : '';
    return el('span', { className: 'chip ' + cls, title: p.name, textContent: planned(v, p.name) ? `${p.short} ${shortDate(d)}` : p.short });
  });
  return el('button', { type: 'button', className: 'bcard', onclick: () => go(isWide(v) ? 'ngang' : 'videos', isWide(v) ? '' : v.STT) },
    el('span', { className: 'bt' },
      v.Thumbnail ? el('img', { className: 'ori ' + k, src: media(v.Thumbnail), alt: '', loading: 'lazy' }) : el('span', { className: 'ori ' + k }),
      el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` })),
    el('span', { className: 'brow' }, el('span', { className: 'ob ' + k, textContent: k === 'v' ? '9:16' : '16:9' }), n ? el('span', { className: 'small ' + (L.ok(n) ? 'muted' : 'warn'), textContent: clock(n) }) : null),
    n ? el('span', { className: 'lenbar' }, el('i', { style: `width:${Math.min(100, n / L.max * 100)}%;background:${L.ok(n) ? 'var(--ok)' : 'var(--bad)'}` }), el('u', { style: `left:${L.mark / L.max * 100}%` })) : null,
    built(v) ? el('span', { className: 'chips' }, ...chips) : null);
}
function render() {
  const box = el('div'), seg = el('div', { className: 'pills' }), rule = el('span', { className: 'small muted' });
  const draw = () => {
    const list = state.videos.filter(v => filter === 'all' || (filter === 'h') === isWide(v)).sort((a, b) => Number(b.STT) - Number(a.STT));
    const n = (f) => state.videos.filter(v => f === 'all' || (f === 'h') === isWide(v)).length;
    seg.replaceChildren(...[['all', 'Tất cả'], ['v', 'Dọc 9:16'], ['h', 'Ngang 16:9']].map(([id, t]) =>
      el('button', { type: 'button', className: 'pill' + (filter === id ? ' on' : ''), textContent: `${t} ${n(id)}`, onclick: () => { filter = id; draw(); } })));
    rule.textContent = filter === 'all' ? 'Mỗi thẻ có huy hiệu 9:16 hoặc 16:9. Vạch trên thanh: dọc 3:00, ngang 8:30. Chấm đăng: xám chưa, vàng hẹn, xanh đã đăng.' : LIMIT[filter].rule;
    box.replaceChildren(el('div', { className: 'board4' }, ...COLS.map(([name, test], i) => {
      const all = list.filter(test), shown = i === 3 ? all.slice(0, 10) : all;
      return el('div', { className: 'bcol' }, el('div', { className: 'small muted bhead', textContent: `${name} · ${all.length}` }),
        ...shown.map(card), i === 3 && all.length > 10 ? el('div', { className: 'small muted', textContent: `+ ${all.length - 10} video cũ hơn` }) : null,
        !all.length ? el('div', { className: 'small muted', textContent: '–' }) : null);
    })));
  };
  draw();
  return [el('h1', { textContent: 'Bảng tiến độ' }), seg, el('div', { style: 'margin:8px 0 12px' }, rule), box];
}
addPage({ id: 'bang', title: 'Bảng tiến độ', render, saved: () => {} });
