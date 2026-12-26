// Small, safe Markdown for the daily report: headings, paragraphs, lists, tables, quotes, fenced code, **bold**, *italic*, `code`, [text](http link).
// parseMarkdown() returns plain data (easy to test); mdNodes() turns it into DOM with createElement/textContent only, never innerHTML.
const SAFE_URL = /^https?:\/\/[^\s<>"']+$/i;

// Inline: returns [{ t: 'text'|'b'|'i'|'code'|'a', text?, kids?, href? }]
export function parseInline(s) {
  const out = []; let buf = '', i = 0;
  const flush = () => { if (buf) { out.push({ t: 'text', text: buf }); buf = ''; } };
  while (i < s.length) {
    const c = s[i];
    if (c === '\\' && i + 1 < s.length && /[\\`*_{}\[\]()#+\-.!|>~]/.test(s[i + 1])) { buf += s[i + 1]; i += 2; continue; }
    if (c === '`') { const j = s.indexOf('`', i + 1); if (j > i) { flush(); out.push({ t: 'code', text: s.slice(i + 1, j) }); i = j + 1; continue; } }
    if (c === '*' && s[i + 1] === '*') { const j = s.indexOf('**', i + 2); if (j > i + 2) { flush(); out.push({ t: 'b', kids: parseInline(s.slice(i + 2, j)) }); i = j + 2; continue; } }
    if (c === '*' && s[i + 1] && !/\s/.test(s[i + 1])) { const j = s.indexOf('*', i + 1); if (j > i + 1 && !/\s/.test(s[j - 1])) { flush(); out.push({ t: 'i', kids: parseInline(s.slice(i + 1, j)) }); i = j + 1; continue; } }
    if (c === '[') {
      const m = /^\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/.exec(s.slice(i));
      if (m) { flush(); if (SAFE_URL.test(m[2])) out.push({ t: 'a', href: m[2], kids: parseInline(m[1]) }); else out.push({ t: 'text', text: m[1] }); i += m[0].length; continue; }   // unsafe link: keep the words only
    }
    buf += c; i++;
  }
  flush(); return out;
}

const cells = line => { let t = line.trim(); if (t.startsWith('|')) t = t.slice(1); if (t.endsWith('|') && !t.endsWith('\\|')) t = t.slice(0, -1); return t.split(/(?<!\\)\|/).map(x => x.replace(/\\\|/g, '|').trim()); };
const isSep = line => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(line) && line.includes('-') && (line.includes('|'));

// Blocks: heading {t:'h', level, kids} | p {kids} | ul/ol {items:[{level, kids}]} | table {head:[kids], rows:[[kids]]} | quote {kids} | code {text} | hr
export function parseMarkdown(src) {
  const lines = String(src ?? '').replace(/\r\n?/g, '\n').split('\n'), blocks = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = /^\s*```/.exec(line);
    if (fence) { const body = []; i++; while (i < lines.length && !/^\s*```/.test(lines[i])) body.push(lines[i++]); i++; blocks.push({ t: 'code', text: body.join('\n') }); continue; }
    const h = /^(#{1,6})\s+(.*?)\s*#*\s*$/.exec(line);
    if (h) { blocks.push({ t: 'h', level: h[1].length, kids: parseInline(h[2]) }); i++; continue; }
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) { blocks.push({ t: 'hr' }); i++; continue; }
    if (line.includes('|') && i + 1 < lines.length && isSep(lines[i + 1])) {
      const head = cells(line).map(parseInline), rows = []; i += 2;
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) rows.push(cells(lines[i++]).map(parseInline));
      blocks.push({ t: 'table', head, rows }); continue;
    }
    if (/^\s*>/.test(line)) { const q = []; while (i < lines.length && /^\s*>/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, '')); blocks.push({ t: 'quote', kids: parseInline(q.join(' ')) }); continue; }
    const li = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(line);
    if (li) {
      const ordered = /\d/.test(li[2]), items = [];
      while (i < lines.length) {
        const m = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(lines[i]);
        if (m && /\d/.test(m[2]) !== ordered) break;   // a bullet list followed by a numbered one (or the reverse) starts a new list
        if (m) { items.push({ level: Math.min(3, Math.floor(m[1].replace(/\t/g, '  ').length / 2)), kids: parseInline(m[3]) }); i++; }
        else if (lines[i].trim() && /^\s{2,}\S/.test(lines[i]) && items.length) { items[items.length - 1].kids.push({ t: 'text', text: ' ' }, ...parseInline(lines[i].trim())); i++; }   // wrapped item line
        else break;
      }
      blocks.push({ t: ordered ? 'ol' : 'ul', items }); continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^\s*(```|#{1,6}\s|>|[-*+]\s|\d+[.)]\s)/.test(lines[i]) && !(lines[i].includes('|') && i + 1 < lines.length && isSep(lines[i + 1]))) para.push(lines[i++].trim());
    if (para.length) blocks.push({ t: 'p', kids: parseInline(para.join(' ')) }); else i++;
  }
  return blocks;
}

// DOM: only createElement + textContent; links get rel=noopener and open in a new tab.
export function mdNodes(blocks, doc = document) {
  const mk = (tag, cls) => { const n = doc.createElement(tag); if (cls) n.className = cls; return n; };
  const inline = (kids, into) => {
    for (const k of kids) {
      if (k.t === 'text') into.append(doc.createTextNode(k.text));
      else if (k.t === 'code') { const n = mk('code'); n.textContent = k.text; into.append(n); }
      else if (k.t === 'a') { const n = mk('a'); n.href = k.href; n.target = '_blank'; n.rel = 'noopener noreferrer'; inline(k.kids, n); into.append(n); }
      else { const n = mk(k.t === 'b' ? 'strong' : 'em'); inline(k.kids, n); into.append(n); }
    }
    return into;
  };
  return blocks.map(b => {
    if (b.t === 'h') return inline(b.kids, mk('h' + Math.min(6, b.level + 1)));   // page title is h1, so report headings start at h2
    if (b.t === 'p') return inline(b.kids, mk('p'));
    if (b.t === 'quote') return inline(b.kids, mk('blockquote'));
    if (b.t === 'hr') return mk('hr');
    if (b.t === 'code') { const pre = mk('pre'), c = mk('code'); c.textContent = b.text; pre.append(c); return pre; }
    if (b.t === 'ul' || b.t === 'ol') { const l = mk(b.t); for (const it of b.items) { const li = inline(it.kids, mk('li', it.level ? 'lv' + it.level : '')); l.append(li); } return l; }
    const wrap = mk('div', 'mdtable'), t = mk('table'), thead = mk('thead'), tr = mk('tr');
    for (const c of b.head) tr.append(inline(c, mk('th'))); thead.append(tr); t.append(thead);
    const tb = mk('tbody'); for (const r of b.rows) { const row = mk('tr'); for (let i = 0; i < b.head.length; i++) row.append(inline(r[i] || [], mk('td'))); tb.append(row); } t.append(tb); wrap.append(t); return wrap;
  });
}
