---
name: phim-hoat-hinh-ngan
description: Làm video hoạt hình ngắn dạng dọc bằng tiếng Việt theo hai dạng, chọn khi bắt đầu, (1) chuyện đời thường kể hài hước, có cú lật, dùng giọng đọc của người dùng; (2) tái hiện chuyện thật hoặc tin đang được quan tâm, không lời, kịch tính. Có đưa ý tưởng, viết kịch bản, kiểm chứng nguồn, dựng MP4 có nhạc và hiệu ứng, gói đăng bài. Vẫn làm được lịch sử, dân gian. Dùng cho mọi yêu cầu làm phim hoạt hình ngắn hoặc video kể chuyện hoạt hình tiếng Việt.
---

# Phim hoạt hình ngắn: ý tưởng → kịch bản → giọng đọc → MP4 hoàn chỉnh

Phong cách (kiểu D, mặc định từ 26/12/2026): hoạt hình 2D phẳng vẽ bằng canvas, nhân vật tỷ lệ người lớn (đầu nhỏ, thân và tay dài), mặt khô (mí rũ, miệng nhếch một bên), viền mỏng, bảng màu trầm xanh xám và nâu với một vàng nhấn; máy quay phóng/lướt. Kiểu cũ (đầu to, má hồng, màu rực, viền mận dày) chỉ còn khi ghi `"style": "cu"`; kiểu tối giản C là tùy chọn, xem mục kiểu hình. Đầu ra 1080x1920, 30 fps, dài đúng bằng file giọng đọc. Giọng của người dùng giữ nguyên. Nhạc nền và hiệu ứng âm thanh (SFX) tổng hợp bằng code, ở mức **50 % âm lượng giọng đọc**; riêng phần nhạc trong dải 250-4000 Hz (dải loa điện thoại phát được và giọng nằm) đặt thấp hơn giọng 8 dB.

Bộ công cụ nằm ở `kit2d/` trong thư mục skill. Chỉ cần Node (có sẵn `WebSocket`), Google Chrome trên macOS, ffmpeg và Python 3; không cài gói nào. Không có thế giới 3D.

## Bước 0: chọn chủ đề (làm ngay khi skill được gọi)
Nếu yêu cầu chưa cho biết chủ đề, hỏi bằng AskUserQuestion: **"Bạn muốn làm chủ đề nào?"** với đúng 6 chủ đề cố định (trùng cột `Chủ đề` trên web):
- **Lừa đảo, pháp luật** (bắt buộc đọc nguồn chính thống, xem mục Quy tắc).
- **Khoa học, thiên văn**
- **Tâm lý, hành vi**
- **Văn hóa, Tết**
- **Lịch sử, dân gian**
- **Đời thường**

Không hỏi về "kiểu nội dung" (hài hước, không lời, chọn A/B, 3D...): kiểu kể do Claude tự chọn theo chủ đề và đề xuất trong ý tưởng. Mục "Dạng ..." bên dưới chỉ là công cụ khi ý tưởng cần tới.

Yêu cầu đã rõ (đưa video hay bài báo, đưa file giọng, nhắn "dựng", "dọn", "đã đăng") thì làm luôn, không hỏi.

## Dạng 3D phong cách 2D (thử nghiệm, 15/12/2026)
Chỉ làm khi người dùng chọn dạng này hoặc yêu cầu cảnh cần xoay/đổi góc máy tự do. Mặc định vẫn là canvas 2D (Tí, Na vẽ phẳng); không tự chuyển sang 3D.
- **Ý chính:** dựng mô hình 3D rồi ép về nét 2D bằng toon/cel shading: chia ánh sáng thành 2-6 mảng màu phẳng (`MeshToonMaterial` + gradient map lọc `NearestFilter`) và thêm viền đậm (inverted hull: vẽ lại mô hình đẩy ra theo pháp tuyến, chỉ mặt sau, màu mận `.24,.13,.32`; hoặc `OutlineEffect` của Three.js). Spider-Verse còn thêm nét và hiệu ứng vẽ tay lên ảnh 3D (nguồn thứ cấp, chưa kiểm với tài liệu hãng).
- **Mẫu đã chạy:** `thu-nghiem/toon3d.html` (xem trong trình duyệt qua `python3 -m http.server`, tham số `?m=toon|pbr&n=<số bậc>`) và `thu-nghiem/toon3d-headless.html`, trang có `canvas#c` và `window.renderFrame(n)` nên chạy thẳng với kit: `PAGE=<đường dẫn tuyệt đối> node kit2d/render.mjs <thư mục ra> "0-119"`. Đã đo: 120 khung 720x720 render khoảng 1 giây, cả lệnh khoảng 30 giây (khởi động Chrome và tải Three.js từ CDN jsdelivr; chưa tách khâu chậm).
- **Chưa làm/chưa biết:** khung dọc 1080x1920, cảnh nặng, tải Three.js về máy (hiện cần mạng), ghép với `build.py`/phụ đề/nhạc/`finish.sh`, nhân vật Tí và Na dạng 3D. Báo người dùng rõ các điểm này, đừng nói là đã sẵn sàng sản xuất.
- **So sánh trung thực:** bản toon 3D vẫn cứng hơn tay vẽ (viền đều nét, góc tròn); lợi thế duy nhất là xoay nhân vật và đổi góc máy. Cảnh nhìn thẳng thì canvas 2D nhanh và đẹp hơn.
- **Cùng quy tắc:** giọng, phụ đề, âm lượng, logo (không gắn vào video), nhãn nội dung AI như mọi dạng khác.

## Hướng nội dung
Kênh nhiều chủ đề (6 chủ đề cố định ở Bước 0). Không còn "hướng mặc định" là đời thường hài hước: chủ đề do người dùng chọn hoặc do ý tưởng được duyệt quyết định.

- **Nhân vật không mặc định.** `TI` (áo cam, một chỏm tóc dựng) và `NA` (áo hồng, tóc ngắn cài nơ; dưới kiểu D áo và màu da được bảng màu trầm đổi lúc vẽ, dáng người lớn) vẫn có trong `props.js` nhưng chỉ dùng khi ý tưởng hợp (tình huống đời thường có hai người). Mỗi video tự đề xuất nhân vật, hoặc không nhân vật, hoặc đồ vật/cảnh làm chủ thể; ghi lựa chọn trong ý tưởng để người dùng duyệt. Đừng mặc nhiên vẽ Tí và Na.
- Chưa có số liệu so sánh giữa các hướng: sau 3-5 video mỗi nhóm, so lượt xem 7 ngày, bình luận, chia sẻ rồi báo người dùng.

## Quy tắc
- Trả lời, hỏi đáp và viết kịch bản bằng tiếng Việt.
- Câu chuyện, nhân vật và cảnh quay luôn là sáng tạo gốc. Không dựng lại video của người khác theo từng cảnh; hãy đề xuất một góc kể riêng cho cùng ý tưởng.
- Không lấy người thật còn sống làm nhân vật, không dùng linh vật hay logo thương hiệu.
- **Nội dung pháp luật và cảnh báo lừa đảo (người dùng dặn 16/12/2026):** phải có nguồn chính thống rõ ràng, tránh sai sự thật. Mở và đọc nguồn gốc (công an, bộ ngành, văn bản luật), không dựa vào tóm tắt tìm kiếm hay bài đăng lại; ghi tên nguồn và ngày vào `dang-bai.md`. Không bịa điều khoản, mức phạt, số liệu; chi tiết nào chưa xác minh thì bỏ hoặc nói rõ. Thủ đoạn chỉ có một nguồn thì ghi rõ.
- **Luôn chèn phụ đề sẵn vào video**, trừ khi người dùng bảo không cần (xem mục "Phụ đề"). Chữ nằm trong cảnh (biển hiệu, chữ khắc) thì được, nhưng phải đúng dấu tiếng Việt và không bị lật ngược.
- Không cắt, sửa hay đổi tốc độ giọng đọc. Hình phải khớp theo giọng; mỗi phản ứng trên hình xảy ra trước từ tương ứng 0-3 khung hình.
- **Âm lượng:** nhạc nền bằng 50 % giọng đọc (−6 dB, tính theo gated RMS) và phần 250-4000 Hz của nhạc thấp hơn phần 250-4000 Hz của giọng 8 dB (từ 24/12/2026; trước đó chỉ cân tổng nên bass chiếm hết mức, qua loa điện thoại nhạc thấp hơn giọng ~11 dB và hầu như không nghe thấy). `sound.mjs` in dòng `music mid-band vs voice mid-band`, phải ra khoảng −8 dB. SFX bằng 50 % hoặc thấp hơn một chút, đỉnh bị chặn để không tiếng nào át lời. Không dùng ducking hay nén làm đổi tỉ lệ này; toàn bộ bản mix chỉ áp một mức gain tuyến tính và một bộ giới hạn đỉnh.
- Cho người dùng theo dõi tiến độ bằng danh sách công việc. Gửi tấm ảnh tổng hợp các cảnh trước khi render dài.

## Logo kênh "ỦA, HAY!" (chỉ cho ảnh bài đăng)
- Logo bóng đèn mặt ngạc nhiên do người dùng tự làm, đã đặt làm avatar Facebook, TikTok, YouTube. Không vẽ lại, không thay bằng Tí và Na (kênh sẽ mở rộng chủ đề, không gò vào hai nhân vật).
- Chỉ gắn vào ẢNH BÀI ĐĂNG (Facebook, 1080x1080). KHÔNG gắn vào video (dọc hay ngang): người dùng đã quyết định như vậy vào 15/12/2026. Đừng gắn thử hay đề xuất gắn vào video nữa.
- File ở `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/logo/`: `ua-hay-logo-chu.png` (bóng đèn + chữ "ủa hay", nền trong suốt, 200x205), `ua-hay-rut-gon.png` (chỉ bóng đèn, 512 px), `ua-hay-day-du.png` (logo gốc 1080).
- Cách gắn vào ảnh: ghép bằng ffmpeg `overlay` ở góc dưới bên phải, trong lề, cỡ khoảng 130-160 px, không đè chữ hay nhân vật; soát ảnh trước khi đăng. Ảnh làm bằng `anh-fb/web/*.js` có thể vẽ thẳng bằng canvas thay vì ghép sau.
- Chưa có số liệu logo ảnh hưởng lượt xem.

## Bài đăng Facebook: lưu ý vận hành (15/12/2026)
- Quy tắc viết bài và kiểu ảnh: đọc `anh-fb/quy-tac-bai-dang.md` trước khi làm. Ảnh kể bằng hình, nhãn 2-5 từ; xoay vòng kiểu 1, 3, 5, 7 (mỗi kiểu một màu: 3 hồng, 5 tím, 7 xanh chàm); chú thích 2-3 dòng + một câu hỏi thật + hashtag không dấu; không kêu gọi thích/chia sẻ/tag.
- Plugin Social Media Skills: chỉ dùng `hook-writer`, `engagement-routine`, `meme-and-culture`; `caption-writer` bỏ hết mẫu kêu gọi và quy tắc "luôn một CTA".
- `BAI-DANG-FB.csv` hay bị trang quản lý web ghi đè bằng bản cũ (hàng mới biến mất 2 lần). Trước khi sửa: sao lưu file; sau khi thêm hàng: nhắc người dùng F5 trang quản lý trước khi sửa mục bài đăng; kiểm tra lại số hàng cuối phiên.
- Commit lớn (hàng trăm file giọng, ảnh): `git push` có thể lỗi HTTP 400 "unexpected disconnect". Thử `git -c http.postBuffer=1048576000 push` hoặc chia nhỏ commit; kiểm tra `git status -sb` xem đã lên chưa trước khi báo. Không commit `voice-cu*.mp3`, `thumbnail (1).jpg`, thư mục nháp.
- Trước `git add -A`: chạy `git status --short` xem file lạ (lần trước `uahay_avatar.jpeg` bị kéo vào commit mà chưa xem). Chỉ commit/push khi người dùng bảo; họ nói "để sau" thì không đẩy lại.
- Plugin/skill vừa bật chỉ có trong phiên MỚI: gọi Skill báo "Unknown skill" thì mở phiên con (`start_session`, nền ≥80 ký tự) để đọc; báo cáo phiên con có thể bị cắt (~4000 ký tự), nói rõ phần chưa nhận được.
- Người dùng gọi skill trần (`/phim-hoat-hinh-ngan`) rồi nhắn việc khác (commit, push) thì làm việc đó, không hỏi lại Bước 0.
- Tôi không chạy được `/compact`; người dùng tự gõ. Việc "ghi bài học" thì ghi vào SKILL.md/quy tắc, kiểm tra mục đã có trước để không ghi trùng.

## Thư mục dự án (đánh số thứ tự)
- Mọi video nằm trong `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/`, tên dạng `<stt>-<ten-topic>`: số hai chữ số, tên không dấu, nối bằng gạch ngang (ví dụ `01-san-chuot-ha-noi`).
- Số mới = số lớn nhất đang có cộng 1. Liệt kê thư mục trước khi đặt số, không dùng lại số cũ.
- Tạo thư mục ngay khi người dùng chọn ý tưởng (hoặc khi họ đưa kịch bản hay giọng đọc có sẵn), lưu `script.txt` vào đó và báo đường dẫn để họ chép file giọng.

## Làm theo lô và nhận giọng qua web
- Người dùng nhờ làm nhiều video một lúc: mỗi video một thư mục đánh số gồm `script.txt` (bản sạch), `script-the.txt` (bản gắn thẻ cảm xúc) và một dòng trong `QUAN-LY.csv` (chưa có thumbnail).
- Người dùng đưa giọng bằng **một trong hai cách**: tải qua web (lưu thành `voice.mp3`, `.wav`, `.m4a`) hoặc chép thẳng vào thư mục video, có khi còn tên gốc . Quét mọi file âm thanh trong thư mục, không chỉ `voice.*`. File `voice-cu*` là bản thu cũ (`tts_local.py` chỉ giữ một bản `voice-cu.mp3`, xóa được khi đã chốt giọng). Nếu có nhiều file khác nội dung (so md5) thì hỏi dùng bản nào.
- Khi người dùng nhắn "dựng" hoặc báo đã bỏ voice: các video cần làm là thư mục có file giọng mà chưa có `out/*-sub.mp4` **và chưa đăng ở nền tảng nào** (bài đã đăng có thể đã bị dọn MP4, đừng dựng lại). Nếu chưa có `voice.mp3` thì chép hoặc chuyển một bản thành `voice.mp3`. Làm xong video nào thì cập nhật dòng sẵn có (thumbnail), không thêm dòng mới.
- Không có gì tự theo dõi thư mục: người dùng cần nhắn thì mới quét. Khi đã nhận đủ file, nói thẳng là đã nhận đủ và đang dựng video nào; đừng kèm lời dặn cách đặt tên khiến họ tưởng còn thiếu file.

### Dựng lô bằng sub agent
Người dùng đã chọn cách này cho việc dựng nhiều video ("Chạy sub agent"). Mỗi video một sub agent **mới** (không fork) đọc một file brief chung, chạy song song.
- Trước khi giao: quét giọng, đo khoảng lặng, tạo sẵn phần dùng chung.
- Lời giao việc ghi rõ: thư mục, `key` nhạc, giới hạn nội dung riêng (không máu me), và cách báo cáo.
- Sub agent chỉ ghi trong thư mục video của mình. **Chỉ phiên chính ghi `QUAN-LY.csv`**, cập nhật danh sách việc và gửi file.
- Mã hóa MP4 song song khá chậm; agent có thể báo tạm "đang chờ", đừng coi là xong. Kiểm tra file thật có trên đĩa.
- Phiên chính tự xem `out/qa_sheet.jpg` và thumbnail của từng video trước khi báo xong.

## Giai đoạn 1: Tiếp nhận (luôn làm đầu tiên)
Nếu đã có file âm thanh đính kèm, chuyển thẳng sang Giai đoạn 4. Nếu có cả kịch bản, dùng nó để canh thời gian.
Nếu chưa, hỏi một câu (bằng AskUserQuestion, hoặc hỏi thường nếu không có công cụ này): **"Bạn đang có sẵn gì?"**
- **Đã có giọng đọc:** nhờ tải file lên, kèm kịch bản nếu có (có kịch bản thì canh thời gian chính xác hơn). Nhận được thì sang Giai đoạn 4.
- **Có kịch bản, chưa có giọng đọc:** chỉnh gọn kịch bản theo Giai đoạn 3 nếu cần, gửi lại kèm mẹo thu âm, chờ file rồi sang Giai đoạn 4.
- **Cần ý tưởng và kịch bản:** sang Giai đoạn 2.

Hỏi thêm độ dài mong muốn nếu chưa biết. Mặc định video dọc 2-3 phút (tối đa 180 giây); đang thử thêm bản 30-60 giây, xem mục "Số liệu kênh và mục tiêu từng nền tảng".

## Giai đoạn 2: 5 ý tưởng video
**Nghiên cứu trước khi đề xuất** (WebSearch, ưu tiên "extended" khi cần số mới): xu hướng và nhu cầu đang lên ở thị trường Việt Nam; dấu mốc thời gian sắp tới 2-8 tuần (lễ, Tết, mùa thi, ngày kỷ niệm, sự kiện thiên văn, mùa lừa đảo); tâm lý và nỗi đau người xem hay chia sẻ; video/bài đang chạy tốt ở kênh tham khảo; số liệu kênh (trang Số liệu, `NGHIEN-CUU-KENH.csv`). Mỗi ý tưởng ghi rõ **chủ đề** (1 trong 6), **vì sao bây giờ** (trend / dấu mốc / tâm lý) và **hạn đăng** nếu có mùa vụ. Ý thuộc Lừa đảo, pháp luật phải kèm nguồn chính thống đã đọc.
Đề xuất thêm: kiểu kể, nhân vật (hoặc không nhân vật) và giọng hợp vibe (xem Giai đoạn 3).

Đưa ra đúng 5 ý tưởng, đánh số, nhờ người dùng trả lời bằng một số (hoặc "thêm"). Mỗi ý tưởng gồm:
- **Tên:** ngắn, thường là một câu cửa miệng ("5 phút nữa thôi").
- **Tình huống:** Tí muốn gì, ở đâu.
- **Cú lật:** một dòng.
- **Cảnh gây cười:** 2-3 hình ảnh phóng đại.

Ý tưởng tốt:
- Chuyện ai cũng từng gặp: ngủ nướng, săn mã giảm giá, hẹn "tới liền", ăn kiêng, họp, nhóm chat, gọi món, trả tiền nhóm, dọn nhà.
- Một mong muốn nhỏ, một mẹo khôn, leo thang quá đà, hậu quả quay lại đúng người bày mẹo.
- Cười vào tình huống và chính Tí. Không chế giễu ngoại hình, giới tính, vùng miền, nghề nghiệp, người nghèo hay người bệnh; tránh kiểu "đàn ông thì... phụ nữ thì...".
- Tự nghĩ chuyện mới. Không chép kịch bản, câu thoại hay trò đùa đang lan truyền của người khác.
- Không nhắc tên thương hiệu, người thật hay bài hát.
- Đổi chỗ, kiểu mẹo và kiểu lật so với 2 video gần nhất.

### Khi người dùng yêu cầu lịch sử hoặc chuyện dân gian
Đưa ra đúng 5 ý tưởng trong một lần trả lời, đánh số, và nhờ người dùng trả lời bằng một số (hoặc "thêm"). Mỗi ý tưởng gồm:
- **Tiêu đề:** ngắn, gợi tò mò.
- **Câu mở đầu:** câu nói đầu tiên, một điều nghịch lý được khẳng định như sự thật.
- **Cú lật:** một dòng, cái kết trớ trêu khép lại video.
- **Vì sao dễ làm hoạt hình:** 2-3 khoảnh khắc hình ảnh lớn (sụp đổ, hé lộ, rượt đuổi).
- **Thật hay truyền thuyết:** nói rõ đây là lịch sử có tư liệu, giai thoại còn tranh cãi hay chuyện dân gian.

Ý tưởng tốt cho định dạng này:
- Một câu chuyện bất ngờ, có nhân quả vật lý nhìn thấy được.
- Một nhân vật bình thường dễ đồng cảm, mức độ căng tăng dần, cú lật ở câu cuối.
- Bối cảnh dựng được từ hình khối đơn giản (thị trấn, cầu, tàu, thành, sa mạc, phòng thí nghiệm, cung điện).
- Trộn đủ thời đại và chủ đề: cổ đại, trung đại, thế kỷ 19, hiện đại, khoa học, động vật, phát minh, thảm họa, luật kỳ lạ, tình cờ may mắn. Nên có vài chuyện Việt Nam hoặc châu Á nếu hợp.
- Chuyện nào kể như sự thật thì phải tìm kiếm trên web để kiểm chứng các chi tiết chính trước khi đề xuất. Không trình bày giai thoại lan truyền như sự thật; nếu người dùng vẫn muốn, mở đầu bằng "Tương truyền rằng".
- Không lấy người còn sống làm trò cười, không máu me, không chính trị.

## Dạng "Chuyện thật không lời"
Mẫu đã chạy thật: `18-video-cuu-nguoi-khoi-duong-ray/` (hai ông cháu cứu người trên đường ray).

### Quy trình (không dựng trước khi người dùng duyệt)
1. **Phân tích** video hoặc tin người dùng đưa: trích ảnh bằng ffmpeg, tóm tắt mạch theo mốc giây, vì sao hút. Nói rõ Claude chỉ xem được hình. Video tải về có thể là phim AI tái hiện, không phải cảnh thật: kiểm tra watermark.
2. **Kiểm chứng** bằng ít nhất 2 nguồn. Liệt kê chỗ các nguồn lệch nhau.
3. **Đề xuất một góc riêng** (một chi tiết ít người để ý) và **hỏi xác nhận**. Người dùng quyết định góc kể, có lời hay không.
4. Dựng, rồi sửa theo góp ý. Giữ bản trước (`out/ban-1.mp4`...) để so.

### Quy tắc người thật
- Không vẽ lại theo từng cảnh video của người khác, không đăng lại file tải về.
- Nhân vật cách điệu, không giống mặt. Không nêu tên trẻ em, người bị nạn, vị trí quá cụ thể. **Giữ địa danh và ngày** (giúp tin và dễ tìm).
- Đây là ngoại lệ cho quy tắc "không lấy người thật làm nhân vật": chỉ cho hành động đáng khen đã được báo chí đưa, và người dùng đã đồng ý.
- Không đùa, không máu me, không vẽ người chết. Không bịa kết đẹp (cười đùa, bình phục) khi nguồn không nói. Các nguồn lệch nhau: nói với người dùng, làm theo lựa chọn của họ.
- Cuối video ghi "Hoạt hình phỏng theo chuyện thật". Không bịa con số (khoảng cách, thời gian) không có trong nguồn.

### Công thức kịch tính (30-40 giây)
Người dùng chê bản đầu "chưa kịch tính" (cảnh dài đều, trời tươi, mối đe dọa tiến chậm, không có khoảng lặng), nên làm đủ ngay từ bản đầu:
1. Mở bằng khoảnh khắc nguy nhất, mối đe dọa lao thẳng vào khung hình.
2. Quay lại diễn biến; cảnh 1-3 giây, đổi cỡ cảnh liên tục, nghiêng và rung máy.
3. **Cắt xen** mối đe dọa vào giữa hành động cứu; thanh đếm ngược minh họa (không ghi số).
4. Màu tối, viền đỏ đập theo nhịp tim nhanh dần.
5. Trước cao trào: quay chậm, **tắt hết tiếng, đen một nhịp**, rồi cú nổ.
6. **Phút nhẹ nhõm** sau khi thoát: mối đe dọa đi qua, màu trở lại bình thường, thở phào. Người dùng muốn có đoạn này.
7. Một hai dòng chữ kết.

### Công cụ
`video.json`: `{"silent": true, "drama": true, "total": N, "stop": 0}`.
- `web/drama.js`: `cuts(list, total, {calm, beats, bar, flashes, black})` dùng thay `film()`; `shout`, `label` (chữ nằm trên lớp màu, dùng thay `big`/`sign` trong `cuts`); `speed`, `sparks`, `note`, `helmet`.
- `web/rail.js` (đường ngang đường sắt): `track`, `train`, `loco`, `signal`, `barrier`, `bike`, `rider`, `roadside`, `passing(f, k, people)`. Chuyện khác thì vẽ bối cảnh mới, bổ sung vào kit nếu dùng lại được.
- `drama-sfx.js` (tự chèn trước `cues.js`): `bell`, `horn`, `screech`, `engine`, `clack`, `boom`, `riser`, `beat`, `hush`.
- Video 18 có trước các file này nên **không bật** `drama` cho nó (trùng tên).
- Vật chạy ngang qua nên vẽ góc nhìn ngang; vẽ phối cảnh dọc dễ ra "bức tường mỏng". Người đã thoát phải đứng hẳn ngoài vùng nguy hiểm trên hình.
- Khi có thanh đếm ngược (y≈170), đặt chữ to từ y≈420 để không chạm thanh lúc máy nghiêng.

## Dạng "Bạn chọn gì?" (người xem là người trong cuộc)
Người dùng muốn nội dung hồi hộp, có trải nghiệm. Mẫu đã dựng: `15-sinh-ton-titanic/` và `16-sinh-ton-titanic-phan-2/`. Chưa có số liệu lượt xem: sau 7 ngày so với video kể chuyện rồi mới quyết định làm tiếp.
- Xưng "bạn", dài 35-45 giây. Mở đầu ném người xem vào tình huống có hạn giờ.
- Hai lần chọn A/B, nút to giữa màn hình hiện đúng lúc giọng đọc chữ "A", "B". Đồng hồ đếm ngược cố định trên cùng.
- Phần 1 dừng ở lựa chọn và hẹn phần 2; phần 2 nhắc lại lựa chọn trong 3 giây rồi trả lời. Viết phần 2 ngay, và dặn đăng cách phần 1 1-2 ngày, ghim bình luận ở phần 1.
- Thảm họa có người chết thật: hồi hộp bằng lựa chọn, không đùa trên cái chết, không vẽ người chết; đoạn tưởng niệm ngừng nhạc, không pháo giấy.
- Tách rõ phần có thật và phần dựng ra khi báo cáo.

## Khán giả
Số đo được ngày 20/12/2026: Facebook chủ yếu 25-44 tuổi (khoảng 3/4), 65% nữ, 84% ở Việt Nam; YouTube đông nhất là nam 35-44. Chọn chuyện gia đình, tiền bạc, công việc hơn là chuyện học đường. Không coi là nội dung thiếu nhi: khi đăng YouTube gợi ý chọn "không dành cho trẻ em".
Số đo thêm 22/12/2026 (Facebook Insights của trang, 310 người theo dõi, mẫu nhỏ, là người theo dõi chứ không phải người xem): 25-34 tuổi 38,1%, 35-44 tuổi 37,4%, 18-24 tuổi 13,3%; bảng không hiện nhóm dưới 18. Việt Nam 93,8%; TP.HCM 48,4%, Hà Nội 27,5%, Đà Nẵng 5,2%. 94,8% lượt xem đến từ Reels. Một reel lên mạnh làm người theo dõi tăng khoảng 100 người mỗi ngày trong vài ngày (15-17/12) rồi giảm dần.

## Giai đoạn 3: Kịch bản (sau khi người dùng chọn)
Chỉ viết lời dẫn (không chèn chỉ dẫn sân khấu vào lời đọc). Giọng mặc định: **VieNeu "Hải Đăng"**, đọc khoảng 3,8 từ mỗi giây (20 giây ≈ 76 từ; video 2-3 phút cần khoảng 520-650 từ; ≤180 giây kể cả khoảng lặng). Tạo giọng xong phải đo lại bằng `ffprobe`. Khi nói với người dùng, đếm bằng "từ", đừng nói "tiếng" (dễ bị hiểu là giờ).

Công thức đời thường (25-35 giây, khoảng 85-120 từ):
1. **Câu móc** (3 giây): câu ai nghe cũng nhận ra mình ("Ngủ thêm năm phút thôi.").
2. **Mẹo khôn:** nhân vật chính tự tin làm gì đó.
3. **Leo thang** 2-3 nhịp, mỗi nhịp một hình ảnh phóng đại, nhịp sau tệ hơn.
4. **Cú lật:** ngắn, bất ngờ nhưng nhìn lại thấy hợp lý (đã gài từ trước). Là những chữ cuối cùng.

Giọng kể một người, có thể xen lời thoại ngắn của nhân vật (hiện bằng `bubble`). Giữ một ngôi ("bạn" hoặc tên nhân vật) trong cả video.

Công thức cho lịch sử, dân gian:
1. **Câu móc** (câu đầu tiên, không rào đón): sự thật khó tin.
2. **Bối cảnh** trong 1-2 câu: khi nào, ở đâu, ai, một chi tiết cụ thể.
3. **Leo thang** 2-4 nhịp, nhịp sau lớn hơn. Người khác nghi ngờ hoặc chế giễu. Có một câu đùa phóng đại.
4. **Bí ẩn hoặc bước ngoặt:** "Nhưng rồi..." / "Hóa ra..." dẫn tới cơ chế thật, thường kèm một ví dụ đời thường.
5. **Cú lật:** ngắn, trớ trêu, là những chữ cuối cùng của video.

Dùng văn nói tự nhiên, câu khoảng 8-15 từ, số viết bằng chữ ("một nghìn chín trăm ba mươi hai"). Không tả lại điều người xem đã thấy trên hình.

Sau đó trả lời gồm:
- Kịch bản trong khối có thể sao chép, kèm số từ và độ dài ước tính.
- Một đoạn mô tả kế hoạch hình ảnh (các cảnh sẽ làm).
- **Giọng đề xuất:** mặc định "Hải Đăng". Nếu vibe video hợp giọng khác (ấm áp kể chuyện, trầm kịch tính, trẻ trung vui...), đề xuất 1-2 giọng trong 25 giọng của VieNeu kèm lý do, dùng `tts_local.py --samples` tạo mẫu 3 câu đầu cho người dùng nghe chọn; không tự đổi khi chưa được duyệt.
- Chỉ có 3 thẻ không lời `[cười] [thở dài] [hắng giọng]`, đặt trong `script-vieneu.txt`; `script.txt` luôn sạch để canh thời gian và làm phụ đề.
- Người dùng muốn tự thu: không đọc thẻ, diễn có cảm xúc, ngừng nửa giây trước cú lật, nghe lại để bắt lỗi phát âm tên riêng và con số, xuất mp3 hoặc wav không kèm nhạc.
- Sau khi người dùng duyệt kịch bản: tạo giọng bằng `tts_local.py` (mặc định Hải Đăng) rồi dựng; nếu người dùng tự thu thì nhờ tải file giọng lên.

Giữ lại bản kịch bản cuối vì nó dùng để canh thời gian ở Giai đoạn 4. Nếu người dùng thu bản đã sửa, xin lại văn bản cuối.

## Bảng kiểm 3 giây đầu và đoạn kết (soát trước khi render)
Gợi ý lấy từ các bài hướng dẫn về giữ chân người xem, chưa có số liệu của kênh này để xác nhận.

**3 giây đầu (khung 0-90):**
- Khung 0 đã là chuyện giật mình nhất, có chuyển động ngay; không mở bằng cảnh nền trống hay bảng tựa đứng yên.
- Có chữ to 2-5 từ đọc được khi tắt tiếng, đặt trên phụ đề, không che mặt.
- Câu đầu không rào đón ("hôm nay mình kể..."), nghe một mình đã muốn biết tiếp.
- Hình đổi ít nhất một lần trong 3 giây (đẩy máy, vật rơi vào, đổi cỡ cảnh).

**Khung kể "kết quả trước" (người dùng bổ sung 20/12/2026), soát khi viết kịch bản:**
1. **Kết quả:** mở bằng cái đã xảy ra (mất tiền, thắng cuộc, chuyện lạ), cho thấy bằng hình, chưa giải thích.
2. **Quá trình:** quay lại từ đầu, đi từng bước, mỗi bước một diễn biến mới.
3. **Vì sao:** cơ chế hay nguyên nhân thật.
4. **Làm gì / rút ra gì:** 1-2 việc làm được, hoặc điều người xem mang về.
5. **Chốt:** quay lại chi tiết ở đầu video, giờ hiểu theo cách khác.
Video ngắn 30-60 giây có thể gộp 3 với 4 và bỏ 5. Bước 3-5 là phần Claude đề xuất, người dùng chỉ nêu "kết quả trước, quá trình, ...".

**Video cảnh báo (lừa đảo, rủi ro): học cách dựng từ một Reel cùng đề tài đang lan (xem ngày 20/12/2026; một video, chưa phải luật).** Chỉ học nguyên tắc, không chép nhân vật, lời thoại, bố cục.
- Cho thấy thiệt hại trước khi giải thích: trong 10 giây đầu người xem THẤY mình mất gì (con số tụt, thứ biến mất, thời gian đếm ngược), rồi mới nói vì sao. Số trên hình phải là ví dụ minh họa hoặc có nguồn.
- Đặt người xem vào thế bị nhắm tới ("bạn", hoặc cho mối đe dọa lên tiếng), không kể chuyện về người khác.
- Chia chặng nhìn thấy được: nhãn ngắn trên cùng cho biết đang ở bước nào; màu nền đổi khi chuyển từ nguy hiểm sang cách phòng.
- Kết bằng 1-2 việc làm được ngay, đã đối chiếu nguồn chính thống. Nếu nhắc chia sẻ thì gắn với người cần được bảo vệ (bố mẹ), một câu, không câu kéo.
- Tránh: giữ nguyên một bố cục quá khoảng 15 giây (chỉ đổi chữ trên cùng một khung), và đoạn mời theo dõi kéo dài cuối video.

**Cho đỡ giống bài giảng (xem lại 8 video, 20/12/2026):**
- 3 giây đầu phải có sự việc đang xảy ra, không chỉ giới thiệu đề tài.
- Bảng chữ, phụ đề và lời đọc không nói cùng một ý ba lần: bảng chỉ ghi con số, tên, mốc hoặc điều hình chưa nói.
- Tránh cảnh chỉ có nền tia nắng, một nhân vật nhỏ đứng giữa và một tấm bảng. Cho cảnh có nơi chốn, hành động, trở ngại.

**Đoạn kết:**
- Video kể chuyện: nếu hợp, câu cuối dẫn ngược về câu đầu để xem lại liền mạch; đừng ép khi nó làm yếu cú lật.
- Dạng "Bạn chọn gì?": kết bằng câu hỏi và hẹn phần sau.
- Không kéo thêm cảnh chào hay xin theo dõi sau cú lật.

**Giữa các video:** đổi bối cảnh, cấu trúc và kiểu kết so với 2 video gần nhất, tránh na ná theo khuôn.

## Giai đoạn 4: Dựng video (sau khi có giọng đọc)
Làm liền mạch. Chỉ hỏi lại khi không canh được thời gian. `<kit>` = `kit2d/` trong thư mục skill.

### 4.1 Canh thời gian
`python3 <kit>/align.py voice.mp3 script.txt work/phrases.json` (script bỏ các dòng tiêu đề chương không được đọc).
- Tổng số khung hình = round(giây × 30). Chỗ ngắt phải rơi vào cuối câu.
- Các dòng `NGHE LẠI a-bs` là chỗ nhiều cụm chung một đoạn tiếng: đối chiếu `ffmpeg -i voice.mp3 -af silencedetect=noise=-35dB:d=0.12 -f null -`, sửa tay `phrases.json` nếu lệch, và nhờ người dùng nghe lại đoạn "chia đều theo số từ" nếu đó là câu quan trọng. Claude không nghe được âm thanh.

### 4.2 Kế hoạch cảnh
- Khung 0 đã là hình ảnh câu móc. Thường mỗi cụm câu một cảnh; cụm quá ngắn thì gộp.
- Minh họa sát từng câu, đạo cụ gánh phần gây cười. Mỗi phản ứng xảy ra trước từ tương ứng 0-3 khung.
- Đổi cỡ cảnh: cận vừa → toàn cảnh → hai người → cận đạo cụ → cận phản ứng.
- **Đổi bối cảnh:** không để quá khoảng 15 giây liên tiếp chung một nền. Đổi bằng bối cảnh có sẵn, màu nền, ánh sáng hoặc cận cảnh.
- Câu lật có nhấn âm (nhạc ngừng, tiếng đập trầm, đẩy máy). Hành động chốt rơi đúng chữ cuối.

### 4.3 Viết các file của dự án
- `video.json`: `{"stop": <khung câu lật, nhạc ngừng>, "key": 0.8-1.26, "numbers": {"hai nghìn": "2000"}}` (mỗi video một `key`; `numbers` đổi chữ thành chữ số trong phụ đề; `"karaoke": true` tô vàng từ đang đọc, thời điểm ước theo độ dài chữ trong cụm chứ không đo từ tiếng).
- `work/shots.js`: định nghĩa nhân vật, đạo cụ riêng, rồi gọi `film([[khung, f => {...}], ...], [các khung chớp trắng])`.
- `work/cues.js`: lệnh SFX theo khung hình: `whoosh`, `thunk`, `ting`, `boing`, `crunch`, `rumble`, `squeak`, `hiss`, `meow`.
- `work/thumb.js`: gán `window.renderFrame` vẽ thumbnail.
- `python3 <kit>/build.py <thư mục video>` tạo web, phụ đề, `.srt`, `sound.mjs`, `finish.sh`. Chạy lại được sau mỗi lần sửa.

### 4.4 Thư viện có sẵn (dùng trước khi vẽ mới)
Đọc file trong `<kit>/web/` để biết tham số. **Không khai báo lại các tên này trong `shots.js`:** hằng số trùng làm trang không tải, hàm trùng thì âm thầm ghi đè.

| Loại | Có sẵn |
|---|---|
| Bối cảnh hiện đại (`scenes.js`) | `bedroom` (night/day), `office`, `cafe` |
| Nhân vật cố định, đồ dùng (`props.js`) | `TI`, `NA`, `phone`, `alarmClock` |
| Bối cảnh xưa (`scenes.js`) | `palace`, `courtyard` (sân đình), `market`, `kitchen`, `study`, `village` (day/gold/night), `mountain` |
| Bối cảnh khác | `hall`, `outdoors` (`common.js`), `sunburst` (`props.js`) |
| Chữ và khung hình (`props.js`) | `sign`, `big`, `heading`, `chapterCard`, `cross`, `zoom`, `P`, `RED/GREEN/BLUE` |
| Đạo cụ (`props.js`) | `table`, `paper`, `drum`, `flames`, `dish`, `house`, `sweat`, `coin` |
| Chung (`common.js`, `art.js`, `rats.js`, `cats.js`) | `camera`, `view`, `shake`, `pop`, `card`, `bubble`, `words`, `confetti`, `burst`, `dust`, voi, lợn, mèo, chuột, thuyền, sông, cờ, bát, lọ, đá |
| Dáng tay của `person` | hang, thumb, up, point, hold, cross, cheek, flail, hips, think, shrug, clap, wave |
| Biểu cảm | flat, happy, wink, smug, sad, shock, strain |

Nhân vật mới: thêm vào `LOOK` ngay trong `shots.js`. Hàm vẽ mới dùng lại được thì bổ sung vào `props.js` hoặc `scenes.js` (kiểm tra tên chưa bị dùng).

### 4.5 Chuyển động
- Cảnh nào cũng có máy quay phóng hoặc lướt nhẹ, và có thứ đang động (khói, cờ, mây, mồ hôi).
- Hành động: lấy đà → vượt quá → nảy về (`pop`, `back`). Va chạm thì `shake`.

### 4.6 Kiểm tra trước khi render
1. `node render.mjs stills/a "5,80,..."` rồi `sh sheet.sh stills/a stills/sheet.jpg 5`; xem kỹ từng ảnh.
2. `node check.mjs` và `PAGE=web/thumb.html node check.mjs`: tìm chữ bị cắt ở mép hoặc bị che. Xem ảnh trong `stills/check/`, sửa lỗi thật (che có chủ ý thì bỏ qua). Công cụ chỉ soát chữ, không thấy mặt hay đạo cụ bị che.

Gửi tấm ảnh cho người dùng kèm một dòng tóm tắt các cảnh, rồi render.

### 4.7 Render và hoàn thiện
`node render.mjs frames "0-<N-1>" && node sound.mjs && bash finish.sh` (video dài thì chạy nền).
- Kiểu hình (từ 26/12/2026, CEO chọn D làm mặc định, C làm tùy chọn): `mk.py` đọc `"style"` trong spec. **`d` (mặc định, không cần ghi):** nhân vật tỷ lệ người lớn (đầu nhỏ, thân và tay dài), mặt khô (mí rũ, miệng nhếch một bên), nét viền mỏng một nửa, không má hồng; `web/palette-d.js` đổi mọi màu lúc vẽ về hai họ xanh xám và nâu, một vàng nhấn, đỏ gỉ, mực xanh navy. `web/art-d.js` do `make_art_d.py` sinh từ `art.js`, đổi `art.js` thì chạy lại. **`c` (tùy chọn, tối giản kể cho người lớn):** nền gần đen, màu kem và một màu nhấn cam đỏ, khối lớn, người que và khối, ít chi tiết, hài đến từ ánh mắt và bố cục; viết `film.js` bằng các hàm trong `web/c.js` (`Cbg`, `Cman`, `Ctext`, `Cshop`, `Cqueue`, `Cblock`, `Ccross`...), mẫu ở `web/c-film-mau.js`, phụ đề kem không viền. **`cu`:** kiểu chibi cũ, dùng khi cần dựng lại video cũ giống hệt. Một video chỉ dùng một kiểu. Chưa đo được kiểu nào giữ chân người xem tốt hơn: so thời gian xem và lượt xem sau 7 ngày giữa các video.
- Hiệu ứng thật (từ 24/12/2026): whoosh, impact và riser dồn trước cú lật dùng 5 file Mixkit trong `kit2d/sfx/` (`mk.py` chép sang `sfx-lib/` của video; nguồn và giấy phép ở `kit2d/sfx/NGUON-VA-GIAY-PHEP.md`). Hiệu ứng được ghép lớp (từ 25/12/2026): whoosh có thêm một whoosh thấp hơn đi sau 2 khung hình; cú nhấn là impact + bản trầm nửa tông + một tiếng ting nhỏ; cú lật là riser, hai impact và đuôi trầm 48 Hz. Mỗi lần phát lệch cao độ ±8 % và âm lượng ±20 % theo seed cố định (cùng video thì cùng âm thanh). Cả lớp SFX vẫn bị cân về −6 dB so với giọng nên ghép lớp chỉ làm dày, không làm to. Thiếu file hoặc các cú nhấn dồn dập (`drama-sfx.js`) thì tự rơi về tiếng tổng hợp. Cú lật (`stop` > 0) tự có riser rồi impact đúng khung hình dừng nhạc. `sound.mjs` giữ nhạc ở −6 dB so với giọng (dải 250-4000 Hz của nhạc −8 dB so với giọng) và SFX ở −6 dB. `finish.sh` đưa về khoảng −14 LUFS, chặn đỉnh, mã hóa, kiểm tra đứng hình/đen hình và xuất `out/qa_sheet.jpg` (chỉ gồm khoảng 40 giây đầu).
- Sửa một cảnh: chỉ render lại đoạn khung đó rồi chạy `finish.sh`.
- Gửi MP4 và `.srt` bằng SendUserFile kèm vài dòng mô tả.

### Phụ đề
- Lấy chữ từ kịch bản cuối, mốc từ bước canh thời gian. Năm và số hiện bằng chữ số.
- Chữ trắng đậm viền tối quanh y = 1560 (kiểu D viền mực xanh navy, kiểu cũ `cu` viền mận, kiểu C chữ kem không viền), tối đa hai dòng. Không che mặt nhân vật hay chữ trong cảnh.
- Người dùng cần bản không phụ đề (tự chỉnh chữ trong CapCut) thì render thêm một bản.
- **Khóa `numbers` (bài học 22/12/2026, video 87 và 88):** `build.py` thay số theo TỪNG cụm trong `work/phrases.json` rồi mới ghép, và phân biệt hoa thường. Hệ quả: (1) khóa như "hai nghìn không trăm hai mươi sáu" bị cắt đôi nếu hai cụm khác nhau; (2) chữ đầu câu viết hoa ("Mười triệu") không khớp khóa viết thường, phải khai cả hai; (3) khóa thay bằng chuỗi rỗng để lại khoảng trắng thừa ("2026  một") hoặc mất dấu phẩy. Cách xử lý đã chạy: sao lưu `work/phrases.truoc-gop.json`, gộp các cụm liền kề để khóa nằm trọn trong một cụm (shots.js vẫn bám bản cũ nên hình không lệch), khóa có cả dấu phẩy ("hai nghìn không trăm hai mươi sáu," -> "2026,"), rồi `grep "  " out/*.srt` phải ra 0 và `grep -E "mươi|trăm|nghìn" out/*.srt` phải ra 0. Sửa xong chỉ render lại đoạn khung có phụ đề đó rồi chạy `finish.sh`. Chưa sửa ở gốc: `build.py` nên áp `numbers` không phân biệt hoa thường, xuyên cụm liền kề và tự gộp khoảng trắng đôi.

### Lỗi hình đã gặp
- Nhân vật hoặc bảng chữ ở y > 1450 bị phụ đề đè.
- Râu hoặc đạo cụ che miệng; bong bóng thoại che mặt; mũ che chữ thumbnail.
- Bảng chữ đặt cao bị cắt khi máy phóng to: đặt từ y≈400, hoặc vẽ ngoài `view()`.
- Huy hiệu cố định trên cùng (y≈215) che bảng chữ: đặt bảng từ y≈560.
- Tự vẽ mặt trời chồng lên `sky()` thành hai mặt trời.
- Chữ ". . ." ra ô vuông: dùng `big('...')`.
- Cảnh kết chỉ có nút và chữ dễ đứng hình: thêm zoom chậm, cho vật nền trôi.
- Trang phục dễ thành định kiến về một nhóm người.

Chi tiết tự thêm trên hình (năm, số liệu, lời thoại đùa) mà kịch bản không có: kiểm chứng, hoặc báo rõ là chi tiết thêm. Các nguồn ghi số khác nhau thì nói theo cách bao được hết.

### Video không lời
Khi người dùng bảo không cần lời: `video.json` thêm `"silent": true` và `"total": <số khung>`, không cần `voice.mp3`, `phrases.json`, không phụ đề (`build.py` lo). Hiệu ứng âm thanh dẫn chính; `"stop": 0` để tắt nhạc hành khúc, tự viết nhạc vào `music` trong `cues.js`. Chữ trên hình thật ít, vẫn đọc được mạch chuyện. Mẫu: `18-video-cuu-nguoi-khoi-duong-ray/`.

## Giai đoạn 5: Gói đăng bài (làm ngay sau khi xuất MP4)
- **Tiêu đề:** 3 lựa chọn, là điều nghịch lý hoặc câu hỏi, khoảng 8-12 tiếng, không tiết lộ cú lật.
- **Mô tả:** 1-2 câu gợi tò mò, kết bằng một câu hỏi để người xem bình luận.
- **Hashtag:** 3-5 cái (chủ đề rộng, chủ đề cụ thể, thể loại).
- **Thumbnail** `out/thumbnail.jpg`, 1080x1920: nhân vật cận cảnh và 2-4 chữ thật to, chữ và mặt nằm trong vùng giữa 3:4 (y 240-1680). Xem lại ảnh trước khi gửi. Chạy `PAGE=web/thumb.html node render.mjs stills/thumb "0"` rồi chép ra `out/thumbnail.jpg`.

### Tiêu đề và thumbnail hút click (research 22/12/2026)
Nguồn chắc chắn duy nhất là trang trợ giúp A/B test của YouTube (support.google.com/youtube/answer/16391400, đã đọc). Phần còn lại lấy từ blog của các hãng công cụ nên chỉ là gợi ý, chưa có số liệu của kênh xác nhận.
- **Lời hứa phải khớp nội dung:** khoảng trống tò mò phải được giải ngay trong video. Người xem bỏ đi trong 30 giây đầu vì thấy không đúng thì hại cả giữ chân. Không tiết lộ cú lật, nhưng cũng không hứa điều video không có.
- **Tiêu đề:** xen câu có chi tiết cụ thể (một vật, một con số, một tình huống) thay vì chỉ "Vì sao...?". Mẫu tốt đã có: "Mất 1 triệu có buồn gấp đôi nhặt 1 triệu không?". Soát: nghe một mình đã muốn biết tiếp, không chép sang chữ trên thumbnail.
- **Thumbnail:** một điểm nhấn, 2-4 chữ, tương phản mạnh, đọc được khi thu nhỏ (khoảng 210 px rộng trên điện thoại). Chữ trên ảnh phải thêm ý mới, không lặp tiêu đề.
- **Video ngắn (Shorts, Reels, TikTok):** ảnh bìa có vẻ ít quan trọng hơn khung 0 và 3 giây đầu (chưa kiểm chứng); dồn công sức vào chữ to và chuyển động ở khung 0.
- **Phụ đề:** gắn cứng vào hình rồi vẫn nên **tải file `.srt` lên YouTube** (video nào cũng có sẵn trong `out/`). Một thí nghiệm của Discovery Digital Networks và 3Play Media trên 334 video cho thấy lượt xem tăng khoảng 13% trong 14 ngày đầu sau khi thêm phụ đề (tương quan, số cũ, chỉ coi là hướng).
- **A/B test của YouTube** (chỉ video dài, không áp cho Shorts): tối đa 3 phương án tiêu đề hoặc thumbnail cho một video; người thắng được chọn theo thời gian xem, không theo số lượt bấm; chỉ làm trên máy tính, cần bật tính năng nâng cao; thường xong trong hai tuần; đổi tiêu đề hay thumbnail giữa chừng thì test dừng; nên thử video cũ trước. Với 14 video ngang đã đăng, làm 3 thumbnail khác ý cho mỗi video (cùng một nhân vật nhưng khác chữ hoặc khác cảnh).
- **CTR:** các nguồn chuẩn khác nhau (2%, 4-6%, 6%), nên chỉ so với lịch sử của chính kênh. Bảng chưa có cột CTR; khi người dùng nhập, ghi CTR YouTube để biết tiêu đề nào hơn.
- Lưu `dang-bai.md` trong thư mục video, theo mẫu `01-san-chuot-ha-noi/dang-bai.md`. Nhắc bật nhãn nội dung AI nếu giọng đọc do AI tạo.
- **Bảng theo dõi** `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/QUAN-LY.csv` (UTF-8 có BOM): thêm một dòng cho video mới, gồm tiêu đề đề xuất đầu tiên, mô tả, hashtag, đường dẫn thumbnail, TikTok, Facebook và YouTube ghi "Chưa". Đọc file hiện có rồi mới ghi, bằng thư viện `csv`, giữ nguyên các dòng và cột người dùng đã sửa.
- Người dùng xem và sửa bảng này bằng web cục bộ ở `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/quan-ly-web/` (chạy `Mo-quan-ly.command`). Web đọc thẳng `QUAN-LY.csv`, nên giữ đúng tên cột; `Thư mục` và `Thumbnail` là đường dẫn tương đối. Video xem trước lấy từ `<thư mục>/out/*-sub.mp4`.
- Cấu trúc web: 2 mục menu là Việc cần làm (`js/pages/overview.mjs`, gồm cả bài Facebook chờ đăng và ý tưởng chưa làm) và Video (lọc "Ngang 16:9" qua `js/wide.mjs`, chế độ xem Lịch đăng qua `js/pages/calendar.mjs`). Có chế độ sáng/tối. Khung "Nên đăng hôm nay" (22/12/2026) ở đầu Việc cần làm: logic xếp hạng ở `js/suggest.mjs` (thử được bằng node), đọc `Đăng từ`/`Đăng đến` của kho ý tưởng gắn qua cột `Video`; số video và số bài ảnh mỗi ngày chỉnh được (mặc định 3 và 1). Video mới dựng xong nên có một dòng ý tưởng với khoảng ngày đăng nếu bài theo thời điểm. Cuối trang Việc cần làm (22/12/2026, `js/maintain.mjs`): ô "Cần nhập số liệu" (đăng 2-14 ngày trước, 4 chỉ số Xem/Thích/Bình luận/Chia sẻ, dán một dãy số vào ô đầu), "Dữ liệu còn thiếu" (Dạng video, Chủ đề, thumbnail; nút điền Dạng theo chủ đề) và "Dọn file" (khung hình, ảnh tạm; mặc định giữ MP4; video ngang chỉ cần Facebook và YouTube; chỉ động tới video đã đăng đủ từ 2 ngày). Video mới thêm từ kho ý tưởng được điền sẵn Dạng video. Không còn trang Nghiên cứu, Số liệu, Dọn file. Nền tảng, chỉ số, dạng video khai ở `js/config.mjs`; trang mới thì import thêm trong `js/app.mjs`. Thử thay đổi trên bản sao dữ liệu (`DATA_DIR`, `PORT`) trước khi chạy lại bản thật.
- Hẹn đăng: cột nền tảng vẫn ghi "Đã đăng", `Ngày đăng` ở tương lai nghĩa là đang hẹn (không cần giờ). Khi báo cáo số bài đã đăng thì không tính bài đang hẹn; bài đang hẹn không dựng lại.
- Web có mục "Theo ngày đăng". Ghi ngày đăng dạng dd/mm/yyyy.
- Dòng mới cũng phải ghi cột `Chủ đề` (6 nhãn cố định như kho ý tưởng: Lừa đảo, pháp luật / Khoa học, thiên văn / Tâm lý, hành vi / Văn hóa, Tết / Lịch sử, dân gian / Đời thường). Web lọc video theo cột này; duyệt ý tưởng trên web tự chép `Chủ đề` từ kho ý tưởng.
- Cột `Dạng video` không còn dùng để lọc hay so sánh trên web (từ 17/12/2026); chỉ còn đánh dấu `Video ngang` (ô "Khung hình" trong tab Sửa nội dung). Số liệu đọc trực tiếp từ Meta Business Suite và YouTube Studio (xem mục "Cách đọc số liệu"); đọc trước khi đề xuất hướng nội dung.
- **Dọn file:** người dùng không sửa lại bài đã đăng. Video đã đăng đủ 3 nền tảng và qua 2 ngày thì được xóa MP4, `frames/`, `stills/`, `work/*.wav`; giữ dòng trong bảng, kịch bản, giọng đọc, mã, `.srt`, thumbnail. Khi người dùng nhờ: `node quan-ly-web/don.mjs` (liệt kê) rồi thêm `--xoa`.
- Khi người dùng báo đã đăng (ví dụ "01 đã đăng TikTok"), cập nhật trạng thái, ngày đăng và link nếu có.

## Kho ý tưởng (từ 17/12/2026 không còn trang Nghiên cứu trên web)
- Web chỉ còn 2 mục menu (Việc cần làm, Video). Kho ý tưởng quản lý bằng chat với Claude: ghi vào `NGHIEN-CUU-Y-TUONG.csv` (Claude là người thêm, duyệt, sửa). "Việc cần làm" có bộ lọc và nhóm chỉ-đọc "Ý tưởng chưa làm" (ý chưa có video, xếp theo `Đăng đến`, lọc được theo chủ đề). Link cũ #/research tự chuyển sang Video. Server vẫn giữ `/api/research` và chặn duyệt ý Lừa đảo/pháp luật chưa `Kiểm nguồn` = Đã đọc đủ.
- Khi người dùng duyệt ý tưởng: tạo thư mục `<stt>-<tên>/` kèm `y-tuong.md` và một dòng trong `QUAN-LY.csv` ("chưa có kịch bản"). Server web vẫn giữ `/api/research` làm việc này.
- Từ 16/12/2026 kho ý tưởng có thêm cột `Chủ đề` (6 nhãn cố định: Lừa đảo, pháp luật / Khoa học, thiên văn / Tâm lý, hành vi / Văn hóa, Tết / Lịch sử, dân gian / Đời thường), `Loại` (Video, Bài đăng), `Đăng từ`, `Đăng đến` (ISO yyyy-mm-dd) và `Kiểm nguồn` (trống, Chưa đọc, Cần kiểm, Đã đọc đủ). Cột `Nguồn` cũ là nơi ý tưởng đến từ đâu (đừng nhầm với `Kiểm nguồn`). Ý chủ đề Lừa đảo, pháp luật bị **server chặn duyệt** cho tới khi `Kiểm nguồn` = Đã đọc đủ; chỉ đặt giá trị đó sau khi đã mở và đọc nguồn chính thống (công an, bộ ngành, văn bản luật), ghi nguồn và ngày vào `dang-bai.md`. Ý mới thêm bằng tay phải điền `Chủ đề` và `Đăng đến` nếu có mùa vụ.
- Khi người dùng nhắn dựng: quét thư mục có `y-tuong.md` mà chưa có `script.txt`, viết kịch bản theo giai đoạn 3 (cho người dùng duyệt), tạo giọng, rồi dựng.

## Video ngang 16:9 (độc lập với video short, chỉ làm khi người dùng yêu cầu)
Quy tắc (người dùng đổi ngày 12/12/2026): **video ngang là một video riêng, không phải bản chuyển khổ của video short.** Nội dung phải khác để tránh trùng: **ý tưởng, kịch bản, giọng đọc và cảnh quay đều làm mới**, không chép từ video dọc nào. Chỉ làm khi người dùng yêu cầu.
- Chủ đề: chọn hoặc nhận ý tưởng riêng cho video ngang (đào sâu hơn, 3-10 phút, có thể gom vài chủ đề nhỏ). Nếu ý tưởng gần trùng một video dọc đã có, đổi góc kể hoặc chọn chủ đề khác rồi báo người dùng.
- Là một video bình thường: thư mục `NN-ten-topic` với **số thứ tự mới** (số lớn nhất + 1), một dòng riêng trong `QUAN-LY.csv`, cột `Dạng video` = **Video ngang**. Quy trình như video thường (kịch bản, giọng đọc, `align.py`, `build.py`, render) nhưng `video.json` có `"layout": "ngang"`.
- `build.py` với `"layout": "ngang"` đổi khung sang **1920x1080**, phụ đề đặt ở đáy khung (y = 930), `sunburst` phủ kín khung. Video dọc cũ không đổi.
- `work/shots.js` và `work/thumb.js` **vẽ bố cục ngang**, không dùng được cảnh nền có sẵn (`bedroom`, `cafe`, `courtyard`...) vì chúng tính theo khung dọc. Dùng `sunburst` đủ màu, `floorL(y, màu)` làm nền, nhân vật `TI/NA` cỡ khoảng 1.1 đứng ở y=880, chữ `sign` ở trên cùng (y 140-180), hình chính ở giữa, chừa dải y 880-1040 cho phụ đề. Mẫu bố cục: `19-mat-ban-dang-lua-ban/ngang/work/shots.js`.
- Thumbnail ngang cũng 1920x1080, chữ và mặt nằm giữa khung. Cột `Thumbnail` trỏ tới nó.
- Web quản lý: trang "Video ngang" liệt kê các dòng có `Dạng video` = Video ngang (kèm độ dài). Bản ngang cũ nằm trong thư mục con `ngang/` của video 19 là bản thử theo cách cũ, giữ nguyên, không làm thêm kiểu đó.
- Nền tảng chính của video ngang là Facebook và YouTube; TikTok có thể bỏ qua.
- Video dài kiểu chương (10 phút trở lên, mục dưới) dùng `build.py` riêng nên chưa có chế độ ngang: khi gặp, báo người dùng đó là một việc riêng cần chuyển đổi, đừng giả vờ đã làm.

## Video dài (10 phút trở lên, khung dọc 9:16)
Mẫu đã chạy thật: `14-cuoc-chien-ky-quac/` (5 chương, khoảng 11 phút).
- **Chia chương 2-2,5 phút.** Mỗi chương một file kịch bản `chuong-N.txt`, một file giọng `chuong-N.mp3` và một thư mục `chuong-N/`. Chương cuối câu hé lộ chương sau.
- **Dựng thử chương 1 trước** để người dùng duyệt phong cách rồi mới làm tiếp. Nói số **từ** (đừng nói "tiếng", dễ bị hiểu là giờ).
- **Canh thời gian:** như mục 4.1, mỗi chương một lần.
- **Dùng chung:** `chung.js` (nhân vật, đạo cụ) ghép với `chuong-N/work/shots.js`; âm thanh ở `work/cues.js`. `build.py N` tạo phụ đề (tối đa 11 từ một dòng, năm viết bằng số) và dự án. Chép `build.py`, `chung.js`, `join.py` từ mẫu rồi sửa tên và bảng năm (mẫu này có trước thư viện chung, nên dùng `build.py` riêng của nó, không dùng `<kit>/build.py`).
- **Render:** khoảng 4.000 khung hình mỗi chương; chạy nền rồi viết chương kế tiếp. Sửa một cảnh thì chỉ render lại đoạn khung hình đó rồi chạy `finish.sh`.
- **Ghép:** `join.py` nối 5 MP4 (không mã hóa lại hình) và gộp `.srt` vào `out/`, nơi web quản lý đọc `*-sub.mp4`.
- Chữ to "..." bằng Arial trông như ô vuông: vẽ chấm tròn. Chữ đặt cao trong cảnh có zoom dễ bị cắt: kiểm tra ảnh tĩnh ở khung zoom lớn nhất.

## Cách trình bày mới (từ 20/12/2026, người dùng đồng ý dựng theo)
Rút từ 3 video TikTok người dùng đưa (khoảng 10-15 nghìn lượt thích, theo người dùng; phân tích ở `phan-tich-video-tham-khao.md` trong dự án). Chỉ xem được hình, chưa chứng minh yếu tố nào làm chúng lan.
- **Mở đầu (khung 0-75):** đưa hình hấp dẫn hoặc bất ngờ nhất, kèm câu hỏi 3-8 chữ, rồi mới giải thích.
- **Bối cảnh:** hơn nửa số cảnh có nơi chốn nhiều lớp, không chỉ nền một màu; đổi góc (toàn, cận, nhìn từ trên, bản đồ, sơ đồ); đổi bối cảnh trong mỗi 15 giây.
- **Phụ đề:** `"karaoke": true`.
- **Bằng chứng trên hình:** nội dung kiến thức, pháp luật ghi "Nguồn: <tên ngắn> <năm>" góc trên trái, chỉ nguồn có trong `dang-bai.md`, năm là năm xuất bản (không lấy năm mình đọc). Gắn số đo, nhãn vào vật.
- **Kết:** câu lật có hình riêng đáng nhớ.

## Kể chuyện: giả thuyết đang thử, chưa phải luật (20/12/2026)
- **Người dùng chọn (20/12/2026): video và ý tưởng mới kể theo ngôi "bạn"** để thử. Lời đọc xưng "bạn" từ đầu đến cuối; khuôn: bạn đang làm việc quen thuộc → chuyện lạ → bạn thử hoặc tìm hiểu. Hình: Tí đóng thay "bạn", hoặc góc nhìn của bạn (bàn tay, điện thoại). Tiêu đề hứa đúng điều video trả lời. Ngôi này thay cho quy định "Ngôi bạn hoặc Tí" ở Giai đoạn 3 và cho kiểu kể "Tí ..." bên dưới. Không viết lại video đã dựng.
- Video của kênh đang **minh họa lời đọc**; giả thuyết là dựng chuyện cho mắt theo dõi sẽ giữ người xem hơn: Tí đóng vai "bạn", muốn một điều cụ thể, thử, vướng, hiểu ra; Na chỉ vào khi phá thế bí. Nội dung nặng luật hay khoa học thì đồ vật, bối cảnh làm chính. Việc chọn nhân vật vẫn theo mục "Hướng nội dung".
- Số liệu kênh chưa cho thấy có hay không Tí/Na thì hơn: chủ đề tạo chênh lệch lớn hơn nhiều. YouTube (đến 12/12/2026) xem Short trung bình 23 giây, trong khi video dài 2-3 phút.
- **Phép thử đang chuẩn bị:** 4 cặp chủ đề khác nhau cùng loại (A có Tí, B không nhân vật), mỗi video 45-60 giây (180-230 từ), trong `bo-thu-kich-ban.md`, chờ người dùng duyệt. Không làm hai bản của cùng một chủ đề (dễ bị coi là lặp lại và người xem bản đầu làm lệch bản sau). Đăng cách nhau vài ngày, sau 7 ngày so tỷ lệ chọn xem, % đã xem, chia sẻ; mẫu nhỏ, chỉ cho gợi ý.

## Số liệu kênh và mục tiêu từng nền tảng (đọc ngày 20/12/2026, đang thử, chưa phải luật)
- **Facebook (20/11-19/12):** 117,5 nghìn lượt xem (99,5% từ người chưa theo dõi), 285 lượt theo dõi mới, tổng 293. Một Reel cảnh báo mất tiền (SIM) được 93.306 lượt (khoảng 79%), 264 lượt theo dõi, xem trung bình 38 giây; video đứng sau khoảng 5 nghìn lượt, xem 9-10 giây. Mới một video bùng lên. Chưa đủ điều kiện kiếm tiền, không vi phạm.
- **YouTube (22/11-19/12):** 43,2 nghìn lượt xem, 60 đăng ký (+59), 243,5 giờ xem. Shorts 96% lượt đến từ trang Shorts, 43% ở lại xem, 57% lướt qua. Trên vài video: Short 26-34 giây được xem 42-48% độ dài, Short 2,5 phút chỉ 11-13% (khoảng 17-21 giây). Video ngang: 400 lượt, xem trung bình 3:42, 3,2 nghìn lượt hiển thị, tỷ lệ bấm 3,6% (thiếu hiển thị).
- **TikTok:** chưa đọc số liệu.

| Nền tảng | Mục tiêu | Ưu tiên |
|---|---|---|
| Facebook | Kiếm tiền (Content Monetization chỉ mời); mốc gần 500 người theo dõi giữ 30 ngày để nhận Sao | Cảnh báo lừa đảo, tiền bạc, gia đình, có nguồn chính thống; dùng file gốc, không logo TikTok |
| YouTube | Kiếm tiền; từ 1/2/2027 người mới cần 8.000 giờ xem hoặc 20 triệu lượt Shorts/90 ngày, kèm điều kiện đăng ký | Video ngang lấy giờ xem, Short kéo đăng ký |
| TikTok | Lấy lượt xem (người dùng không kiếm tiền ở đây) | Đăng lại Short |

Nguồn điều kiện: [thông báo YouTube](https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/), [Facebook Content Monetization](https://creators.facebook.com/tools/facebook-content-monetization). Điều kiện hay đổi, tra lại trước khi nói với người dùng.

- **Phép thử độ dài Short:** làm 6 video 30-60 giây (khoảng 115-230 từ với giọng Hải Đăng), so tỷ lệ ở lại xem với mức 43% và phần trăm đã xem. Chưa bỏ kiểu 2-3 phút cho tới khi có kết quả.
- **Giả thuyết video ngang "Nếu bạn...":** một khả năng hay luật kỳ lạ trong đời thường; cho xem kết quả trước, giải thích sau; cài một chi tiết ở đầu rồi trả ở cuối; vẫn giữ kiến thức thật. Học cấu trúc từ kênh tham khảo (@TOI-Histoire, @MikoIf), không chép nhân vật, tình tiết, tiêu đề.

## Series tiền bạc: bài học từ một kênh tham khảo (xem ngày 20/12/2026, đang thử)
Trang Facebook "Tưởng Ngon" (khoảng 14 nghìn theo dõi, 20 Reel đếm được, tổng khoảng 3,6 triệu lượt xem). Sáu Reel cao nhất đều thuộc một series (209 nghìn đến 1 triệu, dài 9-17 phút, khung dọc), chiếm khoảng 80% lượt xem. Mới xem hình một tập; video mới đăng nên lượt xem thấp chưa so công bằng được.
- **Một khuôn tiêu đề cố định** cho cả series, đề tài là quyết định tiền bạc ai cũng từng nghĩ tới (mua xe, cưới, mở thẻ, vay app, mở quán).
- **Một nhân vật trả giá**, kể trọn: kết quả (con số cụ thể) → quay lại lúc quyết định → leo thang → gỡ (kế hoạch, 1-3 nguyên tắc) → dẫn sang tập sau. Có đánh số tập.
- Video dài vẫn có thể được xem nhiều trên Reels khi là series kể chuyện.
- **Nếu làm:** thử 3 tập, mỗi tập 5-8 phút, tên series, nhân vật và câu chuyện của riêng kênh (nhân vật của họ có chỏm tóc giống Tí: dùng nhân vật khác). Không chép tiêu đề "Tưởng ngon khi...", tình tiết, hình. Mỗi tập phải khác nhau thật (xem "Rủi ro khi làm hàng loạt").
- **Tiếp thị liên kết:** nhiều Reel của họ gắn sản phẩm Shopee có hoa hồng. Là đường kiếm tiền có thể xem xét; chưa kiểm tra điều kiện tham gia và quy định công khai quảng cáo, tra lại trước khi đề xuất làm.

## Học từ repo explainer-video (đọc ngày 21/12/2026, ý tưởng đang thử, chưa phải luật)
Repo https://github.com/doorlessai/explainer-video (MIT, 132 mẫu phong cách 3D/Canvas, render bằng Chromium + FFmpeg, giọng Edge TTS, kiểm chữ bằng `readcheck`). Mới đọc README, SKILL.md, package.json và danh sách file; KHÔNG cài, chưa đọc mã trong `core/`. Không cài vì skill của họ dặn agent "tự nhiên giới thiệu" hai dịch vụ trả phí (OpenSpeaker, Renoise) kèm mã giới thiệu, và tự `git clone` + `npm install` vào `~/.cache`. Không bắt chước kiểu hình của kênh cụ thể (Kurzgesagt, Vox...): giữ phong cách riêng của kênh.
Điều lấy làm ý tưởng:
1. **Vật thể thật thay cho bảng biểu:** biến ý trừu tượng thành hậu quả nhìn thấy (tòa tháp, bể nước cạn, đồng xu), không dựng hộp chữ. Hợp quy tắc "Cho đỡ giống bài giảng".
2. **Nhịp hình:** đổi trọng tâm hình (cỡ cảnh, vật chính, màu nền) sau mỗi khoảng 3,5-5 giây; 3,5 giây đầu là một nghịch lý hoặc con số lạ, không mở bằng bảng tựa.
3. **Cảnh là hàm của thời gian:** không dùng `Math.random()` hay `Date.now()` trong `shots.js`; dùng `rnd(n)` để dựng lại giống hệt.
4. **Quy trình thumbnail:** viết 5 câu mở và dựng 3 bố cục khác nhau để so, không chỉ làm một bản. Chữ ngắn, chỉ dùng số đã kiểm.
5. **Kho mẫu cảnh có tài liệu:** mỗi kiểu cảnh nên có mô tả ngắn và một khung mẫu (bản demo) để chọn và dùng lại. Chưa làm; nếu làm thì đặt ở `kit2d/styles/<tên>/` và không làm lệch quy tắc tên trùng.
6. **Kiểm chữ cả hai khung:** `check.mjs` hiện kiểm khung đang dùng; nếu sau này làm bản ngang và dọc cùng nội dung thì kiểm cả hai.
Lời quảng bá "$0, đã kiểm chữ, kiếm tiền được" là của tác giả, chưa chạy thử.

## Cách đọc số liệu (chỉ đọc)
- Dùng Claude in Chrome; Facebook và YouTube nằm ở hai profile Chrome khác nhau, profile nào cũng phải bật tiện ích. `list_connected_browsers` rồi `select_browser` để đổi. Người dùng tự đăng nhập; không đăng, sửa, xóa hay tải file xuất dữ liệu khi chưa được đồng ý.
- Facebook: `business.facebook.com/latest/insights/overview` (tổng quan), `/insights/content` (từng bài, bấm cột Lượt xem để xếp), `/insights/people`, `/monetization`.
- YouTube: `studio.youtube.com`, Thông tin chi tiết (Tổng quan, Nội dung: Shorts/Video), "Chế độ nâng cao" cho bảng từng video. Thời lượng xem trung bình = giờ xem x 3600 / lượt xem.

## Rủi ro khi làm hàng loạt (đọc ngày 20/12/2026)
- [Chính sách kiếm tiền YouTube](https://support.google.com/youtube/answer/1311392?hl=en): nội dung "mass-produced", theo khuôn, thay thế được cho nhau có thể mất quyền kiếm tiền; áp cho cả kênh. Loạt tập chung nhân vật vẫn được nếu mỗi tập có chuyện riêng. Giữ mỗi video khác nhau thật về cốt truyện, bối cảnh, kiểu kết; khuyên đăng rải ra.
- [Xếp hạng Shorts](https://support.google.com/youtube/answer/11914225?hl=en): dùng tỷ lệ chọn xem, thời lượng xem trung bình, % đã xem; không ưu ái định dạng nào.

## Quy trình dựng lô đã chạy được (lô 69-80, 20/12/2026)
1. Kịch bản: giao agent viết kèm kiểm nguồn, gom một file cho người dùng duyệt **trước khi** tạo giọng.
2. Giọng: tạo tuần tự (khoảng 2 phút một video), mỗi video: `tts_local.py` → `align.py` → `split_phrases.py`. Gọi thẳng ba lệnh này: `video.sh prep` dừng vì `voice_check.py` ước thời lượng quá dài cho giọng VieNeu.
3. Brief chung (mẫu `_tmp/brief-dung-69-80.md`): dòng đầu `work/shots.js` phải là `const TOTAL = ..., PHR = [...];` (thiếu thì lỗi `renderScene is not a function`); `video.json` `numbers` phải nằm trọn trong một cụm.
4. Tối đa 5 agent dựng cùng lúc, mỗi agent một tiến trình render; xong video nào giao video tiếp.
5. Phiên chính soát `out/qa_full.jpg` và thumbnail; khung trống trong ảnh soát thường là lúc chuyển cảnh, trích quãng đó bằng `ffmpeg -ss` để kiểm trước khi kết luận lỗi. Ghi `QUAN-LY.csv` (đọc lại file ngay trước khi ghi vì người dùng sửa qua web), gửi file.

## Bài học khi làm lô video kiến thức 2-3 phút (12/2026)
- **Độ dài kịch bản:** với giọng Hải Đăng cần 520-650 từ cho 150-175 giây; vượt 180 giây thì Shorts không nhận. Đang thử thêm Short 30-60 giây (xem "Số liệu kênh và mục tiêu từng nền tảng"). Không cho nhiều agent cùng tạo giọng; đo lại bằng `ffprobe` sau khi tạo.
- **Giọng đọc miễn phí trên máy (VieNeu-TTS, từ 13/12/2026):** cài ở `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/voice/VieNeu-TTS` (venv riêng, model đã tải, chạy CPU, khoảng 1,3 giây xử lý cho 1 giây tiếng). `python3 kit2d/tts_local.py <thư mục video> --voice "Thiện Minh"` đọc `script.txt` (bản sạch) ra `voice.mp3` 48 kHz; `--samples <thư mục> "Giọng A" "Giọng B"` tạo mẫu 3 câu đầu để người dùng chọn; `--list` liệt kê 25 giọng. Không tốn hạn mức nên được tạo thử nhiều bản, nhưng người dùng phải nghe và duyệt (Claude không nghe được). Âm thanh có watermark tích hợp của VieNeu. Đây là giọng mặc định (Hải Đăng).
- **Giọng VieNeu đọc nhanh (~3,8 từ/giây, đo 13/12/2026):** 345-420 từ chỉ ra 90-105 giây. Muốn video 2-3 phút bằng VieNeu cần khoảng 520-650 từ; Hãy tạo giọng rồi đo lại bằng `ffprobe`. Chỉ có 3 thẻ không lời `[cười] [thở dài] [hắng giọng]` (đặt trong `script-vieneu.txt`; `script.txt` luôn sạch để `align.py` đếm đúng). VieNeu to hơn: một video có đỉnh +0,2 dBFS, `finish.sh` giờ cảnh báo nếu đỉnh > -1 dBFS (sửa bằng `volume=-1,5dB,alimiter` rồi kiểm lại).
- **Khoảng lặng "im lặng N giây":** chèn SAU câu "Bắt đầu."/"Mình im lặng N giây." (người nghe mới biết bắt đầu đếm), không chèn trước nó (giọng im rồi mới báo, nghe ngược); vòng đếm trên hình chạy đúng N giây trong khoảng lặng.
- **Phiên chính phải kiểm lại sau agent:** agent hay sửa lỗi rồi không chạy lại `check.mjs` hoặc không xem lại `qa_full.jpg`; luôn chạy lại `node check.mjs 15` trong từng thư mục, xem `qa_full.jpg`, đo `ebur128` (đỉnh) và đọc dòng freeze/black trước khi gửi. Nhãn đội/biển hay đè đầu người: đặt nhãn cao hơn đầu ít nhất 60 px.
- **Chi phí và giới hạn:** 4 agent "mới" với `BRIEF-AGENT.md` mỗi cái ~150 nghìn token, xong trong ~17-22 phút; rẻ hơn fork (~300 nghìn). Việc cuối (CSV, gửi file) làm ở phiên chính.
- **Kiểm tra trước khi tạo giọng:** đếm số từ của `script.txt` (520-650 từ cho 2-3 phút); không cần kiểm hạn mức vì VieNeu chạy trên máy.
- **Kiểm tra tên trùng với kit:** `kit2d/build.py` tự chạy `kit2d/lint_names.py` trước khi dựng và dừng nếu `work/shots.js` hoặc `work/thumb.js` khai báo ở cấp cao nhất một tên mà kit đã có (kể cả `const a = 1, card = 2`). Chạy riêng: `python3 kit2d/lint_names.py <thư mục video>`.
- **Lệnh gom sẵn (kit2d):** `video.sh prep|sample|render|wait <thư mục>` (kiểm tra giọng → canh thời gian → tách phụ đề → ảnh mẫu mọi cảnh + check → render nền); `add_silence.py <thư mục> "<đoạn câu>" <giây>` chèn khoảng lặng rồi dời thời gian; `split_phrases.py <thư mục>` tách phụ đề dài. `check.mjs` còn báo chữ đè lên đầu nhân vật; `finish.sh` xuất thêm `out/qa_full.jpg` (một khung mỗi 6 giây, phủ cả video) và liệt kê các khoảng lặng ≥2 s của giọng để so với số giây đếm trên hình.
- **Giao việc cho agent:** dùng agent "mới" với `BRIEF-AGENT.md` (ngắn), không dùng fork (mỗi fork mang cả lịch sử, khoảng 300 nghìn token).
- **Đợt 87-88 (22/12/2026):** brief dùng lại được ở `_tmp/brief-dung-87-88.md` (nền là `brief-dung-83-85.md`, thêm mục riêng từng video). Phiên chính canh sẵn lời (`align.py`, `split_phrases.py`) rồi mới giao; mỗi agent mất khoảng 20-24 phút, 170-220 nghìn token. Việc phiên chính vẫn phải tự làm sau agent: xem `qa_full.jpg` và thumbnail, đọc `.srt` để soát số, đo đỉnh, xem khung hình thật ở chỗ nghi bị cắt chữ. Lỗi phụ đề câu đầu video 88 chỉ phiên chính bắt được.
- **Số liệu có hạn dùng (bài học video 87):** kịch bản nói số "hiện nay" (ví dụ lương tối thiểu vùng 1 là 5,31 triệu, hết hiệu lực 01/01/2027) thì ghi vào `nguon.md` mục "Hết hạn dùng", đặt `Đăng đến` trong `NGHIEN-CUU-Y-TUONG.csv` và nhắc người dùng đăng trước ngày đó.
- **Hình minh họa không theo tỉ lệ:** thanh cột có số trên nhãn nhưng chiều cao tự đặt, cột bát phở bị trừ, đám đông quanh một vạch đều là minh họa. Video số liệu phải có chữ nhỏ "minh họa" ở cảnh đó, hoặc vẽ đúng tỉ lệ. Ghi điều này trong brief cho agent.
- **Sub agent:** tối đa khoảng 5 render song song; agent không được dùng `pkill`/`killall` (giết render của agent khác); chỉ phiên chính ghi `QUAN-LY.csv`. Brief chung đặt trong `_tmp/brief-chung.md`, script ghi CSV `_tmp/ghi-csv.py STT "Tiêu đề" "Mô tả" "Hashtag" "Ghi chú" [Dạng]`.
- **Tên trùng với kit** (làm trang trắng, `renderScene is not a function`): `card`, `paper`, `note`, `bar`, `plane`, `palm`, `sc`, `P`; cả tên khai báo bằng dấu phẩy. Trước khi dựng, quét tên khai báo của `shots.js` với `kit2d/web/*.js`. Prelude dùng chung: `_tmp/prelude.js` (dùng `CO/CG/CB/CP/CR` thay cho `O/G/B/P/R`).
- **Bố cục:** phụ đề ở y≈1560; không đặt chữ to hay nhân vật ở y 1360-1650; chữ nhỏ (tag) cỡ ≥50, chữ nhỏ quá bị méo; biển rộng thì tách 2 dòng; `TI/NA` cao khoảng 600 px ở tỉ lệ 1 (ảnh vuông dùng tỉ lệ .7-.85); không để chữ số đếm bị đầu nhân vật che; emoji hiện tốt: ✨ 💡 🎵 😎 👂 🐻 🏆 ♥ ✔ ✖.
- **Khoảng lặng:** chèn bằng ffmpeg rồi align lại; trên hình dùng vòng đếm; nhớ nói với người dùng là Claude không nghe được âm thanh.
- **macOS:** `sed` BSD không hiểu `\b` (dùng Python để đổi tên); `rm -rf dir/*` bị chặn (dùng thư mục mới); `sheet.sh` giả định khung dọc, ảnh vuông thì ghép bằng `ffmpeg ... tile`.
- **Ảnh Facebook bằng lệnh (không cần viết mã):** `node kit2d/anh.mjs <spec.json> <thư mục ra>` với spec là danh sách `{"mau": "tieude"|"binhchon"|"cacbuoc"|"cau"|"dapan", ...}` (trường của từng mẫu ghi trong `kit2d/anh/mau.js`; `mau_nen` chọn màu o/g/b/p/r). Làm ảnh nhiều trang từ kịch bản: `node kit2d/anh.mjs --carousel <thư mục video> <thư mục ra>` (trang đầu là câu móc, 2 câu mỗi trang, trang cuối mời xem video). Luôn xem ảnh trước khi đăng.
- **Web quản lý:** mỗi video có nút "Tải cả gói (zip)" và cảnh báo khi dài hơn 3 phút; bài đăng có cột Nền tảng.
- **Web quản lý, giao diện (16/12/2026):** dùng Pico.css lưu cục bộ ở `quan-ly-web/vendor/pico.min.css` (không gọi CDN; server chỉ phục vụ đường dẫn đã khai trong regex ở `server.mjs`), biến màu ghi đè ở đầu `app.css`. Pico làm mọi `button` thành màu mận chữ trắng nên `app.css` phải ghi đè biến `--pico-*` của nút. `el()` trong `js/core.mjs` đặt thuộc tính có dấu gạch (`aria-label`) bằng `setAttribute`; trước đó chúng chỉ thành thuộc tính JS nên ô vẫn "không tên". Mỗi ô nhập mới phải có `aria-label` hoặc `placeholder`. Thử UI trên bản sao: `DATA_DIR=<thư mục chép *.csv> PORT=4399 node quan-ly-web/server.mjs`, soát nhanh bằng JS đếm phần tử không tên và cao dưới 28px.
- **Tiến trình web quản lý:** người dùng tự mở bằng `Mo-quan-ly.command` nên server cổng 4321 là của họ; không tắt, chỉ dặn họ đóng cửa sổ cũ và mở lại để áp code mới (`.sao-luu/` sao lưu mỗi lần ghi CSV).
- **Sửa lỗi dữ kiện sau khi đã dựng video (65):** cảnh bám theo chữ nói (`T('...')`, `V('...')`), nên đổi một câu chỉ cần: sửa `script.txt` + `script-vieneu.txt`, đổi neo trong `work/shots.js` nếu neo là câu vừa đổi, tạo lại giọng, `align.py` → `split_phrases.py` → `build.py`, cập nhật `video.json` `stop` (= khung bắt đầu câu cuối), `video.sh sample` → `render` → `wait`. Giữ giọng cũ (`voice-cu.mp3`). Sau đó cập nhật các ghi chú cũ trong `dang-bai.md`, `y-tuong.md` và `QUAN-LY.csv` (đừng để ghi chú "cần sửa" còn tồn).
- **Tra nguồn:** WebFetch hay bị 403 ở vietnam.vn, timeanddate, thuvienphapluat; dùng trang báo hoặc cổng chính quyền khác, và ghi trong `dang-bai.md` trang nào không mở được. Không dùng tóm tắt tìm kiếm làm nguồn cho nội dung pháp luật.
- **Câu hỏi "có lạm dụng Tí/Na không" (16/12/2026):** chưa đủ số liệu để so (mỗi nhóm 2-5 video, nhóm không Tí toàn Titanic, lịch sử, video ngang, TikTok chưa nhập số). Cần ≥3 video có số 7 ngày mỗi nhóm trong cùng dạng video. Chưa có cột "Nhân vật chính"; nếu làm thì quét `work/shots.js` đếm `TI(`/`NA(` (video 01-14 và vài video mới không có file này).
- **Trước khi dựng lại hay sửa một video: đọc trạng thái đăng trong `QUAN-LY.csv`** (người dùng có thể đã đăng mà chưa kịp báo, như video 65 ngày 17/12/2026). Đã đăng thì không dựng lại; sửa gợi ý cho video sau. Nếu đã lỡ chạy `render.mjs` vào `frames/` thì báo rõ `frames/` đã lệch bản đã đăng, MP4 trong `out/` mới là bản chuẩn.
- **Đừng nói về nội dung khung hình khi chưa đọc `shots.js`:** mình từng nói video 65 "chưa có chữ lớn ở 3 giây đầu" trong khi cảnh đầu đã có `HD(['VÉ TẾT','MIỄN PHÍ!'])`. Đọc cảnh `V(null, ...)` và chạy `render.mjs` vài khung đầu (khung 0, 20, 45) trước khi nhận xét.
- **Đánh giá reels của Facebook (dán 17/12/2026):** Facebook chỉ so 10 bài; kết luận "reels 15-30 giây thắng" và "caption dưới 400 ký tự" là gợi ý, chưa phải luật, vì short của kênh dài 2-3 phút và bài top 1 (video 67, 66.681 views, 122 share) tiền bạc + công an là ngoại lai, caption dài vẫn thắng. Share mới tách bài top 1; chưa có cột Chia sẻ trong `QUAN-LY.csv`. Muốn so độ dài thì thử đúng một video 45-60 giây cho chủ đề tiền bạc, không đổi hàng loạt. Câu hỏi cuối kêu gọi bình luận chỉ dùng khi là câu hỏi thật.
- **Chủ đề đang hot (Google Trends):** hay là người thật còn sống (tin đồn sức khỏe, vụ bắt giữ): không làm. Dùng cơ chế tâm lý đứng sau (ví dụ tin đồn lan nhanh hơn tin kiểm chứng) và không nhắc tên ai. Dịp lễ gần: tra lịch nghỉ từ trang chính thức vì các nguồn báo lệch nhau về số ngày nghỉ Tết.
- **Ảnh vuông cho bài Facebook:** `anh-fb/` (web/post.html, work/posts-body.js + prelude, `PAGE=web/post.html node render.mjs out "0-9"`); chữ 2-5 từ; ghi đường dẫn vào cột Ảnh của `BAI-DANG-FB.csv` (trang Bài đăng Facebook trong quản lý web).

- **Web không còn trang Số liệu (17/12/2026):** các cột `Xem/Thích/Bình luận <nền tảng>` vẫn còn trong `QUAN-LY.csv` nhưng không còn chỗ nhập hay so sánh trên web; muốn so sánh thì nhờ Claude đọc CSV. Trang Bài đăng Facebook đã gộp vào Việc cần làm (không còn nút thêm bài mới; Claude thêm hàng vào `BAI-DANG-FB.csv`).
