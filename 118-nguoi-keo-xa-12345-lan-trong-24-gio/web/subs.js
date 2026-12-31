// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 34, "Mục tiêu năm mới của bạn"], [34, 69, "là kéo xà được 10 cái."], [87, 154, "Có người kéo 12.345 cái."], [171, 206, "Và đó không phải số điện thoại."], [225, 333, "Theo trang Guinness World Records, bài tổng kết năm 2026,"], [343, 464, "một người Mexico đã kéo xà 12.345 lần trong 24 giờ."], [483, 542, "Kỷ lục được lập vào ngày 31 tháng Một."], [561, 600, "Mình thử tính cho dễ hình dung."], [620, 701, "12.345 lần chia cho 24 giờ."], [718, 793, "Nếu chia đều, đó là khoảng 514 lần mỗi giờ."], [810, 845, "Hay hơn 8 lần mỗi phút."], [863, 931, "Phép tính này là của mình, không phải của Guinness,"], [942, 996, "và chia đều chỉ là cách tính cho dễ nhìn."], [1014, 1068, "Nhưng nó cho bạn thấy: 8 lần mỗi phút,"], [1074, 1143, "phút này sang phút khác, suốt một ngày một đêm."], [1161, 1204, "Nghe thì tưởng là chuyện của sức mạnh."], [1223, 1262, "Nhưng bài viết nhấn mạnh một điều khác:"], [1269, 1325, "người này đã tập hơn năm năm cho ngày đó."], [1331, 1377, "Năm năm, tức là 60 tháng."], [1396, 1430, "Điều đáng học ở kỷ lục"], [1430, 1463, "này không phải là con số."], [1481, 1535, "Mà là câu người này nói khi được hỏi bí quyết."], [1553, 1632, "Theo trang Guinness, câu trả lời gồm ba thứ: kỷ luật,"], [1640, 1672, "niềm tin, và một đội."], [1691, 1742, "Còn một đội là phần mà nhiều người quên."], [1760, 1808, "Kỷ lục này nghe như chuyện của một người,"], [1818, 1877, "nhưng người ấy nhắc đến cả một đội đứng phía sau."], [1895, 1928, "Phần này là suy luận của mình,"], [1938, 1969, "vì bài chỉ nói là một đội."], [1987, 2029, "Vậy nếu bạn muốn kéo xà 10 cái,"], [2029, 2066, "hay học một thứ gì đó mới,"], [2075, 2156, "hay đi bộ mỗi sáng... Thì bạn không cần năm năm."], [2176, 2241, "Bạn chỉ cần bắt chước đúng thứ tự: kỷ luật nhỏ,"], [2241, 2284, "niềm tin nhỏ, và một người nhắc."], [2302, 2357, "Một người bạn nhắn tin hỏi hôm nay làm chưa,"], [2365, 2389, "cũng là một đội rồi."], [2408, 2460, "Và nếu bạn kéo được 3 cái trong tuần đầu,"], [2465, 2493, "đừng nói là mình kém."], [2512, 2544, "Hãy nói là mình đang ở"], [2544, 2577, "năm thứ nhất của năm năm."], [2595, 2650, "Bạn sẽ nhờ ai làm đội của bạn năm nay?"]];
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
