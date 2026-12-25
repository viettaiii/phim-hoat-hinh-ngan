// One compact line for a video, used by every list. With onchip, the platform chips are buttons.
import { el, isWide, clock, media, stage, kindOf, nextPart, built, marked, planned, shortDate, platformsOf } from './core.mjs';
import { stageOf, sourceState, SOURCE_TEXT, createdOn } from './logic.mjs';
import { ideaOf } from './ideas.mjs';

const ICON = { script: '📝', build: '🎬', none: '…' };   // stand-in for the thumbnail of a video that does not exist yet
const ICON_TIP = { script: 'Kịch bản chờ duyệt', build: 'Chờ dựng', none: 'Chưa có kịch bản' };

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
      !built(v) && ICON[stageOf(v)] ? el('span', { className: 'thumb stageicon' + (isWide(v) ? ' wide' : ''), title: ICON_TIP[stageOf(v)], textContent: ICON[stageOf(v)] })
        : v.Thumbnail ? el('img', { className: 'thumb' + (isWide(v) ? ' wide' : ''), src: media(v.Thumbnail), alt: '', loading: 'lazy', onerror: e => e.target.replaceWith(el('span', { className: 'thumb' + (isWide(v) ? ' wide' : ''), title: 'Chưa có thumbnail' })) }) : el('span', { className: 'thumb' + (isWide(v) ? ' wide' : '') }),
      el('span', {}, el('span', { className: 'title' }, el('span', { className: 'ob ' + (isWide(v) ? 'h' : 'v'), textContent: isWide(v) ? '16:9' : '9:16' }), ` ${v.STT}. ${v.Video} `, (s => s ? el('span', { className: 'src ' + s, textContent: SOURCE_TEXT[s] }) : null)(sourceState(ideaOf(v.STT)))),
        hint ? el('span', { className: 'hint small ' + (plain ? 'muted' : 'warn'), textContent: hint }) : null)),
    v._giay ? (() => { const bad = !isWide(v) && v._giay > 180; return el('span', { title: bad ? 'Dài hơn 3 phút: không vào Shorts' : isWide(v) && v._giay < 510 ? 'Video ngang nên dài hơn 8:30' : 'Độ dài video', className: 'len' + (bad || (isWide(v) && v._giay < 510) ? ' bad-text' : ''), textContent: clock(v._giay) + (bad ? ' ⚠' : '') }); })() : null,
    createdOn(v) ? el('span', { className: 'small muted madeon', title: 'Ngày tạo: video dựng xong ngày ' + v['Ngày làm'], textContent: 'Tạo ' + shortDate(v['Ngày làm']) }) : null,
    el('span', { className: 'chips' }, ...platformsOf(v).map(p => chip(v, p, onchip))));
}
