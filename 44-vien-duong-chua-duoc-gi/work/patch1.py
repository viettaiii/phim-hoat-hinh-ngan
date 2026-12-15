import re
def rep(fn, pairs):
    s=open(fn).read()
    for a,b in pairs:
        if a not in s: print('MISSING in',fn,':',a[:70]); continue
        s=s.replace(a,b)
    open(fn,'w').write(s)

# ---- lib ----
s=open('lib.js').read()
# LPILL
i=s.index('const LPILL = '); j=s.index('\n',i)
s=s[:i]+"const LPILL = (x, y, s, rot = 0, col = '#fff6e6') => at(x, y, s, () => { ell(0, 0, 52, 34, col, 8); LLN([[0, -22], [0, 22]], 5); ell(-24, -12, 11, 5, 'rgba(255,255,255,.9)', 0, -.5); }, rot);"+s[j:]
# LFACE
i=s.index('const LFACE = '); j=s.index('\n',i)
newface = """const LLN = (pts, w = 4) => { ctx.beginPath(); pts.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(); };
const LFACE = (x, y, s, hair = INK, mood = 'ok') => at(x, y, s, () => { ell(0, -30, 50, 30, hair, 7); ell(0, 4, 48, 50, LSK, 7); if (mood === 'pain') { LLN([[-28, -6], [-8, -14]], 4); LLN([[28, -6], [8, -14]], 4); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); LLN([[-14, 34], [-6, 28], [6, 34], [14, 28]], 4); } else if (mood === 'happy') { LLN([[-26, 6], [-17, -2], [-8, 6]], 4); LLN([[26, 6], [17, -2], [8, 6]], 4); LLN([[-14, 24], [0, 36], [14, 24]], 4); } else if (mood === 'shock') { ell(-17, 6, 6, 8, INK, 0); ell(17, 6, 6, 8, INK, 0); ell(0, 32, 8, 11, INK, 0); } else { ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); LLN([[-12, 28], [0, 33], [12, 28]], 4); } });"""
s=s[:i]+newface+s[j:]
s+="\nconst LTE = (f, t0, t1, x, y, text, col, size, w) => { if (f < S(t1)) LT(f, t0, x, y, text, col, size, w); };\n"
open('lib.js','w').write(s)

# ---- p1 ----
rep('p1.js',[
("big('ĐAU QUÁ!', 1400, 450, K(f, .7), 160, '#ffe45e', -.04); NA(1450, 880","big('ĐAU QUÁ!', 1060, 760, K(f, .7), 110, '#ffe45e', -.04); NA(1450, 880"),
("LT(f, 3.9, 900, 810, 'VIÊN THUỐC TRẮNG NHỎ XÍU'","LT(f, 3.9, 900, 500, 'VIÊN THUỐC TRẮNG NHỎ XÍU'"),
("big('☺', 960, 860 - 50, K(f, 51.4), 120, '#fff')","big('☺', 960, 830, K(f, 51.4), 110, '#fff')"),
("LROW(560, 620, 4, 1.25, 260, 0, -1, f); LCAPS(520, 450, 1.3 * K(f, 63.9), -.2); LT(f, 63.9, 1000, 330, 'NHÓM UỐNG THUỐC THẬT', '#ffd6d6', 44, 640); LT(f, 62.0, 960, 820, 'MỘT LOẠI THUỐC MỚI?', '#ffe9b0', 44, 560);",
 "LROW(560, 690, 4, 1.0, 260, 0, -1, f); LCAPS(520, 470, 1.3 * K(f, 63.9), -.2); LT(f, 63.9, 1000, 330, 'NHÓM UỐNG THUỐC THẬT', '#ffd6d6', 44, 640); LT(f, 62.0, 960, 240, 'MỘT LOẠI THUỐC MỚI?', '#ffe9b0', 44, 560);"),
("LROW(560, 620, 4, 1.25, 260, 3, -1, f); LCAPS(520, 450, 1.2, -.2); LPILL(1450, 450, 1.3 * K(f, 66.1)); LT(f, 65.8, 1000, 190, 'NHÓM KIA: VIÊN GIẢ NHÌN Y HỆT', '#fff6e6', 48, 900); at(1000, 800, K(f, 68.0),",
 "LROW(560, 690, 4, 1.0, 260, 3, -1, f); LCAPS(520, 470, 1.2, -.2); LPILL(1450, 470, 1.3 * K(f, 66.1)); LT(f, 65.8, 1000, 130, 'NHÓM KIA: VIÊN GIẢ NHÌN Y HỆT', '#fff6e6', 48, 900); at(1000, 250, K(f, 68.0),"),
("big('?', 1150, 330, K(f, 68.2), 150, '#ffe45e')","big('?', 1500, 300, K(f, 68.2), 150, '#ffe45e')"),
("LT(f, 76.2, 1300, 160, 'ĐƯỢC QUAN TÂM', '#ffd6d6', 40, 420); LT(f, 77.2, 1300, 250, '...CŨNG CÓ NGƯỜI THẤY ĐỠ', '#c9f0c0', 36, 580);","LT(f, 76.2, 1300, 300, 'ĐƯỢC QUAN TÂM', '#ffd6d6', 40, 420); LT(f, 77.2, 1300, 410, '...CŨNG CÓ NGƯỜI THẤY ĐỠ', '#c9f0c0', 36, 580);"),
("LBAR(x, 780, 200, 34,","LBAR(x, 720, 200, 34,"),
("LT(f, 81.0, 960, 880 - 40, 'DÙ TA CÓ UỐNG GÌ HAY KHÔNG'","LT(f, 81.0, 960, 850, 'DÙ TA CÓ UỐNG GÌ HAY KHÔNG'"),
("LT(f, 87.2, 1300, 800 - 10, '~1/3 ĐỠ NHỜ VIÊN GIẢ'","LT(f, 87.2, 1300, 840, '~1/3 ĐỠ NHỜ VIÊN GIẢ'"),
("LT(f, 84.0, 520, 800 - 10, 'BÁC SĨ HENRY BEECHER'","LT(f, 84.0, 520, 800, 'BÁC SĨ HENRY BEECHER'"),
("LDOTS(f, 330, 330, 130, 26, 52, '#fff6e6', 104.7, 106.2, 14); big('130', 1700, 400, K(f, 105.0), 190, '#fff0c9'); LT(f, 105.2, 1700, 560, 'THỬ NGHIỆM', '#fff6e6', 46, 400); LROW(520, 900 - 70, 8, .5, 120, 0, -1, f); LT(f, 106.7, 1200, 780, '~7.500 BỆNH NHÂN', '#ffe9b0', 52, 560);",
 "LDOTS(f, 330, 280, 130, 13, 52, '#fff6e6', 104.7, 106.2, 14); big('130', 1450, 400, K(f, 105.0), 190, '#fff0c9'); LT(f, 105.2, 1450, 560, 'THỬ NGHIỆM', '#fff6e6', 46, 400); LROW(520, 700, 8, .45, 120, 0, -1, f); LT(f, 106.7, 960, 850, '~7.500 BỆNH NHÂN', '#ffe9b0', 52, 560);"),
("LT(f, 121.0, 560, 810, 'BỆNH TỰ KHỎI (GỌI NHẦM LÀ PLACEBO)', '#c9f0c0', 36, 760);","LT(f, 121.0, 560, 850, 'BỆNH TỰ KHỎI (GỌI NHẦM LÀ PLACEBO)', '#c9f0c0', 36, 760);"),
("LT(f, 125.1, 1400, 810, 'NIỀM TIN VÀ KỲ VỌNG'","LT(f, 125.1, 1400, 850, 'NIỀM TIN VÀ KỲ VỌNG'"),
("LT(f, 128.4, 520, 170, 'VIÊN KẸO CẬU CHO MÌNH...', '#fff6e6', 34, 620); LT(f, 131.5, 1400, 170, 'ĐỠ ĐAU CẢM GIÁC', '#c9f0c0', 40, 520); LT(f, 134.3, 520, 170, 'CÒN CÁI ĐẦU?', '#fff6e6', 44, 440); LT(f, 136.6, 1400, 170, 'CÁI ĐẦU TỰ HẾT', '#ffe9b0', 40, 500);",
 "LTE(f, 128.4, 131.4, 520, 170, 'VIÊN KẸO CẬU CHO MÌNH...', '#fff6e6', 34, 620); LTE(f, 131.5, 136.5, 1400, 170, 'ĐỠ ĐAU CẢM GIÁC', '#c9f0c0', 40, 520); LTE(f, 134.3, 138.4, 520, 170, 'CÒN CÁI ĐẦU?', '#fff6e6', 44, 440); LT(f, 136.6, 1400, 170, 'CÁI ĐẦU TỰ HẾT', '#ffe9b0', 40, 500);"),
("big('BẮT ĐẦU THÔI!', 960, 780, K(f, 44.7), 120, '#ffe45e', -.03)","big('BẮT ĐẦU THÔI!', 880, 250, K(f, 44.7), 100, '#ffe45e', -.03)"),
])
# first tag in scene 4.9 (pill box) move; tag
rep('p1.js',[("LT(f, 7.3, 560, 150, 'UỐNG ĐI'","LT(f, 7.3, 560, 150, 'UỐNG ĐI'")])
