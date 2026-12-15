# Hướng dẫn giao việc làm một video dọc (dùng cho sub agent)

Mỗi agent làm đúng MỘT video, chỉ ghi trong thư mục video của mình. Đọc `y-tuong.md` trong thư mục trước. Dùng skill `phim-hoat-hinh-ngan` (gọi bằng Skill tool, đọc kit2d và Giai đoạn 3, 4), tham khảo video mẫu đã xong: `59-muc-tieu-nam-moi-bo-hay`, `60-...`, `66-vi-sao-mat-1-trieu-buon`, `67-khong-chuyen-khoan-khong-quet-mat` (mở `work/` của chúng để xem cách viết cảnh).

## Nội dung
- Nhân vật Tí và Na. Mặc định: Tí mắc bẫy, Na nói "Khoan đã" và giải thích. Video 68 đã thử đảo vai; video này làm theo khuôn mặc định trừ khi y-tuong.md nói khác.
- Kịch bản 450-520 từ (số viết bằng chữ), `script.txt` sạch và `script-vieneu.txt` (chỉ 3 thẻ [cười] [thở dài] [hắng giọng]). Video dưới 180 giây.
- Mở bằng khung 0 là cảnh giật mình nhất, có chữ to 2-5 từ. Câu cuối là cú lật.
- Nguồn: kiểm chứng trước khi viết (đọc bài gốc hoặc nguồn chính thống), chỉ nói điều nguồn nói, ghi nguồn đã đọc và giới hạn vào `y-tuong.md`. Chỗ chưa kiểm được thì bỏ hoặc nói rõ "chưa chắc". Không bịa số liệu.
- Không máu me, không chê ngoại hình, không logo thương hiệu.

## Kỹ thuật (đã gặp lỗi ở các video trước)
- Giọng PHẢI là Hải Đăng: `python3 /Users/reo/.claude/skills/phim-hoat-hinh-ngan/kit2d/tts_local.py <thư mục> --voice "Hải Đăng"`. Không bỏ `--voice` (mặc định Thiện Minh, sai). Xem dòng cuối log ghi đúng "bằng giọng Hải Đăng". Không chạy hai lần TTS cùng lúc.
- Nhãn chữ không đè phụ đề (phụ đề quanh y=1560), không để nhân vật hoặc chòm tóc che chữ, không chạm mép, không để vật rơi đè lên nhãn. Render thử vài khung (`node render.mjs stills/a "khung,khung"`) cho cảnh khó và xem ảnh tổng hợp kỹ trước khi render dài.
- Render dài: dùng `caffeinate -i`, chạy nền, kiểm tra file thật có trên đĩa. Máy dùng chung với agent khác, nên render lần lượt; nếu `pgrep -fl "render.mjs frames"` đã có 2 tiến trình của thư mục khác thì chờ vài phút.
- Ảnh bìa ở `out/thumbnail.jpg` (không để ở thư mục gốc). Xong thì xóa `frames/` và `stills/` (nếu lệnh xóa bị chặn thì báo lại, đừng lách).
- Chỉ số cuối: 1080x1920, 30 fps, -15 đến -16 LUFS, đỉnh dưới -2 dBFS, không khung đứng hình hay đen.

## Bài đăng (`dang-bai.md`)
Tiêu đề gợi ý, mô tả kết bằng MỘT câu hỏi thật (không xin bình luận, chia sẻ, tag, thả tim), hashtag không dấu (ví dụ #tamly), KHÔNG có câu "giọng đọc AI", có dòng nhắc bật nhãn nội dung AI khi đăng, nêu nguồn nếu là chuyện có thật.

## Không làm
Không sửa bất kỳ file CSV nào (phiên chính ghi `QUAN-LY.csv`), không commit, không sinh agent khác, không động vào thư mục video khác.

## Báo cáo cuối (tiếng Việt, ngắn)
Đường dẫn mp4, độ dài, LUFS và đỉnh, giọng đã dùng (từ log), điểm chưa kiểm được (chưa nghe giọng, chỗ phụ đề chia đều theo số từ, nguồn chỉ đọc tóm tắt), 3 tiêu đề gợi ý, thời điểm nên đăng.
