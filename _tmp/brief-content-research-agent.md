# YÊU CẦU: Content Research Agent (người dùng dán 23/12/2026, lưu lại nguyên ý)

Vai trò: AI Architect / AI Agent Engineer / chuyên gia nghiên cứu nội dung số. Phân tích và triển khai MỘT Agent chuyên biệt tự nghiên cứu, tìm xu hướng, phân tích khán giả, nghiên cứu đối thủ và đề xuất chủ đề có tiềm năng trên TikTok, YouTube, Facebook. Là thành phần độc lập trong "AI Content Studio" hiện tại. CHỈ triển khai Content Research Agent. Không xây lại Orchestrator, Content Agent, Production Agent hay module ngoài phạm vi.

## 2. Mục tiêu
1 tự nghiên cứu từ nhiều nguồn; 2 phát hiện xu hướng, cơ hội; 3 phân tích nhu cầu và hành vi khán giả; 4 nghiên cứu kênh/nội dung tương tự; 5 tìm chủ đề chưa được khai thác tốt; 6 sáng tạo ý tưởng mới; 7 đánh giá, chấm điểm; 8 xếp hạng theo tiềm năng; 9 giải thích lý do đề xuất; 10 lưu kết quả và lịch sử.
Không chỉ sinh danh sách từ kiến thức có sẵn của LLM: ưu tiên dữ liệu thực tế, có nguồn và thời điểm thu thập rõ.

## 3. Kiến trúc: một Research Agent, nhiều Skill chuyên môn
- 3.1 Research Agent Core: nhận yêu cầu, phân tích mục tiêu, xác định phạm vi, chọn Skill, lập kế hoạch, điều phối, tổng hợp, phát hiện trùng lặp, báo cáo, đưa danh sách chủ đề. Chọn quy trình phù hợp từng yêu cầu, không bắt buộc chạy hết Skill.
- 3.2 Trend Research Skill: chủ đề đang được quan tâm, xu hướng mới, từ khóa/hashtag, thay đổi mức quan tâm, dấu hiệu tăng trưởng, theo nền tảng và khu vực.
- 3.3 Audience Research Skill: nhóm mục tiêu, vấn đề khán giả quan tâm, câu hỏi thường gặp, nhu cầu chưa được đáp ứng, cảm xúc/phản ứng cộng đồng, chủ đề tạo đồng cảm/tò mò/tranh luận.
- 3.4 Competitor Research Skill: kênh tương tự, chủ đề hay khai thác, định dạng, nội dung nổi bật, chủ đề bị khai thác quá nhiều, khoảng trống, hướng khác biệt. Không sao chép kịch bản/ý tưởng độc quyền của đối thủ.
- 3.5 Idea Generation Skill: tổng hợp kết quả các Skill, phát triển ý tưởng, kết hợp góc nhìn, hướng storytelling, tiêu đề, Hook mở đầu, đối tượng người xem, định dạng video, ước tính độ phức tạp sản xuất. Không chung chung, lặp lại, lệch định hướng kênh.

## 4. Nguồn dữ liệu (mở rộng được)
Ưu tiên: Google Trends, YouTube Data API, TikTok Creative Center, Reddit, nguồn công khai khác, dữ liệu người dùng cung cấp.
Mỗi nguồn một Adapter riêng; bật/tắt từng nguồn; không phụ thuộc cứng một nền tảng; chạy song song các tác vụ độc lập; xử lý khi nguồn không khả dụng; lưu URL nguồn và thời gian thu thập; phân biệt dữ liệu thực, suy luận AI, giả thuyết; KHÔNG tự tạo số lượt xem/thích/tương tác; tuân thủ giới hạn API và điều khoản. Không bắt buộc tích hợp hết ngay từ đầu.

## 5. Topic Scoring Engine (độc lập với LLM), thang 100
Mức độ quan tâm của khán giả 25% | Tiềm năng thu hút và tương tác 20% | Khả năng tạo cảm xúc 15% | Tính mới lạ và khác biệt 15% | Phù hợp với kênh 15% | Khả năng sản xuất 10%.
Chấm từng tiêu chí, tính tổng theo trọng số, giải thích lý do, đính kèm bằng chứng, đánh giá độ tin cậy dữ liệu, cho đổi trọng số. Điểm không phải cam kết viral. Thiếu dữ liệu thì nói rõ mức không chắc chắn, không giả vờ đã kiểm chứng.

## 6. Channel Profile (từ AI Content Studio)
Tên kênh, mô tả, định hướng nội dung, đối tượng, Content Pillars, phong cách video, giọng điệu, nền tảng xuất bản, lịch sử chủ đề đã sản xuất, hiệu suất trước đây nếu có. Không hardcode kênh nào. Với kênh "ỦA, HAY!" ưu tiên giải trí, kiến thức, storytelling. Hạn chế đề xuất trùng nội dung đã sản xuất trừ khi có góc mới.

## 7. Định dạng kết quả mỗi chủ đề
ID; tên chủ đề; mô tả ngắn; Content Pillar; đối tượng; insight khán giả; lý do đề xuất; Hook mở đầu; góc triển khai; định dạng video; nền tảng; điểm đánh giá; chi tiết điểm từng tiêu chí; độ tin cậy; nguồn nghiên cứu; độ phức tạp sản xuất. Cấu trúc dữ liệu thống nhất để module khác tiếp nhận.

## 8. Tự đánh giá và cải thiện
Sau mỗi phiên: đánh giá mức đầy đủ dữ liệu, kiểm nguồn, phát hiện chủ đề trùng, đánh giá chất lượng đề xuất, ghi lỗi gặp, đề xuất cải thiện Skill/Prompt, lưu lịch sử đánh giá. Không tự đổi cấu hình hay triển khai phiên bản Skill mới khi chưa kiểm thử. Lưu phiên bản Prompt và Skill để so sánh, rollback.

## 9. Quy tắc triển khai
Trước khi code: 1 đọc cấu trúc dự án; 2 xác định chỗ tích hợp; 3 kiểm tra module/model/service tái sử dụng; 4 xem hệ thống đang quản lý LLM và tools thế nào; 5 đưa phương án triển khai ngắn gọn.
Khi làm: không viết lại cả ứng dụng; không đổi module ngoài phạm vi; không tạo Agent độc lập không cần thiết; không tạo dữ liệu nghiên cứu giả thay cho tích hợp thật; không phụ thuộc một LLM/nhà cung cấp; ưu tiên local-first và tối ưu chi phí; Skill độc lập, dễ thay thế; có kiểm thử cho từng Skill và Core.

## 10. Nghiệm thu
Nhận yêu cầu nghiên cứu; đọc Channel Profile; lập kế hoạch; chạy Skill phù hợp; thu thập từ nguồn khả dụng; tổng hợp, phân tích; tạo danh sách chủ đề mới; chấm điểm, xếp hạng; giải thích lý do; lưu lịch sử; xử lý lỗi nguồn; xuất cấu trúc thống nhất.
Báo cáo sau triển khai: kiến trúc, Skill đã làm, nguồn dữ liệu đã tích hợp THỰC TẾ, file tạo/sửa, API và cấu trúc dữ liệu, kết quả kiểm thử, phần còn thiếu hoặc cần API key, hướng mở rộng.

Cuối: một Research Agent thực sự nghiên cứu dựa trên dữ liệu, không phải chatbot sinh ý tưởng. Không mở rộng sang viết kịch bản, tạo hình, tạo hay dựng video. Bắt đầu bằng kiểm tra codebase hiện tại, triển khai trực tiếp vào dự án.
