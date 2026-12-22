// "Việc cần làm": one queue. Each video shows once, at its next step, with one button.
import { state, addPage, el, go, mark, today, handled, taken, built, nextPart, marked, isWide, namesOf, stage, copy } from '../core.mjs';
import { pickVideos, pickPosts } from '../suggest.mjs';
import { numbersBox, missingBox, cleanBox } from '../maintain.mjs';
import { NAMES, TOPICS } from '../config.mjs';
import { card as postCard, reload as reloadPosts, bindRedraw, pending } from './baidang.mjs';

const GROUPS = [
  { id: 'post', title: 'Sẵn sàng đăng', hint: 'đã có video, còn nền tảng chưa đăng' },
  { id: 'make', title: 'Chờ giọng / dựng', hint: 'chưa có file video' },
];
const FB = { id: 'fb', title: 'Bài Facebook chờ đăng', hint: 'ảnh và nội dung đã soạn' };
const IDEA = { id: 'idea', title: 'Ý tưởng chưa làm', hint: 'chưa có video, hạn gần nhất lên đầu (chỉ xem; duyệt và viết kịch bản ở chat với Claude)' };
const STEPS = [['', 'Tất cả'], ...GROUPS.map(g => [g.id, g.title]), [FB.id, FB.title], [IDEA.id, IDEA.title]];
// The next step of a video, or '' when nothing is left to do.
function stepOf(v) {
  if (!built(v)) return 'make';
  return handled(v) ? '' : 'post';
}
let f = { step: '', topic: '', orient: '' }, open = '';
// Posting deadline of each video, taken from its idea ("Đăng đến", yyyy-mm-dd). Videos without an idea have none.
let deadlines = {}, windows = {}, upcoming = [];
// How many videos / picture posts to suggest today (kept in this browser).
const SET = 'quan-ly-nen-dang'; let nums = { video: 3, post: 1 };
try { Object.assign(nums, JSON.parse(localStorage.getItem(SET) || '{}')); } catch { /* use the defaults */ }
const daysLeft = v => { const d = deadlines[Number(v.STT)]; if (!d) return null; const t = new Date().setHours(0, 0, 0, 0); return Math.round((Date.parse(d) - t) / 864e5); };
async function loadDeadlines(then) {
  try { const r = await (await fetch('/api/research')).json(); deadlines = {}; windows = {}; upcoming = (r.ideas || []).filter(i => !i.Video && !/^(Đã làm|Bỏ)$/.test(i['Trạng thái'] || ''));
    for (const i of r.ideas || []) if (i.Video && !/^(Đã làm|Bỏ)$/.test(i['Trạng thái'] || '')) { if (i['Đăng đến']) deadlines[Number(i.Video)] = i['Đăng đến']; if (i['Đăng từ'] || i['Đăng đến']) windows[Number(i.Video)] = { from: i['Đăng từ'], to: i['Đăng đến'] }; } then(); } catch { /* no deadlines: the queue still works */ }
}
const ideaDays = i => i['Đăng đến'] ? Math.round((Date.parse(i['Đăng đến']) - new Date().setHours(0, 0, 0, 0)) / 864e5) : null;
function render() {
  const list = el('div'), chips = el('div', { className: 'pills' }), summary = el('div', { className: 'todo' }), nd = el('div', { className: 'nenDang' });
  const topicBox = el('select', { className: 'wide', 'aria-label': 'Lọc theo chủ đề', onchange: () => { f.topic = topicBox.value; draw(); } },
    el('option', { value: '', textContent: 'Mọi chủ đề' }), ...Object.keys(TOPICS).map(t => el('option', { value: t, textContent: t })));
  const orientBox = el('select', { className: 'wide', 'aria-label': 'Lọc video dọc hoặc ngang', onchange: () => { f.orient = orientBox.value; draw(); } },
    el('option', { value: '', textContent: 'Dọc và ngang' }), el('option', { value: 'd', textContent: 'Dọc 9:16' }), el('option', { value: 'n', textContent: 'Ngang 16:9' }));
  topicBox.value = f.topic; orientBox.value = f.orient;
  const by = (a, b) => Number(a.STT) - Number(b.STT);
  function draw() {
    const items = state.videos.map(v => ({ v, step: stepOf(v) })).filter(x => x.step);
    const pass = (x, skipStep) => (skipStep || !f.step || x.step === f.step) && (!f.topic || x.v['Chủ đề'] === f.topic) && (!f.orient || (f.orient === 'n') === isWide(x.v));
    const fbOn = !f.topic && !f.orient, fbRows = fbOn ? pending() : [];
    const ideaRows = f.orient ? [] : upcoming.filter(i => !f.topic || i['Chủ đề'] === f.topic).sort((a, b) => (ideaDays(a) ?? 1e6) - (ideaDays(b) ?? 1e6));
    const count = id => id === 'fb' ? fbRows.length : id === 'idea' ? ideaRows.length : items.filter(x => pass(x, true) && (!id || x.step === id)).length + (!id ? fbRows.length + ideaRows.length : 0);
    const doneToday = state.videos.filter(v => NAMES.some(n => marked(v, n) && v['Ngày đăng ' + n] === today())).length;
    summary.replaceChildren(
      card('Sẵn sàng đăng', count('post'), count('post') ? 'wait' : ''), card('Chờ giọng / dựng', count('make'), ''), card('Bài Facebook chờ đăng', count('fb'), count('fb') ? 'wait' : ''), card('Ý tưởng chưa làm', count('idea'), ''),
      card('Đã đăng hôm nay', doneToday, doneToday ? 'done' : ''));
    chips.replaceChildren(...STEPS.map(([id, label]) => el('button', { type: 'button', className: 'pill' + (f.step === id ? ' on' : ''), onclick: () => { f.step = id; draw(); } },
      label, el('small', { textContent: String(count(id)) }))));
    drawToday();
    const shown = f.step === 'fb' || f.step === 'idea' ? [] : items.filter(x => pass(x));
    const out = GROUPS.map(g => {
      const rows = shown.filter(x => x.step === g.id).map(x => x.v);
      // soonest posting deadline first; posts waiting on an earlier part next
      const left = v => daysLeft(v) ?? 1e6;
      rows.sort((a, b) => left(a) - left(b) || (g.id === 'make' ? by(a, b) : nextPart(b) - nextPart(a) || taken(b) - taken(a) || by(b, a)));
      return rows.length ? [el('h3', { textContent: `${g.title} (${rows.length})` }, el('span', { className: 'small muted', textContent: ' ' + g.hint })),
        el('div', { className: 'panel' }, ...rows.slice(0, 40).map(v => line(g.id, v)))] : null;
    }).filter(Boolean).flat();
    if (fbRows.length && (!f.step || f.step === 'fb')) out.push(el('h3', { textContent: `${FB.title} (${fbRows.length})` }, el('span', { className: 'small muted', textContent: ' ' + FB.hint })),
      el('div', { className: 'panel' }, ...fbRows.map(r => fbLine(r))));
    if (ideaRows.length && (!f.step || f.step === 'idea')) out.push(el('h3', { textContent: `${IDEA.title} (${ideaRows.length})` }, el('span', { className: 'small muted', textContent: ' ' + IDEA.hint })),
      el('div', { className: 'panel' }, ...ideaRows.slice(0, 40).map(ideaLine)));
    list.replaceChildren(...(out.length ? out : [el('div', { className: 'empty', textContent: 'Không có việc nào khớp bộ lọc.' })]));
  }
  // "Nên đăng hôm nay": a few videos (by posting window, then topic variety) and drafts; see suggest.mjs for the rules.
  function drawToday() {
    const done = state.videos.filter(v => NAMES.some(n => marked(v, n) && v['Ngày đăng ' + n] === today())).length, remaining = Math.max(0, nums.video - done);
    const items = state.videos.filter(v => v._video && !handled(v)).map(v => ({ stt: Number(v.STT), v, title: `${v.STT}. ${v.Video}`, topic: v['Chủ đề'], wide: isWide(v),
      part: nextPart(v), taken: taken(v), todo: namesOf(v).filter(p => !marked(v, p)), win: windows[Number(v.STT)] }));
    const { picks, late, early } = pickVideos(items, new Date(), remaining), posts = pickPosts(pending(), nums.post);
    const numBox = (key, options) => el('select', { 'aria-label': key === 'video' ? 'Số video nên đăng mỗi ngày' : 'Số bài ảnh nên đăng mỗi ngày', onchange: e => { nums[key] = Number(e.target.value); try { localStorage.setItem(SET, JSON.stringify(nums)); } catch { /* storage blocked */ } draw(); } },
      ...options.map(o => el('option', { value: String(o), textContent: String(o), selected: o === nums[key] })));
    const vline = it => el('div', { className: 'qline' }, el('div', { className: 'qmain' },
      el('span', { className: 'title' }, el('span', { className: 'ob ' + (it.wide ? 'h' : 'v'), textContent: it.wide ? '16:9' : '9:16' }), ' ' + it.title),
      el('span', { className: 'hint small ' + (it.reasons.length ? 'warn' : 'muted'), textContent: it.reasons.length ? it.reasons.join(' · ') : 'Không có hạn riêng, chọn cho đa dạng chủ đề' })),
      el('span', { className: 'tag none', textContent: 'đăng: ' + it.todo.join(', ') }),
      it.topic ? el('span', { className: 'tag tp ' + (TOPICS[it.topic] || 'none'), textContent: it.topic.split(',')[0] }) : null,
      el('button', { type: 'button', title: 'Chép tiêu đề, mô tả và hashtag', onclick: () => copy([it.v['Tiêu đề'] || it.v.Video, it.v['Mô tả'], it.v.Hashtag].filter(Boolean).join('\n\n')) }, 'Chép nội dung'),
      el('button', { type: 'button', className: 'primary', title: 'Đánh dấu đã đăng hôm nay: ' + it.todo.join(', '), onclick: () => { it.todo.forEach(p => mark(it.v, p, today())); draw(); } }, it.todo.length > 1 ? 'Đã đăng cả ' + it.todo.length : 'Đã đăng ' + it.todo[0]),
      el('button', { type: 'button', onclick: () => go('videos', it.v.STT) }, 'Mở'));
    nd.replaceChildren(
      el('div', { className: 'ndhead' }, el('h2', { textContent: 'Nên đăng hôm nay' }), el('span', { className: 'small muted', textContent: `Đã đăng hôm nay: ${done}/${nums.video} video` }),
        el('span', { className: 'ndset small muted' }, 'Số video ', numBox('video', [1, 2, 3, 4]), ' Số bài ảnh ', numBox('post', [0, 1, 2]))),
      el('div', { className: 'panel' }, ...picks.map(vline), ...posts.map(r => fbLine(r, 'nd')),
        remaining === 0 && !posts.length ? el('div', { className: 'empty', textContent: 'Đã đủ số video hôm nay. Muốn đăng thêm thì tăng "Số video".' }) : !picks.length && !posts.length ? el('div', { className: 'empty', textContent: 'Chưa có video dựng xong nào cần đăng.' }) : null),
      el('p', { className: 'small muted ndnote' }, (late.length ? `Quá hạn nên không gợi ý: ${late.slice(0, 4).map(x => x.stt).join(', ')}${late.length > 4 ? '…' : ''}. ` : '') + (early ? `${early} video chưa tới ngày nên đăng. ` : '') +
        'Xếp theo khoảng ngày nên đăng trong kho ý tưởng, rồi theo độ đa dạng chủ đề; web không tự đo độ hot. Nhớ bật nhãn nội dung AI khi đăng.'));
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
      daysLeft(v) === null ? null : el('span', { className: 'tag ' + (daysLeft(v) < 0 ? 'bad' : daysLeft(v) <= 7 ? 'bad' : daysLeft(v) <= 21 ? 'warn' : 'none'), textContent: daysLeft(v) < 0 ? 'quá hạn' : `còn ${daysLeft(v)} ngày` }),
      topic ? el('span', { className: 'tag tp ' + cls, textContent: topic.split(',')[0] }) : null, act), more);
  }
  const card = (label, n, kind) => el('div', { className: 'tcard ' + kind }, el('span', { className: 'small muted', textContent: label }), el('b', { textContent: String(n) }));
  bindRedraw(draw); reloadPosts();
  draw(); loadDeadlines(draw);
  return [el('h1', { textContent: 'Việc cần làm' }), nd, numbersBox(), summary, el('div', { className: 'toolbar2' }, chips, topicBox, orientBox), list, missingBox(), cleanBox()].filter(Boolean);
}
addPage({ id: 'overview', title: 'Việc cần làm', render, saved: () => document.dispatchEvent(new Event('reload')) });
