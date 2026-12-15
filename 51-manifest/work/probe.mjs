import { readFileSync } from 'node:fs';
const s = readFileSync(new URL('./shots.js', import.meta.url), 'utf8');
const head = s.slice(s.indexOf('const TOTAL'), s.indexOf('const LO ='));
const tdef = s.slice(s.indexOf("let DTEXT"), s.indexOf('const KA ='));
const T = new Function(head + tdef + 'return T;')();
const anchors = [...s.matchAll(/(?:V|CH)\('((?:[^'\\]|\\.)*)'|(?:T|KA|AF)\((?:f, )?'((?:[^'\\]|\\.)*)'|G\(f, '((?:[^'\\]|\\.)*)'/g)];
let prev = 0;
for (const m of anchors) { const a = m[1] ?? m[2] ?? m[3]; try { T(a); } catch { console.log('MISSING', a); } }
const sc = [...s.matchAll(/(?:V|CH)\((?:'((?:[^'\\]|\\.)*)'|null),/g)].map(m => [m[1], m[1] ? T.call(null, m[1]) : 0]);
for (let i = 1; i < sc.length; i++) { const d = (sc[i][1] - sc[i - 1][1]) / 30; if (d <= 0 || d > 12) console.log('scene', sc[i - 1][0], d.toFixed(1)); }
console.log(sc.length, 'scenes');
const spec = JSON.parse(readFileSync(new URL('./spec.json', import.meta.url)));
const st = sc.map(x => Math.max(0, x[1] - 3));
if (process.argv[2]) console.log(st.map((a, i) => (i + 1 < st.length ? st[i + 1] : spec.total) - 9).join(','));
