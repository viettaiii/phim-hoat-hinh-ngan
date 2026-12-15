exec(open('patch1.py').read().split('# ---- lib ----')[0])
rep('lib.js',[("limb([[-14, 26], [0, 33], [14, 26]], INK, 4); });\nconst LHEAD","limb([[-14, 26], [0, 33], [14, 26]], INK, 4); });\nconst LHEAD")])
s=open('lib.js').read()
old="ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4); });\n// ---- video 41"
assert old in s
s=s.replace(old,"ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); LLN([[-12, 28], [0, 33], [12, 28]], 4); });\n// ---- video 41")
open('lib.js','w').write(s)
rep('p1.js',[
("LT(f, 3.9, 900, 500, 'VIÊN THUỐC TRẮNG NHỎ XÍU'","LT(f, 3.9, 560, 150, 'VIÊN THUỐC TRẮNG NHỎ XÍU'"),
("LPILL(lerp(1080, 880, smooth(prog(f, S(3.9), S(4.4)))), 640 - 40 * pop(f, S(3.9)), 1.6 * K(f, 3.9));","LPILL(lerp(1080, 880, smooth(prog(f, S(3.9), S(4.4)))), 640 - 40 * pop(f, S(3.9)), 2.2 * K(f, 3.9));"),
("big('ĐAU QUÁ!', 1060, 760, K(f, .7), 110, '#ffe45e', -.04);","big('ĐAU QUÁ!', 1010, 330, K(f, .7), 80, '#ffe45e', -.04);"),
("LT(f, 62.0, 960, 240, 'MỘT LOẠI THUỐC MỚI?'","LT(f, 62.0, 960, 250, 'MỘT LOẠI THUỐC MỚI?'"),
("LT(f, 63.9, 1000, 330, 'NHÓM UỐNG THUỐC THẬT'","LT(f, 63.9, 1000, 390, 'NHÓM UỐNG THUỐC THẬT'"),
("at(1000, 250, K(f, 68.0), () => { box(-300, -50, 600, 100, 24, '#fff6e6', 9); words('KHÔNG AI BIẾT MÌNH UỐNG VIÊN NÀO', 0, 8, 32, INK); });","at(1000, 250, K(f, 68.0), () => { box(-390, -50, 780, 100, 24, '#fff6e6', 9); words('KHÔNG AI BIẾT MÌNH UỐNG VIÊN NÀO', 0, 8, 34, INK); });"),
("LROW(520, 700, 8, .45, 120, 0, -1, f); LT(f, 106.7, 960, 850, '~7.500 BỆNH NHÂN', '#ffe9b0', 52, 560);","big('~7.500', 1400, 720, K(f, 106.7), 130, '#ffe45e'); LT(f, 107.0, 1400, 850, 'BỆNH NHÂN', '#ffe9b0', 52, 460);"),
])
rep('p3.js',[("LT(f, 312.4, 1450, 820, 'NGHI THỨC UỐNG THUỐC MỖI NGÀY'","LT(f, 312.4, 1350, 820, 'NGHI THỨC UỐNG THUỐC MỖI NGÀY'"),("LT(f, 421.0, 300, 150,","LT(f, 421.0, 360, 150,")])
rep('p4.js',[
("LPILL(900, 720, 1.4 * K(f, 446.9)); big('≠', 1180, 720, K(f, 447.3), 150, '#ffe45e'); LPILLBOX(1500, 720,","LPILL(900, 790, 1.4 * K(f, 446.9)); big('≠', 1180, 790, K(f, 447.3), 150, '#ffe45e'); LPILLBOX(1500, 790,"),
("big('BẮT ĐẦU THÔI!', 880, 250,","big('BẮT ĐẦU THÔI!', 880, 290,"),
])
