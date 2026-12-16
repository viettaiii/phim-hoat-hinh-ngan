// Landscape (16:9) videos, 5-10 minutes, for YouTube and Facebook. Independent of shorts: own topics, scripts and numbers.
// A video moves through: idea -> script -> voice -> built -> posted. The stage is derived from the files, not typed in.
import { state, addPage, el, media, clock, go, copy, toast, save, mark, marked, planned, live, taken, today, kindOf, num, show, shortDate } from '../core.mjs';
import { PLATFORMS, WIDE_KIND, WIDE_GOAL, WIDE_PLATFORMS } from '../config.mjs';

const MIN = 5 * 60, MAX = 10 * 60, MIDROLL = 8 * 60, WPS = 3.8;   // VieNeu reads about 3.8 words per second
const isWide = v => kindOf(v) === WIDE_KIND;
const words = v => (v._script || '').split(/\s+/).filter(Boolean).length;
const guess = v => Math.round(words(v) / WPS);
const length = v => v._giay || guess(v);
const STAGES = ['Ý tưởng', 'Kịch bản', 'Giọng đọc', 'Đã dựng', 'Đã đăng'];
const stageOf = v => taken(v) ? 4 : v._video ? 3 : v._voice ? 2 : v._script ? 1 : 0;
let selected = '', ideas = [], redraw = () => {};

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

function card(v) {
  const [kind, text] = range(v);
  return el('button', { type: 'button', className: 'wcard' + (v.STT === selected ? ' sel' : ''), onclick: () => { selected = v.STT; redraw(); } },
    el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }), bar(v), el('span', { className: 'small ' + (kind === 'bad' ? 'warn' : 'muted'), textContent: text }));
}
function board(videos) {
  const cols = STAGES.map(() => []);
  for (const v of videos) cols[stageOf(v)].push(v);
  const open = ideas.filter(i => (i['Trạng thái'] || '') !== 'Đã làm');
  return el('div', { className: 'board' }, ...STAGES.map((name, i) => {
    const items = i === 0 ? open.map(x => el('div', { className: 'wcard idea', title: x['Ghi chú'] || '' }, el('span', { className: 'title', textContent: x['Ý tưởng'] }), el('span', { className: 'small muted', textContent: 'Chưa có thư mục' }))) : cols[i].map(card);
    const extra = i === 0 ? cols[0].map(card) : [];
    return el('div', { className: 'bcol' }, el('div', { className: 'small muted bhead', textContent: `${name} · ${items.length + extra.length}` }), ...extra, ...items,
      !items.length && !extra.length ? el('div', { className: 'small muted', textContent: '–' }) : null);
  }));
}

function detail(v) {
  const total = length(v), [kind, text] = range(v);
  const chap = el('textarea', { rows: 8, placeholder: '0:00 Mở đầu\n0:15 Chương 1...\n1:20 Chương 2...', value: v['Chương'] || '' });
  const warn = el('div', { className: 'small warn' });
  const check = () => { warn.textContent = checkChapters(chap.value, v._giay); return !warn.textContent; };
  chap.onchange = () => { if (check()) save(v, { 'Chương': chap.value.trim() }); };
  check();
  const chapText = () => chap.value.trim();
  const full = () => [v['Mô tả'], chapText(), v.Hashtag, 'Giọng đọc trong video được tạo bằng AI.'].filter(Boolean).join('\n\n');
  const num_ = (label, key, ph) => { const i = el('input', { value: v[key] || '', placeholder: ph }); i.onchange = () => save(v, { [key]: i.value.trim() }); return el('label', { className: 'small muted' }, label, i); };
  const platform = p => {
    const on = marked(v, p.name), date = v['Ngày đăng ' + p.name] || '';
    return el('button', { type: 'button', className: 'chip ' + (planned(v, p.name) ? 'plan' : on ? 'ok' : ''), style: 'padding:6px 12px', textContent: planned(v, p.name) ? `${p.name} hẹn ${shortDate(date)}` : on ? `✓ ${p.name} ${date}` : `${p.name}: chưa đăng`,
      onclick: () => mark(v, p.name, on ? '' : today()) });
  };
  const wide = PLATFORMS.filter(p => WIDE_PLATFORMS.includes(p.name));
  const goalIn = el('input', { type: 'number', min: 1, max: 30, value: Number(v['Mục tiêu phút']) || WIDE_GOAL, 'aria-label': 'Mục tiêu số phút', style: 'width:60px;display:inline;padding:2px 6px' });
  goalIn.onchange = () => save(v, { 'Mục tiêu phút': goalIn.value });
  const yt = num(v['Xem YouTube']);
  return el('div', { className: 'panel pad wdetail' },
    el('div', { className: 'head' },
      v.Thumbnail ? el('img', { src: media(v.Thumbnail), alt: '', style: 'width:200px;height:112px;object-fit:cover;border-radius:8px;background:#ddd' }) : el('span', { className: 'thumb', style: 'width:200px;height:112px' }),
      el('div', {}, el('h2', { textContent: `${v.STT}. ${v.Video}` }), el('div', { className: 'small muted', textContent: `${STAGES[stageOf(v)]} · ${words(v)} từ trong kịch bản` }),
        bar(v), el('div', { className: 'small ' + (kind === 'bad' ? 'warn' : kind === 'ok' ? 'good' : 'muted'), textContent: text }),
        el('div', { className: 'small muted' }, 'Mục tiêu ', goalIn, ' phút'),
        el('div', { className: 'actions' }, v._video ? el('a', { className: 'btn', textContent: 'Tải video', href: media(v._video) + '?download' }) : null,
          el('button', { type: 'button', textContent: 'Mở chi tiết', onclick: () => go('videos', v.STT) })))),
    el('h3', { textContent: 'Chương (dán vào mô tả YouTube)' }), chap, warn,
    el('div', { className: 'small muted', textContent: v._giay ? `Video dài ${clock(v._giay)}. Chương đầu phải ở 0:00, ít nhất 3 chương, mỗi chương ≥ 10 giây.` : 'Chưa có video: mốc chương nhập sau khi dựng xong để khớp giờ thật.' }),
    el('div', { className: 'actions' }, el('button', { type: 'button', textContent: 'Chép tiêu đề', onclick: () => copy(v['Tiêu đề'] || v.Video) }),
      el('button', { type: 'button', textContent: 'Chép mô tả + chương + hashtag', onclick: () => check() ? copy(full()) : toast('Sửa mốc chương trước khi chép') }),
      el('button', { type: 'button', textContent: 'Chép chương', onclick: () => copy(chapText()) })),
    el('div', { className: 'small muted', style: 'margin-top:6px', textContent: 'Nhớ bật nhãn nội dung do AI tạo khi đăng YouTube và Facebook.' }),
    el('h3', { textContent: 'Đăng bài (chỉ YouTube và Facebook)' }), el('div', { className: 'actions' }, ...wide.map(platform)),
    ...wide.filter(p => marked(v, p.name)).map(p => linkIn(v, p)),
    ...(wide.some(p => live(v, p.name)) ? [el('h3', { textContent: 'Số liệu' }),
      el('div', { className: 'stats3' }, num_('Xem YouTube', 'Xem YouTube', '1.200'), num_('Thời gian xem TB (phút:giây)', 'Xem TB YouTube', '3:40'), num_('Giữ chân YouTube (%)', 'Giữ chân YouTube', '42'), num_('Xem Facebook', 'Xem Facebook', '800')),
      avgNote(v, yt)] : []));
}
const linkIn = (v, p) => { const i = el('input', { value: v['Link ' + p.name] || '', placeholder: `Dán link bài ${p.name}`, style: 'margin-top:6px' }); i.onchange = () => save(v, { ['Link ' + p.name]: i.value.trim() }); return i; };
// average view duration as a share of the video length, to compare with the typed retention
function avgNote(v) {
  const m = /^(\d+):(\d{2})$/.exec((v['Xem TB YouTube'] || '').trim());
  if (!m || !v._giay) return null;
  return el('div', { className: 'small muted', textContent: `Xem trung bình ${Math.round((Number(m[1]) * 60 + Number(m[2])) / v._giay * 100)}% độ dài video.` });
}

// every landscape video that is out or scheduled: where, when, link and numbers in one table
function posted(mine) {
  const out = mine.filter(taken);
  if (!out.length) return null;
  const cell = (v, p) => { const d = v['Ngày đăng ' + p], u = v['Link ' + p]; return !marked(v, p) ? el('td', { className: 'muted', textContent: 'chưa đăng' }) : el('td', {}, /^https?:\/\//.test(u || '') ? el('a', { href: u, target: '_blank', rel: 'noreferrer', textContent: `${planned(v, p) ? 'hẹn ' : ''}${d || 'chưa ghi ngày'}` }) : el('span', { textContent: `${planned(v, p) ? 'hẹn ' : '✓ '}${d || 'chưa ghi ngày'}` }), /^https?:\/\//.test(u || '') ? null : el('span', { className: 'small warn', textContent: ' · thiếu link' })); };
  const n = (v, k) => v[k] ? v[k] : '–';
  return el('div', {}, el('h3', { textContent: `Video ngang đã đăng (${out.length})` }), el('div', { className: 'panel scroll' }, el('table', {},
    el('thead', {}, el('tr', {}, ...['Video', 'YouTube', 'Facebook', 'Xem YT', 'Xem TB YT', 'Giữ chân', 'Xem FB'].map(h => el('th', { textContent: h })))),
    el('tbody', {}, ...out.map(v => el('tr', { onclick: () => { selected = v.STT; redraw(); scrollTo(0, 0); }, style: 'cursor:pointer' }, el('td', { textContent: `${v.STT}. ${v.Video}` }), cell(v, 'YouTube'), cell(v, 'Facebook'),
      el('td', { textContent: n(v, 'Xem YouTube') }), el('td', { textContent: n(v, 'Xem TB YouTube') }), el('td', { textContent: v['Giữ chân YouTube'] ? v['Giữ chân YouTube'] + '%' : '–' }), el('td', { textContent: n(v, 'Xem Facebook') })))))));
}
function view() {
  const mine = state.videos.filter(isWide).sort((a, b) => Number(b.STT) - Number(a.STT));
  const sel = mine.find(v => v.STT === selected) || mine[0];
  if (sel) selected = sel.STT;
  const total = mine.reduce((s, v) => s + (v._giay || 0), 0);
  const kpi = (l, t, sub) => el('div', { className: 'kpi' }, el('span', { className: 'small muted', textContent: l }), el('b', { textContent: t }), el('span', { className: 'small muted', textContent: sub }));
  return [el('div', { className: 'kpis' }, kpi('Video ngang', String(mine.length), `tổng ${clock(total) || '0:00'}`), kpi('Đủ mốc 8 phút', String(mine.filter(v => length(v) >= MIDROLL).length), 'điều kiện chèn quảng cáo giữa video (cần xác minh)'),
      kpi('Đã đăng', String(mine.filter(taken).length), 'YouTube hoặc Facebook'), kpi('Chờ làm', String(mine.filter(v => !v._video && !taken(v)).length), 'chưa có file video')),
    board(mine), sel ? detail(sel) : el('div', { className: 'panel pad muted', textContent: 'Chưa có video ngang nào. Hãy nhờ mình đề xuất chủ đề: video ngang dài 5-10 phút, nội dung riêng, không cắt từ video short.' }),
    posted(mine),
    (() => { const old = state.videos.filter(v => !isWide(v) && v._videoNgang);
      return old.length ? el('div', {}, el('h3', { textContent: `Bản ngang thử theo cách cũ (${old.length})` }), el('div', { className: 'panel' }, ...old.map(v => el('div', { className: 'row' },
        el('button', { type: 'button', className: 'open', onclick: () => go('videos', v.STT) }, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }), el('span', { className: 'hint small muted', textContent: `chuyển khổ từ video dọc · ${clock(v._giayNgang)}` })),
        el('a', { className: 'btn', textContent: 'Tải', href: media(v._videoNgang) + '?download' }))))) : null; })()].filter(Boolean);
}
async function loadIdeas() {
  try { const r = await (await fetch('/api/research')).json(); ideas = (r.ideas || []).filter(i => i['Dạng'] === WIDE_KIND); } catch { ideas = []; }
  redraw();
}
function render() {
  const box = el('div');
  redraw = () => box.replaceChildren(...view());
  loadIdeas(); redraw();
  return [el('h1', { textContent: 'Video ngang' }), el('p', { className: 'muted small', textContent: 'Video 16:9 dài 5-10 phút cho YouTube và Facebook. Nội dung làm riêng, không cắt từ video short. Thanh độ dài có vạch ở 5 và 8 phút.' }), box];
}
addPage({ id: 'ngang', title: 'Video ngang', count: () => state.videos.filter(isWide).length, render, saved: () => redraw() });
