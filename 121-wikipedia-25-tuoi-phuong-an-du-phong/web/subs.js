// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 40, "Có một dự án phụ lớn đến"], [40, 79, "mức dự án chính phải nhường chỗ."], [97, 173, "Đó là Wikipedia, năm nay tròn 25 tuổi."], [191, 241, "Theo chính trang Wikipedia tiếng Anh,"], [253, 327, "nó ra mắt ngày 15 tháng Một năm 2001."], [345, 394, "Nhưng nó không phải kế hoạch đầu tiên."], [411, 446, "Trước đó có Nupedia,"], [459, 508, "thành lập ngày 9 tháng Ba năm 2000."], [526, 589, "Nupedia là một bách khoa toàn thư trên mạng,"], [599, 647, "nơi bài do các chuyên gia viết và duyệt."], [666, 700, "Nhưng muốn viết và duyệt như"], [700, 734, "vậy thì cần nhiều thời gian."], [753, 818, "Nên ngày 10 tháng Một năm 2001,"], [826, 877, "có người đề xuất lập một trang wiki."], [895, 955, "Năm ngày sau, Wikipedia ra đời,"], [963, 1012, "như một dự án phụ của Nupedia."], [1031, 1108, "Nói cho đúng: Wikipedia là phương án dự phòng."], [1128, 1200, "Giống như cái lốp nằm trong cốp, chờ lúc xe cần."], [1217, 1270, "Nhưng lần này, lốp dự phòng lại chạy"], [1270, 1306, "xa hơn cả chiếc xe chính."], [1324, 1349, "Bây giờ nó thế nào?"], [1367, 1460, "Theo chính trang này, đến tháng 11 năm 2026,"], [1468, 1520, "Wikipedia có hơn 300 ngôn ngữ."], [1536, 1574, "Hơn 69 triệu bài viết."], [1594, 1626, "Và hơn 2 tỉ lượt truy"], [1626, 1659, "cập từ thiết bị mỗi tháng."], [1678, 1725, "Đây là số liệu do trang tự công bố,"], [1734, 1775, "nên bạn hiểu là số của chính họ."], [1794, 1842, "Riêng bản tiếng Anh vượt 2 triệu bài ngày"], [1842, 1896, "9 tháng Chín năm 2007."], [1915, 1964, "Giờ nhìn lại, có một điều thú vị."], [1983, 2042, "Nupedia là phương án an toàn: ít người viết,"], [2046, 2062, "nhiều người duyệt."], [2080, 2149, "Wikipedia là phương án mạo hiểm: nhiều người viết,"], [2158, 2182, "ai cũng sửa được."], [2201, 2252, "Mình chỉ nói về điều mà ai cũng nhìn thấy:"], [2260, 2313, "cái bắt đầu như phương án dự phòng đã"], [2313, 2366, "trở thành thứ chúng ta mở ra mỗi ngày."], [2384, 2435, "Có thể bạn cũng có một phương án dự phòng,"], [2443, 2482, "như một công việc tay trái"], [2482, 2527, "hay một kênh nhỏ làm cho vui."], [2547, 2570, "Nhưng có những cái,"], [2570, 2616, "khi được làm đều đặn bởi nhiều người,"], [2625, 2656, "sẽ lớn hơn phương án chính."], [2674, 2718, "Nên lần tới nhìn thấy cái gì đó"], [2718, 2768, "nhỏ nhỏ trong danh sách dự phòng của mình,"], [2779, 2797, "đừng vội gạch."], [2817, 2851, "Phương án dự phòng nào của"], [2851, 2890, "bạn có thể thành phương án chính?"]];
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
