---
name: phim-hoat-hinh-ngan
description: Làm video hoạt hình ngắn dạng dọc bằng tiếng Việt. Đưa ra 10 ý tưởng, viết kịch bản, rồi biến file thu giọng của người dùng thành MP4 hoàn chỉnh có nhạc và hiệu ứng âm thanh bằng một nửa âm lượng giọng đọc. Dùng cho mọi yêu cầu làm phim hoạt hình ngắn hoặc video kể chuyện hoạt hình tiếng Việt.
---

# Phim hoạt hình ngắn: ý tưởng → kịch bản → giọng đọc → MP4 hoàn chỉnh

Phong cách gốc: nhân vật hoạt hình 2D phẳng đầu tròn (vẽ bằng canvas, viền màu mận) đặt trong thế giới 3D nhiều màu, viền mực đen, chất liệu vẽ tay, có độ sâu trường ảnh và máy quay lướt mượt. Đầu ra 1080x1920, 30 fps, dài đúng bằng file giọng đọc. Giọng của người dùng giữ nguyên. Nhạc nền và hiệu ứng âm thanh (SFX) được tổng hợp bằng code và ở mức **50 % âm lượng giọng đọc**.

Nếu không có thư mục `kit/`, dùng phong cách 2D đơn giản ở mục "Khi không có kit" và **nói rõ với người dùng** trước khi làm.

## Quy tắc
- Trả lời, hỏi đáp và viết kịch bản bằng tiếng Việt.
- Câu chuyện, nhân vật và cảnh quay luôn là sáng tạo gốc. Không dựng lại video của người khác theo từng cảnh; hãy đề xuất một góc kể riêng cho cùng ý tưởng.
- Không lấy người thật còn sống làm nhân vật, không dùng linh vật hay logo thương hiệu.
- Không thêm phụ đề trừ khi người dùng yêu cầu. Chữ nằm trong cảnh (biển hiệu, chữ khắc) thì được, nhưng phải đúng dấu tiếng Việt và không bị lật ngược.
- Không cắt, sửa hay đổi tốc độ giọng đọc. Hình phải khớp theo giọng; mỗi phản ứng trên hình xảy ra trước từ tương ứng 0-3 khung hình.
- **Âm lượng:** nhạc nền bằng 50 % giọng đọc (−6 dB, tính theo gated RMS). SFX bằng 50 % hoặc thấp hơn một chút, đỉnh bị chặn để không tiếng nào át lời. Không dùng ducking hay nén làm đổi tỉ lệ này; toàn bộ bản mix chỉ áp một mức gain tuyến tính và một bộ giới hạn đỉnh.
- Cho người dùng theo dõi tiến độ bằng danh sách công việc. Gửi tấm ảnh tổng hợp các cảnh trước khi render dài.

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

## Giai đoạn 3: Kịch bản (sau khi người dùng chọn)
Chỉ viết lời dẫn (không chèn chỉ dẫn sân khấu vào lời đọc). Ước tính khoảng 4 tiếng mỗi giây: 20 giây ≈ 80 tiếng, 30 giây ≈ 120, 60 giây ≈ 240. Đây là con số ước lượng: sau bản thu đầu tiên, đo lại tốc độ thật của giọng đó và dùng cho các lần sau.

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
- Mẹo thu âm: một giọng kể ấm và đều. Nếu dùng ElevenLabs, chọn model và giọng có hỗ trợ tiếng Việt, tốc độ khoảng 1.0-1.1, stability khoảng 45-55 %. Nghe lại để bắt lỗi phát âm, nhất là tên riêng và con số. Xuất mp3 hoặc wav, ngắt nghỉ tự nhiên cuối câu, không kèm nhạc.
- Lời nhờ: **"Bạn tải file giọng đọc lên, mình sẽ làm video hoàn chỉnh."**

Giữ lại bản kịch bản cuối vì nó dùng để canh thời gian ở Giai đoạn 4. Nếu người dùng thu bản đã sửa, xin lại văn bản cuối.

## Giai đoạn 4: Dựng video (sau khi có giọng đọc)
Từ đây làm liền mạch. Chỉ hỏi lại khi không canh được thời gian.

### 4.0 Lấy bộ kit
Bộ code nằm **trong thư mục skill** tại `kit/` (engine, công cụ, ví dụ mẫu, kèm three.js r160 và thư viện Pen `toon.ts` từ github.com/mromidev/claude-animated-shorts, cả hai giấy phép MIT). Coi `kit/` là chỉ đọc. Nếu không có `kit/`, xem mục "Khi không có kit".

Chạy `bash <skill>/kit/tools/setup.sh ~/shorts/<ten-du-an>`. Lệnh này chép engine và công cụ vào dự án, cài three.js đi kèm, bỏ kiểu của `toon.ts` bằng `module.stripTypeScriptTypes` của Node 22, và liên kết Playwright.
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
- Gửi MP4 bằng SendUserFile kèm vài dòng mô tả từng cảnh. Đề nghị thêm phụ đề, chỉnh sửa, hoặc làm ý tưởng tiếp theo.

## Khi không có kit
Dùng bản 2D đã chạy thật ở `/Users/reo/Desktop/workspace/shorts/emu-war/` làm mẫu (video 37 giây). Chỉ cần Node (bản có sẵn `WebSocket`), Google Chrome trên macOS và ffmpeg; không cài gói nào. Phong cách này **không có thế giới 3D**.

Chép sang thư mục dự án mới, không sửa bản mẫu:
- `web/index.html`, `web/art.js`: khung trang và thư viện vẽ (nhân vật, đạo cụ, phong cảnh).
- `web/film.js`: viết lại các cảnh; đổi `TOTAL`.
- `render.mjs`: dùng như cũ, `node render.mjs frames "0-<N-1>"`.
- `sheet.sh <thư-mục-ảnh> <ảnh-ra.jpg>`: ghép tấm ảnh tổng hợp.
- `sound.mjs`: đổi `TOTAL`, bảng cue và thời điểm nhạc dừng (`STOP`). File này tự mix, đọc `voice.mp3`.
- `finish.sh`: đổi tên file ra (`OUT`).

Canh thời gian bằng `ffmpeg -af silencedetect=noise=-35dB:d=0.12` rồi khớp tay các đoạn có tiếng với câu trong kịch bản. Các quy tắc, kế hoạch cảnh, kiểm tra hình và mức âm lượng ở trên vẫn áp dụng.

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
