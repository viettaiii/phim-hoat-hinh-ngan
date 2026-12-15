import fs from 'fs';
const P = JSON.parse(fs.readFileSync('work/phrases.json')); const s = fs.readFileSync('work/shots.js','utf8');
let T='', A=[]; for (const p of P.phrases) { if (T) { T+=' '; A.push(p[0]); } const n=p[2].length; for (let i=0;i<n;i++) A.push(Math.round(p[0]+(p[1]-p[0])*i/n)); T+=p[2]; }
const st=[...s.matchAll(/^V\((null|'([^']*)')/gm)].map(m=>m[2]?A[T.indexOf(m[2])]-3:0);
st.push(P.total);
console.log(st.slice(0,-1).map((a,i)=>Math.round(a+(st[i+1]-a)*.85)).join(','));
