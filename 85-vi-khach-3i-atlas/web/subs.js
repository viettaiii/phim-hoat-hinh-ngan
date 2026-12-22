// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 68, "Năm ngoái, có một vị khách ghé qua hệ Mặt Trời."], [86, 157, "Không báo trước, và nó chỉ ghé qua rồi đi tiếp."], [174, 248, "Tên nó là 3I, gạch chéo, ATLAS."], [267, 334, "Chữ I là liên sao, nghĩa là nó đến từ ngoài"], [334, 363, "hệ Mặt Trời của chúng ta."], [381, 423, "Số ba vì nó là vật thể"], [423, 466, "liên sao thứ ba được xác nhận."], [485, 557, "Từ tháng 7 đến tháng 11 năm 2025,"], [569, 616, "bạn có thể thấy nó từ Trái Đất."], [635, 683, "Và mạng xã hội rộ lên một câu hỏi:"], [689, 764, "đây là sao chổi, hay là phi thuyền của ai đó?"], [782, 853, "Tháng 12 năm nay, một nhóm nhà khoa học ở Tây"], [853, 888, "Ban Nha công bố câu trả lời."], [908, 953, "Họ làm một việc khá giống thám tử."], [972, 1013, "Họ lấy ánh sáng mà nó phản xạ,"], [1024, 1072, "rồi đem so với các thiên thạch nguyên"], [1072, 1125, "thủy trong bộ sưu tập Nam Cực của NASA."], [1142, 1179, "Những thiên thạch này là đá từ"], [1179, 1222, "tiểu hành tinh chưa từng bị nung chảy,"], [1234, 1270, "nên giữ nguyên vật chất thuở"], [1270, 1306, "sơ khai của hệ Mặt Trời."], [1322, 1341, "Kết quả đầu tiên:"], [1350, 1407, "hành vi của nó đúng là của một sao chổi."], [1424, 1479, "Khí và bụi bay ra là do băng bên trong."], [1497, 1574, "Trong đó, khí cacbonic nhiều gấp khoảng 7 lần hơi nước."], [1592, 1624, "Những tia khí và hạt bụi"], [1624, 1661, "phun ra từ các vùng hoạt động,"], [1671, 1703, "cho thấy nó khá mong manh."], [1720, 1763, "Kết quả thứ hai nghe bất ngờ hơn."], [1781, 1815, "Dù hình thành ở một nơi"], [1815, 1850, "rất xa trong dải Ngân Hà,"], [1863, 1918, "ánh sáng nó phản xạ lại giống những vật"], [1918, 1973, "thể trong chính hệ Mặt Trời của chúng ta."], [1991, 2050, "Như các thiên thể quay ngoài quỹ đạo sao Hải Vương,"], [2059, 2109, "hay một số thiên thạch giàu cacbon,"], [2120, 2157, "nước và hợp chất hữu cơ."], [2177, 2204, "Nhóm nghiên cứu kết luận:"], [2212, 2261, "bản chất của nó rõ ràng là sao chổi,"], [2271, 2307, "và điều này bác bỏ giả"], [2307, 2342, "thuyết nó là vật nhân tạo."], [2360, 2418, "Vậy nó bao nhiêu tuổi, và lớn cỡ nào?"], [2435, 2481, "Các phân tích trước đó ước tính tuổi"], [2481, 2533, "của nó từ 3 đến 11 tỷ năm."], [2552, 2619, "Đường kính, từ 300 m đến 5,6 km."], [2639, 2699, "Mức lớn nhất gấp gần 20 lần mức nhỏ nhất,"], [2715, 2760, "nên bạn hãy xem đó là khoảng đoán,"], [2769, 2802, "không phải số đo chính xác."], [2819, 2877, "Nó còn xoay một vòng khoảng 16 giờ,"], [2886, 2936, "và bề mặt đã bị tia vũ trụ biến"], [2936, 2986, "đổi sau hành trình dài giữa các vì sao."], [3003, 3062, "Mình cũng nói thật: đây là một nhóm nghiên cứu,"], [3069, 3111, "và mình mới đọc thông cáo của họ."], [3129, 3156, "Nhưng bức tranh khá rõ."], [3175, 3240, "Một vị khách đến từ nơi chúng ta chưa từng biết."], [3258, 3281, "Mà khi soi kỹ,"], [3289, 3342, "trông nó không xa lạ như người ta tưởng."], [3360, 3424, "Bạn nhìn lên trời cuối năm nay, và nhớ ra:"], [3430, 3470, "có những thứ đi ngang qua đời bạn,"], [3478, 3528, "mang theo một câu chuyện dài mấy tỷ năm."]];
const KARAOKE = true; // video.json "karaoke": true colours the word being read
function subtitle(f) {
  const s = SUBS.find(([a, b]) => f >= a && f < b); if (!s) return;
  ctx.save();
  const LAND = W > H, MAXW = LAND ? 1560 : 880;
  ctx.font = `900 ${LAND ? 62 : 66}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  // one line if it fits, otherwise the most balanced two-line split
  const words_ = s[2].split(' ');
  let lines = [s[2]];
  if (ctx.measureText(s[2]).width > MAXW) {
    let best = Infinity;
    for (let i = 1; i < words_.length; i++) {
      const two = [words_.slice(0, i).join(' '), words_.slice(i).join(' ')], wide = Math.max(...two.map(l => ctx.measureText(l).width));
      if (wide < best) { best = wide; lines = two; }
    }
  }
  const pop = .9 + .1 * back(prog(f, s[0], s[0] + 6));
  ctx.translate(W / 2, LAND ? H - 150 : 1560); ctx.scale(pop, pop);
  // estimated from letter counts inside the phrase, not from the audio itself
  const lens = words_.map(w => w.length + 1), sum = lens.reduce((a, b) => a + b, 0);
  let now = 0, acc = 0; const at_ = (f - s[0]) / Math.max(1, s[1] - s[0]) * sum;
  while (now < words_.length - 1 && acc + lens[now] <= at_) acc += lens[now++];
  let n = 0;
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff';
    if (!KARAOKE) { ctx.fillText(l, 0, y); return; }
    let x = -ctx.measureText(l).width / 2; ctx.textAlign = 'left';
    for (const w of l.split(' ')) { ctx.fillStyle = n++ === now ? '#ffe45e' : '#ffffff'; ctx.fillText(w, x, y); x += ctx.measureText(w + ' ').width; }
    ctx.textAlign = 'center';
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
