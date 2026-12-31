# -*- coding: utf-8 -*-
# dùng: python3 _tmp/ghi-xong.py STT "ghi chú thêm"   (Thumbnail tự lấy từ thư mục)
import csv,io,sys,glob,os
stt,note=sys.argv[1],sys.argv[2]
s=open('QUAN-LY.csv',encoding='utf-8-sig',newline='').read();r=list(csv.DictReader(io.StringIO(s,newline='')));h=list(r[0].keys())
for x in r:
    if x['STT']==stt:
        x['Thumbnail']=x['Thư mục']+'/out/thumbnail.jpg'
        x['Ghi chú']=(x['Ghi chú']+' ' if x['Ghi chú'] else '')+note
o=io.StringIO(newline='');w=csv.DictWriter(o,fieldnames=h,lineterminator='\r\n');w.writeheader();w.writerows(r);open('QUAN-LY.csv','w',encoding='utf-8-sig',newline='').write(o.getvalue())
