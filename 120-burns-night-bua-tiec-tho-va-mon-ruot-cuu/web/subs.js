// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 32, "Có một bữa tiệc mà người"], [32, 101, "ta đọc thơ cho món ăn nghe, rồi mới cắt nó."], [118, 175, "Đó là Burns Night, tổ chức ở Scotland vào"], [175, 205, "ngày 25 tháng Một."], [223, 260, "Theo bài viết của Đại học Stirling,"], [271, 327, "ngày này là ngày sinh của nhà thơ Robert Burns,"], [338, 395, "người sinh năm 1759 ở Ayr."], [414, 461, "Ông mất năm 1796,"], [473, 534, "và để lại hơn 550 bài thơ và bài hát."], [554, 614, "Giờ đến món chính của bữa tiệc: haggis."], [632, 692, "Món này làm từ tim, gan và phổi cừu,"], [697, 748, "băm nhỏ với hành, bột yến mạch, mỡ,"], [748, 776, "nước hầm và gia vị."], [793, 810, "Theo truyền thống,"], [819, 882, "hỗn hợp này được nhồi vào dạ dày của con vật."], [902, 979, "Haggis thường ăn kèm củ cải nghiền, gọi là neeps,"], [991, 1040, "và khoai tây nghiền, gọi là tatties."], [1057, 1092, "Còn bây giờ là phần hay nhất."], [1109, 1153, "Bữa tiệc thường mở đầu bằng việc"], [1153, 1197, "đọc bài thơ Address to a Haggis,"], [1205, 1251, "do chính Burns viết để khen món này."], [1270, 1329, "Món haggis được bưng ra trên một cái đĩa bạc,"], [1339, 1377, "có người thổi kèn túi dẫn vào."], [1396, 1435, "Một khách mời đứng lên đọc thơ."], [1454, 1513, "Đọc xong thì dùng con dao nghi lễ cắt món ăn."], [1532, 1588, "Đúng vậy, món ăn nghe thơ trước khi bị cắt."], [1607, 1648, "Nhưng vì sao lại có bữa tiệc này?"], [1667, 1715, "Câu chuyện không bắt đầu từ ngày sinh."], [1733, 1827, "Theo Stirling, bữa tiệc đầu tiên diễn ra năm 1801."], [1845, 1894, "Chín người bạn thân của nhà thơ họp lại"], [1894, 1949, "để tưởng nhớ nhân dịp năm năm ngày ông mất."], [1968, 2038, "Họ ngồi ở Burns Cottage, ngôi nhà ở Alloway."], [2054, 2128, "Bữa tối có haggis, có người đọc thơ của Burns,"], [2139, 2191, "và có một bài phát biểu để tôn vinh ông."], [2210, 2246, "Buổi tối thành công đến mức"], [2246, 2281, "họ quyết định tổ chức lại."], [2300, 2361, "Lần sau, họ chọn đúng ngày sinh của ông."], [2380, 2451, "Và từ đó thành truyền thống kéo dài hơn 200 năm."], [2470, 2512, "Nghĩa là Burns Night bắt đầu từ chín"], [2512, 2553, "người bạn không muốn quên một người bạn."], [2573, 2605, "Món ruột cừu chỉ là cái"], [2605, 2642, "cớ để họ ngồi lại với nhau."], [2661, 2699, "Nhưng ý tưởng thì dễ làm theo:"], [2707, 2767, "chọn một ngày nhớ một người, nấu một món,"], [2771, 2789, "đọc một bài thơ."], [2809, 2835, "Ngày 25 tháng Một,"], [2842, 2887, "bạn sẽ dành một bữa ăn để nhớ ai?"]];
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
