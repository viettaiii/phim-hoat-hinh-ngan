// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 19, "Bạn bán hàng,"], [27, 85, "và doanh thu cả năm của bạn dưới 10 tỷ đồng."], [105, 186, "Từ năm 2027, chuyện nộp thuế của bạn có"], [186, 218, "thể có thêm một lựa chọn."], [237, 264, "Nghe giống một tin vui."], [277, 309, "Nhưng con số 10 tỷ ấy"], [309, 340, "không phải mức được miễn thuế."], [358, 389, "Nó là một ranh giới khác,"], [394, 429, "và rất dễ bị hiểu nhầm."], [449, 518, "Ngày 20 tháng 11 năm 2026,"], [528, 580, "Quốc hội thông qua Luật số 33."], [598, 633, "Đây là luật sửa đổi các"], [633, 673, "luật về thuế thu nhập doanh nghiệp,"], [684, 717, "thuế thu nhập cá nhân và"], [717, 756, "thuế sử dụng đất phi nông nghiệp."], [774, 860, "Luật có hiệu lực từ ngày 1 tháng 1 năm 2027."], [877, 916, "Riêng phần về ngưỡng doanh thu,"], [925, 1000, "nó áp dụng từ kỳ tính thuế năm 2027."], [1018, 1042, "Vậy ngưỡng đó là gì?"], [1061, 1107, "Trước đây, ngưỡng này là 3 tỷ đồng."], [1126, 1168, "Luật nâng nó lên 10 tỷ đồng."], [1186, 1242, "Với doanh nghiệp, ai có tổng doanh thu cả"], [1242, 1277, "năm không quá 10 tỷ đồng,"], [1289, 1333, "được lựa chọn phương pháp tính thuế."], [1351, 1388, "Với cá nhân kinh doanh cũng vậy."], [1407, 1470, "Luật ghi: doanh thu năm trên mức không phải nộp thuế,"], [1470, 1535, "đến 10 tỷ đồng, được lựa chọn nộp thuế."], [1555, 1585, "Lựa chọn giữa hai cách."], [1605, 1662, "Cách thứ nhất là tính theo thu nhập tính thuế."], [1680, 1749, "Nói đơn giản, đó là phần còn lại sau khi"], [1749, 1790, "trừ các khoản chi phí hợp lệ,"], [1801, 1830, "rồi nhân với thuế suất."], [1846, 1900, "Cách thứ hai là lấy doanh thu tính thuế,"], [1910, 1947, "nhân với một tỷ lệ thuế suất."], [1965, 2024, "Cách này không cần bạn chứng minh từng khoản chi phí."], [2043, 2059, "Bạn thấy chưa."], [2069, 2119, "Mười tỷ không nói bạn đóng bao nhiêu thuế."], [2138, 2198, "Nó chỉ nói bạn được quyền chọn cách tính."], [2215, 2249, "Vậy cách nào có lợi hơn?"], [2267, 2295, "Câu trả lời trung thực là:"], [2305, 2344, "chưa thể nói chung cho mọi người."], [2360, 2434, "Nếu chi phí của bạn lớn, cách tính theo thu nhập"], [2434, 2468, "có thể phản ánh đúng hơn."], [2487, 2536, "Nếu bạn khó ghi chép từng khoản chi,"], [2546, 2594, "cách tính theo doanh thu đơn giản hơn."], [2613, 2638, "Nhưng muốn so sánh,"], [2647, 2709, "bạn cần biết chi phí thật và tỷ lệ cụ thể."], [2729, 2769, "Và có một điều quan trọng nữa."], [2787, 2853, "Luật giao Chính phủ quyết định điều chỉnh mức doanh thu"], [2853, 2918, "và thời gian áp dụng ổn định phương pháp tính thuế."], [2936, 2963, "Nghĩa là mức 10 tỷ,"], [2975, 3026, "hay thời gian phải giữ nguyên một cách tính,"], [3035, 3080, "có thể được Chính phủ điều chỉnh sau này."], [3098, 3155, "Hiện nay, Bộ Tài chính đang hoàn thiện"], [3155, 3190, "nghị định hướng dẫn chi tiết."], [3208, 3270, "Cho nên có những chi tiết bạn chưa thể biết chắc."], [3287, 3335, "Ví dụ, nếu bạn đổi cách tính,"], [3335, 3377, "bạn phải giữ nó trong bao lâu."], [3395, 3449, "Mục đích mà cơ quan soạn thảo nêu ra"], [3449, 3509, "là giảm chi phí tuân thủ cho doanh nghiệp nhỏ."], [3527, 3567, "Và đồng bộ ngưỡng của cá nhân"], [3567, 3606, "kinh doanh với ngưỡng của doanh nghiệp."], [3624, 3658, "Vậy bạn nên làm gì bây giờ?"], [3677, 3725, "Chưa cần vội đổi bất cứ điều gì."], [3744, 3785, "Hãy xem lại doanh thu của năm nay,"], [3794, 3839, "và ghi chép chi phí cho rõ ràng."], [3857, 3897, "Rồi chờ nghị định hướng dẫn,"], [3906, 3952, "hoặc hỏi cơ quan thuế quản lý bạn."], [3971, 3994, "Một lưu ý cuối."], [4004, 4048, "Video này nói về nội dung của luật,"], [4061, 4106, "không phải tư vấn thuế cho từng trường hợp."], [4125, 4167, "Mức thuế cụ thể của bạn còn phụ"], [4167, 4214, "thuộc vào ngành nghề và quy định hướng dẫn."], [4231, 4274, "Mười tỷ không phải mức miễn thuế."], [4293, 4322, "Nó chỉ là ranh giới,"], [4327, 4373, "từ đó bạn được quyền chọn cách tính."]];
const KARAOKE = false; // video.json "karaoke": true colours the word being read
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
