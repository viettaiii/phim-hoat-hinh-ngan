# Frame ranges of scenes whose source line changed (shots.js vs shots.prev.js).
import json,re
d=json.load(open('work/phrases.json',encoding='utf-8'))
text,at='',[]
for a,b,t,*_ in d['phrases']:
    if text: text+=' '; at.append(a)
    at+=[round(a+(b-a)*i/len(t)) for i in range(len(t))]; text+=t
new=open('work/shots.js',encoding='utf-8').read().split('\n'); old=set(open('work/shots.prev.js',encoding='utf-8').read().split('\n'))
sc=[(m, l) for l in new if (m:=re.match(r"\s*(?:V|CH)\((?:'((?:[^'\\]|\\.)*)'|null),",l))]
st=[max(0,at[text.index(m.group(1))]-3) if m.group(1) else 0 for m,l in sc]
out=[f'{st[i]}-{(st[i+1] if i+1<len(st) else d["total"])-1}' for i,(m,l) in enumerate(sc) if l not in old]
print(','.join(out))
