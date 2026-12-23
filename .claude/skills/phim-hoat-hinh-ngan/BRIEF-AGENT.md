# Brief ngắn cho agent dựng một video (dùng agent "mới", không dùng fork)

Dán nguyên văn vào lời giao việc, điền 4 chỗ `<...>`. Không cần chuyển lịch sử cuộc trò chuyện.

---
Dựng video ngắn `<thư mục>` bằng skill `phim-hoat-hinh-ngan` (đọc `~/.claude/skills/phim-hoat-hinh-ngan/SKILL.md`, đặc biệt mục "Bài học khi làm lô video").
Mẫu tham khảo: `30-vi-sao-ban-nghe-thay-ten/work/shots.js` (cấu trúc cảnh, tag, khoảng lặng) và `_tmp/prelude.js` (bảng màu, helper dùng chung; nối vào đầu shots.js).
Đầu vào có sẵn: `script.txt`, `script-the.txt`, `voice.mp3`. Nhạc: `key` = `<key>`. Nội dung riêng: `<giới hạn, ví dụ không máu me>`. Chủ đề: `<một dòng>`.

Quy trình (kit2d = `~/.claude/skills/phim-hoat-hinh-ngan/kit2d`):
1. `sh kit2d/video.sh prep <thư mục>` (kiểm tra giọng, canh thời gian, tách phụ đề).
2. Có khoảng lặng thật trong kịch bản ("im lặng N giây"): `python3 kit2d/add_silence.py <thư mục> "<đoạn câu>" N`.
3. Viết `work/shots.js`, `cues.js`, `thumb.js`, `video.json` (mỗi cảnh một ý, đổi nền, câu móc ở khung 0).
4. `sh kit2d/video.sh sample <thư mục>`: xem `stills/run-*/sheet.jpg` và sửa lỗi chữ bị cắt, bị che, đè đầu nhân vật.
5. `sh kit2d/video.sh render <thư mục>` rồi `sh kit2d/video.sh wait <thư mục>` (lặp tới khi XONG). Xem `out/qa_sheet.jpg` và `out/qa_full.jpg`.

Quy tắc cứng: KHÔNG tạo giọng ElevenLabs; KHÔNG dùng pkill/killall; chỉ ghi trong thư mục video của mình; KHÔNG ghi `QUAN-LY.csv`; tối đa 4 render chạy cùng lúc trên máy.
Báo cáo (ngắn): đường dẫn mp4, thời lượng, các lỗi còn lại, tiêu đề/mô tả/hashtag đề xuất.
---
