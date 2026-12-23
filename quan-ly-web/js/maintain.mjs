// Small upkeep boxes shown on "Việc cần làm": numbers to enter, data that is missing, disk clean-up.
// Each builder returns an element, or null when there is nothing to show.
import { state, el, save, live, daysSince, num, namesOf, toast } from './core.mjs';
import { METRICS, METRIC_DAYS, KINDS, TOPICS, KIND_OF_TOPIC } from './config.mjs';

const section = (title, hint, ...kids) => el('div', { className: 'maint' }, el('h3', { textContent: title }, el('span', { className: 'small muted', textContent: ' ' + hint })), ...kids);
// Folded by default: long lists should not push the main work off the screen.
const fold = (title, hint, ...kids) => el('details', { className: 'maint foldbox' }, el('summary', {}, el('b', { textContent: title }), el('span', { className: 'small muted', textContent: ' ' + hint })), ...kids);
const gb = bytes => bytes >= 1 << 30 ? (bytes / (1 << 30)).toFixed(1) + ' GB' : Math.max(1, Math.round(bytes / (1 << 20))) + ' MB';

// ---------- 1. numbers to enter (2 to 14 days after posting) ----------
export function numbersBox() {
  const due = [], old = [];
  for (const v of state.videos) for (const p of namesOf(v)) {
    if (!live(v, p) || num(v['Xem ' + p]) !== null) continue;
    const d = daysSince(v['Ngày đăng ' + p]);
    if (Number.isNaN(d) || d < METRIC_DAYS[0]) continue;
    (d <= METRIC_DAYS[1] ? due : old).push({ v, p, d });
  }
  if (!due.length) return null;
  due.sort((a, b) => b.d - a.d || Number(a.v.STT) - Number(b.v.STT));
  const row = ({ v, p, d }) => {
    const keys = METRICS.map(m => `${m} ${p}`);
    const inputs = keys.map((k, i) => { const input = el('input', { value: v[k] || '', inputMode: 'numeric', placeholder: METRICS[i], className: 'mini' }); input.setAttribute('aria-label', k); return input; });
    const commit = () => {
      const changes = {};
      inputs.forEach((input, i) => { const t = input.value.trim(), bad = !!t && num(t) === null; input.classList.toggle('bad', bad); if (!bad) changes[keys[i]] = t; });
      if (inputs.some(i => i.classList.contains('bad'))) return toast('Có ô nhập sai, chỉ nhận 12.500, 1,2k hoặc 2tr');
      save(v, changes);
    };
    // pasting "1200 35 4 9" into the first box fills all four and saves
    inputs[0].addEventListener('paste', e => {
      const parts = (e.clipboardData?.getData('text') || '').trim().split(/[\s;]+/).filter(Boolean);
      if (parts.length < 2) return;
      e.preventDefault(); parts.slice(0, inputs.length).forEach((t, i) => { inputs[i].value = t; }); commit();
    });
    inputs.forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); }));
    const link = v['Link ' + p];
    return el('div', { className: 'qline numrow' }, el('div', { className: 'qmain' },
      el('span', {}, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }), el('span', { className: 'hint small muted', textContent: `${p} · đăng ${d} ngày trước` }))),
      /^https?:\/\//.test(link) ? el('a', { className: 'btn', textContent: 'Mở bài', href: link, target: '_blank', rel: 'noreferrer' }) : null,
      el('div', { className: 'numin' }, ...inputs, el('button', { type: 'button', className: 'primary', textContent: 'Lưu', onclick: commit })));
  };
  return fold(`Cần nhập số liệu (${due.length} mục)`, `đăng ${METRIC_DAYS[0]}-${METRIC_DAYS[1]} ngày trước, chưa có số Xem. Dán "xem thích bình luận chia sẻ" cách nhau bằng khoảng trắng vào ô đầu.`,
    el('div', { className: 'panel' }, ...due.slice(0, 8).map(row), due.length > 8 ? el('div', { className: 'small muted', style: 'padding:8px 12px', textContent: `Còn ${due.length - 8} mục nữa, nhập xong sẽ hiện tiếp.` }) : null),
    old.length ? el('p', { className: 'small muted', textContent: `${old.length} mục đăng quá ${METRIC_DAYS[1]} ngày chưa có số liệu, không nhắc (nhập ở tab Số liệu của từng video nếu muốn).` }) : null);
}

// ---------- 4. data that is missing ----------
export function missingBox() {
  const gaps = state.videos.filter(v => !v['Dạng video'] || !v['Chủ đề'] || !v.Thumbnail);
  if (!gaps.length) return null;
  const guess = v => !v['Dạng video'] && KIND_OF_TOPIC[v['Chủ đề']];
  const fillable = gaps.filter(guess);
  const pick = (options, value, onchange) => { const s = el('select', {}, el('option', { value: '', textContent: '(chưa chọn)' }), ...options.map(o => el('option', { value: o, textContent: o }))); s.value = value || ''; s.onchange = () => onchange(s.value); return s; };
  const row = v => el('div', { className: 'qline numrow' }, el('div', { className: 'qmain' },
    el('span', {}, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }), v.Thumbnail ? null : el('span', { className: 'hint small warn', textContent: 'thiếu thumbnail' }))),
    el('div', { className: 'numin' }, pick(KINDS, v['Dạng video'], x => save(v, { 'Dạng video': x })), pick(Object.keys(TOPICS), v['Chủ đề'], x => save(v, { 'Chủ đề': x }))));
  return fold(`Dữ liệu còn thiếu (${gaps.length} video)`, 'Dạng video và Chủ đề dùng để so sánh số liệu; thiếu thumbnail thì làm lại ảnh bìa.',
    fillable.length ? el('div', { className: 'actions', style: 'margin-bottom:8px' }, el('button', { type: 'button', className: 'primary',
      title: 'Lịch sử → Lịch sử / dân gian; Tâm lý, Khoa học, Lừa đảo, Tết → Kiến thức; Đời thường → Đời thường',
      textContent: `Điền Dạng video theo chủ đề (${fillable.length})`,
      onclick: () => { if (confirm(`Điền "Dạng video" cho ${fillable.length} video theo chủ đề của chúng? Bạn vẫn sửa lại từng cái được.`)) fillable.forEach(v => save(v, { 'Dạng video': guess(v) })); } })) : null,
    el('div', { className: 'panel' }, ...gaps.slice(0, 12).map(row), gaps.length > 12 ? el('div', { className: 'small muted', style: 'padding:8px 12px', textContent: `Còn ${gaps.length - 12} video nữa.` }) : null));
}

// ---------- 2. disk clean-up ----------
export function cleanBox() {
  const box = el('div'), state2 = { mp4: false };
  const draw = async () => {
    let r;
    try { r = await (await fetch(`/api/don?mp4=${state2.mp4 ? 1 : 0}`)).json(); } catch { return; }
    const bytes = r.items.reduce((s, x) => s + x.bytes, 0);
    if (!r.items.length) { box.replaceChildren(); return; }
    const keep = el('input', { type: 'checkbox', checked: state2.mp4, style: 'width:auto', onchange: e => { state2.mp4 = e.target.checked; draw(); } });
    box.replaceChildren(section(`Dọn file: có thể giải phóng ${gb(bytes)}`, `${r.items.length} video đã đăng đủ nền tảng từ ${r.days} ngày trước`,
      el('div', { className: 'panel', style: 'padding:12px 14px' },
        el('p', { className: 'small', style: 'margin:0 0 8px', textContent: 'Xóa khung hình, ảnh tạm và âm thanh tạm; dựng lại được từ mã nguồn. Giữ dòng trong bảng, kịch bản, giọng đọc, phụ đề, thumbnail và (mặc định) cả file MP4. Video chưa đăng đủ không bị đụng tới.' }),
        el('label', { className: 'small', style: 'display:flex;gap:6px;align-items:center;margin-bottom:8px' }, keep, 'Xóa luôn cả file MP4 (cần lưu bản video ở nơi khác trước)'),
        el('details', { className: 'small muted' }, el('summary', { textContent: 'Xem danh sách' }), el('div', { textContent: r.items.map(x => `${x.stt}: ${gb(x.bytes)}`).join(' · ') })),
        el('div', { className: 'actions', style: 'margin-top:8px' }, el('button', { type: 'button', className: 'primary', textContent: 'Dọn ngay', onclick: async () => {
          if (!confirm(`Xóa ${r.items.reduce((s, x) => s + x.count, 0)} file (khoảng ${gb(bytes)}) của ${r.items.length} video${state2.mp4 ? ', KÈM file MP4' : ''}?\nKhông hoàn tác được. Dựng lại video phải chạy lại từ đầu.`)) return;
          const res = await fetch('/api/don', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mp4: state2.mp4 }) });
          const out = await res.json();
          toast(res.ok ? `Đã dọn ${out.files} file, ${gb(out.bytes)}` : 'Không dọn được: ' + out.error);
          state2.mp4 = false; draw(); document.dispatchEvent(new Event('reload'));
        } })))));
  };
  draw();
  return box;
}
