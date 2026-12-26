// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 48, "Bạn vào khu Hoàn Kiếm bằng xe gì?"], [66, 126, "Từ 1/1, có loại xe không được vào."], [144, 175, "Theo báo Nhân Dân và Sở"], [175, 212, "Nông nghiệp và Môi trường Hà Nội,"], [226, 347, "thành phố mở rộng vùng phát thải thấp từ ngày 1/1/2027."], [365, 450, "Quyết định 3273 của Ủy ban nhân dân thành phố,"], [459, 555, "ngày 29/6/2026, phê duyệt đề án."], [573, 615, "Quyết định này dựa trên Nghị quyết ba"], [615, 662, "mươi bốn của Hội đồng nhân dân thành phố,"], [673, 711, "ngày 15/6 cùng năm."], [730, 759, "Đề án chia làm giai đoạn."], [778, 871, "Giai đoạn 1 bắt đầu từ ngày 1/7/2026."], [890, 936, "Lúc đó áp dụng ở khu vực 1"], [936, 982, "và khu vực 2 của phường Hoàn Kiếm."], [1001, 1081, "Giai đoạn 2 chạy từ ngày 1/1/2027,"], [1099, 1152, "đến hết ngày 31/12 cùng năm."], [1170, 1229, "Phạm vi rộng hơn: khu vực 1, hai và ba,"], [1236, 1281, "thuộc hai phường Hoàn Kiếm và Cửa Nam."], [1297, 1360, "Giờ đến câu bạn quan tâm: ai bị ảnh hưởng?"], [1375, 1419, "Theo hai nguồn này, có hai nhóm."], [1436, 1493, "Nhóm 1: xe máy chạy xăng dùng để"], [1493, 1533, "kinh doanh vận tải qua ứng dụng."], [1551, 1582, "Loại này không được vào vùng."], [1599, 1653, "Nhóm 2: ô tô chạy nhiên liệu hóa thạch."], [1673, 1733, "Loại này phải đạt từ mức khí thải 4 trở lên."], [1753, 1809, "Nghe rối, nhưng tóm lại là ô tô càng cũ,"], [1816, 1835, "càng khó vào."], [1855, 1893, "Còn xe máy cá nhân thì sao?"], [1909, 2018, "Theo Sở Nông nghiệp và Môi trường Hà Nội, năm 2027"], [2018, 2076, "chưa cấm xe máy cá nhân theo loại xe,"], [2084, 2128, "chỉ khuyến khích hạn chế xe máy cũ."], [2147, 2168, "Nhưng ở khu vực 1,"], [2173, 2243, "từ 19 giờ đến 24 giờ các tối thứ Sáu,"], [2243, 2313, "thứ Bảy và Chủ nhật, cấm toàn bộ phương tiện,"], [2317, 2338, "kể cả xe máy."], [2356, 2428, "Mình không nêu mức phạt, vì chưa mở văn bản gốc."], [2446, 2498, "Điều chắc chắn là đề án chưa dừng ở đây."], [2517, 2572, "Năm 2028 và 2029,"], [2585, 2645, "vùng này sẽ mở rộng ra toàn Vành đai 1."], [2663, 2717, "Vậy nên cách an toàn nhất là xem bản"], [2717, 2771, "đồ chính thức của thành phố trước khi đi."], [2788, 2855, "Phố thì đẹp, nhưng lạc vào vùng cấm thì không vui."], [2873, 2901, "Bạn đang nghĩ tới ai,"], [2912, 2947, "người hay chạy xe vào khu này?"]];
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
