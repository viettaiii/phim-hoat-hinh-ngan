// The panel for one video: content, posting, numbers, files.
import { state, el, media, today, toast, copy, save, posted, stage, kindOf, num } from './core.mjs';
import { PLATFORMS, NAMES, METRICS, KINDS } from './config.mjs';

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
  const thumb = video.Thumbnail ? media(video.Thumbnail) : '';
  return [
    video._video ? el('video', { className: 'player', src: media(video._video), poster: thumb, controls: true, preload: 'none' })
      : thumb ? el('img', { className: 'player', src: thumb, alt: video.Video }) : null,
    el('div', { className: 'actions' }, el('button', { type: 'button', className: 'primary', textContent: 'Chép tất cả',
      onclick: () => copy([video['Tiêu đề'], video['Mô tả'], video.Hashtag].filter(Boolean).join('\n\n')) })),
    field(video, 'Tiêu đề', 0, 'Tiêu đề', true), field(video, 'Mô tả', 3, 'Mô tả', true), field(video, 'Hashtag', 0, 'Hashtag', true),
    el('div', { className: 'field' }, 'Dạng video', select([['', '(chưa chọn)'], ...KINDS.map(k => [k, k])], kindOf(video), s => save(video, { 'Dạng video': s.value }))),
    field(video, 'Ghi chú', 2)];
}
function posting(video, redraw) {
  const all = el('button', { type: 'button', className: 'primary', textContent: 'Đã đăng cả ' + NAMES.length, onclick: () => {
    const changes = {};
    for (const p of NAMES) if (video[p] !== 'Đã đăng') Object.assign(changes, { [p]: 'Đã đăng', ['Ngày đăng ' + p]: video['Ngày đăng ' + p] || today() });
    if (!Object.keys(changes).length) return toast('Đã đăng đủ rồi');
    if (!confirm(`Đánh dấu video ${video.STT} đã đăng mọi nền tảng, ngày ${today()}?`)) return;
    save(video, changes); redraw();
  } });
  return [el('div', { className: 'actions' }, all), ...PLATFORMS.map(({ name }) => {
    const date = el('input', { value: video['Ngày đăng ' + name] || '', placeholder: 'Ngày đăng (dd/mm/yyyy)' });
    const link = el('input', { className: 'wide', value: video['Link ' + name] || '', placeholder: 'Dán link bài đăng' });
    const status = select([['Chưa', 'Chưa'], ['Đã đăng', 'Đã đăng']], video[name] === 'Đã đăng' ? 'Đã đăng' : 'Chưa', s => {
      date.value = s.value === 'Đã đăng' ? date.value || today() : '';
      s.classList.toggle('done', s.value === 'Đã đăng');
      save(video, { [name]: s.value, ['Ngày đăng ' + name]: date.value });
    });
    status.classList.toggle('done', status.value === 'Đã đăng');
    date.onchange = () => save(video, { ['Ngày đăng ' + name]: date.value });
    link.onchange = () => save(video, { ['Link ' + name]: link.value });
    const url = video['Link ' + name];
    return el('div', { className: 'platform' }, el('strong', { textContent: name }), status, date,
      /^https?:\/\//.test(url) ? el('a', { className: 'btn', href: url, target: '_blank', rel: 'noreferrer', textContent: 'Mở bài' }) : el('span'), link);
  })];
}
function numbers(video) {
  return [
    el('div', { className: 'metrics small muted' }, el('span'), ...METRICS.map(m => el('span', { textContent: m }))),
    ...NAMES.map(name => el('div', { className: 'metrics' }, el('strong', { textContent: name }), ...METRICS.map(m => {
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
  const input = el('input', { type: 'file', accept: '.mp3,.wav,.m4a' });
  input.onchange = () => upload(video, input.files[0]);
  const drop = el('div', { className: 'drop' }, el('strong', { textContent: video._voice ? 'Giọng đọc đã tải lên (chọn file khác để thay)' : 'Tải giọng đọc: chọn hoặc kéo file vào đây' }), input,
    video._voice ? el('audio', { src: media(video._voice), controls: true, preload: 'none' }) : null);
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); upload(video, e.dataTransfer.files[0]); };
  return [
    el('p', { className: 'muted small', textContent: `${stage(video)} · thư mục ${video['Thư mục']}` }),
    el('div', { className: 'actions' },
      video._video ? el('a', { className: 'btn', textContent: 'Tải video', href: media(video._video) + '?download' }) : null,
      video.Thumbnail ? el('a', { className: 'btn', textContent: 'Tải thumbnail', href: media(video.Thumbnail) + '?download' }) : null),
    script('Kịch bản gắn thẻ (dán vào ElevenLabs v3)', video._tagged), script('Kịch bản sạch', video._script),
    posted(video) ? null : drop];
}

const TABS = [['content', 'Nội dung', content], ['posting', 'Đăng bài', posting], ['numbers', 'Số liệu', numbers], ['files', 'File', files]];
export function detail(video) {
  const box = el('section', { className: 'panel detail' });
  const draw = () => {
    // not built yet: the script and the voice upload are what matter
    const current = state.tab || (video._video || posted(video) ? 'content' : 'files');
    box.replaceChildren(el('h2', { textContent: `${video.STT}. ${video.Video}` }),
      el('div', { className: 'tabs' }, ...TABS.map(([id, title]) => el('button', { type: 'button', textContent: title, className: id === current ? 'on' : '', onclick: () => { state.tab = id; draw(); } }))),
      ...TABS.find(t => t[0] === current)[2](video, draw).filter(Boolean));
  };
  draw();
  return box;
}
