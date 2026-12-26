// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 58, "Bạn nghe tin được nghỉ Tết bảy ngày liên tục."], [76, 138, "Nhưng bạn có chắc mình sẽ nghỉ đủ bảy ngày không?"], [156, 207, "Câu trả lời phụ thuộc vào chỗ bạn làm việc."], [224, 282, "Ngày 9 tháng 10 năm 2026,"], [294, 379, "Bộ Nội vụ ra Thông báo số 11483."], [397, 500, "Thông báo nói về lịch nghỉ Tết Đinh Mùi, năm 2027."], [518, 575, "Trước hết là cán bộ, công chức, viên chức."], [593, 657, "Với nhóm này, kỳ nghỉ kéo dài bảy ngày liên tục."], [675, 760, "Từ thứ Năm, ngày 4 tháng 2, tức 28 tháng Chạp."], [778, 825, "Đến hết thứ Tư, ngày 10 tháng 2,"], [834, 859, "tức mùng 5 tháng Giêng."], [876, 897, "Nghe thì nhiều."], [905, 928, "Nhưng hãy đếm kỹ."], [946, 999, "Số ngày nghỉ Tết theo quy định là năm ngày."], [1019, 1082, "Gồm hai ngày trước Tết và ba ngày sau Tết."], [1101, 1142, "Vậy hai ngày còn lại từ đâu ra?"], [1158, 1202, "Năm nay, hai ngày nghỉ hằng tuần"], [1202, 1227, "trùng với ngày nghỉ Tết."], [1244, 1306, "Vì trùng, nên công chức được nghỉ bù hai ngày."], [1324, 1389, "Năm ngày Tết, cộng hai ngày nghỉ bù, là bảy ngày."], [1407, 1469, "Nói cách khác, chỉ năm ngày trong đó là ngày Tết."], [1487, 1522, "Hai ngày còn lại là nghỉ bù."], [1539, 1584, "Còn nếu bạn làm ở doanh nghiệp thì sao?"], [1604, 1626, "Thông báo ghi rõ:"], [1635, 1680, "với người lao động ngoài khu vực nhà nước,"], [1695, 1731, "người sử dụng lao động được"], [1731, 1766, "chọn một trong ba phương án."], [1785, 1837, "Phương án một: nghỉ một ngày cuối năm Bính Ngọ,"], [1848, 1886, "và bốn ngày đầu năm Đinh Mùi."], [1905, 1954, "Phương án hai: nghỉ hai ngày cuối năm,"], [1965, 1994, "và ba ngày đầu năm."], [2013, 2060, "Phương án ba: nghỉ ba ngày cuối năm,"], [2068, 2092, "và hai ngày đầu năm."], [2109, 2162, "Cả ba phương án đều có năm ngày nghỉ Tết."], [2179, 2212, "Phương án nào cũng phải bảo"], [2212, 2250, "đảm số ngày nghỉ theo quy định,"], [2261, 2320, "và phù hợp với điều kiện thực tế của doanh nghiệp."], [2339, 2395, "Còn bảy ngày liên tục như công chức thì sao?"], [2414, 2455, "Bộ Nội vụ chỉ khuyến khích doanh"], [2455, 2501, "nghiệp áp dụng lịch nghỉ như công chức,"], [2512, 2566, "và có thỏa thuận tốt hơn cho người lao động."], [2586, 2640, "Đó là lời khuyến khích, không phải điều ép buộc."], [2658, 2690, "Vậy khi nào bạn biết công"], [2690, 2723, "ty mình chọn phương án nào?"], [2741, 2802, "Thông báo yêu cầu người sử dụng lao động báo cho"], [2802, 2868, "người lao động ít nhất 30 ngày trước khi thực hiện."], [2885, 2922, "Tính theo ngày công ty bắt đầu nghỉ,"], [2929, 2984, "hạn đó rơi vào khoảng đầu tháng Một dương lịch."], [3002, 3043, "Nếu bạn chưa nghe thông báo nào,"], [3051, 3081, "hãy hỏi bộ phận nhân sự."], [3098, 3122, "Bạn không cần đoán,"], [3129, 3182, "vì hạn báo trước đã nằm ngay trong thông báo."], [3201, 3225, "Một lưu ý cuối."], [3237, 3296, "Nội dung này nói về thông báo của Bộ Nội vụ,"], [3304, 3355, "không phải tư vấn pháp lý cho từng trường hợp."], [3374, 3431, "Hợp đồng lao động hay nội quy của công"], [3431, 3488, "ty bạn có thể có thêm quy định riêng."], [3504, 3551, "Bảy ngày nghỉ liên tục nghe thật dài."], [3570, 3619, "Nhưng chỉ năm ngày trong đó là ngày Tết,"], [3630, 3664, "hai ngày còn lại là nghỉ"], [3664, 3698, "bù cho cuối tuần trùng Tết."]];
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
