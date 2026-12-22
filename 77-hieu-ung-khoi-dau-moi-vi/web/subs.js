// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 36, "Vì sao chẳng ai quyết tâm"], [36, 71, "đổi đời vào chiều thứ Năm?"], [89, 110, "Tí muốn tập thể dục,"], [120, 163, "và hôm nay mới là thứ Tư."], [182, 253, "Đôi giày để ngay cửa, trời đẹp, Tí cũng đang rảnh."], [272, 300, "Nhưng Tí bảo thôi,"], [305, 348, "để thứ Hai tuần sau tập cho đẹp."], [367, 425, "Na hỏi thứ Hai thì có gì hơn thứ Tư đâu?"], [444, 494, "Tí nghĩ mãi mà không trả lời được câu nào."], [512, 544, "Hóa ra các nhà nghiên cứu"], [544, 581, "cũng từng thắc mắc đúng chuyện này."], [600, 669, "Họ công bố kết quả vào năm 2014."], [687, 740, "Đầu tiên, họ xem người ta tra từ"], [740, 773, "ăn kiêng trên mạng lúc nào."], [790, 844, "Dữ liệu ở Mỹ kéo dài hơn 8 năm,"], [855, 874, "tính theo từng ngày."], [893, 984, "Đầu tuần, lượt tra cứu cao hơn mức nền khoảng 14%."], [1000, 1068, "Sau ngày lễ, con số ấy cao hơn chừng 10%."], [1087, 1164, "Còn đầu năm mới, nó vọt lên khoảng 82%."], [1183, 1252, "Nhưng tra cứu thì dễ, ngồi trên giường cũng tra được."], [1270, 1305, "Vậy nên họ xem tiếp sinh"], [1305, 1346, "viên có thật sự đi tập không."], [1365, 1395, "Họ dùng sổ ghi lượt vào"], [1395, 1429, "phòng tập của một trường đại học."], [1448, 1531, "Đầu tuần, khả năng đi tập tăng khoảng 33%."], [1549, 1630, "Đầu học kỳ, mức tăng lên tới khoảng 47%."], [1649, 1671, "Ngay sau sinh nhật,"], [1677, 1727, "người ta cũng chăm đi tập hơn một chút."], [1746, 1814, "Riêng sinh nhật 21 tuổi thì lại là chuyện khác."], [1832, 1895, "Ở Mỹ, đó là tuổi được phép mua rượu bia."], [1912, 1967, "Sau hôm ấy, nhiều bạn đi tập ít hẳn đi."], [1985, 2023, "Cuối cùng là một trang web cho"], [2023, 2062, "người ta ký cam kết mục tiêu."], [2081, 2162, "Đầu tuần, số cam kết mới tăng khoảng 63%."], [2180, 2259, "Đầu năm, con số ấy tăng tới khoảng 145%."], [2277, 2335, "Nhóm nghiên cứu gọi đây là hiệu ứng khởi đầu mới."], [2354, 2391, "Họ cho rằng ngày mốc giống"], [2391, 2428, "như một vạch kẻ trên lịch."], [2447, 2478, "Mọi lần lười nhác trước đó"], [2478, 2509, "được xếp sang bên kia vạch."], [2529, 2588, "Người ăn hết hộp bánh tuần trước là Tí cũ,"], [2596, 2615, "không phải Tí này."], [2633, 2667, "Ngày mốc còn khiến ta ngẩng"], [2667, 2700, "lên khỏi việc vặt hằng ngày."], [2717, 2775, "Ta bỗng nhìn xa hơn và nhớ ra mình muốn gì."], [2793, 2823, "Đây là cách họ giải thích,"], [2836, 2875, "chưa phải điều đã được chứng minh chắc."], [2893, 2922, "Nhưng càng xa ngày mốc,"], [2930, 2969, "cái hứng khởi ấy càng nhạt dần."], [2987, 3045, "Vậy có cần ngồi chờ đến tận đầu năm mới không?"], [3065, 3129, "Không cần đâu, vì một năm có rất nhiều vạch kẻ."], [3148, 3178, "Tuần nào cũng có thứ Hai,"], [3188, 3218, "tháng nào cũng có mùng một."], [3237, 3248, "Sinh nhật,"], [3248, 3300, "đầu kỳ học hay ngày đi làm lại cũng được."], [3318, 3378, "Na bảo, vậy thì thứ Hai này Tí tập đi nhé."], [3397, 3415, "Thứ Hai đến,"], [3423, 3474, "Tí xỏ giày và chạy một mạch rất hăng."], [3491, 3546, "Tí thấy mình đúng là một con người hoàn toàn mới."], [3565, 3610, "Đến thứ Ba, trời mưa lất phất,"], [3618, 3647, "cái chăn lại ấm quá."], [3667, 3701, "Ba nghiên cứu kia đo lúc"], [3701, 3735, "người ta bắt tay vào làm."], [3754, 3823, "Chúng không hề hứa rằng ai đó sẽ làm được lâu."], [3841, 3878, "Ngày mốc chỉ mở cửa cho bạn,"], [3882, 3904, "chứ không đi hộ bạn."], [3922, 3955, "Còn Tí thì đã hẹn thứ"], [3955, 3988, "Hai tuần sau bắt đầu lại."]];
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
