// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 112, "Ngày 7/1/1610, Galileo thấy ba ngôi sao cạnh sao Mộc."], [131, 182, "Vài đêm sau, ba ngôi sao ấy dọn nhà."], [201, 272, "Theo NASA, đêm đó ông nhìn qua một chiếc kính"], [272, 323, "phóng đại 20 lần do chính ông làm."], [341, 414, "Cạnh sao Mộc có ba điểm sáng nhỏ, xếp thành hàng."], [430, 483, "Ông nghĩ đó là những ngôi sao ở rất xa."], [507, 551, "Nghe hợp lý, vì sao thì đứng yên,"], [559, 580, "ai cũng biết thế."], [599, 651, "Nhưng ông có một thói quen tốt: nhìn lại."], [670, 709, "Vài đêm sau, ông nhìn lần nữa."], [727, 767, "Ba điểm sáng đã đổi vị trí,"], [773, 823, "so với nhau và so với sao Mộc."], [842, 884, "Ngôi sao mà biết đi đây đi đó"], [884, 932, "thì không còn là ngôi sao bình thường nữa."], [949, 984, "Thử tưởng tượng bạn thấy ba"], [984, 1019, "chấm sáng cạnh một ngọn đèn,"], [1031, 1067, "hôm sau chúng nằm khác chỗ."], [1082, 1128, "Phản xạ đầu tiên của hầu hết chúng"], [1128, 1175, "ta là nghĩ mắt mình có vấn đề."], [1193, 1218, "Ông thì chọn cách khác:"], [1230, 1285, "tin vào điều mình theo dõi được qua nhiều đêm."], [1304, 1354, "Ông bắt đầu nghi ngờ chính điều mình vừa tin."], [1373, 1408, "Nhìn một đêm thì dễ kết luận."], [1427, 1494, "Nhìn nhiều đêm thì kết luận khó hơn, nhưng đúng hơn."], [1512, 1576, "Bốn ngày sau, ông thấy thêm điểm sáng thứ tư."], [1594, 1615, "Giờ có bốn điểm,"], [1624, 1662, "và chúng cứ đổi chỗ quanh sao Mộc."], [1679, 1747, "Mỗi đêm nhìn một lần, mỗi lần hiểu thêm một chút."], [1765, 1810, "Đến ngày 15/1, ông kết luận."], [1828, 1858, "Đó không phải sao xa."], [1877, 1928, "Đó là bốn vật đang quay quanh sao Mộc."], [1945, 1992, "Điều đó cho thấy không phải mọi"], [1992, 2045, "thứ trên trời đều quay quanh Trái Đất."], [2063, 2084, "Một chiếc kính nhỏ,"], [2089, 2130, "mà mở ra cả một cách nhìn mới."], [2149, 2222, "Ông công bố phát hiện trong cuốn Sidereus Nuncius,"], [2232, 2259, "vào tháng 3 năm đó."], [2276, 2342, "Ông còn định đặt tên cho chúng là sao Medici."], [2362, 2415, "Nhìn lại câu chuyện, điều làm nên phát hiện"], [2415, 2444, "không chỉ là chiếc kính."], [2464, 2496, "Mà là việc ông không tin"], [2496, 2533, "ngay điều mắt mình thấy lần đầu."], [2552, 2589, "Thấy chưa đủ, phải thấy lại."], [2607, 2630, "Bạn đang nghĩ tới ai,"], [2636, 2691, "người hay chốt kết luận sau đúng một lần nhìn?"]];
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
