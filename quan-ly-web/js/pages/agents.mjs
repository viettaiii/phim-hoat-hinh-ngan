// Page "Luồng agent": swimlane diagram drawn from /agents.json. To add an agent or a step, edit that file only.
// Layout: one lane per agent, one column per step depth (a step sits one column after the latest step it follows).
import { addPage, el, state } from '../core.mjs';

const KIND = { you: 'you', ql: 'ql', agent: 'agent', outside: 'agent' };
const NS = 'http://www.w3.org/2000/svg';
const X0 = 104, CW = 98, LH = 92, BW = 90, BH = 60;
let data = null, failed = '', status = {}, timer = null, tab = 'flow';
const STATE = { working: ['Đang làm', 'ok'], waiting: ['Chờ bạn', 'warn'], blocked: ['Bị chặn', 'bad'], idle: ['Rảnh', ''], error: ['Lỗi file', 'bad'] };
const STALE_MIN = 180;
const ago = iso => { const m = Math.round((Date.now() - new Date(iso)) / 60000); return isNaN(m) ? 'chưa rõ' : m < 1 ? 'vừa xong' : m < 60 ? m + ' phút trước' : m < 1440 ? Math.floor(m / 60) + ' giờ trước' : Math.floor(m / 1440) + ' ngày trước'; };
const age = iso => (Date.now() - new Date(iso)) / 60000;
async function loadStatus() { try { status = await (await fetch('/api/trang-thai', { cache: 'no-store' })).json(); } catch { status = {}; } }

const sv = (tag, attrs = {}, ...kids) => { const n = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); n.append(...kids); return n; };
const wrap = (text, max) => text.split(' ').reduce((rows, w) => { const last = rows[rows.length - 1]; (last && (last + ' ' + w).length <= max) ? rows[rows.length - 1] = last + ' ' + w : rows.push(w); return rows; }, []);

// Pure layout, easy to test: returns the steps with lane, column and the ids they follow.
export function layout({ agents, steps }) {
  const lane = Object.fromEntries(agents.map((a, i) => [a.id, i])), byId = {}, used = new Set();
  steps.forEach((s, i) => {
    if (lane[s.agent] === undefined) throw new Error(`Bước "${s.id}": không có agent "${s.agent}"`);
    const after = s.after || (i ? [steps[i - 1].id] : []);
    for (const id of after) if (!byId[id]) throw new Error(`Bước "${s.id}": bước đi trước "${id}" chưa khai báo hoặc đứng sau`);
    let col = after.length ? Math.max(...after.map(id => byId[id].col)) + 1 : 0;
    while (used.has(lane[s.agent] + ':' + col)) col++;          // never two boxes in one cell
    used.add(lane[s.agent] + ':' + col);
    byId[s.id] = { ...s, lane: lane[s.agent], col, after, n: i + 1 };
  });
  return steps.map(s => byId[s.id]);
}

function diagram({ agents, steps }) {
  const laid = layout({ agents, steps }), cols = Math.max(...laid.map(s => s.col)) + 1;
  const W = X0 + CW * cols + 10, H = LH * agents.length, byId = Object.fromEntries(laid.map(s => [s.id, s]));
  const cx = s => X0 + s.col * CW + CW / 2, cy = s => s.lane * LH + LH / 2;
  const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'flowSvg', role: 'img', 'aria-label': 'Sơ đồ luồng agent' });
  svg.append(sv('defs', {}, sv('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, sv('path', { d: 'M0 0L10 5L0 10z', class: 'arrowHead' }))));
  agents.forEach((a, i) => {
    svg.append(sv('rect', { x: 0, y: i * LH, width: W, height: LH, class: 'lane' + (a.type === 'outside' ? ' off' : '') + (i % 2 ? ' alt' : '') }));
    const rows = wrap(a.name, 13), t = sv('text', { x: 10, y: i * LH + LH / 2, class: 'laneName' });
    rows.forEach((row, k) => t.append(sv('tspan', { x: 10, dy: k === 0 ? `${-(rows.length - 1) * 0.6}em` : '1.2em' }, row)));
    svg.append(t);
    if (!laid.some(s => s.agent === a.id)) svg.append(sv('text', { x: X0 + 10, y: i * LH + LH / 2, class: 'offNote' }, a.role));
  });
  for (const s of laid) for (const id of s.after) {
    const a = byId[id], x1 = cx(a) + BW / 2, x2 = cx(s) - BW / 2, mid = (x1 + x2) / 2;
    svg.append(sv('path', { d: `M${x1} ${cy(a)} H${mid} V${cy(s)} H${x2 - 1}`, class: 'arrow', 'marker-end': 'url(#arr)' }));
  }
  let gate = 0;
  for (const s of laid) {
    const type = agents[s.lane].type, g = sv('g', { class: 'node ' + (s.gate ? 'gate' : KIND[type] || 'agent') }), x = cx(s) - BW / 2, y = cy(s) - BH / 2;
    const rows = s.lines || wrap(s.title, 14), t = sv('text', { x: cx(s), y: cy(s), class: 'nodeText' });
    g.append(sv('rect', { x, y, width: BW, height: BH, rx: 9 }));
    rows.forEach((row, k) => t.append(sv('tspan', { x: cx(s), dy: k === 0 ? `${-(rows.length - 1) * 0.6 + 0.35}em` : '1.2em' }, row)));
    g.append(t);
    if (s.gate) g.append(sv('text', { x: x + BW - 4, y: y - 4, class: 'gateNo', 'text-anchor': 'end' }, 'Cổng ' + ++gate));
    svg.append(g);
  }
  return el('div', { className: 'flowScroll' }, svg);
}

const node = (s, agents) => el('li', { className: 'flowStep ' + (s.gate ? 'gate' : KIND[agents[s.lane].type] || 'agent') },
  el('span', { className: 'flowNum', textContent: String(s.n) }),
  el('div', {}, el('div', { className: 'small muted', textContent: agents[s.lane].name }), el('b', { textContent: s.title }), el('p', { className: 'small', textContent: s.text || '' })));

function board(agents) {
  const shown = agents.filter(a => a.type !== 'you');
  return el('div', { className: 'statusGrid' }, ...shown.map(a => {
    const st = status[a.id], [label, tone] = STATE[st?.state] || ['Chưa báo', ''], stale = st?.updated && age(st.updated) > STALE_MIN;
    return el('div', { className: 'panel statusCard' + (stale ? ' stale' : '') },
      el('div', { className: 'statusHead' }, el('b', { textContent: a.name }), el('span', { className: 'chip ' + tone, textContent: label })),
      el('p', { className: 'small', textContent: st?.task || 'Agent này chưa ghi trạng thái.' }),
      st?.waiting ? el('p', { className: 'small warn', textContent: 'Đang chờ: ' + st.waiting }) : null,
      el('p', { className: 'small muted', textContent: st?.updated ? 'Cập nhật ' + ago(st.updated) + (stale ? ' (đã lâu, có thể cũ)' : '') : '' }));
  }));
}

function authority({ agents, authority: au = {} }) {
  const by = l => agents.filter(a => a.layer === l);
  const card = a => el('div', { className: 'authCard ' + a.layer },
    el('span', { className: 'authIcon', 'aria-hidden': 'true', textContent: a.icon || '•' }),
    el('b', { textContent: a.name }),
    el('p', { className: 'small muted', textContent: a.tagline || '' }),
    el('div', { className: 'authBadges' }, ...(a.badges || []).map(b => el('span', { className: 'chip', textContent: b }))));
  const link = text => el('div', { className: 'authLink small muted' }, el('span', { 'aria-hidden': 'true', textContent: '↓' }), text ? ' ' + text : '');
  const layer = l => el('div', { className: 'authRow' }, ...by(l).map(card));
  return el('div', { className: 'panel authWrap' },
    layer('ceo'), link(au.ceo_to_manager), layer('manager'), link(au.manager_to_workers),
    el('div', { className: 'authGate' }, el('div', { className: 'small warn', textContent: au.gates || '' }), layer('worker')),
    el('div', { className: 'authLink small muted' }, el('span', { 'aria-hidden': 'true', textContent: '⇅' })),
    el('div', { className: 'authOutside' }, layer('outside'), el('p', { className: 'small muted', textContent: au.outside || '' })));
}

function render() {
  const box = el('div', {});
  if (failed) box.append(el('p', { className: 'warn', textContent: failed }));
  else if (!data) box.append(el('p', { className: 'muted', textContent: 'Đang tải…' }));
  else try {
    const laid = layout(data);
    box.append(
      el('h3', { textContent: 'Trạng thái các agent' }), board(data.agents),
      el('div', { className: 'pills', role: 'group', 'aria-label': 'Kiểu sơ đồ', style: 'margin:6px 0 10px' },
        el('button', { type: 'button', className: 'pill' + (tab === 'flow' ? ' on' : ''), textContent: 'Quy trình', onclick: () => { tab = 'flow'; document.getElementById('page').replaceChildren(...render()); } }),
        el('button', { type: 'button', className: 'pill' + (tab === 'auth' ? ' on' : ''), textContent: 'Quyền hạn', onclick: () => { tab = 'auth'; document.getElementById('page').replaceChildren(...render()); } })),
      ...(tab === 'auth' ? [authority(data)] : [
      el('div', { className: 'panel', style: 'padding:10px;margin-bottom:14px' }, diagram(data),
        el('div', { className: 'flowLegend small muted', style: 'padding:6px 8px 0' },
          el('span', { className: 'dot you' }), 'Bạn  ', el('span', { className: 'dot gate' }), 'Cổng duyệt  ', el('span', { className: 'dot agent' }), 'Agent làm việc  ', el('span', { className: 'dot ql' }), 'Agent QL')),
      el('h3', { textContent: 'Mô tả từng bước' }),
      el('div', { className: 'panel', style: 'padding:14px 18px;margin-bottom:14px' }, el('ol', { className: 'flow' }, ...laid.map(s => node(s, data.agents))))]),
      el('h3', { textContent: 'Vai trò từng agent' }),
      el('div', { className: 'panel', style: 'padding:6px 18px' }, ...data.agents.map(a => el('p', { style: 'margin:10px 0' }, el('b', { textContent: a.name + ': ' }), a.role))));
  } catch (e) { box.append(el('p', { className: 'warn', textContent: 'agents.json sai: ' + e.message })); }
  clearInterval(timer);
  timer = setInterval(async () => { if (state.page !== 'agents') return clearInterval(timer); await loadStatus(); document.getElementById('page').replaceChildren(...render()); }, 20000);
  if (!data && !failed) Promise.all([fetch('/agents.json', { cache: 'no-store' }), loadStatus()]).then(([r]) => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(d => { data = d; document.getElementById('page').replaceChildren(...render()); }, e => { failed = 'Không đọc được agents.json: ' + e.message + '. Nếu là 404, tắt rồi mở lại Mo-quan-ly.command để server nhận file mới.'; document.getElementById('page').replaceChildren(...render()); });
  return [el('h2', { textContent: 'Luồng agent' }),
    el('p', { className: 'muted', textContent: 'Sơ đồ vẽ từ agents.json; bảng trạng thái đọc từ thư mục trang-thai/ (mỗi agent tự ghi file của mình), tự làm mới 20 giây một lần.' }), box];
}
addPage({ id: 'agents', title: 'Luồng agent', render });
