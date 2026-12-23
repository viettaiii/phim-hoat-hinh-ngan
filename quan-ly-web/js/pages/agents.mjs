// Page "Luồng agent": draws how the agents hand work to each other. Static, no data file.
import { addPage, el } from '../core.mjs';

const STEPS = [
  { who: 'Bạn', title: 'Ra lệnh "tìm đề tài"', kind: 'you', text: 'Nhắn ở phiên Agent QL hoặc thẳng ở phiên Agent research đề tài.' },
  { who: 'Agent research đề tài', title: 'Tìm và kiểm nguồn', kind: 'agent', text: 'Dùng skill tim-de-tai-video. Chỉ tìm, kiểm nguồn, đề xuất 5-8 đề tài. Không viết kịch bản, không dựng.' },
  { who: 'Bạn', title: 'Chọn 2-3 đề tài', kind: 'gate', text: 'Cổng duyệt 1. Chưa chọn thì chưa có video nào được làm.' },
  { who: 'Agent QL', title: 'Ghi sổ và gói brief', kind: 'ql', text: 'Ghi đề tài vào NGHIEN-CUU-Y-TUONG.csv. Gói brief mỗi đề tài: nguồn, góc kể, ngôi "bạn", độ dài.' },
  { who: 'Agent tạo video', title: 'Phần nhẹ: kịch bản và gói đăng bài', kind: 'agent', text: 'Chạy song song cho cả lô 2-3 đề tài. Chưa tạo giọng, chưa dựng.' },
  { who: 'Bạn', title: 'Duyệt cả lô kịch bản', kind: 'gate', text: 'Cổng duyệt 2. Duyệt trước khi tạo giọng để khỏi tạo lại, hao hạn mức.' },
  { who: 'Agent tạo video', title: 'Phần nặng: giọng và dựng', kind: 'agent', text: 'Chạy lần lượt từng video vì dựng tốn ổ đĩa (4-5 GB mỗi video). Xong cái nào báo cái đó.' },
  { who: 'Bạn', title: 'Duyệt video thành phẩm', kind: 'gate', text: 'Cổng duyệt 3. Xem video rồi mới cho đăng.' },
  { who: 'Agent QL', title: 'Cập nhật bảng theo dõi', kind: 'ql', text: 'Ghi QUAN-LY.csv và BAI-DANG-FB.csv. Việc đăng bài hiện ở trang "Việc cần làm".' },
];

const AGENTS = [
  ['Agent QL các agent', 'Đầu mối điều phối. Nhận lệnh, chuyển việc, gói brief, cập nhật bảng theo dõi.'],
  ['Agent research đề tài', 'Chỉ tìm và đề xuất đề tài. Không viết, không dựng.'],
  ['Agent tạo video', 'Viết kịch bản và gói bài đăng song song; tạo giọng và dựng MP4 lần lượt.'],
  ['Agent Research cải thiện tool', 'Đứng ngoài luồng. Chỉ nâng cấp công cụ cho các agent kia.'],
];


// Swimlane diagram: one lane per agent, one column per step, elbow arrows between steps.
const LANES = ['Bạn', 'Agent research đề tài', 'Agent QL', 'Agent tạo video', 'Agent Research cải thiện tool'];
const BOX = [ // [lane, column, lines, kind, step index in STEPS]
  [0, 0, ['Ra lệnh', '"tìm đề tài"'], 'you'],
  [1, 1, ['Tìm và kiểm', 'nguồn, đề xuất', '5-8 đề tài'], 'agent'],
  [0, 2, ['Chọn 2-3', 'đề tài'], 'gate'],
  [2, 3, ['Ghi sổ,', 'gói brief'], 'ql'],
  [3, 4, ['Kịch bản + gói', 'đăng bài', '(song song)'], 'agent'],
  [0, 5, ['Duyệt cả lô', 'kịch bản'], 'gate'],
  [3, 6, ['Giọng + dựng', '(lần lượt)'], 'agent'],
  [0, 7, ['Duyệt video', 'thành phẩm'], 'gate'],
  [2, 8, ['Cập nhật', 'bảng theo dõi'], 'ql'],
];
const GATE_NO = { 2: 1, 5: 2, 7: 3 };
const X0 = 104, CW = 98, LH = 92, BW = 90, BH = 60, W = X0 + CW * BOX.length + 10, H = LH * LANES.length;
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs = {}, ...kids) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); n.append(...kids); return n; };
const cx = b => X0 + b[1] * CW + CW / 2, cy = b => b[0] * LH + LH / 2;

function diagram() {
  const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'flowSvg', role: 'img', 'aria-label': 'Sơ đồ luồng agent' });
  svg.append(sv('defs', {}, sv('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, sv('path', { d: 'M0 0L10 5L0 10z', class: 'arrowHead' }))));
  LANES.forEach((name, i) => {
    svg.append(sv('rect', { x: 0, y: i * LH, width: W, height: LH, class: 'lane' + (i === 4 ? ' off' : '') + (i % 2 ? ' alt' : '') }));
    const t = sv('text', { x: 10, y: i * LH + LH / 2, class: 'laneName' });
    name.split(' ').reduce((rows, w) => { const last = rows[rows.length - 1]; (last && (last + ' ' + w).length <= 13) ? rows[rows.length - 1] = last + ' ' + w : rows.push(w); return rows; }, [])
      .forEach((row, k, all) => t.append(sv('tspan', { x: 10, dy: k === 0 ? `${-(all.length - 1) * 0.6}em` : '1.2em' }, row)));
    svg.append(t);
  });
  for (let i = 0; i < BOX.length - 1; i++) {
    const a = BOX[i], b = BOX[i + 1], x1 = cx(a) + BW / 2, x2 = cx(b) - BW / 2, mid = (x1 + x2) / 2;
    svg.append(sv('path', { d: `M${x1} ${cy(a)} H${mid} V${cy(b)} H${x2 - 1}`, class: 'arrow', 'marker-end': 'url(#arr)' }));
  }
  BOX.forEach((b, i) => {
    const g = sv('g', { class: 'node ' + b[3] }), x = cx(b) - BW / 2, y = cy(b) - BH / 2;
    g.append(sv('rect', { x, y, width: BW, height: BH, rx: 9 }));
    const t = sv('text', { x: cx(b), y: cy(b), class: 'nodeText' });
    b[2].forEach((row, k) => t.append(sv('tspan', { x: cx(b), dy: k === 0 ? `${-(b[2].length - 1) * 0.6 + 0.35}em` : '1.2em' }, row)));
    g.append(t);
    if (GATE_NO[i]) g.append(sv('text', { x: x + BW - 4, y: y - 4, class: 'gateNo', 'text-anchor': 'end' }, 'Cổng ' + GATE_NO[i]));
    svg.append(g);
  });
  svg.append(sv('text', { x: X0 + 10, y: 4 * LH + LH / 2, class: 'offNote' }, 'Đứng ngoài luồng: chỉ nâng cấp công cụ cho các agent ở trên'));
  return el('div', { className: 'flowScroll' }, svg);
}

const node = (s, i) => el('li', { className: 'flowStep ' + s.kind },
  el('span', { className: 'flowNum', textContent: String(i + 1) }),
  el('div', {}, el('div', { className: 'small muted', textContent: s.who }), el('b', { textContent: s.title }), el('p', { className: 'small', textContent: s.text })));

function render() {
  return [
    el('h2', { textContent: 'Luồng agent' }),
    el('p', { className: 'muted', textContent: 'Mọi việc đi qua Agent QL. Có ba cổng duyệt do bạn quyết. Kịch bản chạy song song, giọng và dựng chạy lần lượt.' }),
    el('div', { className: 'panel', style: 'padding:10px;margin-bottom:14px' }, diagram(),
      el('div', { className: 'flowLegend small muted', style: 'padding:6px 8px 0' },
        el('span', { className: 'dot you' }), 'Bạn  ', el('span', { className: 'dot gate' }), 'Cổng duyệt  ', el('span', { className: 'dot agent' }), 'Agent làm việc  ', el('span', { className: 'dot ql' }), 'Agent QL')),
    el('h3', { textContent: 'Mô tả từng bước' }),
    el('div', { className: 'panel', style: 'padding:14px 18px;margin-bottom:14px' },
      el('ol', { className: 'flow' }, ...STEPS.map(node)),
      el('div', { className: 'flowLegend small muted' },
        el('span', { className: 'dot you' }), 'Bạn  ', el('span', { className: 'dot gate' }), 'Cổng duyệt  ',
        el('span', { className: 'dot agent' }), 'Agent làm việc  ', el('span', { className: 'dot ql' }), 'Agent QL')),
    el('h3', { textContent: 'Vai trò từng agent' }),
    el('div', { className: 'panel', style: 'padding:6px 18px' },
      ...AGENTS.map(([n, d]) => el('p', { style: 'margin:10px 0' }, el('b', { textContent: n + ': ' }), d))),
  ];
}
addPage({ id: 'agents', title: 'Luồng agent', render });
