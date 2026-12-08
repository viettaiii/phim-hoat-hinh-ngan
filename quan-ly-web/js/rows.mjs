// One compact line for a video, used by every list.
import { el, media, stage, kindOf, due, nextPart, built } from './core.mjs';
import { PLATFORMS } from './config.mjs';

export function row(v, { selected = false, onclick, note, plain = false } = {}) {
  const hint = note || (nextPart(v) ? 'Phần trước đã đăng, nên đăng sớm' : due(v).length ? 'Đến hạn nhập số' : !built(v) ? stage(v) : '');
  return el('button', { type: 'button', className: 'row' + (selected ? ' on' : ''), onclick },
    v.Thumbnail ? el('img', { className: 'thumb', src: media(v.Thumbnail), alt: '', loading: 'lazy' }) : el('span', { className: 'thumb' }),
    el('span', {}, el('div', { className: 'title', textContent: `${v.STT}. ${v.Video}` }),
      el('div', { className: 'small ' + (hint && !plain ? 'warn' : 'muted'), textContent: hint || kindOf(v) || '(chưa chọn dạng)' })),
    el('span', { className: 'chips' }, ...PLATFORMS.map(p => el('span', { className: 'chip' + (v[p.name] === 'Đã đăng' ? ' ok' : ''), textContent: p.short, title: `${p.name}: ${v[p.name] || 'Chưa'}` }))));
}
