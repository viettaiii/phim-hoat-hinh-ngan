// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 28, "Có một câu nổi tiếng,"], [32, 86, "mà ban đầu hình như nói về chuyện cưới xin."], [105, 154, "Câu đó là: xúc xắc đã gieo."], [173, 206, "Bạn nghe nó ở đâu đó rồi,"], [214, 257, "thường là lúc ai đó quyết định liều."], [273, 323, "Người ta hay gắn câu này với Caesar,"], [333, 402, "vào khoảng ngày 10/1 năm 49 trước Công nguyên."], [419, 472, "Lúc đó ông đứng bên sông Rubicon."], [490, 529, "Con sông này là ranh giới của"], [529, 574, "một tỉnh ở phía bên này dãy Alps."], [594, 633, "Vượt sông trái lệnh Viện Nguyên lão"], [633, 677, "nghĩa là mở màn một cuộc nội chiến."], [696, 718, "Chỉ là một con sông,"], [726, 776, "mà bước qua là hết đường quay đầu."], [794, 860, "Theo nhà văn La Mã Suetonius, câu ông nói là:"], [874, 913, "iacta alea est."], [930, 974, "Bài trên Latinitium kể rằng ông"], [974, 1026, "nói câu này trước khi vượt sông."], [1043, 1086, "Chữ alea nghĩa là xúc xắc,"], [1093, 1126, "cũng là trò chơi xúc xắc."], [1143, 1193, "Nghe như lời của người chơi bài đặt hết vốn,"], [1204, 1257, "rồi tự trấn an mình rằng đã lỡ rồi."], [1277, 1319, "Nhưng có một chi tiết ít ai kể."], [1336, 1402, "Nhà văn Plutarch ghi lại câu này bằng tiếng Hy Lạp,"], [1412, 1462, "nghĩa là: hãy để xúc xắc được gieo."], [1482, 1518, "Và câu đó có thể trích"], [1518, 1555, "từ một vở kịch của Menander."], [1573, 1625, "Trong vở kịch, câu ấy nói về một cuộc"], [1625, 1687, "hôn nhân đã thỏa thuận xong, mà chưa làm lễ."], [1704, 1763, "Tức là câu đánh cược nổi tiếng nhất lịch sử,"], [1772, 1816, "có thể xuất phát từ một đám cưới."], [1835, 1867, "Vậy là cả thế giới dùng"], [1867, 1905, "câu này để nói chuyện liều lĩnh,"], [1919, 1966, "còn nó từng chỉ là chuyện cưới xin."], [1985, 2006, "Còn một điều nữa."], [2024, 2094, "Chính Caesar không nhắc câu này trong sách của ông."], [2112, 2147, "Nó được ghi lại về sau,"], [2155, 2193, "nên không ai chắc ông đã nói thật."], [2213, 2257, "Nghĩa là câu nói chắc nhất lịch sử,"], [2268, 2299, "lại là câu không ai chắc."], [2317, 2364, "Vậy lần sau nghe ai nói câu này,"], [2376, 2409, "bạn có thể hỏi một câu."], [2425, 2474, "Đó là đánh cược, hay là đám cưới?"], [2492, 2551, "Bạn đang nghĩ tới ai, người hay nói đã chọn rồi,"], [2551, 2568, "không quay đầu?"]];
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
