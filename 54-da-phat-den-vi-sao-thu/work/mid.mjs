import { readFileSync } from 'node:fs';
const s = readFileSync(new URL('./shots.js', import.meta.url), 'utf8');
const head = s.slice(s.indexOf('const TOTAL'), s.indexOf('const KA ='));
const T = new Function(head + 'return T;')();
const st = [...s.matchAll(/^  V\((?:'((?:[^'\\]|\\.)*)'|null),/gm)].map(m => m[1] ? T(m[1]) - 3 : 0);
const total = JSON.parse(readFileSync(new URL('./phrases.json', import.meta.url))).total;
console.log(st.map((a, i) => (i + 1 < st.length ? st[i + 1] : total) - 9).join(','));
