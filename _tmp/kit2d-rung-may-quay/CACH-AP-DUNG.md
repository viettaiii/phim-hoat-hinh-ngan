# Rung máy quay đồng bộ impact: bản chờ áp dụng

Trạng thái: đã làm và kiểm thử trên bản sao, CHƯA áp vào kit2d vì Video Production Agent đang dựng 98, 99, 100 (Hiến chương mục 6).
Áp dụng khi `quan-ly-web/trang-thai/video.json` không còn "working", và sau khi CEO nghe/xem đoạn thử và duyệt triển khai.

Các file (đường dẫn trong kit2d = `.claude/skills/phim-hoat-hinh-ngan/kit2d/`):
1. `web/hitpose.js` (mới) -> `kit2d/web/hitpose.js`
2. `web/common.js` -> thay `kit2d/web/common.js` (chỉ đổi hàm `film()`: bọc cảnh bằng pose rung rồi đặt lại transform để viền tối, flash và phụ đề đứng yên; dùng `window.HITS`, không có thì không rung)
3. `mk.py` -> thay `kit2d/mk.py` (chép `hitpose.js`, ghi `web/hits.js` từ các cue `thunk` cách nhau > 1,2 s và từ `stop` với độ mạnh 1,8; thêm hai thẻ script vào `index.html`)
   Lưu ý: bản mk.py này đã gồm cả thay đổi `sfx-lib` đang có trong kit2d.
4. `tests/test_hitpose.mjs` -> `kit2d/tests/test_hitpose.mjs`
5. Ghi vào SKILL.md: "Rung máy quay (từ ...): khung hình có impact thật rung và phóng ~3,5 % trong 12 khung; chỉ video tạo bằng mk.py mới có `web/hits.js`. Video cũ không rung."

Video đã dựng không đổi (không có `hits.js` nên `film()` bỏ qua). Video đang dựng giữ nguyên bản chép của chúng.
Đoạn thử: `_tmp/nghe-thu-nhac/10-rung-may-quay-cu-nhan.mp4`, `10a-rung-may-quay-cu-lat.mp4` (dựng từ bản sao video 94).
