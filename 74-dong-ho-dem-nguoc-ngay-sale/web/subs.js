// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 37, "Có những chiếc đồng hồ đếm"], [37, 80, "ngược chẳng hề biết đến số không."], [98, 118, "Tối giảm giá,"], [124, 169, "Tí đang lướt xem một chiếc ghế ngồi học."], [187, 227, "Bỗng góc màn hình hiện dòng chữ,"], [231, 261, "ưu đãi chỉ còn 7 phút."], [278, 300, "Tim Tí đập nhanh,"], [310, 362, "ngón tay tự nhiên lao về phía nút mua."], [382, 406, "Mới một phút trước,"], [414, 466, "Tí còn chưa biết mình có cần ghế không."], [484, 540, "Vậy chiếc đồng hồ ấy đã làm gì trong đầu Tí?"], [557, 600, "Giới nghiên cứu có tên cho chuyện này,"], [608, 640, "đó là hiệu ứng gấp gáp."], [657, 675, "Qua 5 thí nghiệm,"], [687, 745, "người ta hay chọn việc trông như sắp hết hạn."], [764, 804, "Họ chọn nó ngay cả khi việc"], [804, 844, "kia mang lại phần thưởng lớn hơn."], [862, 892, "Cứ như cái gì gấp thì"], [892, 922, "tự nhiên trở nên hấp dẫn."], [940, 974, "Đó là thí nghiệm về công việc,"], [982, 1010, "chưa phải về mua hàng."], [1028, 1066, "Nên một nhóm ở Hà Lan đã"], [1066, 1109, "dựng hẳn một cửa hàng giả để thử."], [1126, 1210, "245 người được mời chọn giữa ghế đen và ghế xám."], [1229, 1275, "Nhóm thứ nhất chẳng thấy khuyến mãi gì,"], [1284, 1313, "đa số chọn ghế đen."], [1330, 1406, "Chỉ khoảng 17% trong số họ lấy ghế xám."], [1426, 1477, "Nhóm thứ hai thấy ghế xám được giảm giá."], [1496, 1571, "Lập tức 56% chuyển sang chọn ghế xám."], [1588, 1626, "Nhóm thứ ba cũng được giảm giá,"], [1636, 1675, "kèm đồng hồ đếm ngược 7 phút."], [1692, 1715, "Bạn đoán thử xem,"], [1724, 1767, "ghế xám sẽ bán chạy đến mức nào?"], [1785, 1866, "Chỉ khoảng 46% chọn nó, không hề cao hơn."], [1885, 1925, "Chênh lệch giữa hai nhóm chưa đủ"], [1925, 1971, "lớn để kết luận đồng hồ gây hại."], [1990, 2034, "Nhưng cũng không có bằng chứng nào"], [2034, 2084, "cho thấy nó thuyết phục hơn giảm giá."], [2103, 2144, "Thứ tăng lên rõ so với nhóm"], [2144, 2190, "không khuyến mãi là nỗi sợ bỏ lỡ."], [2208, 2242, "Nhiều người tham gia còn nói"], [2242, 2301, "đồng hồ khiến họ thấy bị ép, căng thẳng."], [2319, 2359, "Có người thậm chí bỏ qua món"], [2359, 2405, "đó vì nghi mình đang bị dắt mũi."], [2423, 2461, "Điều đáng nói là chiếc đồng hồ"], [2461, 2500, "trong thí nghiệm ấy là đồ giả."], [2520, 2553, "Cứ tải lại trang là nó"], [2553, 2591, "quay về đúng 7 phút ban đầu."], [2609, 2680, "Ngoài đời, chuyện này cũng không phải hiếm như bạn tưởng."], [2696, 2765, "Một nhóm khác đã quét khoảng 11.000 trang bán hàng."], [2785, 2858, "Họ đếm được 393 chiếc đồng hồ đếm ngược."], [2875, 2968, "Trong đó 157 chiếc bị xác định là lừa người xem."], [2988, 3019, "Có cái hết giờ lại đếm lại,"], [3028, 3054, "ưu đãi vẫn y nguyên."], [3072, 3106, "Có cái về số không rồi"], [3106, 3145, "mà giá giảm vẫn còn nguyên đó."], [3164, 3252, "Đến năm 2023, Hà Lan cũng ra tay."], [3270, 3313, "Cơ quan bảo vệ người tiêu dùng"], [3313, 3363, "bắt được 41 vụ vi phạm."], [3383, 3398, "Họ nói rõ,"], [3406, 3464, "đã đếm ngược thì hết giờ ưu đãi phải hết thật."], [3482, 3517, "Dĩ nhiên cũng có đợt giảm"], [3517, 3558, "giá kết thúc đúng như thông báo."], [3576, 3614, "Vấn đề là nhìn đồng hồ thì"], [3614, 3651, "bạn khó biết nó thật hay giả."], [3670, 3704, "Vậy nên trước khi bấm mua,"], [3712, 3748, "hãy thử che chiếc đồng hồ lại."], [3768, 3796, "Tự hỏi nếu không ai giục,"], [3805, 3844, "mình có còn muốn món này không."], [3861, 3933, "Nếu có, hãy so giá thêm vài nơi rồi mới quyết."], [3950, 3966, "Còn nếu không,"], [3974, 4027, "cứ để đồng hồ chạy một mình cho nó vui."], [4046, 4068, "Tí làm đúng như vậy,"], [4078, 4120, "khoanh tay ngồi chờ hết 7 phút."], [4139, 4184, "Đồng hồ về số không, chớp một cái,"], [4193, 4224, "rồi đếm lại từ 7 phút."]];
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
