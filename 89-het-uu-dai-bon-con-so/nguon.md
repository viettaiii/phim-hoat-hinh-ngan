# Nguồn video 89: Hết ưu đãi, bốn con số quyết định tiền trả mỗi tháng (video ngang)

Đọc ngày 22/12/2026. Mục tiêu: trên 8:30 (kịch bản ~2.390 từ, ước tính ~10 phút).

## Đã mở và đọc hết
- Vietstock, "Người mua nhà chật vật khi hết ưu đãi lãi suất" (URL có 2026/12): https://vietstock.vn/2026/12/nguoi-mua-nha-chat-vat-khi-het-uu-dai-lai-suat-4220-1525784.htm
  Dùng: ca một gia đình Hà Nội (căn 4,5 tỷ, vay 44%, 20 năm, 7,5% cố định 24 tháng, trả ~21 triệu, sau thả nổi 15%: gần 31 triệu, thêm ~10 triệu một tháng, thu nhập giảm, còn 18 năm); HoREA nói ưu đãi 6-12 tháng, thả nổi tới 16-18%; ba hướng chuyên gia gợi ý (chuyển ngân hàng cần tính phí trả nợ trước hạn, thẩm định, công chứng, đăng ký giao dịch bảo đảm; trả trước một phần, ví dụ 500 triệu trên khoản 2 tỷ ở 13% giảm lãi tháng đầu ~5,4 triệu; bán bớt tài sản, tính số tiền thực nhận); khuyên không chờ mất khả năng trả; không dùng hết tiền tiết kiệm.
  Là các ca cá nhân, không phải mức chung. Không nêu tên người trong bài.
- Dân trí 09/12/2026, "Cảnh báo lãi suất thả nổi mua nhà 16-18%/năm, HoREA kiến nghị giảm lãi": https://dantri.com.vn/bat-dong-san/canh-bao-lai-suat-tha-noi-mua-nha-16-18nam-horea-kien-nghi-giam-lai-20261209080247625.htm
  Dùng: công văn HoREA; khảo sát Dân trí cuối tháng 11: ngân hàng nhà nước thả nổi phổ biến 10,5-12,5% (có nơi tham chiếu 6,5% + biên độ 4%), một số ngân hàng tư nhân 13-16%, cá biệt có nơi lãi cơ sở 15,7% + biên độ 3% = 18,7%; đến 31/8 dư nợ bất động sản hơn 5,2 triệu tỷ, dư nợ tiêu dùng/tự sử dụng tăng 1%; Bộ Xây dựng nhận định lãi cao, hạn mức thấp hạn chế sức mua; quý III khoảng 92.004 giao dịch, giảm 8% so với quý II.

## Phép tính của Claude (khoản vay GIẢ ĐỊNH, không phải hợp đồng của ngân hàng nào)
2 tỷ, 240 tháng, gốc đều 8,33 triệu/tháng, lãi trên dư nợ giảm dần, 7,5% cố định 24 tháng rồi thả nổi.
- Tháng 1: 20,83 triệu. Tháng 24: 19,64 triệu. Dư nợ đầu tháng 25: 1,8 tỷ.
- Tháng 25 theo lãi thả nổi: 10,5% -> 24,08 triệu; 12,5% -> 27,08; 15% -> 30,83; 18,7% -> 36,38 (chênh 12,3 triệu giữa 10,5% và 18,7%). 15%: tăng 57% so với tháng 24.
- Tổng lãi cả đời nếu lãi giữ nguyên đến hết kỳ hạn: 7,5% suốt 20 năm 1,51 tỷ; thả nổi 10,5% 1,99 tỷ; 12,5% 2,32 tỷ; 15% 2,73 tỷ; 18,7% 3,33 tỷ. Là minh họa, lãi thực tế đổi theo thị trường.
- Trả trước 500 triệu ở 13%: lãi tháng đầu giảm 5,42 triệu (dư nợ 1,8 tỷ -> 1,3 tỷ).
Chạy bằng Python ngày 22/12/2026, so với ca trong Vietstock cùng cỡ (21 -> gần 31 triệu).

## Chưa mở / không dùng
- Chưa mở văn bản của Ngân hàng Nhà nước (Thông tư 39/2016 và văn bản hợp nhất) nên video KHÔNG nói gì về quy định pháp lý của lãi suất thả nổi.
- Chỉ thấy trong kết quả tìm kiếm, không dùng: lãi thả nổi "phổ biến 13-16%" (tổng hợp), BIDV "62.000 tỷ đồng dư nợ định giá lại", lãi tham chiếu "huy động 12 tháng + biên độ 3-4%", bảng lãi VPBank (dấu thời gian không nhất quán).

## Hết hạn dùng
Lãi suất đổi theo thị trường và theo từng ngân hàng: các số ở trên là cuối 11/2026 - đầu 12/2026. Khoảng đăng: 23/12/2026 - 31/01/2027; sau đó cần kiểm lại số.

## Giữ trong video
Không khuyên vay, không khuyên bán, không khuyên chọn ngân hàng. Nhắc: đây là minh họa, xem số mới nhất ở chính ngân hàng của người xem.
Hình minh họa (bảng trả nợ, cột) phải ghi "minh họa" nếu không vẽ đúng tỉ lệ.
