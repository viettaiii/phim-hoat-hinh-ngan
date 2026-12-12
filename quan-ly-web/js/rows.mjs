// One compact line for a video, used by every list. With onchip, the platform chips are buttons.
import { el, clock, media, stage, kindOf, due, nextPart, built, marked, planned, shortDate } from './core.mjs';
import { PLATFORMS } from './config.mjs';

function chip(v, { name, short }, onchip) {
  const date = v['Ngày đăng ' + name] || '';
  const [kind, text, tip] = planned(v, name) ? ['plan', `${short} ${shortDate(date)}`, `${name}: hẹn ${date}`]
    : marked(v, name) ? ['ok', `✓ ${short}`, `${name}: đã đăng ${date}`]
    : ['', short, `${name}: chưa đăng`];
  const node = el(onchip ? 'button' : 'span', { className: 'chip ' + kind, textContent: text, title: onchip ? `${tip}. Bấm để ${marked(v, name) ? 'bỏ đánh dấu' : 'đánh dấu đăng hôm nay'}.` : tip });
  if (onchip) { node.type = 'button'; node.onclick = () => onchip(v, name); }
  return node;
}
export function row(v, { selected = false, onclick, onchip, note, plain = false } = {}) {
  const hint = note || (nextPart(v) ? 'Phần trước đã đăng, nên đăng sớm' : due(v).length ? 'Đến hạn nhập số' : !built(v) ? stage(v) : '');
  return el('div', { className: 'row' + (selected ? ' on' : '') },
    el('button', { type: 'button', className: 'open', onclick, title: kindOf(v) },
      v.Thumbnail ? el('img', { className: 'thumb', src: media(v.Thumbnail), alt: '', loading: 'lazy' }) : el('span', { className: 'thumb' }),
      el('span', {}, el('span', { className: 'title', textContent: `${v.STT}. ${v.Video}` }),
        hint ? el('span', { className: 'hint small ' + (plain ? 'muted' : 'warn'), textContent: hint }) : null)),
    v._giay ? el('span', { className: 'len', title: v._giay > 180 ? 'Dài hơn 3 phút: không vào Shorts' : 'Độ dài video', style: v._giay > 180 ? 'color:#c33;font-weight:700' : '', textContent: clock(v._giay) + (v._giay > 180 ? ' ⚠' : '') }) : null,
    el('span', { className: 'chips' }, ...PLATFORMS.map(p => chip(v, p, onchip))));
}
