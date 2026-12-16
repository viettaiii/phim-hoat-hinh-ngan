// Posting dashboard: today's counts, month calendar with posts per day, a day list and the queue.
// Sources: video marks in QUAN-LY.csv (per platform + date) and Facebook posts in BAI-DANG-FB.csv.
import { state, addPage, el, go, dateKey, today, marked, planned, built, handled, taken, due, toast, isWide, platformsOf } from '../core.mjs';

const GOAL = 'quan-ly-muc-tieu-ngay', GOAL_F = 'quan-ly-muc-tieu-fb-ngay', GOAL_W = 'quan-ly-muc-tieu-ngang-ngay', WEEK_F = 'quan-ly-muc-tieu-fb-tuan', WEEK_W = 'quan-ly-muc-tieu-ngang-tuan';
let goal = Number(localStorage.getItem(GOAL)) || 3, goalF = Number(localStorage.getItem(GOAL_F)) || 1, goalW = Number(localStorage.getItem(GOAL_W)) || 1, weekF = Number(localStorage.getItem(WEEK_F)) || 3, weekW = Number(localStorage.getItem(WEEK_W)) || 2, posts = [], shownMonth = null, selected = '', redraw = () => {};
const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
const textOf = k => `${k.slice(6)}/${k.slice(4, 6)}/${k.slice(0, 4)}`;
const todayKey = () => dateKey(today());
const mondayKey = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return keyOf(d); };
const sundayKey = () => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + 6); return keyOf(d); };

function collect() {
  const list = [], undated = [];
  for (const v of state.videos) {
    const all = platformsOf(v), wide = isWide(v), marks = all.filter(p => marked(v, p.name));
    if (!marks.length) continue;
    const title = `${v.STT}. ${v.Video}`, open = () => go('videos', v.STT), missing = all.filter(p => !marked(v, p.name)).map(p => p.short);
    const dated = marks.map(p => ({ p, k: dateKey(v['Ngày đăng ' + p.name]) }));
    for (const d of dated.filter(d => !d.k)) undated.push({ title, plat: d.p.short });
    const ok = dated.filter(d => d.k);
    if (!missing.length && ok.length === dated.length) {
      // all platforms out: one published video, shown on the day the last platform went out
      const last = ok.map(d => d.k).sort().pop();
      list.push({ key: last, type: 'video', title, plat: ok.map(d => `${d.p.short} ${d.k.slice(6)}/${d.k.slice(4, 6)}`).join(' · '), status: marks.some(p => planned(v, p.name)) ? 'plan' : 'done', open, video: v, wide, count: all.length });
    } else for (const k of [...new Set(ok.map(d => d.k))]) {
      const here = ok.filter(d => d.k === k).map(d => d.p);
      list.push({ key: k, type: 'video', title, plat: here.map(p => p.short).join(' · '), status: here.some(p => planned(v, p.name)) ? 'plan' : 'part', missing, open, video: v, wide, count: all.length });
    }
  }
  for (const r of posts) {
    const k = dateKey(r['Ngày đăng']), st = r['Trạng thái'] || 'Nháp';
    if (!k) continue;
    list.push({ key: k, type: 'fb', title: `#${r.ID} ${r['Tiêu đề']}`, plat: r['Nền tảng'] || 'Facebook', status: st === 'Nháp' ? 'draft' : k > todayKey() ? 'plan' : 'ok', open: () => go('baidang') });
  }
  return { list, undated };
}
const STATUS = { ok: ['Đã đăng', 'chip ok'], done: ['✓ Đủ nền tảng', 'chip ok'], part: ['Thiếu', 'chip warnchip'], plan: ['Đã hẹn', 'chip plan'], draft: ['Nháp', 'chip'] };
const isOut = e => e.status === 'ok' || e.status === 'done';
const kpi = (label, value, sub) => el('div', { className: 'kpi' }, el('span', { className: 'small muted', textContent: label }), el('b', { textContent: value }), sub ? el('span', { className: 'small muted', textContent: sub }) : null);
const platChips = v => el('span', { className: 'chips' }, ...platformsOf(v).map(p => el('span', { className: 'chip ' + (planned(v, p.name) ? 'plan' : marked(v, p.name) ? 'ok' : ''), title: p.name, textContent: (marked(v, p.name) ? '✓ ' : '– ') + p.short })));
const entry = e => el('button', { type: 'button', className: 'ev', onclick: e.open },
  el('span', { className: 'tag ' + (e.type === 'video' ? 'video' : 'fb'), textContent: e.type === 'video' ? (e.wide ? 'Video ngang' : 'Video') : 'Bài FB' }),
  el('span', { className: 'evt' }, el('span', { className: 'title', textContent: e.title }), e.type === 'fb' ? el('span', { className: 'small muted', textContent: e.plat }) : null),
  e.video ? platChips(e.video) : el('span', { className: STATUS[e.status][1], textContent: STATUS[e.status][0] }));

async function loadPosts() { try { posts = (await (await fetch('/api/research')).json()).posts || []; } catch { posts = []; } redraw(); }
async function addPost(key) {
  const future = key > todayKey();
  const r = await fetch('/api/research', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sheet: 'posts', op: 'add', changes: { 'Loại': 'Khác', 'Tiêu đề': 'Bài mới', 'Ngày đăng': textOf(key), 'Trạng thái': future ? 'Đã hẹn' : 'Nháp', 'Nền tảng': 'Facebook' } }) });
  if (!r.ok) return toast('Không thêm được bài');
  toast('Đã thêm bài nháp, mở trang Bài đăng Facebook để viết nội dung'); await loadPosts();
}

function view() {
  const { list, undated } = collect(), tk = todayKey(), now = new Date();
  shownMonth ||= new Date(now.getFullYear(), now.getMonth(), 1);
  selected ||= tk;
  const vToday = list.filter(e => e.type === 'video' && !e.wide && e.key === tk), vDone = vToday.filter(isOut), vPart = vToday.filter(e => e.status === 'part');
  const fToday = list.filter(e => e.type === 'fb' && e.key === tk && isOut(e)).length;
  const fbWeek = list.filter(e => e.type === 'fb' && isOut(e) && e.key >= mondayKey() && e.key <= sundayKey()).length;
  const wideOut = new Set(list.filter(e => e.wide && isOut(e)).map(e => e.title)).size, wideOutToday = list.filter(e => e.wide && isOut(e) && e.key === tk).length, wideWeek = list.filter(e => e.wide && isOut(e) && e.key >= mondayKey() && e.key <= sundayKey()).length;
  const partial = [...new Map(list.filter(e => e.status === 'part').map(e => [e.title, e])).values()];
  const ready = state.videos.filter(v => built(v) && !handled(v)).length, plans = list.filter(e => e.status === 'plan').length;
  const needV = Math.max(0, goal - vDone.length), needF = Math.max(0, goalF - fToday), needW = Math.max(0, goalW - wideOutToday);

  const goalInput = (value, key, set, label) => { const i = el('input', { type: 'number', min: 0, max: 20, value, 'aria-label': label, style: 'width:52px;display:inline;padding:2px 6px' }); i.onchange = () => { const n = Math.max(0, Number(i.value) || 0); set(n); localStorage.setItem(key, n); redraw(); }; return i; };
  const bar = (n, g) => el('div', { className: 'bar' }, el('i', { style: `width:${g ? Math.min(100, Math.round(n / g * 100)) : 100}%` }));
  const card = (cls, ...kids) => el('div', { className: 'kpi ' + cls }, ...kids);
  const lines = vDone.concat(vPart).map(e => el('div', { className: 'small ' + (e.status === 'part' ? 'warn' : 'muted'), textContent: `${e.video.STT}  ` + platformsOf(e.video).map(p => (marked(e.video, p.name) ? '✓' : '✗') + p.short).join(' ') + (e.status === 'part' ? '  (dở, không tính)' : '') }));
  const kpis = el('div', { className: 'kpis' },
    card(vDone.length >= goal ? 'okcard' : '', el('span', { className: 'small muted', textContent: 'Video hôm nay (đủ 3 nền tảng)' }), el('b', { className: vDone.length >= goal ? 'good' : '', textContent: `${vDone.length} / ${goal}` }), bar(vDone.length, goal),
      el('span', { className: 'small muted' }, 'mục tiêu ', goalInput(goal, GOAL, n => { goal = n || 1; }, 'Mục tiêu video mỗi ngày'), ' video/ngày'), ...lines),
    card(fToday >= goalF ? 'okcard' : '', el('span', { className: 'small muted', textContent: 'Bài Facebook hôm nay' }), el('b', { className: fToday >= goalF ? 'good' : '', textContent: `${fToday} / ${goalF}` }), bar(fToday, goalF),
      el('span', { className: 'small muted' }, 'mục tiêu ', goalInput(goalF, GOAL_F, n => { goalF = n; }, 'Mục tiêu bài Facebook mỗi ngày'), ' bài/ngày'), el('span', { className: 'small muted' }, 'Tuần này: ', el('span', { style: 'font-weight:700', textContent: `${fbWeek} / ` }), goalInput(weekF, WEEK_F, n => { weekF = n || 1; }), ' bài'), bar(fbWeek, weekF)),
    card(wideOutToday >= goalW ? 'okcard' : '', el('span', { className: 'small muted', textContent: 'Video ngang hôm nay (đủ YouTube + Facebook)' }), el('b', { className: wideOutToday >= goalW ? 'good' : '', textContent: `${wideOutToday} / ${goalW}` }), bar(wideOutToday, goalW),
      el('span', { className: 'small muted' }, 'mục tiêu ', goalInput(goalW, GOAL_W, n => { goalW = n; }, 'Mục tiêu video ngang mỗi ngày'), ' video ngang/ngày'), el('span', { className: 'small muted' }, 'Tuần này: ', el('span', { style: 'font-weight:700', textContent: `${wideWeek} / ` }), goalInput(weekW, WEEK_W, n => { weekW = n || 1; }), ' video ngang'), bar(wideWeek, weekW), el('span', { className: 'small muted', textContent: `Tổng đã đăng: ${wideOut} video ngang` })),
    card(needV || needF || needW ? 'alert' : 'okcard', el('span', { className: 'small muted', textContent: 'Còn thiếu hôm nay' }), el('b', { className: needV || needF || needW ? '' : 'good', textContent: needV || needF || needW ? [needV ? `${needV} video` : '', needW ? `${needW} video ngang` : '', needF ? `${needF} bài FB` : ''].filter(Boolean).join(', ') : 'Đủ mục tiêu' }),
      el('span', { className: 'small muted', textContent: vPart.length ? `${vPart.length} video đăng dở chưa tính` : 'video dọc, video ngang và bài tính riêng' })),
    kpi('Video chờ đăng', String(ready), 'đã dựng, chưa đủ nền tảng'),
    card(partial.length ? 'alert' : '', el('span', { className: 'small muted', textContent: 'Video đăng dở' }), el('b', { textContent: String(partial.length) }), el('span', { className: 'small muted', textContent: partial.length ? 'mới có ở một phần nền tảng' : 'không có' })),
    kpi('Đã hẹn', String(plans), 'sắp đến ngày'));

  // month calendar
  const y = shownMonth.getFullYear(), m = shownMonth.getMonth(), days = new Date(y, m + 1, 0).getDate(), off = (new Date(y, m, 1).getDay() + 6) % 7;
  const cells = [...['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(t => el('div', { className: 'dow', textContent: t })), ...Array.from({ length: off }, () => el('div'))];
  for (let d = 1; d <= days; d++) {
    const k = `${y}${pad(m + 1)}${pad(d)}`, ev = list.filter(e => e.key === k && e.status !== 'draft');
    const done = ev.filter(e => e.type === 'video' && !e.wide && (e.status === 'done' || e.status === 'plan' && !e.missing)).length, w = ev.filter(e => e.wide && (e.status === 'done' || e.status === 'plan' && !e.missing)).length, part = ev.filter(e => e.status === 'part' || e.status === 'plan' && e.missing).length, f = ev.filter(e => e.type === 'fb').length;
    cells.push(el('button', { type: 'button', className: 'day' + (k === selected ? ' sel' : '') + (k === tk ? ' today' : '') + (done >= goal && f >= goalF ? ' full' : '') + (part ? ' partial' : ''), onclick: () => { selected = k; redraw(); } },
      el('span', { textContent: String(d) }), el('span', { className: 'dots' }, done ? el('i', { className: 'tag done', title: `${done} video đủ 3 nền tảng`, textContent: 'V' + done }) : null, w ? el('i', { className: 'tag wide', title: `${w} video ngang đủ YouTube + Facebook`, textContent: 'N' + w }) : null, part ? el('i', { className: 'tag part', title: 'Video đăng dở', textContent: '!' + part }) : null, f ? el('i', { className: 'tag fb', title: `${f} bài Facebook`, textContent: 'B' + f }) : null)));
  }
  const nav = (label, delta) => el('button', { type: 'button', textContent: label, onclick: () => { shownMonth = new Date(y, m + delta, 1); redraw(); } });
  const calendar = el('div', { className: 'panel pad' },
    el('div', { className: 'actions' }, nav('‹', -1), el('strong', { textContent: `Tháng ${m + 1}/${y}` }), nav('›', 1), el('button', { type: 'button', textContent: 'Hôm nay', onclick: () => { shownMonth = new Date(now.getFullYear(), now.getMonth(), 1); selected = tk; redraw(); } }),
      el('span', { className: 'small muted' }, el('i', { className: 'tag done', textContent: 'V = video đủ 3 nền tảng' }), ' ', el('i', { className: 'tag wide', textContent: 'N = video ngang đủ YouTube + Facebook' }), ' ', el('i', { className: 'tag part', textContent: '! = video đăng dở' }), ' ', el('i', { className: 'tag fb', textContent: 'B = bài Facebook' }), ' · viền xanh = đủ cả hai mục tiêu')),
    el('div', { className: 'cal' }, ...cells));

  const dayList = list.filter(e => e.key === selected);
  const vs = dayList.filter(e => e.type === 'video'), bs = dayList.filter(e => e.type === 'fb');
  const group = (title, items) => items.length ? [el('div', { className: 'small muted grp', textContent: `${title} · ${items.length}` }), ...items.map(entry)] : [];
  const dayBox = el('div', { className: 'panel pad' }, el('strong', { textContent: `Ngày ${textOf(selected)}${selected === tk ? ' (hôm nay)' : ''}` }),
    el('div', { className: 'small muted', textContent: `${vs.filter(e => isOut(e) && !e.wide).length} video đủ 3 nền tảng · ${vs.filter(e => isOut(e) && e.wide).length} video ngang đủ YouTube + Facebook · ${bs.filter(isOut).length} bài Facebook` }),
    ...group('Video', vs), ...group('Bài Facebook', bs),
    ...(dayList.length ? [] : [el('div', { className: 'muted small', style: 'padding:10px 0', textContent: 'Chưa có gì trong ngày này.' })]),
    el('div', { className: 'actions', style: 'margin-top:10px' }, el('button', { type: 'button', className: 'primary', textContent: 'Thêm bài Facebook cho ngày này', onclick: () => addPost(selected) }),
      el('button', { type: 'button', textContent: 'Mở các video', onclick: () => go('videos') })));

  // queue
  const drafts = [...posts.filter(r => (r['Trạng thái'] || 'Nháp') === 'Nháp' && !dateKey(r['Ngày đăng'])).map(r => ({ title: `Bài #${r.ID} ${r['Tiêu đề']}`, open: () => go('baidang') })),
    ...state.videos.filter(v => built(v) && !taken(v)).map(v => ({ title: `Video ${v.STT} ${v.Video}`, open: () => go('videos', v.STT) }))];
  const planned_ = list.filter(e => e.status === 'plan').sort((a, b) => a.key.localeCompare(b.key));
  const needNums = state.videos.filter(v => due(v).length).map(v => ({ title: `Video ${v.STT} ${v.Video}`, open: () => go('videos', v.STT) }));
  const col = (title, items, render) => el('div', {}, el('div', { className: 'small muted', textContent: `${title} · ${items.length}` }),
    ...items.slice(0, 6).map(render), items.length > 6 ? el('div', { className: 'small muted', textContent: `… và ${items.length - 6} mục nữa` }) : null);
  const simple = i => el('button', { type: 'button', className: 'ev', onclick: i.open }, el('span', { className: 'title', textContent: i.title }));
  const queue = el('div', { className: 'panel pad' }, el('strong', { textContent: 'Hàng đợi' }),
    el('div', { className: 'queue' }, col('Chưa đăng', drafts, simple), col('Đã hẹn', planned_, e => simple({ title: `${textOf(e.key).slice(0, 5)} · ${e.title} · ${e.plat}`, open: e.open })), col('Cần nhập số liệu', needNums, simple)),
    undated.length ? el('div', { className: 'small muted', style: 'margin-top:8px', textContent: `${undated.length} lượt đăng đã đánh dấu nhưng chưa ghi ngày, nên chưa hiện trên lịch.` }) : null);

  const banner = partial.length ? el('div', { className: 'alertbar' }, '! Video đăng dở: ', ...partial.slice(0, 5).flatMap((e, i) => [i ? ', ' : '', el('a', { href: '#', textContent: `${e.title.split('.')[0]} (thiếu ${e.missing.join(', ')})`, onclick: ev => { ev.preventDefault(); selected = e.key; shownMonth = new Date(+e.key.slice(0, 4), +e.key.slice(4, 6) - 1, 1); redraw(); } })]), partial.length > 5 ? ` và ${partial.length - 5} video nữa` : '') : null;
  return [banner, kpis, el('div', { className: 'split2' }, calendar, dayBox), queue].filter(Boolean);
}
function render() {
  const box = el('div');
  redraw = () => box.replaceChildren(...view());
  loadPosts();
  redraw();
  return [el('h1', { textContent: 'Lịch đăng' }), box];
}
addPage({ id: 'calendar', title: 'Lịch đăng', render, saved: () => redraw() });
