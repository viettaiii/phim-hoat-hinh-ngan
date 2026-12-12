// Independent landscape (16:9) videos: their own topics and scripts, never a re-cut of a short.
import { state, addPage, el, media, clock, go, marked, planned, shortDate, kindOf } from '../core.mjs';
import { NAMES, WIDE_KIND } from '../config.mjs';

const isWide = v => kindOf(v) === WIDE_KIND;
const chip = (v, name) => {
  const date = v['Ngày đăng ' + name] || '';
  const [kind, text] = planned(v, name) ? ['plan', `${name} hẹn ${shortDate(date)}`] : marked(v, name) ? ['ok', `✓ ${name} ${date}`] : ['', `${name}: chưa`];
  return el('span', { className: 'chip ' + kind, textContent: text });
};
function wideRow(v) {
  const hint = !v._video ? 'Chưa dựng xong' : '';
  return el('div', { className: 'row wide-row' },
    el('button', { type: 'button', className: 'open', onclick: () => go('videos', v.STT) },
      v.Thumbnail ? el('img', { className: 'thumb', src: media(v.Thumbnail), alt: '', loading: 'lazy' }) : el('span', { className: 'thumb' }),
      el('span', {}, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }),
        el('span', { className: 'hint small muted', textContent: [v._giay ? 'Dài ' + clock(v._giay) : '', hint].filter(Boolean).join(' · ') }))),
    el('span', { className: 'chips' }, ...NAMES.map(n => chip(v, n))),
    v._video ? el('a', { className: 'btn', textContent: 'Tải video', href: media(v._video) + '?download' }) : null);
}
function render() {
  const mine = state.videos.filter(isWide).sort((a, b) => Number(b.STT) - Number(a.STT));
  const old = state.videos.filter(v => !isWide(v) && v._videoNgang).sort((a, b) => Number(b.STT) - Number(a.STT));
  const total = mine.reduce((s, v) => s + v._giay, 0);
  return [el('h1', { textContent: 'Video ngang' }),
    el('p', { className: 'muted small', textContent: `Video ngang 16:9 làm riêng, nội dung khác hẳn video short. ${mine.length} video, tổng ${clock(total) || '0:00'}. Nhờ mình làm khi cần: mỗi video ngang có chủ đề, kịch bản và giọng đọc riêng.` }),
    el('div', { className: 'panel' }, ...(mine.length ? mine.map(wideRow) : [el('div', { className: 'empty', textContent: 'Chưa có video ngang độc lập nào. Hãy yêu cầu để mình đề xuất chủ đề riêng.' })])),
    old.length ? el('h3', { textContent: `Bản ngang thử theo cách cũ (${old.length})` }) : null,
    old.length ? el('div', { className: 'panel' }, ...old.map(v => el('div', { className: 'row' },
      el('button', { type: 'button', className: 'open', onclick: () => go('videos', v.STT) },
        v._thumbNgang ? el('img', { className: 'thumb', src: media(v._thumbNgang), alt: '', loading: 'lazy', style: 'width:72px;height:40px' }) : el('span', { className: 'thumb' }),
        el('span', {}, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }), el('span', { className: 'hint small muted', textContent: `Chuyển khổ từ video dọc · ngang ${clock(v._giayNgang)}` }))),
      el('a', { className: 'btn', textContent: 'Tải', href: media(v._videoNgang) + '?download' })))) : null].filter(Boolean);
}
addPage({ id: 'ngang', title: 'Video ngang', count: () => state.videos.filter(isWide).length, render });
