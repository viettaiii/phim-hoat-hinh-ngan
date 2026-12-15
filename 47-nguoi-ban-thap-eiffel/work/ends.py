import re,json
s=open('work/shots.js',encoding='utf-8').read()
st=sorted({round(float(x)*30) for x in re.findall(r'^\s*SC\(\s*([\d.]+)\s*,', s, re.M)+re.findall(r'^\s*\[S\(([\d.]+)\)', s, re.M)})
tot=json.load(open('work/spec.json'))['total']
en=[b-9 for b in st[1:]]+[tot-10]
print(','.join(map(str,en)))
