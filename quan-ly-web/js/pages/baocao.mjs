// Page "Báo cáo": the Manager's end-of-day reports (bao-cao/YYYY-MM-DD.md), read-only. Pick a day; the newest is shown first.
import { addPage, el } from '../core.mjs';
import { parseMarkdown, mdNodes } from '../markdown.mjs';

let days = null, current = '', cache = {}, failed = '';
const label = d => d.split('-').reverse().join('/');
async function loadList() { try { days = (await (await fetch('/api/bao-cao', { cache: 'no-store' })).json()).days || []; failed = ''; } catch { days = []; failed = 'Không đọc được danh sách báo cáo (server cần chạy lại sau khi cập nhật?).'; } }
async function loadDay(d) { if (cache[d] !== undefined) return cache[d]; try { const r = await fetch('/api/bao-cao/' + encodeURIComponent(d), { cache: 'no-store' }); cache[d] = r.ok ? (await r.json()).noiDung : ''; } catch { cache[d] = ''; } return cache[d]; }

function render() {
  const head = el('div', { className: 'bchead' }), body = el('div', { className: 'panel pad md' }), heading = el('h1', { textContent: 'Báo cáo' });
  const draw = async () => {
    const list = days || [];
    if (!list.length) { head.replaceChildren(); body.replaceChildren(el('div', { className: 'empty', textContent: failed || 'Chưa có báo cáo' })); return; }
    if (!list.includes(current)) current = list[0];
    const sel = el('select', { 'aria-label': 'Chọn ngày báo cáo', onchange: () => { current = sel.value; draw(); } }, ...list.map(d => el('option', { value: d, textContent: label(d) + (d === list[0] ? ' (mới nhất)' : ''), selected: d === current })));
    head.replaceChildren(el('span', { className: 'small muted', textContent: 'Ngày' }), sel, el('span', { className: 'small muted', textContent: `${list.length} báo cáo, do Manager ghi, chỉ đọc` }));
    const text = await loadDay(current);
    body.replaceChildren(...(text ? mdNodes(parseMarkdown(text)) : [el('div', { className: 'empty', textContent: 'Chưa có báo cáo' })]));
  };
  loadList().then(draw);
  return [heading, head, body];
}
addPage({ id: 'baocao', title: 'Báo cáo', render });
