exec(open('patch1.py',encoding='utf-8').read().split("B1='body1.js'")[0])
B1='body1.js';B2='body2.js'
sub(B1,"words('TRĂNG MỚI', 420, 690, 52, ZCR, 8); words('TRĂNG MỚI', 1500, 690, 52, ZCR, 8); G(960, 700,","words('TRĂNG MỚI', 420, 650, 52, ZCR, 8); words('TRĂNG MỚI', 1500, 650, 52, ZCR, 8); G(960, 790,")
sub(B1,"box(-300, -170, 600, 340, 30, ZCR, 12); words('HAI KẾT QUẢ', 0, -70, 80, INK); words('KHÁC NHAU', 0, 50, 96, ZR);","box(-330, -170, 660, 340, 30, ZCR, 12); words('HAI KẾT QUẢ', 0, -70, 70, INK); words('KHÁC NHAU', 0, 50, 90, ZR);")
sub(B1,"at(560, 520, K(f, 'Cùng một độ dài'), () => { box(-300, -170, 600, 340, 30, ZCR, 12);","at(540, 520, K(f, 'Cùng một độ dài'), () => { box(-300, -170, 600, 340, 30, ZCR, 12);")
sub(B1,"at(1400, 520, K(f, 'hai kết quả khác nhau')","at(1420, 520, K(f, 'hai kết quả khác nhau')")
sub(B1," cross(f, T('không phải do ai chọn'), 1330, 260, 100);","")
sub(B1,"NA(1380, 880, 1.15, { expr: 'smug', arms: 'think', f }); at(1380, 260, K(f, 'thích với một tờ báo như sau'), () => { box(-260, -110, 520, 200, 36, ZCR, 11); words('CHUYÊN GIA', 0, -34, 70, INK); words('LÀM LỊCH', 0, 40, 70, ZB); poly([[-30, 90], [30, 90], [0, 150]], ZCR, 8); });","NA(1560, 880, 1.0, { expr: 'smug', arms: 'think', f }); at(1180, 330, K(f, 'thích với một tờ báo như sau'), () => { box(-260, -110, 520, 200, 36, ZCR, 11); words('CHUYÊN GIA', 0, -34, 70, INK); words('LÀM LỊCH', 0, 40, 70, ZB); });")
sub(B1,"big('VÌ SAO DAO ĐỘNG?', 960, 480, K(f, 'Vì sao nó dao động'), 150,","big('VÌ SAO DAO ĐỘNG?', 900, 480, K(f, 'Vì sao nó dao động'), 120,")
sub(B1,"big('MÙNG 1', 1560, 440, K(f, 'ngày mùng một'), 150, ZY, .06);","big('MÙNG 1', 1560, 440, K(f, 'ngày mùng một'), 120, ZY, .06);")
sub(B1,"ZCLOCK(960, 460, 1.3, 0, 29","ZCLOCK(960, 460, 1.3, 0, 29",0)
# VÌ SAO? HÃY NHÌN ĐỒNG HỒ
rep(B2,"Vì sao? Hãy nhìn đồng hồ","V('Vì sao? Hãy nhìn đồng hồ', f => { sunburst(f, '#f6b04a', '#f9c66a'); ZCLOCK(1330, 470, 1.15, 7 + f * .04 % 12, 0, { label: false }); big('VÌ SAO?', 540, 330, K(f, 'Vì sao? Hãy nhìn đồng hồ'), 210, ZR, -.04); big('HÃY NHÌN', 540, 560, K(f, 'Hãy nhìn đồng hồ'), 120, ZCR, .03); big('ĐỒNG HỒ', 540, 690, K(f, 'Hãy nhìn đồng hồ', 5), 120, ZCR, .03); });")
sub(B2,"G(960, 840, K(f, 'Chỉ có ngày ghi trên lịch là khác'), 'CHỈ NGÀY TRÊN LỊCH KHÁC', ZY, 70);","G(960, 810, K(f, 'Chỉ có ngày ghi trên lịch là khác'), 'CHỈ NGÀY TRÊN LỊCH KHÁC', ZY, 62);")
# 30 ngày layout
sub(B2,"ZCAL(960, 570, .92, { n: 30, hi: 30, title: 'THÁNG MỘT', head: ZB, f }); big('ĐỦ 30 NGÀY', 1560, 430,","ZCAL(620, 570, .92, { n: 30, hi: 30, title: 'THÁNG MỘT', head: ZB, f }); big('ĐỦ 30 NGÀY', 1420, 430,")
sub(B2,"ZCAL(960, 570, .92, { n: 29, hi: 29, mark: [29], c30: 1, f }); big('CHỈ 29 NGÀY', 1560, 430,","ZCAL(620, 570, .92, { n: 29, hi: 29, mark: [29], c30: 1, f }); big('CHỈ 29 NGÀY', 1420, 430,")
sub(B2,"ZCAL(780, 570, .9, { n: 30, hi: 30, mark: [30], f, pulse: 1 }); big('NGÀY 30 TẾT', 1500, 330, K(f, 'Và ta sẽ có ngày ba mươi Tết'), 110, ZY, .05); G(1500, 520, K(f, 'Khi đó mùng một Tết'), 'MÙNG 1 TẾT: 7/2', ZCR, 62); G(1500, 650,","ZCAL(600, 570, .9, { n: 30, hi: 30, mark: [30], f, pulse: 1 }); big('NGÀY 30 TẾT', 1420, 330, K(f, 'Và ta sẽ có ngày ba mươi Tết'), 110, ZY, .05); G(1420, 520, K(f, 'Khi đó mùng một Tết'), 'MÙNG 1 TẾT: 7/2', ZCR, 62); G(1420, 650,")
sub(B2,"at(960, 790, K(f, 'Cái khác nhau là giờ trong'), () => { box(-380, -60, 760, 120, 30, ZCR, 10); words('KHÁC NHAU: GIỜ TRONG NGÀY', 0, 2, 52, INK); });","at(960, 770, K(f, 'Cái khác nhau là giờ trong'), () => { box(-440, -60, 880, 120, 30, ZCR, 10); words('KHÁC NHAU: GIỜ TRONG NGÀY', 0, 2, 52, INK); });")
sub(B2,"big('VIỆT NAM', 560, 250, K(f, 'Còn năm nay thì sao'), 64, ZCR); big('BẮC KINH', 1360, 250,","big('VIỆT NAM', 560, 235, K(f, 'Còn năm nay thì sao'), 58, ZCR); big('BẮC KINH', 1360, 235,")
sub(B2,"ZCLOCK(560, 470, .95, 22, 56, { night: true, red: true }); ZCLOCK(1360, 470, .95, 23, 56","ZCLOCK(560, 490, .95, 22, 56, { night: true, red: true }); ZCLOCK(1360, 490, .95, 23, 56")
sub(B2,"big('CÁCH NỬA ĐÊM', 960, 280, K(f, 'Cách nửa đêm đúng bốn phút'), 110, ZCR); big('ĐÚNG 4 PHÚT', 960, 400,","big('CÁCH NỬA ĐÊM', 960, 250, K(f, 'Cách nửa đêm đúng bốn phút'), 110, ZCR); big('ĐÚNG 4 PHÚT', 960, 390,")
sub(B2,"TI(170, 920, .8, { expr: 'shock', arms: 'cheek', f }); });","TI(170, 920, .8, { expr: 'shock', arms: 'cheek', f }); });",0)
rep(B2,"Vì sao lại mười một?","V('Vì sao lại mười một?', f => { sunburst(f, '#6fb0d8', '#82c0e4'); big('VÌ SAO 11?', 1000, 480, K(f, 'Vì sao lại mười một'), 230, ZCR, Math.sin(f * .2) * .03); TI(190, 900, .8, { expr: 'shock', arms: 'cheek', f }); });")
rep(B2,"Nhìn thử mấy năm gần đây.","V('Nhìn thử mấy năm gần đây.', f => { ZWALL(f, '#e9d9b8'); const a = T('Nhìn thử mấy năm gần đây'); ZTT(f, a, ['NHÌN THỬ MẤY NĂM GẦN ĐÂY'], 70); TI(520, 880, 1.1, { expr: 'smug', arms: 'point', f }); ZCAL(1320, 590, .82 * K(f, 'Nhìn thử mấy năm', 6), { n: 29, hi: 0, title: 'LỊCH', f }); big('?', 1320, 560, K(f, 'gần đây', 6), 260, ZR, Math.sin(f * .15) * .05); });")
sub(B2,"for (let i = 0; i < 4; i++) at(1400 - i * 330, 480, pop(f, a + i * 22), () => { box(-130, -120, 260, 240, 24, ZCR, 9); words('TẾT', 0, -60, 54, ZR); words(['17/2', '6/2', '26/1', '15/1'][i], 0, 30, 70, INK); });","for (let i = 0; i < 3; i++) at(1400 - i * 330, 480, pop(f, a + i * 22), () => { box(-130, -120, 260, 240, 24, ZCR, 9); words('TẾT', 0, -60, 54, ZR); words(['17/2', '6/2', '?'][i], 0, 30, 70, i === 2 ? ZR : INK); });")
sub(B2,"ZPAPER(960, 500, 2.4, 5, -.02); ZTAG(960, 840,","ZPAPER(960, 470, 2.2, 5, -.02); ZTAG(960, 790,")
sub(B2,"ZWALL(f, '#e9d9b8'); ZWINDOW(120, 140, 300, 340); ZLANTROW(f, -6, 9);","ZWALL(f, '#e9d9b8'); ZLANTROW(f, -6, 9);")
sub(B2,"TI(300, 900, 1.0, { expr: 'flat', arms: 'think', f }); big('PHƯƠNG ÁN KHÁC', 1560, 380, K(f, 'có thể chọn phương án khác'), 90, ZR, .03); big('ĐỦ 5 NGÀY TẾT', 1560, 560, K(f, 'đủ năm ngày nghỉ Tết'), 90, ZCR, -.02);","TI(300, 900, 1.0, { expr: 'flat', arms: 'think', f }); big('PHƯƠNG ÁN', 1560, 340, K(f, 'có thể chọn phương án khác'), 90, ZR, .03); big('KHÁC', 1560, 440, K(f, 'có thể chọn phương án khác', 4), 90, ZR, .03); big('ĐỦ 5 NGÀY TẾT', 1560, 600, K(f, 'đủ năm ngày nghỉ Tết'), 70, ZCR, -.02);")
sub(B2,"NA(230, 880, .95, { expr: 'happy', arms: 'point', f }); TI(1690, 880, .95, { expr: 'smug', arms: 'hips', f }); big('HỎI NƠI LÀM VIỆC', 960, 400, K(f, 'Hãy hỏi nơi làm việc của'), 150, ZR, -.02);","NA(200, 880, .8, { expr: 'happy', arms: 'point', f }); TI(1720, 880, .8, { expr: 'smug', arms: 'hips', f }); big('HỎI NƠI LÀM VIỆC', 960, 320, K(f, 'Hãy hỏi nơi làm việc của'), 130, ZR, -.02);")
sub(B2,"big('DỪNG LẠI', 480, 220,","big('DỪNG LẠI', 420, 190,")
# ZSTEP: add TI
for ans in ["Tìm bảng các pha Mặt","Cộng bảy tiếng để ra giờ Việt Nam.","Ngày ấy là mùng một.","Đếm số ngày giữa hai mùng một liền kề,"]:
    L=lines(B2)
    for i,l in enumerate(L):
        if l.startswith("V('"+ans):
            L[i]=l[:l.rfind(' });')]+" TI(1640, 900, .8, { expr: 'happy', arms: 'point', f }); });"
    save(B2,L)
# days scenes fillers
for ans in ["Tháng Một âm lịch bắt đầu","Tháng Chạp bắt đầu từ ngày tám tháng một,"]:
    fn=B2; L=lines(fn)
    for i,l in enumerate(L):
        if l.startswith("V('"+ans):
            L[i]=l.replace("ZTT(f, a, ","TI(300, 900, .6, { expr: 'happy', arms: 'point', f }); NA(1620, 900, .6, { expr: 'smug', arms: 'wave', f }); ZTT(f, a, ",1)
    save(fn,L)
# number key
import json
v=json.load(open('../video.json',encoding='utf-8')); v['numbers']["hai mươi tư"]="24"
v['numbers']=dict(sorted(v['numbers'].items(),key=lambda kv:-len(kv[0])))
json.dump(v,open('../video.json','w',encoding='utf-8'),ensure_ascii=False)
