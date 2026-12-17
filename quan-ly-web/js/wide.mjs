// Tools for a landscape (16:9) video, shown in its detail panel: length against the 8:30 ad mark, minute goal, YouTube chapters.
import { el, clock, save, copy, toast } from './core.mjs';
import { WIDE_GOAL } from './config.mjs';

const MIN = 5 * 60, MAX = 10 * 60, MIDROLL = 8 * 60, WPS = 3.8;   // VieNeu reads about 3.8 words per second
const words = v => (v._script || '').split(/\s+/).filter(Boolean).length;
const guess = v => Math.round(words(v) / WPS);
const length = v => v._giay || guess(v);
const STAGES = ['Ý tưởng', 'Kịch bản', 'Giọng đọc', 'Đã dựng', 'Đã đăng'];
const stageOf = v => taken(v) ? 4 : v._video ? 3 : v._voice ? 2 : v._script ? 1 : 0;

// "0:00 Mở đầu" per line -> [{at, name}] or an error text
export function chapters(text) {
  const list = [];
  for (const line of (text || '').split('\n').map(l => l.trim()).filter(Boolean)) {
    const m = /^(?:(\d+):)?(\d{1,2}):(\d{2})\s+(.+)$/.exec(line);
    if (!m) return { error: `Dòng "${line.slice(0, 30)}" cần dạng "0:00 Tên chương"` };
    list.push({ at: Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + Number(m[3]), name: m[4] });
  }
  return { list };
}
function checkChapters(text, total) {
  const { list, error } = chapters(text);
  if (error) return error;
  if (!list.length) return '';
  if (list[0].at !== 0) return 'Chương đầu phải bắt đầu ở 0:00 (YouTube yêu cầu).';
  if (list.length < 3) return 'YouTube cần ít nhất 3 chương.';
  for (let i = 1; i < list.length; i++) {
    if (list[i].at <= list[i - 1].at) return `Chương "${list[i].name}" phải sau chương trước.`;
    if (list[i].at - list[i - 1].at < 10) return `Chương "${list[i - 1].name}" ngắn dưới 10 giây (YouTube cần ≥ 10 giây).`;
  }
  if (total && list.at(-1).at >= total) return 'Có chương bắt đầu sau khi video đã hết.';
  return '';
}
const range = v => {
  const n = length(v), est = !v._giay;
  return n >= MIDROLL ? ['ok', `${est ? '~' : ''}${clock(n)} · đủ mốc 8 phút`] : n >= MIN ? ['plan', `${est ? '~' : ''}${clock(n)} · chưa tới 8 phút`] : n ? ['bad', `${est ? '~' : ''}${clock(n)} · ngắn hơn 5 phút`] : ['', 'chưa có độ dài'];
};
const bar = v => {
  const n = length(v), pct = Math.min(100, n / MAX * 100), goal = Number(v['Mục tiêu phút']) || WIDE_GOAL;
  return el('div', { className: 'lenbar', title: `Vạch: 5 phút, 8 phút, ${goal} phút mục tiêu, 10 phút` },
    el('i', { style: `width:${pct}%` + (n > MAX ? ';background:var(--bad)' : n < MIN ? ';background:#e3a02c' : '') }),
    ...[MIN, MIDROLL].map(t => el('u', { style: `left:${t / MAX * 100}%` })));
};


// Length bar, minute goal and the chapter editor for one landscape video.
export function wideTools(v) {
  const [kind, text] = range(v);
  const chap = el('textarea', { rows: 8, placeholder: '0:00 Mở đầu\n0:15 Chương 1...\n1:20 Chương 2...', value: v['Chương'] || '', 'aria-label': 'Chương YouTube' });
  const warn = el('div', { className: 'small warn' });
  const check = () => { warn.textContent = checkChapters(chap.value, v._giay); return !warn.textContent; };
  chap.onchange = () => { if (check()) save(v, { 'Chương': chap.value.trim() }); };
  check();
  const chapText = () => chap.value.trim();
  const full = () => [v['Mô tả'], chapText(), v.Hashtag, 'Giọng đọc trong video được tạo bằng AI.'].filter(Boolean).join('\n\n');
  const goalIn = el('input', { type: 'number', min: 1, max: 30, value: Number(v['Mục tiêu phút']) || WIDE_GOAL, 'aria-label': 'Mục tiêu số phút', style: 'width:60px;display:inline;padding:2px 6px' });
  goalIn.onchange = () => save(v, { 'Mục tiêu phút': goalIn.value });
  return [
    el('p', { className: 'small muted', textContent: `Video 16:9 dài 5-10 phút cho YouTube và Facebook, ${words(v)} từ trong kịch bản.` }),
    bar(v), el('div', { className: 'small ' + (kind === 'bad' ? 'warn' : kind === 'ok' ? 'good' : 'muted'), textContent: text }),
    el('div', { className: 'small muted' }, 'Mục tiêu ', goalIn, ' phút'),
    el('h3', { textContent: 'Chương (dán vào mô tả YouTube)' }), chap, warn,
    el('div', { className: 'small muted', textContent: v._giay ? `Video dài ${clock(v._giay)}. Chương đầu phải ở 0:00, ít nhất 3 chương, mỗi chương ≥ 10 giây.` : 'Chưa có video: mốc chương nhập sau khi dựng xong.' }),
    el('div', { className: 'actions' }, el('button', { type: 'button', textContent: 'Chép tiêu đề', onclick: () => copy(v['Tiêu đề'] || v.Video) }),
      el('button', { type: 'button', textContent: 'Chép mô tả + chương + hashtag', onclick: () => check() ? copy(full()) : toast('Sửa mốc chương trước khi chép') }),
      el('button', { type: 'button', textContent: 'Chép chương', onclick: () => copy(chapText()) })),
    el('div', { className: 'small muted', style: 'margin-top:6px', textContent: 'Nhớ bật nhãn nội dung do AI tạo khi đăng YouTube và Facebook.' })];
}
