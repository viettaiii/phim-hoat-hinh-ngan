const vm = require('vm'), fs = require('fs');
const any = new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 0 : any, apply: () => any, construct: () => any, set: () => true });
const win = {}; const ctx = vm.createContext({ window: win, document: any, console });
let src = ['art', 'rats', 'cats', 'common', 'props', 'scenes'].map(n => fs.readFileSync(`web/${n}.js`, 'utf8')).join('\n;\n') + '\n;\n' + fs.readFileSync('web/film.js', 'utf8');
try { vm.runInContext(src, ctx); console.log('loaded', typeof win.renderFrame); } catch (e) { console.log(e.message, String(e.stack).split('\n').slice(0, 4).join('\n')); }
