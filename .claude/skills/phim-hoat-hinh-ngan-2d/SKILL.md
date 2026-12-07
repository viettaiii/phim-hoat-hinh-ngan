---
name: phim-hoat-hinh-ngan-2d
description: Bản sao để thử cải tiến (màu sắc, phông chữ, series) của skill phim-hoat-hinh-ngan. Chỉ dùng khi người dùng gọi đích danh phim-hoat-hinh-ngan-2d hoặc nói muốn thử bản mới; mọi yêu cầu làm video khác dùng phim-hoat-hinh-ngan.
---

# Phim hoạt hình ngắn: ý tưởng → kịch bản → giọng đọc → MP4 hoàn chỉnh

Phong cách gốc: nhân vật hoạt hình 2D phẳng đầu tròn (vẽ bằng canvas, viền màu mận) đặt trong thế giới 3D nhiều màu, viền mực đen, chất liệu vẽ tay, có độ sâu trường ảnh và máy quay lướt mượt. Đầu ra 1080x1920, 30 fps, dài đúng bằng file giọng đọc. Giọng của người dùng giữ nguyên. Nhạc nền và hiệu ứng âm thanh (SFX) được tổng hợp bằng code và ở mức **50 % âm lượng giọng đọc**.

Nếu không có thư mục `kit/`, dùng phong cách 2D đơn giản ở mục "Khi không có kit" (bộ công cụ `kit2d/`) và **nói rõ với người dùng** trước khi làm.

## Quy tắc
- Trả lời, hỏi đáp và viết kịch bản bằng tiếng Việt.
- Câu chuyện, nhân vật và cảnh quay luôn là sáng tạo gốc. Không dựng lại video của người khác theo từng cảnh; hãy đề xuất một góc kể riêng cho cùng ý tưởng.
- Không lấy người thật còn sống làm nhân vật, không dùng linh vật hay logo thương hiệu.
- **Luôn chèn phụ đề sẵn vào video**, trừ khi người dùng bảo không cần (xem "Phụ đề" ở mục 4.8). Chữ nằm trong cảnh (biển hiệu, chữ khắc) thì được, nhưng phải đúng dấu tiếng Việt và không bị lật ngược.
- Không cắt, sửa hay đổi tốc độ giọng đọc. Hình phải khớp theo giọng; mỗi phản ứng trên hình xảy ra trước từ tương ứng 0-3 khung hình.
- **Âm lượng:** nhạc nền bằng 50 % giọng đọc (−6 dB, tính theo gated RMS). SFX bằng 50 % hoặc thấp hơn một chút, đỉnh bị chặn để không tiếng nào át lời. Không dùng ducking hay nén làm đổi tỉ lệ này; toàn bộ bản mix chỉ áp một mức gain tuyến tính và một bộ giới hạn đỉnh.
- Cho người dùng theo dõi tiến độ bằng danh sách công việc. Gửi tấm ảnh tổng hợp các cảnh trước khi render dài.

## Thư mục dự án (đánh số thứ tự)
- Mọi video nằm trong `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/`, tên dạng `<stt>-<ten-topic>`: số hai chữ số, tên không dấu, nối bằng gạch ngang (ví dụ `01-san-chuot-ha-noi`).
- Số mới = số lớn nhất đang có cộng 1. Liệt kê thư mục trước khi đặt số, không dùng lại số cũ.
- Tạo thư mục ngay khi người dùng chọn ý tưởng (hoặc khi họ đưa kịch bản hay giọng đọc có sẵn), lưu `script.txt` vào đó và báo đường dẫn để họ chép file giọng.

## Làm theo lô và nhận giọng qua web
- Người dùng nhờ làm nhiều video một lúc: mỗi video một thư mục đánh số gồm `script.txt` (bản sạch), `script-the.txt` (bản gắn thẻ cảm xúc) và một dòng trong `QUAN-LY.csv` (chưa có thumbnail).
- Người dùng đưa giọng bằng **một trong hai cách**: tải qua web (lưu thành `voice.mp3`, `.wav`, `.m4a`) hoặc chép thẳng vào thư mục video, có khi còn tên gốc (`ElevenLabs_....mp3`). Quét mọi file âm thanh trong thư mục, không chỉ `voice.*`. File `voice-cu-*` là bản thu cũ. Nếu có nhiều file khác nội dung (so md5) thì hỏi dùng bản nào.
- Khi người dùng nhắn "dựng" hoặc báo đã bỏ voice: các video cần làm là thư mục có file giọng mà chưa có `out/*-sub.mp4`. Nếu chưa có `voice.mp3` thì chép hoặc chuyển một bản thành `voice.mp3`. Làm xong video nào thì cập nhật dòng sẵn có (thumbnail), không thêm dòng mới.
- Không có gì tự theo dõi thư mục: người dùng cần nhắn thì mới quét. Khi đã nhận đủ file, nói thẳng là đã nhận đủ và đang dựng video nào; đừng kèm lời dặn cách đặt tên khiến họ tưởng còn thiếu file.

### Dựng lô bằng sub agent
Người dùng đã chọn cách này cho việc dựng nhiều video ("Chạy sub agent"). Mỗi video một sub agent kiểu fork, chạy song song.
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

Hỏi thêm độ dài mong muốn nếu chưa biết. Mặc định 20-30 giây; cho phép 45-60 giây.

## Giai đoạn 2: 10 ý tưởng video
Đưa ra đúng 10 ý tưởng trong một lần trả lời, đánh số, và nhờ người dùng trả lời bằng một số (hoặc "thêm"). Mỗi ý tưởng gồm:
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

## Dạng "Bạn chọn gì?" (người xem là người trong cuộc)
Người dùng muốn nội dung hồi hộp, có trải nghiệm. Mẫu đã dựng: `15-sinh-ton-titanic/` và `16-sinh-ton-titanic-phan-2/`. Chưa có số liệu lượt xem: sau 7 ngày so với video kể chuyện rồi mới quyết định làm tiếp.
- Xưng "bạn", dài 35-45 giây. Mở đầu ném người xem vào tình huống có hạn giờ.
- Hai lần chọn A/B, nút to giữa màn hình hiện đúng lúc giọng đọc chữ "A", "B". Đồng hồ đếm ngược cố định trên cùng.
- Phần 1 dừng ở lựa chọn và hẹn phần 2; phần 2 nhắc lại lựa chọn trong 3 giây rồi trả lời. Viết phần 2 ngay, và dặn đăng cách phần 1 1-2 ngày, ghim bình luận ở phần 1.
- Thảm họa có người chết thật: hồi hộp bằng lựa chọn, không đùa trên cái chết, không vẽ người chết; đoạn tưởng niệm ngừng nhạc, không pháo giấy.
- Tách rõ phần có thật và phần dựng ra khi báo cáo.

## Khán giả
Đang nhắm (đề xuất, chưa có số liệu) người Việt khoảng 13-35 tuổi. Không coi là nội dung thiếu nhi: khi đăng YouTube gợi ý chọn "không dành cho trẻ em".

## Giai đoạn 3: Kịch bản (sau khi người dùng chọn)
Chỉ viết lời dẫn (không chèn chỉ dẫn sân khấu vào lời đọc). Giọng đang dùng (ElevenLabs "Ethan") đọc khoảng 3,3-3,7 từ mỗi giây: 20 giây ≈ 70 từ, 40 giây ≈ 136, 60 giây ≈ 200. Đổi giọng thì đo lại. Khi nói với người dùng, đếm bằng "từ", đừng nói "tiếng" (dễ bị hiểu là giờ).

Công thức:
1. **Câu móc** (câu đầu tiên, không rào đón): sự thật khó tin.
2. **Bối cảnh** trong 1-2 câu: khi nào, ở đâu, ai, một chi tiết cụ thể.
3. **Leo thang** 2-4 nhịp, nhịp sau lớn hơn. Người khác nghi ngờ hoặc chế giễu. Có một câu đùa phóng đại.
4. **Bí ẩn hoặc bước ngoặt:** "Nhưng rồi..." / "Hóa ra..." dẫn tới cơ chế thật, thường kèm một ví dụ đời thường.
5. **Cú lật:** ngắn, trớ trêu, là những chữ cuối cùng của video.

Dùng văn nói tự nhiên, câu khoảng 8-15 tiếng, số viết bằng chữ ("một nghìn chín trăm ba mươi hai"). Không tả lại điều người xem đã thấy trên hình.

Sau đó trả lời gồm:
- Kịch bản trong khối có thể sao chép, kèm số tiếng và độ dài ước tính.
- Một đoạn mô tả kế hoạch hình ảnh (các cảnh sẽ làm).
- **Bản gắn thẻ cảm xúc** cho ElevenLabs v3, đưa trong một khối sao chép riêng: cùng lời với kịch bản, thêm thẻ tiếng Anh trong ngoặc vuông đầu câu hoặc trước chỗ đổi giọng (ví dụ `[curious]`, `[excited]`, `[serious]`, `[surprised]`, `[whispers]`, `[mischievously]`). Đi theo mạch: tò mò ở câu móc → hào hứng khi leo thang → nghi ngờ, bất ngờ ở bước ngoặt → tinh quái ở cú lật. Thêm "..." trước chữ cần nhấn.
- Mẹo thu âm: đọc **có diễn**, không đọc đều đều. Nếu dùng ElevenLabs, chọn model v3 và giọng hỗ trợ tiếng Việt, stability để Natural (hoặc Creative nếu muốn diễn mạnh), tạo 2-3 bản rồi chọn bản hay nhất. Thẻ nào bị đọc thành tiếng hoặc nghe gượng thì xóa. Tự thu thì không đọc thẻ, chỉ diễn theo, và ngừng nửa giây trước cú lật. Nghe lại để bắt lỗi phát âm, nhất là tên riêng và con số. Xuất mp3 hoặc wav, không kèm nhạc.
- Bản gắn thẻ chỉ để tạo giọng. Canh thời gian và làm phụ đề luôn dùng bản kịch bản không thẻ.
- Lời nhờ: **"Bạn tải file giọng đọc lên, mình sẽ làm video hoàn chỉnh."**

Giữ lại bản kịch bản cuối vì nó dùng để canh thời gian ở Giai đoạn 4. Nếu người dùng thu bản đã sửa, xin lại văn bản cuối.

## Bảng kiểm 3 giây đầu và đoạn kết (soát trước khi render)
Gợi ý lấy từ các bài hướng dẫn về giữ chân người xem, chưa có số liệu của kênh này để xác nhận.

**3 giây đầu (khung 0-90):**
- Khung 0 đã là chuyện giật mình nhất, có chuyển động ngay; không mở bằng cảnh nền trống hay bảng tựa đứng yên.
- Có chữ to 2-5 từ đọc được khi tắt tiếng, đặt trên phụ đề, không che mặt.
- Câu đầu không rào đón ("hôm nay mình kể..."), nghe một mình đã muốn biết tiếp.
- Hình đổi ít nhất một lần trong 3 giây (đẩy máy, vật rơi vào, đổi cỡ cảnh).

**Đoạn kết:**
- Video kể chuyện: nếu hợp, câu cuối dẫn ngược về câu đầu để xem lại liền mạch; đừng ép khi nó làm yếu cú lật.
- Dạng "Bạn chọn gì?": kết bằng câu hỏi và hẹn phần sau.
- Không kéo thêm cảnh chào hay xin theo dõi sau cú lật.

**Giữa các video:** đổi bối cảnh, cấu trúc và kiểu kết so với 2 video gần nhất, tránh na ná theo khuôn.

## Giai đoạn 4: Dựng video (sau khi có giọng đọc)
Từ đây làm liền mạch. Chỉ hỏi lại khi không canh được thời gian.

### 4.0 Lấy bộ kit
Bộ code nằm **trong thư mục skill** tại `kit/` (engine, công cụ, ví dụ mẫu, kèm three.js r160 và thư viện Pen `toon.ts` từ github.com/mromidev/claude-animated-shorts, cả hai giấy phép MIT). Coi `kit/` là chỉ đọc. Nếu không có `kit/`, xem mục "Khi không có kit".

Chạy `bash <skill>/kit/tools/setup.sh /Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/<stt>-<ten-topic>`. Lệnh này chép engine và công cụ vào dự án, cài three.js đi kèm, bỏ kiểu của `toon.ts` bằng `module.stripTypeScriptTypes` của Node 22, và liên kết Playwright.
- Yêu cầu: Node 22.6+, Python 3 có numpy + Pillow, ffmpeg, Playwright với Chromium. Thiếu gói nào thì hỏi người dùng trước khi tải hay cài.
- Không bao giờ tắt TLS hay đi vòng qua proxy.
- Chromium: chạy với `--use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist` (WebGL bằng CPU, khoảng 3-10 giây mỗi khung hình).

### 4.1 Canh thời gian
Chạy `python3 timing.py voice.mp3 script.txt --out work`.
- Có whisper hoặc faster-whisper thì dùng mốc thời gian từng từ (đặt ngôn ngữ `vi`).
- Không có thì khớp các cụm câu (tách theo dấu câu) với các đoạn có tiếng do phát hiện khoảng lặng. Với tiếng Việt, mỗi tiếng cách nhau bằng dấu cách là một âm tiết, nên đếm theo tiếng.
- Không có nhận dạng giọng nói và cũng không có kịch bản thì xin kịch bản. Claude không nghe được âm thanh.
- Kiểm tra `work/phrases.json`: chỗ ngắt phải rơi vào cuối câu. Tổng số khung hình = round(thời lượng × 30).

### 4.2 Kế hoạch cảnh (`work/PLAN.md`, viết trước khi code)
Mỗi cảnh một dòng: khung hình, lời, bối cảnh, ánh sáng, chuyển động máy, nhân vật/dáng/biểu cảm, hiệu ứng và SFX.
- Khung hình 0 đã là hình ảnh câu móc.
- Thường mỗi cụm câu một cảnh; cụm quá ngắn thì gộp vào cảnh sau.
- Minh họa sát từng câu. Đạo cụ gánh phần gây cười.
- Thay đổi cỡ cảnh: cận vừa ở câu móc → toàn cảnh hé lộ → hai người → cận đạo cụ chính → cận phản ứng → chuyển động môi trường cho cái kết.
- Dùng ánh sáng theo nhịp: ban ngày cho bình thường, vàng chiều cho suy tàn hoặc kịch tính, xanh đêm cho giải thích. Nhảy thời gian thì chớp trắng 6 khung hình.
- Câu lật có nhấn âm (nhạc ngừng, tiếng đập trầm, đẩy máy kèm nghiêng). Hành động chốt của cảnh cuối rơi đúng chữ cuối.

### 4.3 Thế giới (`web/main.js`)
Giữ các phần của engine: vật liệu toon, viền mực, `add`/`tbox`, trời, đèn, thẻ nhân vật, render target/hậu kỳ, `applyLight`, `drawActors`, `swapForNd`, `renderFrame`. Chỉ thay thế giới mẫu giữa `// ---------- world ----------` và `// ---------- cards ----------`, cùng phần cốt truyện trong `worldState()`.
- Dựng từ khối cơ bản với texture vẽ bằng canvas (`paint.js`). Hàm vẽ mới giữ cùng kiểu mảng phẳng, đường nối sẫm.
- Dùng `tbox` để mật độ texture đều, gradient toon 2 bậc, màu sương = màu chân trời.
- Nền: đồi, núi chóp tuyết, cây, nhà xa, mây vẽ.
- Cảnh động lớn (sụp, rơi, mở cửa) là các nhóm có trục xoay, chạy theo tiến độ 0..1 từ `worldAt(f)`, các phần lệch nhịp.
- Chữ trong cảnh trên mặt cong dùng planar UV; kiểm tra không bị lật.

### 4.4 Nhân vật (`web/roman.js` → `web/toon.js`)
- `romanFront(p, outfitKey, opts)` vẽ trên canvas thiết kế 600x1000, đế giày ở y=975. Thẻ cao 2,25 m, tức 1 đơn vị = 0,00225 m.
- Trang phục mới thêm vào `OUTFITS`; mũ và đạo cụ mới theo cùng phong cách.
- Dáng tay: hang, spear, point, up, wave, hip, belly, temple (+swirl), lift, reach (+lift), cheek, shield, cross, thumb.
- Biểu cảm: bộ FACE của toon.ts cộng snore, stubborn, squint.
- Sau khi sửa: `cat web/toonbase.js web/roman.js > web/toon.js`. Render tấm thử nhân vật trước khi dùng thiết kế mới.
- Thẻ chỉ xoay theo trục dọc, có bóng tiếp đất và bóng đổ cắt theo alpha, không bị viền mực của lớp thế giới.
- Khóa thẻ dựng từ giá trị làm tròn bằng `q()` để canvas chỉ vẽ lại khi có thay đổi nhìn thấy được.
- Bộ phận tách rời (ví dụ mũ bị nhấc lên) là thẻ riêng, canh bằng `headCenter(seed)`: y = DECK + (partY − hc) × 0.00225.

### 4.5 Chuyển động: mượt và sống (`web/motion.js`)
- **Máy quay:** `camFromKeys(keys, f, {kicks})`. Lướt bằng smootherstep (18-45 khung), `easeOut` cho hé lộ và lia nhanh, `path` qua điểm giữa cho đường cong. Lúc giữ khung vẫn nhích nhẹ, không đứng yên quá 4 khung. Nghiêng 3-5° khi kịch tính, rung 7 khung khi va chạm.
- **Liên tục:** ưu tiên chuyển động liền (lùi từ cận ra toàn, chuyển nét, đẩy vào vật). Chỉ cắt thẳng khi đổi nơi hoặc đổi thời gian, kèm chớp.
- **Nhân vật không bao giờ đơ:** `idle(f, seed)` cho mọi thẻ, chớp mắt bằng `blinkAt`, gật đầu theo từ nhấn.
- **Hành động:** lấy đà → vượt quá (`back`) → nảy về (`spring`). Dậm chân: nhún 2 khung + bụi + giật máy. Cười: nghiêng qua lại + nhún.
- **Chuyển động phụ:** cờ phấp phới, lá, bụi, giọt nước, Zzz, nước chảy. Luôn có thứ gì đó động.
- **Đi bộ:** `walk()` cho quãng đường và pha bước. Chân bám đất, nhún 3-7 %.
- **Ống kính:** làm mờ hậu cảnh ở cận và trung cảnh (cInf 8-14 px), nét vào mắt. Toàn cảnh thì nét hết. Chuyển nét khoảng 14 khung.

### 4.6 Kiểm tra hình (trước khi render toàn bộ)
Render ảnh tĩnh ở giữa mỗi cảnh, các đoạn chuyển và hành động chính: `node render.mjs stills/a "5,40,..."` rồi `python3 sheet.py stills/a stills/sheet_a.jpg`. Xem kỹ và sửa các lỗi hay gặp:
- **Khung dọc rất hẹp:** nửa bề ngang = d·tan(hfov/2), với hfov = 2·atan(tan(vfov/2)·0.5625). Ở 4 m và fov 40 chỉ được ±0,8 m, nên xếp nhân vật theo chiều sâu.
- Lan can hoặc cột chắn mặt; máy quay đi xuyên nhà, mái, bụi cây; đạo cụ tiền cảnh gần hơn 2 m; nhân vật chính bị che.
- Chữ bị lật hoặc mất dấu; thẻ bộ phận tách rời lệch sai phía.
- Nhóm vật liệu extrude: 0 = mặt nắp, 1 = cạnh bên và mặt trên.
- Mất viền mực: xem riêng đầu ra phát hiện cạnh. Bán kính viền khoảng 2,5 px ở 1080.

Gửi tấm ảnh cho người dùng kèm một dòng tóm tắt các cảnh, rồi bắt đầu render.

### 4.7 Âm thanh (`audio.py` → stem → `mix.py`)
Viết lại bảng cue theo câu chuyện, giữ nguyên các bộ tổng hợp. `audio.py` chỉ xuất stem (`music.wav`, `sfx.wav`).
- Nhạc: vòng lặp ngắn kiểu hành khúc (kick/snare, bass gảy, nền kèn đồng). Dừng ở câu lật, sau đó chỉ còn tiếng ngân trầm.
- SFX theo sự kiện (khung hình/30): vút khi chuyển động lớn, bịch khi dậm, ầm khi sụp, rít kim loại, leng keng khi hé lộ, nhấn ở cú lật, cọt kẹt, gãy, tõm, ngáy, lá, nước.
- Mix bằng `python3 mix.py voice.mp3 music.wav sfx.wav`, không mix tay. Xác nhận nhạc đạt −6,0 dB so với giọng và SFX bằng hoặc thấp hơn.
- Chốt thời gian hình trước khi làm âm thanh. Đổi thời gian thì chạy lại cả `audio.py` và `mix.py`.

### 4.8 Render và hoàn thiện
- Chạy `node render.mjs frames "0-<N-1>"` ở nền (`run_in_background`), có Monitor báo tiến độ và bắt lỗi. `RESUME=1` để chạy tiếp khi bị gián đoạn.
- Chạy `bash finish.sh "Tiêu đề"`: một mức gain tuyến tính tới khoảng −14 LUFS, giới hạn đỉnh −1 dBFS, mã hóa H.264 CRF 17 + AAC, kiểm tra đứng hình/đen hình và độ lớn, xuất `out/qa_sheet.jpg`. Xem tấm này; đứng hình từ 0,4 giây hoặc có khung đen thì phải sửa.
- Gửi MP4 (đã có phụ đề) và file `.srt` bằng SendUserFile kèm vài dòng mô tả từng cảnh. Đề nghị chỉnh sửa hoặc làm ý tưởng tiếp theo.

**Phụ đề** (làm cùng lúc với hình, trước khi kiểm tra ảnh tĩnh):
- Lấy chữ từ kịch bản cuối, mốc thời gian từ bước canh thời gian. Mỗi lần hiện một câu hoặc một cụm ngắn.
- Năm và số viết bằng chữ trong kịch bản thì hiện bằng chữ số ("1902").
- Chữ trắng, đậm, viền màu mận, căn giữa quanh y = 1560 để không bị nút của TikTok/Reels che. Tối đa hai dòng, hai dòng chia cân đối, không để một chữ rơi lẻ.
- Chữ phụ đề vẽ trên lớp 2D trên cùng, không chịu máy quay, làm mờ hay viền mực. Không được che mặt nhân vật hay chữ trong cảnh.
- Xuất thêm `out/<ten-du-an>.srt` từ cùng bảng thời gian. Người dùng cần bản không phụ đề (để tự chỉnh chữ trong CapCut) thì render thêm một bản.

## Giai đoạn 5: Gói đăng bài (làm ngay sau khi xuất MP4)
- **Tiêu đề:** 3 lựa chọn, là điều nghịch lý hoặc câu hỏi, khoảng 8-12 tiếng, không tiết lộ cú lật.
- **Mô tả:** 1-2 câu gợi tò mò, kết bằng một câu hỏi để người xem bình luận.
- **Hashtag:** 3-5 cái (chủ đề rộng, chủ đề cụ thể, thể loại).
- **Thumbnail** `out/thumbnail.jpg`, 1080x1920: nhân vật cận cảnh và 2-4 chữ thật to, chữ và mặt nằm trong vùng giữa 3:4 (y 240-1680). Xem lại ảnh trước khi gửi. Mẫu 2D: `01-san-chuot-ha-noi/web/thumb.js` và `thumb.html`, chạy `PAGE=web/thumb.html node render.mjs stills/thumb "0"` (`render.mjs` trong thư mục đó đọc biến `PAGE`).
- Lưu `dang-bai.md` trong thư mục video, theo mẫu `01-san-chuot-ha-noi/dang-bai.md`. Nhắc bật nhãn nội dung AI nếu giọng đọc do AI tạo.
- **Bảng theo dõi** `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/QUAN-LY.csv` (UTF-8 có BOM): thêm một dòng cho video mới, gồm tiêu đề đề xuất đầu tiên, mô tả, hashtag, đường dẫn thumbnail, TikTok, Facebook và YouTube ghi "Chưa". Đọc file hiện có rồi mới ghi, bằng thư viện `csv`, giữ nguyên các dòng và cột người dùng đã sửa.
- Người dùng xem và sửa bảng này bằng web cục bộ ở `/Users/reo/Desktop/workspace/phim-hoat-hinh-ngan/quan-ly-web/` (chạy `Mo-quan-ly.command`). Web đọc thẳng `QUAN-LY.csv`, nên giữ đúng tên cột; `Thư mục` và `Thumbnail` là đường dẫn tương đối. Video xem trước lấy từ `<thư mục>/out/*-sub.mp4`.
- Khi người dùng báo đã đăng (ví dụ "01 đã đăng TikTok"), cập nhật trạng thái, ngày đăng và link nếu có.

## Khi không có kit
Dùng bộ 2D `kit2d/` trong thư mục skill (đã chạy thật qua nhiều video). Chỉ cần Node (có sẵn `WebSocket`), Google Chrome trên macOS, ffmpeg và Python 3; không cài gói nào. Phong cách này **không có thế giới 3D**.

Mỗi video:
1. Canh thời gian: `python3 <skill>/kit2d/align.py voice.mp3 script.txt work/phrases.json`. Đối chiếu với `ffmpeg -i voice.mp3 -af silencedetect=noise=-35dB:d=0.12 -f null -`: câu rất ngắn đứng cạnh câu dài hay bị lệch (một cụm kéo qua cả khoảng lặng), khi đó sửa tay `phrases.json` và nhờ người dùng nghe lại đúng đoạn ấy.
2. Viết spec JSON `{folder, total, stop, key, subs: [[khung đầu, khung cuối, chữ]], cues}`. `total` = round(giây × 30), `stop` = khung bắt đầu câu lật, `key` = hệ số cao độ nhạc (0,8-1,26, mỗi video một số), `cues` = các lệnh SFX (`whoosh`, `thunk`, `ting`, `boing`, `crunch`, `rumble`, `squeak`, `hiss`, `meow`).
3. `python3 <skill>/kit2d/mk.py spec.json` tạo web, phụ đề, `.srt`, `sound.mjs`, `finish.sh` trong thư mục video (đã phải có `voice.mp3`).
4. Viết `web/film.js` (gọi `film(shots, flashes)`) và `web/thumb.js` (gán `window.renderFrame`). Hàm dùng chung ở `web/common.js`: `camera`, `view`, `shake`, `pop`, `card`, `hall`, `outdoors`, `LOOK`/`HATS`, voi, lợn, thuyền, cọc, sông, cờ, bát, lọ, đá. Nhân vật mới: thêm vào `LOOK` ngay trong `film.js`.
5. `node render.mjs stills/a "5,80,..."` rồi `sh sheet.sh stills/a stills/sheet.jpg 4` để kiểm tra. Chạy thêm `node check.mjs` (và `PAGE=web/thumb.html node check.mjs`) để tìm chữ bị cắt ở mép hoặc bị che; xem từng ảnh trong `stills/check/`, sửa lỗi thật (che có chủ ý thì bỏ qua). Công cụ chỉ soát chữ, không thấy mặt hay đạo cụ bị che, nên vẫn phải xem ảnh. Sau đó `node render.mjs frames "0-<N-1>"`, `node sound.mjs`, `bash finish.sh`.
6. Thumbnail: `PAGE=web/thumb.html node render.mjs stills/thumb "0"` rồi chép ra `out/thumbnail.jpg`.

Hàm vẽ nào hay và dùng lại được thì bổ sung vào `kit2d/web/common.js`.

### Lỗi hình đã gặp, kiểm tra trước khi render
- Râu hoặc đạo cụ che miệng nhân vật.
- Tự vẽ mặt trời chồng lên `sky()` thành hai mặt trời.
- `words()` viết ". . ." ra ô vuông; vẽ chấm bằng `ell()`.
- Chữ thumbnail đè lên mũ hoặc mặt: đẩy nhân vật xuống, thu chữ lại.
- Khung đầu phóng to làm đạo cụ chui xuống dưới phụ đề (y≈1560).
- Bộ đếm hoặc bảng chữ bị cắt khi máy phóng to: đặt trong tọa độ màn hình.
- Bong bóng thoại che mặt; trang phục dễ thành định kiến về một nhóm người.
- Đỉnh âm vượt −1 dBFS sau khi mã hóa AAC: đổi `alimiter=limit=0.76` thành `0.71` trong `finish.sh`.
- Nhân vật nhỏ đặt sát đáy khung (y > 1480) bị phụ đề đè: nâng lên hoặc thu nhỏ.
- Huy hiệu hay đồng hồ cố định ở trên cùng (y≈215) che bảng chữ của cảnh khi máy phóng to: đặt bảng thấp hơn, từ y≈560.
- Cảnh kết chỉ có nút và chữ dễ đứng hình: thêm zoom chậm và cho vật nền trôi.
- Chạy lại `mk.py` sẽ ghi đè `finish.sh` và các file web: gói bước tạo dự án, chép `film.js` và sửa `limit` vào một `build.py` (mẫu `15-sinh-ton-titanic/build.py`).

Chi tiết tự thêm trên hình (năm, số liệu, lời thoại đùa) mà kịch bản không có: kiểm chứng, hoặc báo rõ với người dùng là chi tiết thêm. Các nguồn ghi số khác nhau thì dùng cách nói bao được hết ("chưa tới ba mươi người"), không chọn bừa một số.

Các quy tắc, kế hoạch cảnh và mức âm lượng ở trên vẫn áp dụng.

## Lưu ý kỹ thuật của engine 3D (giữ nguyên nếu dựng lại)
- `#include <fog_vertex>` / `<fog_fragment>` đặt trên dòng riêng.
- Lượt cuối ghi `linearToOutputTexel(...)` (render target là HalfFloat tuyến tính).
- Lượt normal+depth đổi vật liệu theo từng mesh: thế giới → normal/depth, thẻ → mặt nạ cắt alpha (rgb 0, a = depth), bóng/mây/trời ẩn, nước → normal phẳng. Tắt sương và bóng đổ trong lượt này.
- Viền mực chỉ nằm phía gần của chỗ nhảy độ sâu; nếp gấp lấy từ tích vô hướng normal; bỏ qua điểm lân cận là thẻ; viền mờ dần ở khoảng 140-520 m.
- Độ sâu trường ảnh: 48 mẫu, kiểm tra CoC từng mẫu để tiền cảnh không lem.
- Mặt trời lấy theo az/el của từng preset ánh sáng; camera bóng đổ đặt giữa hành động của mỗi cảnh.

## Kiến trúc kit (tham khảo khi sửa)
- `web/index.html` nạp `main.js` (ES module) qua máy chủ HTTP cục bộ.
- `main.js`: renderer, vật liệu, thế giới, thẻ (CanvasTexture 1200x2000, gốc ở đế giày), các lượt màu → normal/depth → mực + chỉnh màu → làm mờ. Cung cấp `window.renderFrame(f)` và `window.ready`.
- `story.js` xuất SHOTS, `shotAt`, `camAt`, `dofAt`, LIGHTS/`lightFor`, `worldAt`, `actorsAt(f, T)`, `fxAt(f, T)`; tất cả là hàm thuần theo khung hình.
- `render.mjs`: Playwright → `renderFrame(f)` → `toDataURL('image/jpeg', .95)` → `frames/f0000.jpg`.
- `mix.py`: khóa mức theo gated RMS. `finish.sh`: gain tuyến tính, giới hạn đỉnh, mã hóa, kiểm tra.

## Video dài (10 phút trở lên, khung dọc 9:16)
Mẫu đã chạy thật: `14-cuoc-chien-ky-quac/` (5 chương, khoảng 11 phút).
- **Chia chương 2-2,5 phút.** Mỗi chương một file kịch bản `chuong-N.txt`, một file giọng `chuong-N.mp3` và một thư mục `chuong-N/`. Chương cuối câu hé lộ chương sau.
- **Dựng thử chương 1 trước** để người dùng duyệt phong cách rồi mới làm tiếp. Nói số **từ** (đừng nói "tiếng", dễ bị hiểu là giờ).
- **Canh thời gian:** `kit2d/align.py voice.mp3 chuong-N.txt work/phrases.json` khớp cụm câu theo dấu câu với khoảng lặng.
- **Dùng chung:** `chung.js` (nhân vật, đạo cụ) ghép với `chuong-N/work/shots.js`; âm thanh ở `work/cues.js`. `build.py N` tạo phụ đề (tối đa 11 từ một dòng, năm viết bằng số) và dự án. Chép `build.py`, `chung.js`, `join.py` từ mẫu rồi sửa tên và bảng năm.
- **Render:** khoảng 4.000 khung hình mỗi chương; chạy nền rồi viết chương kế tiếp. Sửa một cảnh thì chỉ render lại đoạn khung hình đó rồi chạy `finish.sh`.
- **Ghép:** `join.py` nối 5 MP4 (không mã hóa lại hình) và gộp `.srt` vào `out/`, nơi web quản lý đọc `*-sub.mp4`.
- Giới hạn đỉnh trong `finish.sh` đặt `limit=0.71` để sau khi mã hóa AAC đỉnh không vượt −1 dBFS.
- Chữ to "..." bằng Arial trông như ô vuông: vẽ chấm tròn. Chữ đặt cao trong cảnh có zoom dễ bị cắt: kiểm tra ảnh tĩnh ở khung zoom lớn nhất.
