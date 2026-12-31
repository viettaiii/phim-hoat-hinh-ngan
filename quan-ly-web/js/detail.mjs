// The panel for one video: content, posting, numbers, files.
import { state, remember, clock, el, media, today, toast, copy, save, mark, marked, planned, live, taken, built, stage, kindOf, num, dayFromNow, namesOf, platformsOf, posted, handled } from './core.mjs';
import { progressOf, sourceState, SOURCE_TEXT } from './logic.mjs';
import { ideaOf } from './ideas.mjs';
import { METRICS, KINDS, WIDE_KIND, TOPICS } from './config.mjs';
import { wideTools } from './wide.mjs';
import { sanPham } from './sanpham.mjs';

function field(video, key, rows, label = key, copyable = false) {
  const input = el(rows ? 'textarea' : 'input', { value: video[key] || '' });
  if (rows) input.rows = rows;
  input.setAttribute('aria-label', label);
  input.onchange = () => save(video, { [key]: input.value });
  return el('div', { className: 'field' }, el('div', { className: 'line' }, label,
    copyable ? el('button', { type: 'button', textContent: 'Chép', onclick: () => copy(input.value) }) : null), input);
}
const select = (options, value, onchange) => { const s = el('select', {}, ...options.map(([v, t]) => el('option', { value: v, textContent: t }))); s.value = value; s.onchange = () => onchange(s); return s; };

function content(video) {
  return [
    field(video, 'Tiêu đề', 0, 'Tiêu đề', true), field(video, 'Mô tả', 3, 'Mô tả', true), field(video, 'Hashtag', 0, 'Hashtag', true),
    el('div', { className: 'field' }, 'Khung hình', select([['d', 'Dọc 9:16'], ['n', 'Ngang 16:9']], kindOf(video) === WIDE_KIND ? 'n' : 'd', s => save(video, { 'Dạng video': s.value === 'n' ? WIDE_KIND : (kindOf(video) === WIDE_KIND ? '' : video['Dạng video']) }))),
    el('div', { className: 'field' }, 'Chủ đề', select([['', '(chưa chọn)'], ...Object.keys(TOPICS).map(t => [t, t])], video['Chủ đề'] || '', s => save(video, { 'Chủ đề': s.value }))),
    field(video, 'Ghi chú', 2)];
}

const button = (textContent, onclick, className = '') => el('button', { type: 'button', textContent, onclick, className });
const outside = (textContent, href) => el('a', { className: 'btn', textContent, href, target: '_blank', rel: 'noreferrer' });
// A date picker that only reports a complete date (typing the year fires several changes).
function datePicker(value, done) {
  const input = el('input', { type: 'date', value: /^\d+\/\d+\/\d{4}$/.test(value) ? value.split('/').reverse().map(x => x.padStart(2, '0')).join('-') : '' });
  input.setAttribute('aria-label', 'Ngày đăng');
  input.onchange = () => { if (input.value >= '2020') done(input.value.split('-').reverse().join('/')); };
  return input;
}
const step = (number, title, ...kids) => el('div', { className: 'step' }, el('div', { className: 'step-title' }, el('span', { className: 'num', textContent: number }), title), ...kids);

function platformRow(video, { name, upload }, redraw, editing) {
  const date = video['Ngày đăng ' + name] || '';
  const set = value => { editing.delete(name); mark(video, name, value); redraw(); };
  const choose = el('div', { className: 'choose' },
    button('Đăng hôm nay', () => set(today())), button('Hẹn ngày mai', () => set(dayFromNow(1))), el('span', { className: 'muted', textContent: 'hoặc' }), datePicker(date, set));
  if (!marked(video, name)) return el('div', { className: 'post' }, el('div', { className: 'line' }, el('strong', { textContent: name }), outside('Mở trang đăng', upload)), choose);
  const link = el('input', { value: video['Link ' + name] || '', placeholder: 'Dán link bài đăng' });
  link.onchange = () => { save(video, { ['Link ' + name]: link.value }); redraw(); };
  const url = video['Link ' + name];
  const later = planned(video, name);
  return el('div', { className: 'post' },
    el('div', { className: 'line' }, el('strong', { textContent: name }),
      el('span', { className: later ? 'warn' : 'good', textContent: later ? `Hẹn ${date}` : `✓ Đã đăng ${date}` })),
    el('div', { className: 'choose' }, button(editing.has(name) ? 'Đóng' : 'Sửa ngày', () => { editing.has(name) ? editing.delete(name) : editing.add(name); redraw(); }),
      button(later ? 'Hủy hẹn' : 'Bỏ đánh dấu', () => { if (confirm(`${later ? 'Hủy hẹn' : 'Bỏ đánh dấu'} ${name} của video ${video.STT}?`)) set(''); }),
      /^https?:\/\//.test(url) ? outside('Mở bài', url) : null),
    editing.has(name) ? choose : null, link);
}
function posting(video, redraw, editing) {
  const names = namesOf(video), left = names.filter(p => !marked(video, p));
  return [
    step('1', 'Tải file', el('div', { className: 'choose' },
      video._video ? el('a', { className: 'btn', textContent: video._videoNgang ? 'Tải video dọc' : 'Tải video', href: media(video._video) + '?download' })
        : el('span', { className: 'muted', textContent: taken(video) ? 'File video đã được dọn.' : 'Chưa có video, xem tab File.' }),
      video._videoNgang ? el('a', { className: 'btn', textContent: 'Tải video ngang (Facebook)', href: media(video._videoNgang) + '?download' }) : null,
      video._thumbNgang ? el('a', { className: 'btn', textContent: 'Tải thumbnail ngang', href: media(video._thumbNgang) + '?download' }) : null,
      video._video ? el('a', { className: 'btn', textContent: 'Tải cả gói (zip)', title: 'Video, thumbnail, phụ đề và nội dung bài đăng', href: '/api/package?stt=' + video.STT }) : null,
      video._giay > 180 ? el('span', { className: 'chip', style: 'background:var(--bad-bg);color:var(--bad)', textContent: '⚠ Dài ' + clock(video._giay) + ' (>3 phút: không vào Shorts)' }) : null,
      video.Thumbnail ? el('a', { className: 'btn', textContent: video._thumbNgang ? 'Tải thumbnail dọc' : 'Tải thumbnail', href: media(video.Thumbnail) + '?download' }) : null)),
    step('2', 'Chép nội dung', el('div', { className: 'choose' },
      button('Tiêu đề', () => copy(video['Tiêu đề'] || '')),
      button('Mô tả + hashtag', () => copy([video['Mô tả'], video.Hashtag].filter(Boolean).join('\n\n'))),
      button('Tất cả', () => copy([video['Tiêu đề'], video['Mô tả'], video.Hashtag].filter(Boolean).join('\n\n')))),
      el('div', { className: 'small muted', textContent: video['Tiêu đề'] || '' })),
    step('3', 'Đăng và đánh dấu',
      left.length > 1 ? el('div', { className: 'choose' }, button(left.length === names.length ? `Đăng cả ${left.length} hôm nay` : `Đăng ${left.length} nền tảng còn lại hôm nay`, () => {
        if (!confirm(`Đánh dấu video ${video.STT} đã đăng ${left.join(', ')}, ngày ${today()}?`)) return;
        for (const p of left) mark(video, p, today());
        redraw();
      })) : null,
      ...platformsOf(video).map(p => platformRow(video, p, redraw, editing)))];
}
function numbers(video) {
  return [
    el('div', { className: 'metrics small muted' }, el('span'), ...METRICS.map(m => el('span', { textContent: m }))),
    ...namesOf(video).map(name => el('div', { className: 'metrics' }, el('strong', { textContent: name }), ...METRICS.map(m => {
      const key = `${m} ${name}`, input = el('input', { value: video[key] || '', inputMode: 'numeric' });
      input.setAttribute('aria-label', key);
      const check = () => input.classList.toggle('bad', !!input.value.trim() && num(input.value) === null);
      input.onchange = () => { check(); save(video, { [key]: input.value.trim() }); };
      check();
      return input;
    }))),
    el('p', { className: 'small muted', textContent: 'Nên chấm sau 7 ngày. Nhập được 12.500, 1,2k hoặc 2tr.' }),
    video['Lượt xem sau 7 ngày'] ? field(video, 'Lượt xem sau 7 ngày') : null];
}
async function upload(video, file) {
  if (!file) return;
  const ext = file.name.split('.').pop().toLowerCase();
  if (video._voice && !confirm(`Video ${video.STT} đã có giọng đọc. Thay bằng file mới? (bản cũ vẫn được giữ lại)`)) return;
  toast('Đang tải lên...');
  const r = await fetch(`/api/voice?stt=${encodeURIComponent(video.STT)}&ext=${encodeURIComponent(ext)}`, { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: file });
  if (!r.ok) return toast((await r.json()).error);
  document.dispatchEvent(new Event('reload'));
  toast(`Đã lưu giọng cho video ${video.STT}`);
}
const script = (title, text) => !text ? null : el('div', { className: 'field' },
  el('div', { className: 'line' }, title, el('button', { type: 'button', textContent: 'Chép', onclick: () => copy(text) })), el('pre', { textContent: text }));
function files(video) {
  const input = el('input', { type: 'file', accept: '.mp3,.wav,.m4a', 'aria-label': 'Chọn file giọng đọc' });
  input.onchange = () => upload(video, input.files[0]);
  const drop = el('div', { className: 'drop' }, el('strong', { textContent: video._voice ? 'Giọng đọc đã tải lên (chọn file khác để thay)' : 'Tải giọng đọc: chọn hoặc kéo file vào đây' }), input,
    video._voice ? el('audio', { src: media(video._voice), controls: true, preload: 'none' }) : null);
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); upload(video, e.dataTransfer.files[0]); };
  return [
    el('p', { className: 'muted small', textContent: `${stage(video)} · thư mục ${video['Thư mục']}` }),
    script('Kịch bản', video._script),
    taken(video) ? null : drop];
}

// First tab is the script; "Số liệu" only appears once something is actually out.
const TABS = [['script', 'Kịch bản', files], ['posting', 'Đăng bài', posting], ['wide', 'Video ngang', wideTools, v => kindOf(v) === WIDE_KIND], ['content', 'Sửa nội dung', content], ['affiliate', 'Sản phẩm liên kết', sanPham], ['numbers', 'Số liệu', numbers, posted]];
const progressBar = video => el('ol', { className: 'progress', 'aria-label': 'Tiến trình của video' }, ...progressOf(video).map(s => el('li', { className: 'p-' + s.state }, el('span', { className: 'pdot', textContent: s.state === 'done' ? '✓' : '' }), s.label)));
export function detail(video) {
  const box = el('section', { className: 'panel detail' }), editing = new Set();
  let playing = false, wide = false;
  // posted everywhere: numbers are next; not built yet: the script and the voice upload matter
  const first = !built(video) ? 'script' : namesOf(video).every(p => live(video, p)) ? 'numbers' : 'posting';
  const usable = id => TABS.some(t => t[0] === id && (!t[3] || t[3](video)));
  const draw = () => {
    const current = usable(state.tab) ? state.tab : first;   // an old saved tab (File) or one this video does not have falls back
    const thumb = video.Thumbnail ? media(video.Thumbnail) : '';
    const preview = el(video._video ? 'button' : 'span', { className: 'preview' + (kindOf(video) === WIDE_KIND ? ' wide' : ''), title: video._video ? 'Xem video' : '' },
      thumb ? el('img', { src: thumb, alt: '', onerror: e => e.target.remove() }) : null, video._video ? el('span', { className: 'play', textContent: playing ? '✕' : '▶' }) : null);
    if (video._video) { preview.type = 'button'; preview.onclick = () => { playing = !playing; draw(); }; }
    const missing = namesOf(video).filter(p => !marked(video, p));
    box.replaceChildren(...[
      el('div', { className: 'head' }, preview, el('div', {}, el('h2', { textContent: `${video.STT}. ${video.Video}` }),
        el('div', { className: 'small muted', textContent: [kindOf(video), video._giay ? 'dọc ' + clock(video._giay) : '', video._giayNgang ? 'ngang ' + clock(video._giayNgang) : '', !built(video) ? stage(video) : missing.length ? 'còn thiếu ' + missing.join(', ') : 'đã đủ nền tảng'].filter(Boolean).join(' · ') }))),
      progressBar(video),
      (s => s === 'needs' && !handled(video) ? el('div', { className: 'alertbar' }, el('b', { textContent: 'Chưa nên đăng: ' }), 'nguồn của đề tài này còn ở trạng thái cần kiểm trong kho ý tưởng. Đọc nguồn gốc rồi mới đăng.') : null)(sourceState(ideaOf(video.STT))),
      playing && video._videoNgang ? el('div', { className: 'choose' }, button('Bản dọc', () => { wide = false; draw(); }), button('Bản ngang', () => { wide = true; draw(); })) : null,
      playing ? el('video', { className: (wide && video._videoNgang) || kindOf(video) === WIDE_KIND ? 'player wide' : 'player', src: media(wide && video._videoNgang ? video._videoNgang : video._video), poster: wide ? '' : thumb, controls: true, autoplay: true }) : null,
      el('div', { className: 'tabs' }, ...TABS.filter(t => !t[3] || t[3](video)).map(([id, title]) => el('button', { type: 'button', textContent: title, className: id === current ? 'on' : '', onclick: () => { state.tab = id; remember(); draw(); } }))),
      ...TABS.find(t => t[0] === current)[2](video, draw, editing)].filter(Boolean));
  };
  draw();
  return box;
}
