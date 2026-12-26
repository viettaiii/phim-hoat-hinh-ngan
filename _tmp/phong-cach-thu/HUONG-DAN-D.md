# Hướng D: dùng thử trên video mới

Trong spec của `mk.py` thêm `"style": "d"`. Mọi thứ khác giữ nguyên (kịch bản, giọng, âm thanh, dựng). Không đặt `style` thì ra kiểu cũ.
Đã có trong kit2d: `web/art-d.js`, `web/palette-d.js`, `make_art_d.py`, `tests/test_style_d.mjs`.
Đã thử: dựng lại 6 khung của video 101 bằng kit D (`_tmp/phong-cach-thu/kitD-101/mau.jpg`), chưa dựng cả video.
Giới hạn: cảnh vẽ bóng người bằng khối riêng (không qua hàm `person`) vẫn là dáng cũ; nền các cảnh vẫn đổi màu theo từng cảnh (đã trầm hơn) chứ chưa thống nhất một nền như hàng A.
Viết `film.js` mới nên dùng ít `ZSIL` bóng khối và nhân vật qua `TI`/`NA`.
