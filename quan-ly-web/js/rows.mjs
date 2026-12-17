// One compact line for a video, used by every list. With onchip, the platform chips are buttons.
import { el, isWide, clock, media, stage, kindOf, nextPart, built, marked, planned, shortDate, platformsOf } from './core.mjs';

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
  const hint = note || (nextPart(v) ? 'Phần trước đã đăng, nên đăng sớm' : !built(v) ? stage(v) : '');
  return el('div', { className: 'row' + (selected ? ' on' : '') },
    el('button', { type: 'button', className: 'open', onclick, title: kindOf(v) },
      v.Thumbnail ? el('img', { className: 'thumb' + (isWide(v) ? ' wide' : ''), src: media(v.Thumbnail), alt: '', loading: 'lazy', onerror: e => e.target.replaceWith(el('span', { className: 'thumb' + (isWide(v) ? ' wide' : ''), title: 'Chưa có thumbnail' })) }) : el('span', { className: 'thumb' + (isWide(v) ? ' wide' : '') }),
      el('span', {}, el('span', { className: 'title' }, el('span', { className: 'ob ' + (isWide(v) ? 'h' : 'v'), textContent: isWide(v) ? '16:9' : '9:16' }), ` ${v.STT}. ${v.Video}`),
        hint ? el('span', { className: 'hint small ' + (plain ? 'muted' : 'warn'), textContent: hint }) : null)),
    v._giay ? (() => { const bad = !isWide(v) && v._giay > 180; return el('span', { title: bad ? 'Dài hơn 3 phút: không vào Shorts' : isWide(v) && v._giay < 510 ? 'Video ngang nên dài hơn 8:30' : 'Độ dài video', className: 'len' + (bad || (isWide(v) && v._giay < 510) ? ' bad-text' : ''), textContent: clock(v._giay) + (bad ? ' ⚠' : '') }); })() : null,
    el('span', { className: 'chips' }, ...platformsOf(v).map(p => chip(v, p, onchip))));
}
