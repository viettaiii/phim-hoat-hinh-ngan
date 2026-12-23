# Bảng trạng thái agent
Mỗi agent CHỈ ghi file của mình: `<id>.json` (id: ql, research, video, tool; agent mới thì dùng id trong agents.json).
Cập nhật khi: bắt đầu việc, xong việc, bị chặn, đang chờ người dùng.

```json
{ "state": "working | waiting | blocked | idle",
  "task": "Một câu: đang làm hoặc vừa làm gì",
  "waiting": "Đang chờ ai/cái gì (để trống nếu không chờ)",
  "updated": "2026-12-23T19:40:00+07:00" }
```
working = đang làm; waiting = chờ người dùng quyết/duyệt; blocked = kẹt vì thiếu nguồn/quyền/công cụ; idle = rảnh.
Ghi cả file mới mỗi lần (ghi đè), giữ JSON hợp lệ. Xem ở trang "Luồng agent" của web quản lý, hoặc GET /api/trang-thai.
