// "Việc cần làm": four main tiles, a goal strip, what to post next, then the work that can wait (folded).
import { state, addPage, el, go, mark, today, dateKey, handled, taken, built, nextPart, marked, isWide, namesOf, stage, copy, platformsOf } from '../core.mjs';
import { pickVideos, pickPosts } from '../suggest.mjs';
import { numbersBox, missingBox, cleanBox } from '../maintain.mjs';
import { TOPICS } from '../config.mjs';
import { card as postCard, reload as reloadPosts, bindRedraw, pending, fbPosts } from './baidang.mjs';
import { getGoals, setGoal } from '../goals.mjs';
import { collectPosts, dailyLog, goalStrip, makingStats, STAGE_NAME, stageOf, openIdeas, windowOf } from '../logic.mjs';

const TILES = [
  { id: 'post', title: 'Sẵn sàng đăng', hint: 'đã có video, còn nền tảng chưa đăng', main: true },
  { id: 'make', title: 'Chờ giọng / dựng', hint: 'chưa có file video' },
  { id: 'fb', title: 'Bài Facebook chờ đăng', hint: 'ảnh và nội dung đã soạn' },
  { id: 'idea', title: 'Ý tưởng chưa làm', hint: 'chưa có video, hạn gần nhất lên đầu (chỉ xem; duyệt và viết kịch bản ở chat với Claude)' },
];
const by = (a, b) => Number(a.STT) - Number(b.STT);
// The next step of a video, or '' when nothing is left to do.
const stepOf = v => !built(v) ? 'make' : handled(v) ? '' : 'post';
let f = { step: '', topic: '', orient: '' }, open = '';
// From NGHIEN-CUU-Y-TUONG.csv: posting windows ("Đăng từ", "Đăng đến") of videos, and ideas that have no video yet.
let deadlines = {}, windows = {}, upcoming = [];
const daysLeft = v => { const d = deadlines[Number(v.STT)]; if (!d) return null; const t = new Date().setHours(0, 0, 0, 0); return Math.round((Date.parse(d) - t) / 864e5); };
const ideaDays = i => i['Đăng đến'] ? Math.round((Date.parse(i['Đăng đến']) - new Date().setHours(0, 0, 0, 0)) / 864e5) : null;
async function loadDeadlines(then) {
  try {
    const r = await (await fetch('/api/research')).json(), ideas = r.ideas || [];
    deadlines = {}; windows = {}; upcoming = openIdeas(ideas);
    for (const i of ideas) if (i.Video && !/^(Đã làm|Bỏ)$/.test(i['Trạng thái'] || '')) { const w = windowOf(i); if (w.to) deadlines[Number(i.Video)] = w.to; if (w.from || w.to) windows[Number(i.Video)] = w; }
    then();
  } catch { /* no deadlines: the queue still works */ }
}
const AGENT_STATE = { working: ['Đang làm', 'ok'], waiting: ['Chờ bạn', 'warn'], blocked: ['Bị chặn', 'bad'], idle: ['Rảnh', ''], error: ['Lỗi file', 'bad'] };
const STALE_MIN = 180;

function render() {
  const tiles = el('div', { className: 'tiles' }), strip = el('div', { className: 'goalstrip' }), perf = el('div', { className: 'perfstrip' }), dlog = el('details', { className: 'dlog', open: true }), nd = el('div', { className: 'nenDang' }), panel = el('div'), agents = el('div', { className: 'agentstrip small' });
  const topicBox = el('select', { className: 'wide', 'aria-label': 'Lọc theo chủ đề', onchange: () => { f.topic = topicBox.value; draw(); } },
    el('option', { value: '', textContent: 'Mọi chủ đề' }), ...Object.keys(TOPICS).map(t => el('option', { value: t, textContent: t })));
  const orientBox = el('select', { className: 'wide', 'aria-label': 'Lọc video dọc hoặc ngang', onchange: () => { f.orient = orientBox.value; draw(); } },
    el('option', { value: '', textContent: 'Dọc và ngang' }), el('option', { value: 'd', textContent: 'Dọc 9:16' }), el('option', { value: 'n', textContent: 'Ngang 16:9' }));
  topicBox.value = f.topic; orientBox.value = f.orient;

  function draw() {
    const todayKey = dateKey(today()), goals = getGoals();
    const items = state.videos.map(v => ({ v, step: stepOf(v) })).filter(x => x.step);
    const fbRows = pending(), ready = items.filter(x => x.step === 'post'), making = items.filter(x => x.step === 'make');
    const { list } = collectPosts(state.videos, fbPosts(), todayKey), goalItems = goalStrip(list, goals, new Date());
    drawTiles(ready.length, making.map(x => x.v), fbRows.length, upcoming.length);
    drawStrip(goalItems, goals);
    drawPerf(goals);
    drawLog();
    drawNext(goalItems, goals);
    drawPanel(items, fbRows);
  }
  function drawTiles(nReady, makingVideos, nFb, nIdea) {
    const nums = makingVideos.sort(by).map(v => v.STT), sub = nums.length ? nums.slice(0, 6).join(', ') + (nums.length > 6 ? '…' : '') : '';
    const tile = (t, n, extra) => el('button', { type: 'button', className: 'tile' + (t.main ? ' main' : '') + (n && t.id !== 'idea' && t.id !== 'make' ? ' wait' : '') + (f.step === t.id ? ' on' : ''), 'aria-pressed': String(f.step === t.id), title: t.hint,
      onclick: () => { f.step = f.step === t.id ? '' : t.id; draw(); } },
      el('span', { className: 'small muted', textContent: t.title }), el('b', { textContent: String(n) }), el('span', { className: 'small muted tsub', textContent: extra || '' }));
    tiles.replaceChildren(tile(TILES[0], nReady, nReady ? 'bấm để xem và đăng' : 'chưa có video nào chờ đăng'), tile(TILES[1], makingVideos.length, sub ? 'video ' + sub : ''), tile(TILES[2], nFb, ''), tile(TILES[3], nIdea, ''));
  }
  // "Video 3/3 ✓  Bài Facebook 1/1 ✓  Video ngang 0/1  Tuần này 7/20" and the two "how many to suggest" boxes in the same row
  function drawStrip(goalItems, goals) {
    const numBox = (key, options, label) => el('select', { 'aria-label': label, onchange: e => { setGoal(key, e.target.value); draw(); } }, ...options.map(o => el('option', { value: String(o), textContent: String(o), selected: o === goals[key] })));
    const one = g => g.done ? el('span', { className: 'goal done', title: `${g.label}: đã đủ ${g.n}/${g.goal}` }, el('b', { textContent: '✓' }), ` ${g.label} ${g.n}/${g.goal}`)
      : el('span', { className: 'goal', title: `${g.label}: ${g.n}/${g.goal}` }, `${g.label} `, el('b', { textContent: `${g.n}/${g.goal}` }), el('span', { className: 'bar mini' }, el('i', { style: `width:${g.goal ? Math.min(100, Math.round(g.n / g.goal * 100)) : 0}%` })));
    strip.replaceChildren(el('span', { className: 'small muted', textContent: 'Hôm nay' }), ...goalItems.map(one),
      el('span', { className: 'goalset small muted' }, 'Số video ', numBox('video', [1, 2, 3, 4, 5, 6], 'Số video nên đăng mỗi ngày'), ' Số bài ảnh ', numBox('post', [0, 1, 2, 3], 'Số bài ảnh nên đăng mỗi ngày')));
  }
  // "Hiệu suất làm video": made today, 7-day average, and how many days the ready stock lasts at today's goal. Read-only, from QUAN-LY.csv.
  function drawPerf(goals) {
    const s = makingStats(state.videos, goals.video, dateKey(today()));
    const how = `Tạo được = video đã dựng xong và có "Ngày làm". Trung bình 7 ngày = số video làm trong 7 ngày gần nhất (gồm hôm nay) chia 7, kể cả ngày không làm. Kho đủ đăng = ${s.stock} video sẵn sàng đăng chia mục tiêu ${goals.video} video mỗi ngày, làm tròn xuống. Kịch bản và giọng chưa có mốc ngày nên chưa đo.`;
    perf.title = how;
    perf.replaceChildren(el('span', { className: 'small muted', textContent: 'Hiệu suất làm video' }),
      el('span', { className: 'goal' }, 'Làm xong hôm nay ', el('b', { textContent: String(s.today) })),
      el('span', { className: 'goal' }, 'Trung bình 7 ngày ', el('b', { textContent: `${s.avg7.toLocaleString('vi-VN')}/ngày` })),
      el('span', { className: 'goal stock ' + s.level }, 'Kho đủ đăng ', el('b', { textContent: s.stockDays === null ? 'chưa đặt mục tiêu' : `${s.stockDays} ngày` }), el('span', { className: 'small muted', textContent: ` (${s.stock} video)` })));
  }
  // "Nhật ký làm video": per day, the videos made, with topic, format, stage and a mark when the topic is new. Read-only, from QUAN-LY.csv.
  function drawLog() {
    const days = dailyLog(state.videos, dateKey(today()), 7), fmtDay = k => `${k.slice(6)}/${k.slice(4, 6)}`;
    const line = ({ v, newTopic }) => el('div', { className: 'dlrow' },
      el('span', { className: 'ob ' + (isWide(v) ? 'h' : 'v'), textContent: isWide(v) ? '16:9' : '9:16' }),
      el('button', { type: 'button', className: 'linklike', textContent: `${v.STT}. ${v.Video}`, title: (v['Mô tả'] || '').slice(0, 220), onclick: () => go('videos', v.STT) }),
      el('span', { className: 'chip', textContent: v['Chủ đề'] || 'chưa có chủ đề' }),
      newTopic ? el('span', { className: 'chip new', title: 'Chủ đề này chưa có ở video nào làm trước đó', textContent: 'chủ đề mới' }) : null,
      el('span', { className: 'small muted', textContent: STAGE_NAME[stageOf(v)] }));
    const day = (d, i) => el('div', { className: 'dlday' + (d.videos.length ? '' : ' empty') },
      el('b', { textContent: i === 0 ? 'Hôm nay' : fmtDay(d.key) }), el('span', { className: 'small muted', textContent: d.videos.length ? `${d.videos.length} video` : 'chưa làm video nào' }),
      el('div', { className: 'dllist' }, ...d.videos.map(line)));
    const total = days.reduce((a, d) => a + d.videos.length, 0);
    dlog.replaceChildren(el('summary', {}, `Nhật ký làm video 7 ngày gần nhất (${total} video)`), ...days.map(day));
  }
  // "Nên đăng tiếp": 2-3 videos by posting window then topic variety, with the post button on the line; see suggest.mjs for the rules.
  function drawNext(goalItems, goals) {
    const doneV = goalItems.find(g => g.id === 'video').n, remaining = Math.max(0, goals.video - doneV), tomorrow = remaining === 0;
    const all = state.videos.filter(v => v._video && !handled(v)).map(v => ({ stt: Number(v.STT), v, title: `${v.STT}. ${v.Video}`, topic: v['Chủ đề'], wide: isWide(v),
      part: nextPart(v), taken: taken(v), todo: namesOf(v).filter(p => !marked(v, p)), win: windows[Number(v.STT)] }));
    const { picks } = pickVideos(all, new Date(), Math.min(3, tomorrow ? Math.max(goals.video, 1) : remaining));
    const needPost = goalItems.find(g => g.id === 'post'), posts = pickPosts(pending(), Math.min(1, Math.max(0, (needPost.goal - needPost.n) || (tomorrow ? goals.post : 0)))).slice(0, Math.max(0, 3 - picks.length));
    const vline = it => el('div', { className: 'qline' }, el('div', { className: 'qmain' },
      el('span', {}, el('span', { className: 'title' }, el('span', { className: 'ob ' + (it.wide ? 'h' : 'v'), textContent: it.wide ? '16:9' : '9:16' }), ' ' + it.title),
        el('span', { className: 'hint small ' + (it.reasons.length ? 'warn' : 'muted'), textContent: it.reasons.length ? it.reasons.join(' · ') : 'Không có hạn riêng, chọn cho đa dạng chủ đề' }))),
      el('span', { className: 'chips' }, ...platformsOf(it.v).filter(p => it.todo.includes(p.name)).map(p => el('button', { type: 'button', className: 'chip btnchip', textContent: p.short, title: `Đánh dấu đã đăng ${p.name} hôm nay`, onclick: () => { mark(it.v, p.name, today()); draw(); } }))),
      el('button', { type: 'button', title: 'Chép tiêu đề, mô tả và hashtag', onclick: () => copy([it.v['Tiêu đề'] || it.v.Video, it.v['Mô tả'], it.v.Hashtag].filter(Boolean).join('\n\n')) }, 'Chép nội dung'),
      it.todo.length > 1 ? el('button', { type: 'button', className: 'primary', title: 'Đánh dấu đã đăng hôm nay: ' + it.todo.join(', '), onclick: () => { it.todo.forEach(p => mark(it.v, p, today())); draw(); } }, 'Đã đăng cả ' + it.todo.length) : null,
      el('button', { type: 'button', onclick: () => go('videos', it.v.STT) }, 'Mở'));
    const rows = [...picks.map(vline), ...posts.map(r => fbLine(r, 'nd'))];
    nd.replaceChildren(el('div', { className: 'ndhead' }, el('h2', { textContent: tomorrow ? 'Gợi ý cho ngày mai' : 'Nên đăng tiếp' }),
      el('span', { className: 'small muted', textContent: tomorrow ? 'Đã đủ số video hôm nay' : `Còn ${remaining} video để đủ mục tiêu` })),
      rows.length ? el('div', { className: 'panel' }, ...rows) : el('div', { className: 'empty small', textContent: 'Chưa có video dựng xong nào cần đăng.' }));
  }
  function drawPanel(items, fbRows) {
    if (!f.step) { panel.replaceChildren(); return; }
    const t = TILES.find(x => x.id === f.step), pass = x => (!f.topic || x.v['Chủ đề'] === f.topic) && (!f.orient || (f.orient === 'n') === isWide(x.v));
    let rows = [];
    if (f.step === 'fb') rows = fbRows.map(r => fbLine(r));
    else if (f.step === 'idea') rows = upcoming.filter(i => !f.topic || i['Chủ đề'] === f.topic).sort((a, b) => (ideaDays(a) ?? 1e6) - (ideaDays(b) ?? 1e6)).slice(0, 40).map(ideaLine);
    else { const left = v => daysLeft(v) ?? 1e6;
      rows = items.filter(x => x.step === f.step && pass(x)).map(x => x.v).sort((a, b) => left(a) - left(b) || (f.step === 'make' ? by(a, b) : nextPart(b) - nextPart(a) || taken(b) - taken(a) || by(b, a))).slice(0, 40).map(v => line(f.step, v)); }
    panel.replaceChildren(el('div', { className: 'panelhead' }, el('h3', { textContent: `${t.title} (${rows.length})` }, el('span', { className: 'small muted', textContent: ' ' + t.hint })),
      f.step === 'fb' ? null : el('span', { className: 'toolsel' }, topicBox, f.step === 'idea' ? null : orientBox), el('button', { type: 'button', textContent: 'Đóng', onclick: () => { f.step = ''; draw(); } })),
      rows.length ? el('div', { className: 'panel' }, ...rows) : el('div', { className: 'empty', textContent: 'Không có mục nào khớp.' }));
  }
  function ideaLine(i) {
    const d = ideaDays(i), topic = i['Chủ đề'];
    return el('div', { className: 'qline' }, el('div', { className: 'qmain' }, el('span', { className: 'title', textContent: i['Ý tưởng'] })),
      d === null ? null : el('span', { className: 'tag ' + (d < 0 || d <= 7 ? 'bad' : d <= 21 ? 'warn' : 'none'), textContent: d < 0 ? 'quá hạn' : `còn ${d} ngày` }),
      topic ? el('span', { className: 'tag tp ' + (TOPICS[topic] || 'none'), textContent: topic.split(',')[0] }) : null);
  }
  function fbLine(r, pre = 'fb') {
    const key = pre + r.ID, isOpen = open === key;
    return el('div', {}, el('div', { className: 'qline' }, el('div', { className: 'qmain' },
      el('button', { type: 'button', className: 'open', 'aria-expanded': String(isOpen), onclick: () => { open = isOpen ? '' : key; draw(); } },
        el('span', { className: 'title', textContent: `#${r.ID} ${r['Tiêu đề'] || 'Bài mới'}` }))),
      el('span', { className: 'tag none', textContent: r['Loại'] || 'Khác' }),
      el('button', { type: 'button', onclick: () => { open = isOpen ? '' : key; draw(); } }, isOpen ? 'Thu gọn' : 'Xem bài')),
      isOpen ? el('div', { className: 'more' }, postCard(r)) : null);
  }
  function line(step, v) {
    const topic = v['Chủ đề'], cls = TOPICS[topic] || 'none';
    const hint = step === 'post' ? (nextPart(v) ? 'Phần trước đã đăng, nên đăng sớm' : taken(v) ? 'Đăng chưa đủ nền tảng' : '') : stage(v);
    const todo = namesOf(v).filter(p => !marked(v, p));
    const act = step === 'post' ? el('button', { type: 'button', className: 'primary', title: `Đánh dấu đã đăng hôm nay: ${todo.join(', ')}`, onclick: () => { todo.forEach(p => mark(v, p, today())); draw(); } }, todo.length > 1 ? 'Đã đăng cả ' + todo.length : 'Đã đăng ' + todo[0])
      : el('button', { type: 'button', onclick: () => go('videos', v.STT) }, 'Mở');
    const more = open === v.STT ? el('div', { className: 'more small muted' }, `${topic || 'Chưa có chủ đề'} · ${stage(v)} · `, el('a', { href: '#/videos/' + v.STT, textContent: 'Mở chi tiết' })) : null;
    return el('div', { className: 'qline' }, el('div', { className: 'qmain' },
      el('button', { type: 'button', className: 'open', 'aria-expanded': String(open === v.STT), onclick: () => { open = open === v.STT ? '' : v.STT; draw(); } },
        el('span', {}, el('span', { className: 'title' }, el('span', { className: 'ob ' + (isWide(v) ? 'h' : 'v'), textContent: isWide(v) ? '16:9' : '9:16' }), ` ${v.STT}. ${v.Video}`),
          hint ? el('span', { className: 'hint small warn', textContent: hint }) : null)),
      daysLeft(v) === null ? null : el('span', { className: 'tag ' + (daysLeft(v) <= 7 ? 'bad' : daysLeft(v) <= 21 ? 'warn' : 'none'), textContent: daysLeft(v) < 0 ? 'quá hạn' : `còn ${daysLeft(v)} ngày` }),
      topic ? el('span', { className: 'tag tp ' + cls, textContent: topic.split(',')[0] }) : null, act), more);
  }
  // Agent strip at the bottom: coloured dot, name, state. Data: /api/trang-thai (each agent writes its own file) and /agents.json for the names.
  async function drawAgents() {
    try {
      const [status, cfg] = await Promise.all([fetch('/api/trang-thai', { cache: 'no-store' }).then(r => r.json()), fetch('/agents.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : { agents: [] }).catch(() => ({ agents: [] }))]);
      const names = Object.fromEntries((cfg.agents || []).map(a => [a.id, a.name])), ids = Object.keys(status);
      agents.replaceChildren(el('span', { className: 'muted', textContent: 'Các agent' }), ...ids.map(id => {
        const st = status[id], [label, tone] = AGENT_STATE[st?.state] || ['Chưa báo', ''], age = st?.updated ? (Date.now() - Date.parse(st.updated)) / 6e4 : Infinity, stale = age > STALE_MIN;
        return el('a', { href: '#/agents', className: 'agent' + (stale ? ' stale' : ''), title: [st?.task, st?.waiting ? 'Chờ: ' + st.waiting : '', stale ? 'Đã lâu chưa cập nhật' : ''].filter(Boolean).join('\n') },
          el('i', { className: 'dot2 ' + tone }), ` ${names[id] || id}: `, el('b', { textContent: label + (stale ? ' (đã lâu)' : '') }));
      }));
    } catch { agents.replaceChildren(); }
  }
  bindRedraw(draw); reloadPosts();
  draw(); loadDeadlines(draw); drawAgents();
  const heading = el('div', { className: 'pagehead' }, el('h1', { textContent: 'Việc cần làm' }), el('span', { className: 'muted', textContent: new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }) }));
  return [heading, tiles, strip, perf, dlog, nd, panel, numbersBox(), missingBox(), cleanBox(), agents].filter(Boolean);
}
addPage({ id: 'overview', title: 'Việc cần làm', render, saved: () => document.dispatchEvent(new Event('reload')) });
