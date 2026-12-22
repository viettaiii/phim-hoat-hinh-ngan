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

## Riêng đợt 87-88 (22/12/2026)
- Mẫu mới nhất: 85-vi-khach-3i-atlas/work/shots.js và 81-video-nay-do-ai-lam-hay/work/shots.js. Kể theo ngôi "bạn"; Tí (TI) đóng thay "bạn" khi cần nhân vật. Giọng VieNeu "Hải Đăng" đã tạo (134 giây). work/phrases.json đã canh sẵn, KHÔNG chạy lại align.py, không tạo lại giọng, không sửa lời.
- Mọi con số trên hình phải có trong script.txt hoặc nguon.md; không bịa thêm. Không tên thương hiệu, không người thật, không logo.
- Hai video này đều là nội dung đời sống cho người 25-44 tuổi; hình ẩn dụ vật thật, màu ấm, không trào phúng người nghèo hay người bệnh.

### Video 87 (thư mục 87-luong-bang-bao-nhieu-bat-pho): key 1.0, slug luong-bang-bao-nhieu-bat-pho
- Khung 0-75: bát phở bốc khói đặt giữa, chữ to "LƯƠNG = ? BÁT PHỞ" (hoặc "LƯƠNG BẠN = MẤY BÁT PHỞ?"), có chuyển động ngay (khói, bát nảy).
- Ý hình chính: một cột chồng bát phở là lương tháng; khi lời "bắt đầu trừ" thì từng khoản (chỗ ở, ăn, đi lại, điện nước mạng, gửi gia đình) lấy đi từng đoạn bát khỏi cột, cột thấp dần; số bát còn lại là phần "bạn được quyết định". Cảnh phòng trọ/căn hộ nhỏ, hóa đơn điện nước, xe, bữa cơm, phong bì gửi về quê.
- Gắn số: 5,31 triệu = hơn 100 bát; 8,4 triệu; thành thị 10,1 triệu = khoảng 200 bát; nông thôn 7,3 triệu; thuê nhà 5-10 triệu; ước tính 21 triệu cho hộ 4 người (ghi "ước tính") và 2 x 10,1 = 20,2 triệu.
- Nhãn nguồn nhỏ góc trên trái đúng lúc lời nói tới: "Nguồn: Cục Thống kê 2025" (8,4 / 10,1 / 7,3), "Nguồn: Nghị định 293/2025" (lương tối thiểu), "Nguồn: Vietnamnet 2026" (tiền thuê nhà, ước tính 21 triệu).
- Đoạn cách làm: tờ giấy có 5 dòng khoản, mỗi dòng chia cho 50.000 ra số bát. Kết: cột bát còn lại, hai câu hỏi cuối hiện chữ. Dòng nhỏ cuối "Bát phở chỉ là thước đo, không phải lời khuyên".
- numbers (khóa phải nằm trọn trong một cụm phụ đề, kiểm bằng python): năm triệu ba trăm mười nghìn đồng -> 5,31 triệu đồng; tám triệu bốn trăm nghìn đồng -> 8,4 triệu đồng; mười triệu một trăm nghìn đồng -> 10,1 triệu đồng; bảy triệu ba trăm nghìn -> 7,3 triệu; hai mươi mốt triệu đồng -> 21 triệu đồng; hai mươi triệu hai trăm nghìn -> 20,2 triệu; năm mươi nghìn đồng -> 50.000 đồng; năm đến mười triệu đồng -> 5 đến 10 triệu đồng; hai nghìn không trăm hai mươi sáu -> 2026; hai nghìn không trăm hai mươi lăm -> 2025; một trăm bát -> 100 bát; hai trăm bát -> 200 bát (các khóa còn lại tự soát).

### Video 88 (thư mục 88-nghi-roi-ma-thay-co-loi): key 0.95, slug nghi-roi-ma-thay-co-loi
- Khung 0-75: phòng ngủ buổi sáng chủ nhật, Tí nằm trên giường nhìn trần, bên trên đầu một bong bóng nghĩ có bánh răng/bảng việc quay (đầu vẫn làm việc), chữ to "NGHỈ MÀ THẤY CÓ LỖI?".
- Ý hình chính: cái cân hai đĩa, một đĩa "NGHỈ NGƠI", một đĩa "GIÁ TRỊ" bị đặt hai đầu; ba thanh số liệu khảo sát (51,2% khó ngừng nghĩ việc; 41,2% thường căng thẳng; 28,7% cân nhắc nghỉ việc) kèm nhãn lớn đủ đọc "Khảo sát 211 người, không đại diện cả nước"; nhãn nguồn nhỏ "Nguồn: Vietnamnet 2026 (báo cáo ICC 2026)". Phần tâm lý: một cái cân đặt giá trị lên "thành tích", ngày nghỉ = đĩa rỗng; chuyển sang hai ô tách rời "việc bạn làm" và "bạn là ai". Lịch tuần có ô "NGHỈ" được tô như một cuộc họp. Cảnh công việc thật nhiều (chồng giấy, đồng hồ) cho đoạn "không nghỉ được vì việc thật sự nhiều". Cảnh cuối: Tí thở ra trên ghế/giường, "Bạn vẫn là bạn".
- Chủ đề tâm lý: không vẽ người bệnh, không máu; đoạn khuyên gặp bác sĩ hoặc chuyên gia tâm lý hiện chữ nhỏ, hình nhẹ nhàng; đây là "cách hiểu để tự soi, không phải chẩn đoán".
- numbers (soát khóa nằm trọn trong cụm): hai trăm mười một người -> 211 người; hơn bốn mươi phần trăm -> hơn 40%; gần ba mươi phần trăm -> gần 30%; hai nghìn không trăm hai mươi sáu -> 2026; tháng chín -> tháng 9.
- Không nêu tên người hay cơ quan khảo sát nào ngoài tên nguồn ghi trong nguon.md.
