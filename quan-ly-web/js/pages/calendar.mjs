// Posting calendar: one goal strip, a warning for videos near the end of their window, a month grid with coloured dots and a
// weekly total, a day panel with "Hẹn đăng ngày này", and planning bars from "Đăng từ" to "Đăng đến".
// Sources: video marks in QUAN-LY.csv, Facebook posts in BAI-DANG-FB.csv, windows and source checks in NGHIEN-CUU-Y-TUONG.csv.
import { state, el, go, dateKey, today, mark, built, handled, toast, platformsOf, namesOf, marked } from '../core.mjs';
import { collectPosts, textOf, weekCount, goalStrip, planBars, STAGE_NAME, SOURCE_TEXT, ideaByVideo } from '../logic.mjs';
import { getGoals, setGoal, GOAL_LABELS } from '../goals.mjs';
import { loadIdeas, allIdeas } from '../ideas.mjs';

let posts = [], selected = '', shownMonth = null, redraw = () => {};
const pad = n => String(n).padStart(2, '0');
const todayKey = () => dateKey(today());
const dateOfKey = k => new Date(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6, 8));
const short = k => `${k.slice(6)}/${k.slice(4, 6)}`;
const open = e => e.type === 'video' ? openVideo(e.stt) : go('baidang');
const STATUS = { ok: ['Đã đăng', 'chip ok'], done: ['✓ Đủ nền tảng', 'chip ok'], part: ['Thiếu', 'chip warnchip'], plan: ['Đã hẹn', 'chip plan'], draft: ['Nháp', 'chip'] };

const entry = e => el('button', { type: 'button', className: 'ev', onclick: () => open(e) },
  el('span', { className: 'tag ' + (e.type === 'video' ? (e.wide ? 'wide' : 'video') : 'fb'), textContent: e.type === 'video' ? (e.wide ? 'Video ngang' : 'Video') : 'Bài FB' }),
  el('span', { className: 'evt' }, el('span', { className: 'title', textContent: e.title }), el('span', { className: 'small muted', textContent: e.type === 'fb' ? e.plat : e.plat + (e.missing?.length ? ` · còn thiếu ${e.missing.join(', ')}` : '') })),
  el('span', { className: STATUS[e.status][1], textContent: STATUS[e.status][0] }));

async function loadPosts() { try { posts = (await (await fetch('/api/research')).json()).posts || []; } catch { posts = []; } redraw(); }
async function addPost(key) {
  const future = key > todayKey();
  const r = await fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet: 'posts', op: 'add', changes: { 'Loại': 'Khác', 'Tiêu đề': 'Bài mới', 'Ngày đăng': textOf(key), 'Trạng thái': future ? 'Đã hẹn' : 'Nháp' } }) });
  if (!r.ok) return toast('Không thêm được bài');
  toast('Đã thêm bài nháp, mở trang Bài đăng Facebook để viết nội dung'); await loadPosts();
}
// Schedule every platform a ready video still lacks on one future day (same marks the posting tab writes).
const schedule = (v, key) => { for (const n of namesOf(v).filter(n => !marked(v, n))) mark(v, n, textOf(key)); toast(`Đã hẹn video ${v.STT} ngày ${textOf(key)}`); };

function goalBar(list, goals, now) {
  const items = goalStrip(list, goals, now);
  const box = el('details', { className: 'goalset' }, el('summary', { className: 'btn', textContent: 'Mục tiêu' }),
    el('div', { className: 'filterpop panel pad' }, ...Object.entries(GOAL_LABELS).map(([k, label]) => el('label', { className: 'small muted' }, label,
      el('input', { type: 'number', min: 0, max: 99, value: goals[k], onchange: ev => { setGoal(k, ev.target.value); redraw(); } })))));
  return el('div', { className: 'goalstrip' }, el('span', { className: 'small muted', textContent: 'Hôm nay' }),
    ...items.map(g => el('span', { className: 'goal' + (g.done ? ' done' : ''), title: g.label },
      ...(g.done ? [el('span', { textContent: `✓ ${g.label} ${g.n}/${g.goal}` })] : [el('span', { textContent: g.label + ' ' }), el('b', { textContent: `${g.n}/${g.goal}` }), el('span', { className: 'bar mini' }, el('i', { style: `width:${g.goal ? Math.min(100, Math.round(g.n / g.goal * 100)) : 0}%` }))]))), box);
}

function warnBox(bars) {
  const risky = bars.filter(b => b.warn);
  if (!risky.length) return null;
  return el('div', { className: 'alertbar bad' }, el('b', { textContent: 'Gần hết hạn mà chưa sẵn sàng' }),
    ...risky.map(b => el('div', { className: 'small' }, el('a', { href: '#', textContent: `${b.stt}. ${b.title}`, onclick: ev => { ev.preventDefault(); openVideo(b.stt); } }),
      ` · ${b.left < 0 ? `quá hạn ${-b.left} ngày` : b.left === 0 ? 'hạn là hôm nay' : `còn ${b.left} ngày`} (đến ${short(b.to)}) · ${b.reasons.join(', ')}`)));
}

function monthGrid(list, goals, tk, now) {
  const y = shownMonth.getFullYear(), m = shownMonth.getMonth(), days = new Date(y, m + 1, 0).getDate(), off = (new Date(y, m, 1).getDay() + 6) % 7;
  const head = [...['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => el('div', { className: 'dow', textContent: t })), el('div', { className: 'dow', textContent: 'Tuần' })];
  const cells = [], weekCell = d => { const n = weekCount(list, new Date(y, m, d)), done = goals.week > 0 && n >= goals.week; return el('div', { className: 'wk' + (done ? ' done' : ''), title: 'Số bài trong tuần', textContent: `${n}/${goals.week}` }); };
  let row = Array.from({ length: off }, () => el('div'));
  for (let d = 1; d <= days; d++) {
    const k = `${y}${pad(m + 1)}${pad(d)}`, ev = list.filter(e => e.key === k && e.status !== 'draft');
    const dots = [['video', ev.filter(e => e.type === 'video' && !e.wide && e.status !== 'part'), 'Video'], ['wide', ev.filter(e => e.wide && e.status !== 'part'), 'Video ngang'], ['fb', ev.filter(e => e.type === 'fb'), 'Bài Facebook']];
    row.push(el('button', { type: 'button', className: 'day' + (k === selected ? ' sel' : '') + (k === tk ? ' today' : '') + (ev.length ? '' : ' empty'), onclick: () => { selected = k; redraw(); } },
      el('span', { textContent: String(d) }), el('span', { className: 'dots' }, ...dots.flatMap(([cls, items, label]) => items.slice(0, 3).map(() => el('i', { className: 'cdot ' + cls, title: `${label}: ${items.length}` }))))));
    if (row.length === 7 || d === days) {
      while (row.length < 7) row.push(el('div'));
      cells.push(...row, weekCell(d - ((off + d - 1) % 7))); row = [];
    }
  }
  const nav = (label, delta) => el('button', { type: 'button', textContent: label, onclick: () => { shownMonth = new Date(y, m + delta, 1); redraw(); } });
  return el('div', { className: 'panel pad' },
    el('div', { className: 'actions' }, nav('‹', -1), el('strong', { textContent: `Tháng ${m + 1}/${y}` }), nav('›', 1), el('button', { type: 'button', textContent: 'Hôm nay', onclick: () => { shownMonth = new Date(now.getFullYear(), now.getMonth(), 1); selected = tk; redraw(); } }),
      el('span', { className: 'small muted legend' }, el('i', { className: 'cdot video' }), ' video ', el('i', { className: 'cdot wide' }), ' video ngang ', el('i', { className: 'cdot fb' }), ' bài Facebook')),
    el('div', { className: 'cal cal8' }, ...head, ...cells));
}

function dayPanel(list, tk) {
  const dayList = list.filter(e => e.key === selected), vs = dayList.filter(e => e.type === 'video'), bs = dayList.filter(e => e.type === 'fb');
  const group = (title, items) => items.length ? [el('div', { className: 'small muted grp', textContent: `${title} · ${items.length}` }), ...items.map(entry)] : [];
  const ready = selected > tk ? state.videos.filter(v => built(v) && !handled(v) && !platformsOf(v).some(p => marked(v, p.name) && dateKey(v['Ngày đăng ' + p.name]) === selected)) : [];
  return el('div', { className: 'panel pad' }, el('strong', { textContent: `Ngày ${textOf(selected)}${selected === tk ? ' (hôm nay)' : ''}` }),
    ...group('Video', vs), ...group('Bài Facebook', bs),
    ...(dayList.length ? [] : [el('div', { className: 'muted small', style: 'padding:10px 0', textContent: 'Chưa có gì trong ngày này.' })]),
    ready.length ? el('div', { className: 'small muted grp', textContent: `Hẹn đăng ngày này · ${ready.length} video sẵn sàng` }) : null,
    ...ready.slice(0, 8).map(v => el('div', { className: 'ev' }, el('span', { className: 'evt' }, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` })),
      el('button', { type: 'button', className: 'btnchip', textContent: 'Hẹn', onclick: () => schedule(v, selected) }))),
    ready.length > 8 ? el('div', { className: 'small muted', textContent: `… và ${ready.length - 8} video nữa, hẹn trong tab Đăng bài của từng video` }) : null,
    el('div', { className: 'actions', style: 'margin-top:10px' }, el('button', { type: 'button', className: 'primary', textContent: 'Thêm bài Facebook cho ngày này', onclick: () => addPost(selected) })));
}

function planning(bars, tk) {
  if (!bars.length) return null;
  const from = [tk, ...bars.map(b => b.from)].sort()[0], to = bars.map(b => b.to).sort().pop(), span = Math.max(1, daysBetween2(from, to));
  const pct = k => Math.max(0, Math.min(100, daysBetween2(from, k) / span * 100));
  return el('div', { className: 'panel pad' }, el('strong', { textContent: 'Kế hoạch đăng' }), el('span', { className: 'small muted', textContent: ` từ ${textOf(from)} đến ${textOf(to)}` }),
    ...bars.map(b => el('div', { className: 'plan' + (b.warn ? ' warn' : '') },
      el('div', { className: 'plantext' }, el('a', { href: '#', textContent: `${b.stt}. ${b.title}`, onclick: ev => { ev.preventDefault(); openVideo(b.stt); } }),
        el('span', { className: 'small muted', textContent: ` ${STAGE_NAME[b.stage] || ''} · ${short(b.from)} đến ${short(b.to)}${b.source === 'needs' ? ' · ' + SOURCE_TEXT.needs : ''}` })),
      el('div', { className: 'track' }, el('i', { className: 'win ' + (b.warn ? 'bad' : ''), style: `left:${pct(b.from)}%;width:${Math.max(1.5, pct(b.to) - pct(b.from))}%` }), el('i', { className: 'now', style: `left:${pct(tk)}%`, title: 'Hôm nay' })))));
}
const daysBetween2 = (a, b) => Math.round((dateOfKey(b) - dateOfKey(a)) / 864e5);

function view() {
  const now = new Date(), tk = todayKey();
  const { list, undated } = collectPosts(state.videos, posts, tk), goals = getGoals();
  shownMonth ||= new Date(now.getFullYear(), now.getMonth(), 1);
  selected ||= tk;
  const bars = planBars(state.videos, ideaByVideo(allIdeas()), tk);
  const note = undated.length ? el('div', { className: 'small muted', textContent: `${undated.length} lượt đăng đã đánh dấu nhưng chưa ghi ngày, nên chưa hiện trên lịch.` }) : null;
  return [goalBar(list, goals, now), warnBox(bars), el('div', { className: 'split2' }, monthGrid(list, goals, tk, now), dayPanel(list, tk)), planning(bars, tk), note].filter(Boolean);
}

// Leave the calendar view and show the list, with this video open.
function openVideo(stt) { state.view = 'list'; if (stt) { state.selected = stt; state.tab = ''; state.status = ''; } go('videos', stt); document.dispatchEvent(new Event('reload')); }
export function calendarView() {
  const box = el('div');
  redraw = () => box.replaceChildren(...view());
  loadPosts(); loadIdeas().then(redraw);
  redraw();
  return [box];
}
export const calendarRedraw = () => redraw();
