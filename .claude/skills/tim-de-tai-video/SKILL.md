---
name: tim-de-tai-video
description: Research và tìm đề tài làm video hoạt hình ngắn cho kênh "ỦA, HAY!" (tin nóng, sự kiện, trend, chuyện khoa học, pháp luật, lịch sử). Dùng khi người dùng nhắn "research đề tài", "tìm ý tưởng video", "có gì đang hot", "đang có chuyện gì". Chỉ tìm, kiểm nguồn và đề xuất để người dùng chọn; không viết kịch bản, không dựng.
---

# Tìm đề tài video (research và đề xuất, chờ người dùng chọn)

Phiên bản skill: 2.2 (26/12/2026: nhiều đề tài hơn và chia nhóm, hạn chế pháp luật/lừa đảo, bắt buộc ghi mức kiểm nguồn). 2.1 (25/12/2026, thêm Bước 0 chọn kiểu mix). Bản gốc 1.0 lưu ở `research/skill/tim-de-tai-video.v1-goc.md`, bản 2.0 ở `research/skill/tim-de-tai-video.v2.0.md`, bản 2.1 ở `research/skill/tim-de-tai-video.v2.1.md` (cùng `mix.v2.1.json`) để so sánh hoặc quay lại. Mỗi phiên chạy ghi phiên bản và mã băm skill vào `research/history/`.

Kết quả của skill này là **một danh sách để người dùng quyết định**. Không tự viết kịch bản, không tạo thư mục video, không ghi `QUAN-LY.csv` hay `NGHIEN-CUU-Y-TUONG.csv` khi chưa được chọn. Sau khi họ chọn, đọc nguồn gốc rồi đề xuất góc kể, và chỉ viết kịch bản khi họ duyệt góc đó (theo skill `phim-hoat-hinh-ngan`).

Luôn trả lời bằng tiếng Việt, ngôi "bạn" cho nội dung mới.

## Bước 0: chọn kiểu mix (làm trước Bước 1, trước khi tìm bất cứ thứ gì)
Danh sách kiểu mix nằm ở `research/config/mix.json` (CEO thêm kiểu mới ở đó, không cần sửa file này). Mặc định đề xuất: kiểu có `"deXuat": true`.
1. **Yêu cầu đã ghi rõ kiểu mix** (ví dụ "tìm đề tài hài + cảnh báo lừa đảo"): bỏ qua bước hỏi, nói một dòng "Mình hiểu kiểu mix là: <tên kiểu>" rồi làm tiếp.
2. **Chưa ghi rõ, chạy tương tác:** dùng `AskUserQuestion`, cho chọn một hoặc nhiều kiểu (`multiSelect: true`), kiểu đề xuất đứng đầu và ghi "(Recommended)". Mỗi lựa chọn kèm một câu giải thích lấy từ `mota`. Công cụ tự có ô "Other" để CEO nhập kiểu riêng; kiểu 7 "Tự chọn" xử lý bằng ô đó. Hỏi tối đa 4 lựa chọn một lần: nếu file có nhiều hơn 4 kiểu, đưa kiểu đề xuất và 3 kiểu gần nhất với nội dung yêu cầu, và nói còn kiểu nào chưa hiện.
3. **Không chạy tương tác** (không hỏi được): dùng kiểu đề xuất và nói rõ đã mặc định.
4. Lựa chọn quyết định ba việc, không đổi các quy tắc khác: (a) **nhóm đề tài ưu tiên** ở Bước 2 (lấy từ `nhomUuTien` của kiểu đã chọn, nhóm còn lại vẫn quét nhưng xếp sau); (b) **giọng điệu** ghi trên từng đề xuất (`giong`); (c) cột **Kiểu mix** trong bảng ở Bước 4 (mỗi đề tài ghi kiểu nào hợp nhất). Kiểu có `nguonChinhThong` thì mọi đề tài phải mở nguồn chính thống như Bước 3.
5. Ghi kiểu đã chọn vào `improvements`/ghi chú phiên (`research/history`) để sau này so kết quả theo kiểu.
6. Luật chung của `mix.json` luôn giữ: nguồn phải đọc gốc, khán giả 18+, không đùa trên giới tính, xu hướng tính dục, nạn nhân; không tự viết kịch bản.

## Bước 1: đọc cái đã có (tránh trùng)
- Đọc cột `Tiêu đề`, `Chủ đề` trong `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/QUAN-LY.csv` và cột `Ý tưởng`, `Trạng thái` trong `NGHIEN-CUU-Y-TUONG.csv`.
- Chủ đề đã làm hoặc đã nằm trong kho ý tưởng thì không đề xuất lại; nếu là phần tiếp nối hợp lý (ví dụ video trước đã nói rét đậm, nay có đợt rét mới) thì nói rõ "tiếp nối video số X".
- Số liệu kênh chỉ là **dữ kiện, không phải luật chọn đề tài**: Shorts kéo lượt xem, video dài kéo đăng ký; reels ngắn thắng reels dài. Một video về cảnh báo cơ quan chức năng (video 67) từng được chia sẻ nhiều trên Facebook, nhưng đó là **mẫu một video, một nền tảng**: không dùng nó để dồn đề tài sang pháp luật hay lừa đảo, và không coi là kết luận.

## Bước 1b: chạy bộ thu thập dữ liệu thật (làm trước khi tìm bằng web)
Chạy từ thư mục dự án: `node research/run.mjs collect --request "<yêu cầu của người dùng>"`.
Script tự tải **song song** các nguồn đang bật (xem `node research/run.mjs sources`; bật/tắt ở `research/config/sources.json`):
- Google Trends VN (lượt tìm ước tính thật), Wikipedia tiếng Việt (bài xem nhiều nhất hôm qua), RSS VnExpress (tin mới), YouTube RSS của kênh đối thủ (cần điền `channels` trong config, hiện trống), và file người dùng đưa vào `research/input/*.json`.
- Nguồn lỗi hoặc chưa cấu hình thì script báo `error` / `skipped`, không bịa. **Phải nói thẳng với người dùng nguồn nào lỗi, nguồn nào bỏ qua.**
- Đã lọc sẵn xổ số, tỷ giá/giá vàng, nội dung người lớn, trang hệ thống (danh sách loại ở `research/config/junk-keywords.json`). Lọc không sạch được hết: Wikipedia lẫn nhiều bài người thật còn sống, chính trị, bóng đá; vẫn phải áp luật loại ở Bước 3.
- Kết quả là danh sách ứng viên `C01...` kèm hai số do **code đo** (không phải ý kiến của bạn): mức quan tâm (chỉ khi có lượt tìm hoặc lượt xem) và độ khác với kho chủ đề của kênh (không so với thị trường). Ứng viên chỉ có tin (không có số đo) thì mức quan tâm để trống, không đoán.
- Dữ liệu đã lưu ở `research/history/<mã phiên>.json` (có URL và thời điểm thu thập).

Mọi thứ bạn viết ra phải gắn nhãn đúng: **dữ liệu thật** (từ script hoặc từ bài đã mở), **suy luận** (bạn đoán từ dữ liệu), **giả thuyết** (chưa có dữ liệu). Không tự tạo số lượt xem, thích, tương tác.

## Bước 2: tìm ở nhiều nhóm đề tài (mỗi lần 6-10 lượt tìm, chạy song song)
Danh sách nhóm đề tài nằm ở `research/config/mix.json`, mục `nhomDeTai` (CEO thêm nhóm ở đó). **Quét đủ nhiều nhóm, không dồn vào một nhóm.** Nhóm của kiểu mix đã chọn ở Bước 0 được quét kỹ hơn, nhưng các nhóm khác vẫn quét. Nhóm hiện có: đời sống 18-30 (lương, thuê nhà, công sở, burnout, hẹn hò, tiêu tiền theo cảm xúc), tâm lý hài, công nghệ và AI đời thường, chuyện lạ và kỷ lục, lịch sử kể hài ("ngày này năm xưa"), ngôn ngữ/từ ngữ/tiếng lóng, văn hóa và lễ hội thế giới, trend và meme giải thích, tiền bạc đời thường (không phải pháp luật), đố vui và "bạn chọn gì", phim/game/âm nhạc (**chỉ dùng sự kiện và số liệu, không dùng hình, nhạc hay cảnh phim**), khoa học và sức khỏe, dịp sắp tới, và **pháp luật, lừa đảo** (nhóm bị giới hạn, xem Bước 4).

Nhóm nguồn nên quét (gợi ý nơi tìm, áp cho các nhóm trên):
1. **Tin trong ngày** của báo chính thống Việt Nam (VTV, Nhân Dân, VOV, Tuổi Trẻ, VnExpress, báo bộ ngành): thời tiết, giao thông, luật mới có hiệu lực, cảnh báo lừa đảo.
2. **Trend mạng xã hội**: bài tổng hợp trend theo tuần của báo ngành (ví dụ Advertising Vietnam "Nowtrending"), bài "viral nhất" của báo giải trí. Ghi rõ nguồn là trang tổng hợp.
3. **Khoa học, sức khỏe, thiên văn**: ScienceDaily, EurekAlert, Live Science, NASA, bài báo chính thức của viện nghiên cứu.
4. **Dịp sắp tới** trong 2-4 tuần: lễ, Tết, lịch nghỉ, mùa vụ, hiện tượng thiên văn, kỳ thi, ngày hiệu lực của luật.
5. **Lịch sử / dân gian có "ngày này năm xưa"** khớp với tuần đăng.
6. **Nỗi đau của người từ 18 tuổi trở lên** (thêm 22/12/2026): Facebook của kênh cho thấy khoảng 75% người theo dõi từ 25 đến 44 tuổi, khoảng 76% ở TP.HCM và Hà Nội (cả trang không hiện nhóm dưới 18). Tìm điều họ đang vướng thật, rồi kể bằng "vì sao" và tâm lý, không thuyết giáo. Bảy nhóm đã lập danh sách: (1) lương ổn mà cuối tháng vẫn hết tiền; (2) vay mua nhà, lãi thả nổi sau thời gian ưu đãi; (3) làm mãi không hết việc, nghỉ vẫn mệt; (4) so với người khác, sợ bị bỏ lại; (5) lớn rồi khó có bạn mới; (6) bị lừa mất tiền; (7) sợ AI lấy việc, học mãi không giỏi. Cách tìm: WebSearch khảo sát chi phí sống, nhà ở, căng thẳng công việc của người Việt (báo kinh tế, UOB, PwC, VARS) rồi mở bài gốc; một ca kể trong bài (ví dụ "trả nợ từ 17 lên 25 triệu") chỉ là một trường hợp, không nói như mức trung bình. Mục 2 và 6 là tiền và pháp luật nên theo quy tắc bắt buộc mở nguồn chính thức ở Bước 3. Mục 5 chưa có nguồn khảo sát: kể bằng tâm lý học, không nêu con số. Khi liệt kê, ghi cột "kênh đã có" để tránh trùng (ví dụ 66, 68, 69, 80).

Công cụ: `WebSearch` (dùng "extended" cho tin trong ngày vì kết quả "standard" thường cũ); mở bài bằng trình duyệt trong app (`mcp__Claude_Browser__navigate` rồi `get_page_text`, nếu ít chữ thì `javascript_exec` với `document.body.innerText`). `WebFetch` có thể không có.

**Giới hạn phải nói thẳng với người dùng:** không xem được bảng xu hướng TikTok, Facebook, YouTube thật; kết quả tìm kiếm có trang spam và ngày đăng sai. Nếu người dùng có sẵn Chrome đã đăng nhập thì có thể hỏi có muốn xem bảng xu hướng bằng đó không; không tự đăng nhập, không gõ mật khẩu.

## Bước 3: lọc
**Loại ngay (không đưa vào danh sách, nhưng báo ngắn đã bỏ gì và vì sao):**
- Người mới mất, tang lễ, tai nạn có nạn nhân, vụ án đang điều tra, thị phi cá nhân, chính trị.
- Chuyện chỉ có một nguồn tin vặt hoặc trang tổng hợp không rõ nguồn.
- Meme chỉ sống vài ngày nếu video phải mất hơn 3 ngày mới ra.
- Thương hiệu, người thật còn sống làm nhân vật; nội dung đòi dùng logo, nhạc có bản quyền.

**Giữ lại khi đạt ít nhất 3 trong 5:**
1. Người Việt xem xong có thứ dùng được hoặc hiểu ra điều bất ngờ (chuyện của chính họ).
2. Có nguồn chính thống đọc được trong 5 phút.
3. Dựng được bằng hình khối đơn giản (có chuyển động, vật gánh trò, không cần mặt người thật).
4. Còn hạn: xem được trong 7-14 ngày tới, hoặc evergreen.
5. Chưa trùng video đã làm.

**Khảo sát và số liệu từ bài báo (bài học 22/12/2026):**
- Luôn ghi cỡ mẫu và có đại diện hay không. Một bài chỉ có 211 người (nhân viên, quản lý, người làm nhân sự) và ghi rõ không đại diện, trong khi kết quả tìm kiếm tóm thành "hơn 40% người lao động": nói trong video phải là "khảo sát 211 người, không đại diện cả nước".
- Đọc cả đầu bài lẫn thân bài: một bài báo ghi ưu đãi 6-12 tháng ở đầu và 12-36 tháng ở đoạn sau; tiêu đề dạng câu hỏi ("Gen Z không còn tin chăm chỉ sẽ thành công?") có khi nội dung nói ngược lại. Mức "có thể lên đến" không phải mức thường gặp.
- Một ca kể trong bài (ví dụ "trả nợ từ 17 lên 25 triệu") chỉ là một trường hợp, không nói như mức trung bình.
- Số chỉ thấy trong kết quả tìm kiếm (chưa mở bài gốc) thì không đưa vào video và ghi vào mục "Không dùng" của `nguon.md`.
- Người được trích trong bài: không nêu tên, không đoán giới tính (dùng "người này" khi bài không nói), chỉ dùng lời khi bài ghi rõ chức danh. Người dân được phỏng vấn trong bài báo là người thật còn sống: không dẫn lời.
- Số "hiện nay" có hạn dùng (mức lương tối thiểu, lãi suất, giá): ghi ngày hết hiệu lực vào `nguon.md` và khoảng đăng, xem Bước 5.

**Nội dung pháp luật, an toàn, sức khỏe, lừa đảo:** bắt buộc mở và đọc nguồn gốc (công an, bộ ngành, văn bản, báo chính thống, CDC, NHS, PubMed…), không dựa vào tóm tắt của công cụ tìm kiếm. Phân biệt rõ cái đã có hiệu lực với cái mới chỉ dự thảo hoặc chỉ là công văn định hướng; ghi ngày và số hiệu. Đã từng nhầm một nghị định chỉ vì đọc tóm tắt; đừng lặp lại.

## Bước 4: trình bày để người dùng chọn
Đưa **10-12 chủ đề** (ít hơn thì nói rõ vì sao thiếu), **chia theo nhóm đề tài, mỗi nhóm tối đa 2**, một bảng gồm: số, nhóm, chủ đề, **kiểu mix** (kiểu hợp nhất trong số CEO đã chọn, kèm giọng điệu ngắn), chuyện gì (1-2 câu có ngày), **Kiểm nguồn** (bắt buộc, xem dưới). Dưới bảng:

**Giới hạn pháp luật và lừa đảo:** trong 10-12 chủ đề chỉ có **tối đa 1-2** thuộc nhóm pháp luật, lừa đảo (gộp cả hai), và chỉ khi thật đáng: có hạn hiệu lực rõ hoặc nhiều người dễ dính. Kiểu mix 4 chỉ nâng nhóm này lên **khi CEO chọn đúng kiểu đó**, vẫn không vượt quá giới hạn khi không có lý do mạnh; kiểu mặc định (kiểu 3) không nâng nhóm này.

**Kiểm nguồn thật cho từng đề tài (bắt buộc, vì không còn cổng duyệt kịch bản và video):** ghi một trong bốn mức, đúng cách ghi ở cột `Kiểm nguồn` của `NGHIEN-CUU-Y-TUONG.csv`: **Đã đọc đủ** (đã mở nguồn gốc: văn bản, cơ quan, bài gốc), **Đã đọc** (đã mở bài báo, chưa có nguồn gốc), **Chưa đọc** (chỉ thấy tiêu đề hoặc tóm tắt tìm kiếm), **Cần kiểm** (các nguồn lệch nhau). Không ghi mức cao hơn thực tế. Đề tài **pháp luật, lừa đảo hoặc có số liệu nhạy cảm** (lương, lãi suất, phí, mức phạt, y tế) mà **chưa mở được nguồn gốc** thì dòng đề xuất phải bắt đầu bằng **"⚠ CHƯA MỞ NGUỒN GỐC:"** trước tên đề tài, kèm một câu nói đã mở gì và còn thiếu gì.
- Đã bỏ qua những tin nào và vì sao (một dòng mỗi tin).
- Mình nghiêng về 2-3 mục nào, kèm lý do ngắn.
- Giới hạn của lần tìm này.
- Danh sách "Sources" bằng liên kết markdown (các trang đã dùng).

Kết thúc bằng một câu hỏi duy nhất: bạn chọn số nào.

## Bước 4b: chấm điểm bằng code (làm trước khi trình bày)
Với mỗi chủ đề định đưa vào bảng, lập file JSON (đặt ở `_tmp/`, không phải thư mục dự án chính) theo mẫu `research/skill/mau-enriched.json`, rồi chạy `node research/run.mjs rank <file>`. Trong đó:
- Điền đủ các trường: tên, mô tả ngắn, trụ cột nội dung, đối tượng, insight khán giả, lý do đề xuất, hook mở đầu, góc triển khai, định dạng, nền tảng, nguồn (URL + thời điểm thu thập), độ phức tạp sản xuất, `candidateIds` (ứng viên `C..` làm căn cứ).
- Bạn chỉ chấm bốn tiêu chí: tương tác, cảm xúc, phù hợp kênh, khả năng sản xuất, mỗi tiêu chí có điểm 0-100 và **lý do**. Code tự gắn nhãn "suy luận" hoặc "giả thuyết" cho các điểm này, bạn không thể đánh dấu là "dữ liệu".
- Mức quan tâm và độ mới do code tính, bạn không ghi đè được. Trọng số đọc từ `research/config/weights.json`.
- Chủ đề trùng kho kênh mà không có `newAngle` (góc mới) bị loại khỏi xếp hạng; chủ đề thiếu trường hoặc dưới 50% trọng số có dữ liệu thì không được xếp hạng.
- Bảng trình bày ở Bước 4 thêm cột **điểm /100** và **độ tin cậy**, và nói điểm chỉ để xếp thứ tự, không cam kết lượt xem.
- Cuối phiên, ghi vào `improvements` của file những điều muốn cải thiện ở skill hoặc nguồn (ví dụ "thiếu số liệu TikTok"). Không tự sửa skill; người dùng duyệt mới đổi, và đổi xong tăng số phiên bản ở đầu file này.

## Bước 5: sau khi người dùng chọn
1. Mở và đọc nguồn gốc của từng chủ đề được chọn (không chỉ tiêu đề). Ghi lại: ngày, con số, cơ quan nguồn, chỗ nguồn lệch nhau.
2. **Sửa lại cho đúng** nếu bản tóm tắt trước đó sai điều gì (nói thẳng chỗ đã sửa).
3. Đề xuất **một góc kể riêng** cho mỗi chủ đề (một chi tiết ít người để ý, hoặc cú lật), kèm thời lượng ước tính (VieNeu ≈ 3,85 từ/giây: 450-490 từ ≈ 118-127 giây), và nguồn sẽ dùng. Ghi góc đó vào brief gửi Video Production; **không chờ duyệt góc** (Hiến chương mục 3: sau khi CEO chọn đề tài thì không còn cổng duyệt kịch bản hay video).
4. Skill này dừng ở brief. Việc viết `script.txt`, tạo giọng và dựng là của Video Production (skill `phim-hoat-hinh-ngan`), không chờ duyệt kịch bản hay video; CEO xem video thành phẩm sau.
5. **Khoảng ngày nên đăng (bắt buộc cho đề tài theo thời điểm):** mỗi ý tưởng chọn làm phải có `Đăng từ` và `Đăng đến` (yyyy-mm-dd) trong `NGHIEN-CUU-Y-TUONG.csv`, cùng dòng lý do ở `Ghi chú` (ví dụ "dự báo rét đậm 25-28/12"). Chủ đề không gắn ngày (evergreen) thì để trống. Khi video dựng xong, điền số video vào cột `Video` và để `Trạng thái` là "Đã duyệt". Khung "Nên đăng hôm nay" trong web quản lý (trang Việc cần làm) đọc hai cột này để xếp thứ tự: hạn hôm nay lên đầu, rồi sắp hết hạn, rồi nhóm cảnh báo lừa đảo, và quá hạn thì không gợi ý. Web không tự đo độ hot nên khoảng ngày này là phần của skill; nói rõ với người dùng khoảng ngày do mình đặt và họ có thể sửa.
5b. **Số liệu có hạn dùng:** kịch bản nói số "hiện nay" (lương tối thiểu, lãi suất, giá) thì `Đăng đến` phải trước ngày hết hiệu lực, và `nguon.md` có mục "Hết hạn dùng" (ví dụ video 87: lương tối thiểu vùng 1 đổi từ 01/01/2027). Nói với người dùng ngày phải đăng trước.
6. Chỉ phiên chính ghi các file CSV. Ý tưởng người dùng chọn nhưng chưa làm ngay thì (cũng với `Đăng từ`/`Đăng đến`) thêm vào `NGHIEN-CUU-Y-TUONG.csv` (cột Nguồn ghi tên cơ quan/báo, `Kiểm nguồn` ghi đúng mức thật: "Đã đọc đủ", "Đã đọc", "Chưa đọc" hoặc "Cần kiểm").

## Không làm
- Không đưa quá 12 ý, không quá 2 ý một nhóm, không quá 2 ý pháp luật/lừa đảo gộp lại (nới từ 24/12 bản 2.1 "tối đa 5-7" theo yêu cầu của CEO 26/12/2026).
- Không tự chọn thay người dùng ở cổng chọn đề tài; không viết kịch bản hay dựng trong phiên tìm đề tài.
- Không đăng, hẹn đăng, hay đổi cài đặt tài khoản của người dùng.
- Không đưa nhận định về lượt xem sẽ đạt; chỉ nói chủ đề có dấu hiệu đang được quan tâm.
