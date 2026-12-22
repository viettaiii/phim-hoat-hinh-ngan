# Dựng video từ kịch bản đã duyệt (dọc 1080x1920)
Gốc: /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan. Kit K=~/.claude/skills/phim-hoat-hinh-ngan/kit2d.
Đã có trong mỗi thư mục: script.txt, voice.mp3, work/phrases.json ({"total":N,"phrases":[[start,end,text,cuối câu]]}), nguon.md. KHÔNG tạo lại giọng, không sửa lời.

MẪU ĐỌC TRƯỚC: 81-video-nay-do-ai-lam-hay/work/shots.js, thumb.js, cues.js và video.json (mới dựng, chạy tốt). Hàm có sẵn ở $K/web/*.js (props.js, art.js, common.js, scenes.js).

## HƯỚNG MỚI (bắt buộc, ưu tiên hơn mẫu 82)
- video.json thêm "karaoke": true (phụ đề tô vàng từ đang đọc).
- Khung 0-75 (2,5 giây đầu): hình hấp dẫn/bất ngờ nhất của cả video, kèm chữ to là một câu hỏi ngắn (3-8 chữ), có chuyển động ngay; sau đó mới kể theo lời.
- Bối cảnh có nơi chốn nhiều lớp (phòng, phố, siêu thị, lớp, bếp, trời đêm, thành phố xa, mặt cắt, bản đồ...) cho HƠN NỬA số cảnh; không để mọi cảnh là sunburst một màu. Đổi góc nhìn (toàn cảnh, cận, nhìn từ trên xuống, sơ đồ). Trong 15 giây phải đổi bối cảnh ít nhất một lần. Tự vẽ bằng hàm có tiền tố Z (hoặc dùng bedroom/office/cafe... trong $K/web/scenes.js).
- Video kiến thức: khi lời nói tới nghiên cứu/cơ quan/phép tính, hiện dòng nhỏ "Nguồn: <tên ngắn> <năm>" ở góc trên trái (x 40, y 130, chữ 34), CHỈ nguồn có trong nguon.md (tên ngắn + năm xuất bản của nguồn, không dùng năm mình đọc; thông cáo EurekAlert ghi "CSIC 2026", bài Nhân Dân ghi "Nhân Dân 2026", AHA "AHA 2025", tổng quan sinh lý ghi "Tổng quan khoa học").
- Gắn số đo/nhãn vào vật khi lời có số. Kết: câu lật có hình riêng đáng nhớ.
- Nhân vật và hình tự sáng tạo, không chép của kênh khác.

## Phải làm
1. work/shots.js: DÒNG ĐẦU là `const TOTAL = <total>, PHR = <JSON [[start,end,text],...]>;` (sinh bằng python từ phrases.json), sau đó các helper (chép từ mẫu: DTEXT/T/AF/K/G/TAG/HD/NO/SC/V và 2 dòng cuối SHOTS + film). Cảnh bám theo lời (neo là đoạn chữ có trong kịch bản), mỗi cảnh 2-6 giây, minh họa sát câu, có đồ vật/nhân vật chuyển động. Nhân vật: chỉ dùng TI/NA khi lời nhắc tới họ; tự vẽ đồ vật khi hợp. Khung 0 đã là hình câu móc. Đặt tên riêng có tiền tố Z để không trùng kit.
2. Bố cục: chữ lớn y 270-650; hình chính 650-1300; chân nhân vật không quá y 1420; phụ đề nằm y≈1500-1600, không đặt gì ở đó. Nhãn không đè đầu. Chữ to tối đa rộng khoảng 1000 px.
3. video.json: {"stop": <start của cụm mở đầu câu cuối>, "key": 0.8-1.26 (mỗi video khác nhau), "slug": "<ten-khong-dau>", "numbers": {chữ số viết bằng chữ -> chữ số}}; khóa numbers phải nằm trọn trong một cụm phụ đề (kiểm bằng python, in cụm còn "mươi/trăm/nghìn").
4. work/cues.js: vài lệnh SFX (whoosh(f), ting(f,1175,.4), thunk(f,1.0), boing(f)) theo khung cảnh. work/thumb.js: window.renderFrame, 2-4 chữ thật to trong vùng y 300-800, nhân vật/đồ vật từ y 900 trở xuống, không che chữ.
5. `python3 $K/build.py <thư mục>`; rồi trong thư mục: `node check.mjs 15` và `PAGE=web/thumb.html node check.mjs` sạch lỗi. Lỗi "renderScene is not a function" = lỗi trong shots.js (chạy `node --check`, xem tên trùng kit).
6. Soát ảnh: render mỗi cảnh một khung (node render.mjs stills/all "f1,f2,..."), ghép tấm bằng ffmpeg `-pattern_type glob -i 'stills/all/f*.jpg' -vf "scale=270:480,tile=8x2" stills/all-%d.jpg`, XEM bằng Read, sửa chữ đè, chữ tràn, cảnh trống.
7. Render: trong thư mục, `mkdir -p frames` rồi chạy `node render.mjs frames 0-<total-1>` (một tiến trình; lâu hơn 9 phút thì chạy nền), sau đó `node sound.mjs && bash finish.sh` (>work/render.log). Kiểm: đỉnh <= -1 dBFS, không freeze/black (nếu có thì sửa cảnh), đúng số khung; xem out/qa_full.jpg.
8. `PAGE=web/thumb.html node render.mjs stills/thumb 0 && cp stills/thumb/f0000.jpg out/thumbnail.jpg`, xem lại bằng Read.
Chỉ ghi trong thư mục được giao. Không sửa CSV, không dùng pkill/killall, không xóa thư mục khác. Mỗi lệnh dài hơn 9 phút thì chạy nền.
Báo cáo cuối ngắn: đường dẫn MP4, độ dài, đỉnh, chỗ còn chưa ưng.

## Riêng đợt 83-85 (21/12/2026)
- Mẫu mới nhất để đọc: 81-video-nay-do-ai-lam-hay/work/shots.js (kể theo "bạn", 30 cảnh, karaoke). Làm theo mức chất lượng đó.
- Kể theo ngôi "bạn": Tí (TI) đóng thay "bạn" khi cần nhân vật; ưu tiên góc nhìn của bạn (bàn tay, ngôi nhà, bầu trời) và vật thật.
- Giọng VieNeu "Hải Đăng" đã tạo xong. Lời trong script.txt là bản đã duyệt, không sửa.
- Kiểm chứng: mọi con số trên hình phải có trong script.txt hoặc nguon.md; không bịa thêm số. Chủ đề sức khỏe (83): không vẽ bệnh nhân, máu me; hình ẩn dụ là ngôi nhà đêm đông (phòng lõi ấm, phòng hiên lạnh) và bàn tay/chân.
- 83: key 0.9, slug tay-chan-lanh. Hình gợi ý: gió thổi vào bàn tay, mặt cắt cơ thể là ngôi nhà (tim-phổi-não-gan là phòng giữa), mạch máu co lại (ống thu nhỏ), huyết áp, áo giữ nhiệt; câu kết "Nó đang nhường chỗ ấm cho trái tim bạn" hình trái tim ấm đặt giữa tay lạnh.
- 84: key 1.05, slug el-nino-mua-kho. Hình gợi ý: bản đồ Thái Bình Dương có vùng nước nóng đỏ, nhiệt kế, lịch tháng 12 đến tháng 5, bản đồ Việt Nam tô màu theo vùng (Bắc Bộ, Đông Nam Bộ, Cao nguyên, Nam Bộ), ruộng nứt, mực nước, nắng, mây không mưa; cảnh mở áo khoác + quạt đặt cạnh nhau; kết là áo khoác và quạt cạnh nhau. Phải ghi "Dự báo" trên hình có số xác suất. Bản đồ Việt Nam vẽ cách điệu, không cần chính xác đường biên, không vẽ đường biên hay đảo.
- 85: key 1.2, slug sao-choi-3i-atlas. Hình gợi ý: bầu trời đêm, sao chổi có đuôi bay qua, bảng "3I/ATLAS", hai câu hỏi "sao chổi hay phi thuyền?", kính thiên văn, thiên thạch đá cạnh sao chổi (so sánh ánh sáng), cột so CO2 : nước = 7 : 1, thang tuổi 3-11 tỷ năm, thanh kích thước 0,3-5,6 km ghi "ước tính", vòng quay 16 giờ; kết: người nhìn lên trời đêm.
- Không có người thật, không logo thương hiệu. Phần cuối video có dòng nhỏ "Hoạt hình minh họa" nếu phù hợp.
- Chỉ phiên chính ghi QUAN-LY.csv. Không tạo giọng lại.
