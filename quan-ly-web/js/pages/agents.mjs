// Page "Luồng agent": draws how the agents hand work to each other. Static, no data file.
import { addPage, el } from '../core.mjs';

const STEPS = [
  { who: 'Bạn', title: 'Ra lệnh "tìm đề tài"', kind: 'you', text: 'Nhắn ở phiên Agent QL hoặc thẳng ở phiên Agent research đề tài.' },
  { who: 'Agent research đề tài', title: 'Tìm và kiểm nguồn', kind: 'agent', text: 'Dùng skill tim-de-tai-video. Chỉ tìm, kiểm nguồn, đề xuất 5-8 đề tài. Không viết kịch bản, không dựng.' },
  { who: 'Bạn', title: 'Chọn 2-3 đề tài', kind: 'gate', text: 'Cổng duyệt 1. Chưa chọn thì chưa có video nào được làm.' },
  { who: 'Agent QL', title: 'Ghi sổ và gói brief', kind: 'ql', text: 'Ghi đề tài vào NGHIEN-CUU-Y-TUONG.csv. Gói brief mỗi đề tài: nguồn, góc kể, ngôi "bạn", độ dài.' },
  { who: 'Agent tạo video', title: 'Kịch bản, giọng, dựng, gói đăng bài', kind: 'agent', text: 'Làm tuần tự từng video. Xong cái nào báo cái đó rồi mới nhận brief tiếp.' },
  { who: 'Bạn', title: 'Duyệt kịch bản và video', kind: 'gate', text: 'Cổng duyệt 2. Duyệt kịch bản trước khi tạo giọng để khỏi tạo lại, hao hạn mức.' },
  { who: 'Agent QL', title: 'Cập nhật bảng theo dõi', kind: 'ql', text: 'Ghi QUAN-LY.csv và BAI-DANG-FB.csv. Việc đăng bài hiện ở trang "Việc cần làm".' },
];

const AGENTS = [
  ['Agent QL các agent', 'Đầu mối điều phối. Nhận lệnh, chuyển việc, gói brief, cập nhật bảng theo dõi.'],
  ['Agent research đề tài', 'Chỉ tìm và đề xuất đề tài. Không viết, không dựng.'],
  ['Agent tạo video', 'Viết kịch bản, tạo giọng, dựng MP4, gói bài đăng. Chạy tuần tự.'],
  ['Agent Research cải thiện tool', 'Đứng ngoài luồng. Chỉ nâng cấp công cụ cho các agent kia.'],
];

const node = (s, i) => el('li', { className: 'flowStep ' + s.kind },
  el('span', { className: 'flowNum', textContent: String(i + 1) }),
  el('div', {}, el('div', { className: 'small muted', textContent: s.who }), el('b', { textContent: s.title }), el('p', { className: 'small', textContent: s.text })));

function render() {
  return [
    el('h2', { textContent: 'Luồng agent' }),
    el('p', { className: 'muted', textContent: 'Mọi việc đi qua Agent QL. Có hai cổng duyệt do bạn quyết. Agent tạo video chạy tuần tự.' }),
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
