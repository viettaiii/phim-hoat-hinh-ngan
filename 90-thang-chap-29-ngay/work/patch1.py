import re
def lines(fn): return open(fn,encoding='utf-8').read().split('\n')
def save(fn,L): open(fn,'w',encoding='utf-8').write('\n'.join(L))
def rep(fn, anchor_start, newline):
    L=lines(fn); n=0
    for i,l in enumerate(L):
        if l.startswith("V('"+anchor_start) or l.startswith("V("+anchor_start):
            L[i]=newline; n+=1
    if n!=1: print('!!',fn,anchor_start,n)
    save(fn,L)
def sub(fn, a, b, cnt=1):
    s=open(fn,encoding='utf-8').read()
    if s.count(a)!=cnt: print('!!sub',fn,a[:50],s.count(a))
    s=s.replace(a,b); open(fn,'w',encoding='utf-8').write(s)

B1='body1.js';B2='body2.js'
rep(B1,"Vì sao? Câu trả lời","V('Vì sao? Câu trả lời', f => { sunburst(f, '#e8484c', '#f06a6e'); big('VÌ SAO?', 960, 470, K(f, 'Vì sao? Câu trả lời', 0) || 1, 250, ZY, Math.sin(f * .2) * .03); TI(190, 900, .85, { expr: 'shock', arms: 'cheek', f }); NA(1730, 900, .85, { expr: 'strain', arms: 'think', f }); });")
rep(B1,"Và nó cho thấy","V('Và nó cho thấy', f => { sunburst(f, '#f6b04a', '#f9c66a'); ZLANTROW(f, -10, 9); ZCAL(560, 590, .86, { n: 29, hi: 29, f }); at(1380, 560, K(f, 'Và nó cho thấy'), () => { box(-330, -170, 660, 340, 34, ZCR, 12); words('LỊCH ÂM', 0, -70, 96, INK); words('KHÉO HƠN', 0, 50, 100, ZR); words('TA NGHĨ', 0, 140, 56, INK); }); });")
sub(B1,"G(520, 800, K(f, 'nửa tối'), 'NỬA TỐI QUAY VỀ TA', ZCR, 66);","G(960, 150, K(f, 'nửa tối'), 'NỬA TỐI QUAY VỀ TA', ZCR, 70);")
sub(B1,"ZLUNAR(960, 520, 1, f, { moonX: 0 });","ZLUNAR(960, 520, 1.25, f, { moonX: 0 });")
sub(B1,"big('VÌ SAO DAO ĐỘNG?', 960, 480, K(f, 'Vì sao nó dao động'), 160, ZY, -.02); NA(1560, 900, .95, { expr: 'strain', arms: 'think', f });","big('VÌ SAO DAO ĐỘNG?', 960, 480, K(f, 'Vì sao nó dao động'), 150, ZY, -.02); NA(1730, 900, .85, { expr: 'strain', arms: 'think', f });")
sub(B1,"at(960, 520, K(f, 'Tháng nào thiếu,'), () => { box(-380, -190, 760, 380, 36, ZCR, 12); words('THIẾU HAY ĐỦ?', 0, -60, 100, INK); words('KHÔNG PHẢI DO THÍCH', 0, 70, 70, ZR); }); TI(300, 900, 1.0, { expr: 'flat', arms: 'shrug', f }); NA(1620, 900, 1.0, { expr: 'flat', arms: 'cross', f });","at(960, 500, K(f, 'Tháng nào thiếu,'), () => { box(-470, -190, 940, 380, 36, ZCR, 12); words('THIẾU HAY ĐỦ?', 0, -60, 100, INK); words('KHÔNG PHẢI DO THÍCH', 0, 70, 66, ZR); }); TI(190, 900, .9, { expr: 'flat', arms: 'shrug', f }); NA(1730, 900, .9, { expr: 'flat', arms: 'cross', f });")
sub(B1,"at(1300, 520, K(f, 'Nhà làm lịch không thể'), () => { box(-330, -190, 660, 380, 34, ZCR, 12); words('29,53 NGÀY', 0, -60, 110, INK); });","at(1300, 500, K(f, 'Nhà làm lịch không thể'), () => { box(-400, -170, 800, 340, 34, ZCR, 12); words('29,53 NGÀY', 0, 0, 120, INK); });")
sub(B1,"cross(f, T('Ngày trong lịch phải là số nguyên') - 6, 1300, 460, 150);","cross(f, T('Ngày trong lịch phải là số nguyên') - 6, 1300, 500, 150);")
sub(B1,"G(1300, 800, K(f, 'Ngày trong lịch phải là số nguyên')","G(1300, 790, K(f, 'Ngày trong lịch phải là số nguyên')")
# ZTL tag position + remove TI in Ba moc
sub(B2,"ZTAG((xs[i] + xs[i + 1]) / 2, y + 230, 1, '29 ngày 19 giờ 32 phút', 40, ZY);","ZTAG((xs[i] + xs[i + 1]) / 2, y + 100, 1, '29 ngày 19 giờ 32 phút', 38, ZY);")
sub(B2," TI(960, 900, .8, { expr: 'happy', arms: 'think', f }); ZTT(f, T('Ba mốc này đủ để ta đếm.')"," ZTT(f, T('Ba mốc này đủ để ta đếm.')")
# days rows
sub(B2,"ZDAYS(960, 380, 30, n, { hiLast: true }); at(960, 700, 1,","ZDAYS(960, 430, 30, n, { hiLast: true }); at(960, 720, 1,")
sub(B2,"ZDAYS(960, 380, 29, n, { hiLast: true }); at(960, 700, 1,","ZDAYS(960, 430, 29, n, { hiLast: true }); at(960, 720, 1,")
# 30 / 29 calendars
sub(B2,"ZCAL(560, 570, .9, { n: 30, hi: 30, title: 'THÁNG MỘT', head: ZB, f }); big('30', 1340, 460,","ZCAL(560, 570, .9, { n: 30, hi: 30, title: 'THÁNG MỘT', head: ZB, f }); big('30', 1340, 400,")
sub(B2,"big('NGÀY', 1340, 700, K(f, 'Đếm đủ ba mươi ngày', 8), 120, ZY); ZTAG(1340, 810,","big('NGÀY', 1340, 610, K(f, 'Đếm đủ ba mươi ngày', 8), 120, ZY); ZTAG(1340, 760,")
sub(B2,"big('29', 1340, 450, K(f, 'Đếm được hai mươi chín ngày'), 380, ZCR, -.05); big('NGÀY', 1340, 690, K(f, 'Đếm được hai mươi chín ngày', 8), 120, ZY); ZTAG(1340, 810,","big('29', 1340, 400, K(f, 'Đếm được hai mươi chín ngày'), 380, ZCR, -.05); big('NGÀY', 1340, 610, K(f, 'Đếm được hai mươi chín ngày', 8), 120, ZY); ZTAG(1340, 760,")
# equal bars labels on plates
sub(B2,"words('TRĂNG MỚI 1 → 2', 960, 330, 56, INK); const k = K(f, 'Hãy nhìn đồng hồ', 0);","G(960, 300, K(f, 'Từ lần trăng mới thứ nhất đến'), 'TRĂNG MỚI 1 → 2', ZCR, 54); const k = K(f, 'Hãy nhìn đồng hồ', 0);")
sub(B2,"ZTAG(960, 430, 1, '29 ngày 19 giờ 32 phút', 60, ZCR); words('TRĂNG MỚI 1 → 2', 960, 330, 56, INK);","ZTAG(960, 430, 1, '29 ngày 19 giờ 32 phút', 60, ZCR); G(960, 300, 1, 'TRĂNG MỚI 1 → 2', ZCR, 54);")
sub(B2,"words('TRĂNG MỚI 2 → 3', 960, 630, 56, INK);","G(960, 600, 1, 'TRĂNG MỚI 2 → 3', ZCR, 54);")
