# Dựng video NGANG 1920x1080 từ kịch bản đã duyệt (đợt 89-91, 23/12/2026)
Gốc: /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan. Kit K=~/.claude/skills/phim-hoat-hinh-ngan/kit2d. Đọc trước SKILL.md mục "Video ngang 16:9" và "Bài học khi làm lô".
Đã có: script.txt, voice.mp3 (đã duyệt), nguon.md. KHÔNG tạo lại giọng, không sửa lời kịch bản. Chỉ ghi trong thư mục được giao. Không sửa CSV, không pkill/killall, không rm -rf dùng dấu *. Lệnh dài hơn 9 phút thì chạy nền. Tối đa 1 tiến trình render.

## Quy tắc chung
- video.json có "layout":"ngang", "karaoke":true, "stop" (khung bắt đầu câu cuối), "key" (0.8-1.26), "slug", "numbers" (khóa phải nằm trọn trong MỘT cụm phụ đề trong work/phrases.json, phân biệt hoa thường; kiểm bằng python; sau build grep .srt tìm còn "mươi|trăm|nghìn" và 2 dấu cách; muốn gộp cụm thì sửa phrases.json, giữ bản sao lưu).
- Khung 1920x1080, phụ đề y=930: không đặt chữ/nhân vật ở y 880-1040. Chữ tiêu đề y 140-180; hình chính ở giữa. Mẫu bố cục ngang: 58-tham-tu-meo-tunguska/work (shots.js, scenes.js, lib.js) và 19-mat-ban-dang-lua-ban/ngang/work/shots.js. Tên toàn cục tự đặt dùng tiền tố Z (không trùng kit: card, paper, note, bar, plane, palm, sc, P...). `python3 $K/lint_names.py <thư mục>`.
- Khung 0-75 là hình hấp dẫn nhất + chữ to (câu hỏi 3-8 chữ), có chuyển động ngay. Trong 15 giây đổi bối cảnh ít nhất một lần, đa số cảnh có nơi chốn nhiều lớp (không toàn sunburst một màu). Kết có hình riêng đáng nhớ.
- Nhãn nguồn nhỏ góc trên trái (chữ 34) khi lời nói tới số liệu, CHỈ nguồn có trong nguon.md (tên ngắn + năm của nguồn). Mọi con số trên hình phải có trong script.txt hoặc nguon.md. Hình minh họa không đúng tỉ lệ phải ghi "minh họa". Không tên thương hiệu, người thật, logo.
- Quy trình: align/split đã làm sẵn (work/phrases.json) cho 89, 90; viết shots.js, cues.js, thumb.js; `python3 $K/build.py <thư mục>`; `node check.mjs 15` và `PAGE=web/thumb.html node check.mjs` sạch; render mẫu mỗi cảnh một khung và XEM bằng Read (sheet 1920 ngang: ffmpeg tile, scale=480:270); render đầy đủ `mkdir -p frames; node render.mjs frames 0-<N-1>` (nền, ghi work/render.log) rồi `node sound.mjs && bash finish.sh`.
- Giọng VieNeu đỉnh -0,2 dBFS: finish phải hạ (volume=-1.5dB + alimiter) để đỉnh cuối <= -1 dBFS (kiểm ebur128/astats). Không freeze/black; đúng số khung; xem out/qa_full.jpg.
- Thumbnail 1920x1080: `PAGE=web/thumb.html node render.mjs stills/thumb 0 && cp stills/thumb/f0000.jpg out/thumbnail.jpg` rồi xem lại; chữ 2-4 từ to ở giữa.
- Báo cáo cuối ngắn: đường dẫn MP4, độ dài, đỉnh, chỗ chưa ưng.

## 89 (89-het-uu-dai-bon-con-so), key 0.9, slug het-uu-dai-bon-con-so
Ngôi "bạn", Tí (TI) đóng "bạn" khi cần. Hình: tờ hợp đồng vay, đồng hồ đếm ngược 24 tháng ưu đãi, cột tiền trả mỗi tháng cao lên (24,08/27,08/30,83/36,38 triệu ứng 10,5/12,5/15/18,7%), bốn nhãn "bốn con số" (lãi tham chiếu, biên độ, kỳ điều chỉnh, phí trả trước), thanh tổng lãi 1,51 tỷ so 1,99/2,32/2,73/3,33 tỷ. Mọi số vay là VÍ DỤ GIẢ ĐỊNH (2 tỷ, 240 tháng, gốc đều, 7,5% cố định 24 tháng): ghi rõ "ví dụ giả định" và "minh họa" cho biểu đồ. Nhãn nguồn chỉ "Vietstock 2026", "Dân trí 2026" như nguon.md; số tự tính ghi "Tự tính theo ví dụ". Không có điều luật/NHNN nào trên hình.

## 90 (90-thang-chap-29-ngay), key 1.1, slug thang-chap-29-ngay
Hình: tờ lịch tháng Chạp 29 ngày, vòng trăng mới, đường thời gian giờ sóc (09/12 07:52, 08/01 03:24, 06/02 22:56 giờ VN), đồng hồ chạy 29 ngày 19 giờ 32 phút, mặt trăng-trái đất nhìn từ trên xuống (minh họa, không đúng tỉ lệ), bảng so giờ Việt Nam và Trung Quốc lệch một giờ ở sóc 22:56 vs 23:56, lịch nghỉ Tết. Nhãn nguồn: "USNO" và "VTC 2025" (như nguon.md; năm = năm xuất bản). Không bịa số ngoài script/nguon.

## 91 (91-tham-tu-meo-antikythera), key 1.0, slug antikythera
Loạt Thám tử Mun, hai giọng (M = Mun, V = Vẹt Tám). Làm theo đúng cấu trúc 58-tham-tu-meo-tunguska: work/lines.txt đã có 128 dòng, work/lines.json có từ tts.py; tạo phrases.json/lines_f.json/lib.js/scenes.js/make.py/phr.py theo mẫu 58 (đọc 58/work/phr.py, make.py, lib.js, scenes.js), phụ đề tô theo người nói như 58. Hình: máy bánh răng đồng, mảnh vỡ, vòng 354 lỗ (ghi "rất có khả năng", không khẳng định chắc), mô phỏng, nguồn nhỏ "Glasgow 2024", "Sci Rep 2021" như nguon.md. Không tên người, không tên thương hiệu. Bánh răng và vòng lỗ là minh họa: ghi "minh họa". Đỉnh giọng 91 đã -2,9 dBFS.
