import csv,sys,json
# usage: ghi-csv.py STT "Tiêu đề" "Mô tả" "Hashtag" "Ghi chú" [Dạng]
stt,t,d,h,n=sys.argv[1:6]; k=sys.argv[6] if len(sys.argv)>6 else 'Kiến thức'
rows=list(csv.reader(open('QUAN-LY.csv',encoding='utf-8-sig'))); ix={c:i for i,c in enumerate(rows[0])}
for r in rows[1:]:
    if r[0]==stt:
        r[ix['Tiêu đề']]=t; r[ix['Mô tả']]=d; r[ix['Hashtag']]=h; r[ix['Thumbnail']]=r[ix['Thư mục']]+'/out/thumbnail.jpg'; r[ix['Ghi chú']]=n+' Nhớ bật nhãn nội dung AI khi đăng (giọng AI).'; r[ix['Dạng video']]=k
        open(r[ix['Thư mục']]+'/dang-bai.md','w',encoding='utf-8').write(f"# {r[ix['Video']]}\n\n**Tiêu đề:** {t}\n\n**Mô tả:** {d}\n\n**Hashtag:** {h}\n\nNhớ bật nhãn nội dung do AI tạo (giọng đọc AI).\n")
with open('QUAN-LY.csv','w',encoding='utf-8-sig',newline='') as f: csv.writer(f,lineterminator='\r\n').writerows(rows)
