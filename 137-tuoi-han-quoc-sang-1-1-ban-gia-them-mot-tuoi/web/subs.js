// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 51, "Sáng ngày 1 tháng 1, bạn già thêm 1 tuổi,"], [60, 96, "dù sinh nhật còn rất xa."], [113, 178, "Không phải ai cũng được như vậy, nhưng ở Hàn Quốc,"], [189, 224, "từng có thời cả nước làm thế."], [241, 283, "Theo cách tính tuổi truyền thống của họ,"], [297, 339, "em bé vừa sinh ra đã 1 tuổi."], [359, 400, "Rồi cứ đến ngày 1 tháng 1 hằng năm,"], [409, 443, "mọi người cộng thêm 1 tuổi,"], [451, 490, "bất kể sinh nhật vào tháng nào."], [508, 563, "Một em bé sinh ngày 31 tháng 12,"], [573, 605, "sáng hôm sau đã 2 tuổi."], [623, 682, "Đây là cách tính của Al Jazeera mô tả."], [702, 770, "Ngoài ra còn một cách thứ hai, kiểu pha trộn,"], [778, 813, "em bé sinh ra là 0 tuổi,"], [825, 853, "nhưng vẫn cộng thêm 1 tuổi"], [853, 880, "vào mỗi ngày 1 tháng 1."], [897, 963, "Ví dụ trong bài, một người phụ nữ sinh tháng 8"], [963, 1000, "năm 2003."], [1018, 1074, "Theo cách tính quốc tế, cô 19 tuổi."], [1091, 1141, "Theo cách pha trộn, cô 20."], [1158, 1206, "Theo cách truyền thống, cô 21."], [1225, 1266, "Cùng một người, 3 con số."], [1284, 1350, "Ngày 28 tháng 6 năm 2023,"], [1361, 1417, "một đạo luật đã được thông qua từ tháng"], [1417, 1472, "Mười hai năm trước chính thức có hiệu lực."], [1490, 1537, "Từ đó, giấy tờ hành chính và"], [1537, 1606, "dân sự dùng tuổi quốc tế, tính theo ngày sinh thật."], [1623, 1657, "Nhưng bài báo nhấn mạnh tác"], [1657, 1690, "động thực tế khá hạn chế."], [1709, 1744, "Hộ chiếu, tuổi chịu trách nhiệm hình"], [1744, 1775, "sự của người chưa thành niên,"], [1782, 1826, "lương hưu và dịch vụ y tế"], [1826, 1871, "vốn đã tính theo ngày sinh thật."], [1889, 1941, "Còn tuổi vào học, nghĩa vụ quân sự,"], [1949, 1991, "tuổi uống rượu và hút thuốc thì"], [1991, 2039, "khi đó vẫn giữ cách tính pha trộn."], [2059, 2113, "Một mục đích của thay đổi là để những"], [2113, 2168, "người cùng khóa học được xem là cùng tuổi,"], [2179, 2229, "nói chuyện với nhau không cần dùng kính ngữ."], [2249, 2302, "Vì ở Hàn Quốc, tuổi tác ảnh hưởng đến"], [2302, 2331, "cách xưng hô và thứ bậc."], [2351, 2416, "Nên đừng hiểu rằng Hàn Quốc đã bỏ hẳn tuổi Hàn."], [2435, 2477, "Đúng hơn là trong giấy tờ chính thức,"], [2489, 2531, "họ đã chuyển sang tuổi quốc tế,"], [2542, 2593, "còn đời sống thì mỗi người một thói quen."], [2611, 2643, "Còn bạn, nếu được chọn,"], [2655, 2706, "bạn muốn già thêm 1 tuổi vào ngày sinh nhật,"], [2714, 2734, "hay vào ngày mùng 1?"]];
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
