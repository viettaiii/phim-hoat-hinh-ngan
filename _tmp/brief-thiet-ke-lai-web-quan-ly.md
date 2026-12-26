# Brief: thiết kế lại UI/UX web quản lý (quan-ly-web), người dùng đã DUYỆT bản phác ngày 23/12/2026

Giao cho Tooling Agent. Làm theo thứ tự 1, 2, 3; xong mỗi trang chạy thử (preview), chụp ảnh, chạy bộ kiểm thử, rồi báo Manager Agent một dòng trước khi sang trang tiếp. Giữ bảng màu tím hiện có, chế độ sáng/tối, Pico CSS, không thêm thư viện, không đổi logic ghi CSV của server. Không động tới trang Luồng agent, agents.json, trang-thai/. Tên người dùng thấy bằng tiếng Việt, câu ngắn, không dấu chấm cuối nhãn.
Đã có 8 test ở quan-ly-web/tests; không được làm hỏng, thêm test cho phần logic mới (suy ra giai đoạn, nhãn nguồn, khoảng đăng).

## Việc 1: trang "Việc cần làm" (js/pages/overview.mjs)
Vấn đề hiện tại: khung "Đã đủ số video hôm nay" rộng và trống; danh sách 83 dòng "Cần nhập số liệu" chiếm cả màn hình; bốn ô việc chính bị đẩy xuống dưới.
Thiết kế mới, từ trên xuống:
1. Tiêu đề + ngày.
2. Bốn ô việc chính: Sẵn sàng đăng (viền nổi bật, là việc hằng ngày), Chờ giọng/dựng (ghi số video cụ thể, vd "93, 95, 96, 97"), Bài Facebook chờ đăng, Ý tưởng chưa làm. Bấm vào ô thì mở danh sách tương ứng.
3. Một dải mục tiêu hôm nay: video 3/3, bài Facebook 1/5, video ngang 1/2, tuần này 7/20 bài; hai ô chọn "Số video", "Số bài ảnh" nằm chung hàng. Khi đã đủ thì chỉ hiện dấu tích xanh, không có khung lớn.
4. "Nên đăng tiếp": 2-3 gợi ý có nút đăng TikTok/Facebook/YouTube ngay trên dòng; khi đã đủ số hôm nay thì ghi "gợi ý cho ngày mai".
5. "Cần nhập số liệu (83 mục)": MẶC ĐỊNH GẬP LẠI (thẻ details), mở ra mới thấy các ô nhập; vẫn giữ cách nhập nhanh hiện có.
6. Dải trạng thái agent ở cuối: chấm màu + tên + trạng thái, đọc từ /api/trang-thai (đã có).

## Việc 2: trang "Video" (js/pages/videos.mjs)
1. Thay ba hàng bộ lọc bằng MỘT thanh giai đoạn có số đếm, theo luồng mới: Kịch bản chờ duyệt, Chờ giọng, Chờ dựng, Sẵn sàng đăng, Đã đăng. Ô tìm kiếm giữ nguyên. Định dạng (dọc/ngang), chủ đề, nền tảng gom vào nút "Bộ lọc". Số đếm phải nhất quán (hiện "Tất cả 42" và "Tất cả 94" gây rối).
2. Suy ra giai đoạn từ file trong thư mục video: có script.txt, chưa voice.mp3 = "Kịch bản chờ duyệt" (hiện đang bị hiện nhầm là "Chờ giọng đọc"); có voice.mp3, chưa mp4 = "Chờ dựng". "Chờ giọng" (kịch bản đã duyệt, chưa tạo giọng) cần một dấu hiệu rõ; nếu chưa có dấu hiệu nào thì ĐỪNG đoán, báo Manager Agent đề xuất cách ghi (vd một dòng trong QUAN-LY.csv).
3. Mỗi dòng có nhãn nguồn: "Nguồn: cần kiểm" (vàng) / "Nguồn: đã đọc" (xanh), lấy từ cột "Kiểm nguồn" của NGHIEN-CUU-Y-TUONG.csv (nối theo cột Video = STT). Chưa có dữ liệu thì không hiện nhãn.
4. Trạng thái đăng từng nền tảng: đã đăng = tô xanh + dấu tích; đã hẹn = tô vàng + ngày; chưa đăng = chỉ có viền. Video ngang chỉ hiện FB và YT. Video chưa dựng: thay ô ảnh trống bằng biểu tượng giai đoạn.
5. Panel chi tiết: thanh tiến trình Viết > Duyệt > Giọng > Dựng > Đăng; khung cảnh báo vàng "Chưa nên đăng: ..." khi nguồn "cần kiểm" (video pháp luật); tab đầu là "Kịch bản"; tab "Số liệu" chỉ hiện sau khi đã đăng; dòng đang chọn luôn được tô nổi và cuộn vào vùng nhìn. KHÔNG có nút duyệt kịch bản (duyệt làm ở phiên Video Production Agent, trang chỉ hiển thị).

## Việc 3: tab "Lịch đăng" (trong trang Video)
Vấn đề: lịch chỉ nhìn lại phía sau; bảy thẻ tổng kết cao và lặp với trang Việc cần làm; mã V2 N1 B1 khó đọc.
1. Bỏ bảy thẻ; giữ một dải mục tiêu gọn, cài đặt mục tiêu vào nút "Mục tiêu".
2. Khung cảnh báo đỏ ở đầu khi có video gần hạn mà chưa sẵn sàng (khoảng đăng còn <= 3 ngày hoặc hạn cứng sắp tới; chưa duyệt kịch bản/chưa dựng/nguồn cần kiểm).
3. Lịch tháng bằng chấm màu (xanh video, tím video ngang, vàng bài FB) thay cho mã; ngày hôm nay viền nổi; ngày không có bài tô xám nhạt; cột tổng theo tuần "n/20 bài" (xanh khi đạt mục tiêu tuần).
4. Panel theo ngày: bấm ngày thì thấy các bài đã đăng/hẹn; có danh sách "Hẹn đăng ngày này" lấy từ video Sẵn sàng đăng (dùng chức năng hẹn đã có); video chưa dựng chỉ hiện nhãn trạng thái.
5. Thanh kế hoạch bên dưới: mỗi video chưa đăng một thanh theo khoảng "Đăng từ, Đăng đến" (NGHIEN-CUU-Y-TUONG.csv), nhãn giai đoạn, vạch đỏ cho hạn cứng. Hạn cứng hiện chỉ có ở ghi chú, vd video 94 phải đăng trước 03/01/2027 (đỉnh mưa sao băng 04/01); nếu chưa có cột/cách ghi thì báo Manager Agent, đừng bịa.

## Quy trình
- Chỉ sửa trong quan-ly-web. Commit riêng phần của mình (không đụng CSV, thư mục video, research/). Cập nhật trang-thai/tool.json khi bắt đầu, xong, hoặc cần người dùng quyết.
- Server cổng 4321 đang chạy từ preview của Manager; sau khi sửa server.mjs cần khởi động lại để thử.
- Chụp ảnh mỗi trang ở chế độ sáng và tối, và kiểm tra màn hình hẹp (khoảng 900px) không vỡ bố cục.
