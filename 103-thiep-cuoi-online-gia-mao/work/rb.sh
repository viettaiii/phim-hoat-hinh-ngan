#!/bin/sh
# usage: sh work/rb.sh  (assemble, check anchors, build)
cd /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/103-thiep-cuoi-online-gia-mao
python3 work/assemble.py || exit 1
node -e "
const fs=require('fs');const s=fs.readFileSync('work/shots.js','utf8');
const f=new Function(s.split('\n').slice(0,6).join('\n')+';return {T}')();
const as=new Set([...s.matchAll(/\bT\('([^']+)'\)/g)].map(m=>m[1]));
for(const m of s.matchAll(/\b(?:K|AF)\(f, '([^']+)'/g)) as.add(m[1]);
for(const m of s.matchAll(/\bV\('([^']+)'/g)) as.add(m[1]);
for(const a of as){try{f.T(a)}catch(e){console.log(e.message)}}"
python3 ~/.claude/skills/phim-hoat-hinh-ngan/kit2d/build.py . | tail -4
