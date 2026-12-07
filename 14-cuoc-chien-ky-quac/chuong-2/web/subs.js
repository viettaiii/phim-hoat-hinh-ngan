// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[4, 47, "Một ông thợ làm bánh có thể"], [48, 91, "khiến hai nước đánh nhau được không?"], [103, 120, "Được chứ."], [120, 188, "Chỉ cần ông ấy viết đơn đủ to."], [202, 245, "Chuyện xảy ra ở Mexico,"], [256, 319, "đất nước khi ấy vừa giành độc lập chưa bao lâu."], [336, 419, "Thời đó chính trường rối ren, nay người này lên,"], [419, 451, "mai người kia xuống."], [464, 524, "Đường phố thỉnh thoảng lại nổ ra bạo loạn,"], [534, 577, "cửa kính vỡ là chuyện thường."], [598, 661, "Ở thị trấn Tacubaya, sát thủ đô,"], [673, 717, "có một người Pháp mở tiệm bánh."], [730, 766, "Tên ông là Remontel."], [781, 846, "Sáng nào ông cũng nhào bột, nướng bánh,"], [851, 898, "sống yên ổn với cái lò của mình."], [912, 995, "Cho đến một ngày, mấy sĩ quan Mexico ghé qua tiệm."], [1007, 1037, "Theo ông Remontel,"], [1046, 1106, "họ cướp phá cửa hàng và chén sạch bánh."], [1117, 1194, "Cũng có lời kể rằng họ chỉ ăn bánh rồi..."], [1200, 1225, "quên trả tiền."], [1241, 1302, "Dù thế nào thì tủ bánh cũng trống trơn,"], [1312, 1361, "còn ông chủ thì tức sôi máu."], [1374, 1429, "Ông đi đòi chính quyền Mexico bồi thường."], [1440, 1469, "Chẳng ai thèm trả lời."], [1485, 1551, "Ông gõ cửa chỗ này, bị chỉ sang chỗ kia."], [1564, 1629, "Đơn nộp đi rồi nằm im trong ngăn kéo."], [1641, 1703, "Thế là ông viết thư gửi tận về nước Pháp."], [1715, 1768, "Con số ông đòi, theo nhiều nguồn,"], [1774, 1820, "là sáu mươi nghìn đồng peso."], [1828, 1875, "Trong khi cả cái tiệm được"], [1876, 1924, "cho là chưa đáng một nghìn!"], [1940, 1965, "Với số tiền đó,"], [1971, 2040, "ông mở được cả một dãy phố toàn tiệm bánh."], [2050, 2099, "Lá đơn nằm đó mấy năm trời."], [2111, 2146, "Nhưng người Pháp không quên."], [2158, 2241, "Lúc ấy, nhiều người Pháp ở Mexico cũng kêu mất mát,"], [2254, 2304, "còn Mexico thì đang nợ tiền Pháp."], [2324, 2368, "Chính phủ Pháp gom tất cả lại,"], [2375, 2449, "thêm luôn ông thợ bánh vào, rồi ra một cái giá."], [2458, 2492, "Sáu trăm nghìn peso."], [2499, 2514, "Trả ngay!"], [2528, 2557, "Mexico lắc đầu."], [2570, 2641, "Một con số trên trời, ai mà trả cho nổi."], [2652, 2708, "Và rồi, tàu chiến Pháp kéo tới!"], [2720, 2792, "Họ bao vây các cảng, không cho hàng hóa ra vào."], [2801, 2834, "Việc buôn bán đứng im."], [2845, 2897, "Cuối năm 1838,"], [2905, 2990, "đại bác Pháp bắn vào pháo đài che chở cảng Veracruz."], [3003, 3026, "Pháo đài thất thủ."], [3039, 3080, "Mexico tuyên chiến với Pháp."], [3092, 3134, "Bạn thử tưởng tượng một người lính"], [3135, 3171, "được gọi nhập ngũ lúc ấy."], [3181, 3238, "Mẹ hỏi: con đi đánh nhau vì cái gì?"], [3250, 3308, "Con trả lời: dạ, vì bánh ạ."], [3320, 3367, "Cuộc chiến kéo dài vài tháng."], [3378, 3430, "Cảng bị đóng, hai bên đều mệt,"], [3439, 3475, "mà chẳng ai chịu xuống nước."], [3497, 3543, "Nước Anh buôn bán với Mexico,"], [3548, 3603, "thấy hàng của mình kẹt lại thì sốt ruột."], [3618, 3666, "Người Anh bèn đứng ra làm trung gian,"], [3676, 3714, "khuyên mỗi bên nhịn một câu."], [3724, 3816, "Tháng ba năm 1839, hòa bình được ký."], [3825, 3927, "Kết quả: Mexico đồng ý trả đúng sáu trăm nghìn peso."], [3939, 3982, "Tàu chiến Pháp nhổ neo về nước,"], [3988, 4027, "mang theo lời hứa trả tiền."], [4037, 4089, "Vậy là sau bao nhiêu đại bác,"], [4098, 4160, "món nợ vẫn y nguyên con số ban đầu."], [4168, 4238, "Lịch sử đặt cho nó một cái tên nghe thơm phức:"], [4258, 4288, "Chiến tranh Bánh ngọt."], [4304, 4334, "Còn bài học là gì?"], [4347, 4392, "Ăn bánh thì nhớ trả tiền."], [4400, 4462, "Chuyện thứ ba, thủ phạm không phải người."], [4474, 4523, "Nó có bốn chân, một cái mũi hếch,"], [4534, 4570, "và rất mê khoai tây."]];
function subtitle(f) {
  const s = SUBS.find(([a, b]) => f >= a && f < b); if (!s) return;
  ctx.save();
  ctx.font = '900 66px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  // one line if it fits, otherwise the most balanced two-line split
  const words_ = s[2].split(' ');
  let lines = [s[2]];
  if (ctx.measureText(s[2]).width > 880) {
    let best = Infinity;
    for (let i = 1; i < words_.length; i++) {
      const two = [words_.slice(0, i).join(' '), words_.slice(i).join(' ')], wide = Math.max(...two.map(l => ctx.measureText(l).width));
      if (wide < best) { best = wide; lines = two; }
    }
  }
  const pop = .9 + .1 * back(prog(f, s[0], s[0] + 6));
  ctx.translate(W / 2, 1560); ctx.scale(pop, pop);
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * 88;
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
