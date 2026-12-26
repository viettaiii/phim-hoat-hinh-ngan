import json,re
d=json.load(open('work/phrases.json'))
L=' '.join(p[2] for p in d['phrases']).lower()
s=open('work/part.js',encoding='utf-8').read()
for a in sorted(set(re.findall(r"'([^'\n]{3,})'",s))):
    n=L.count(a.lower())
    if n>1 or (n==0 and re.search(r"[a-zà-ỹ]",a) and not a.isupper() and not a.startswith('#') and a.lower()==a or (n==0 and a[0].isupper() and not a.isupper() and ' ' in a)):
        print(n,a)
