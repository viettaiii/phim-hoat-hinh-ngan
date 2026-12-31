// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 45, "Ở Pháp có một chiếc bánh mà"], [45, 97, "cắn trúng vật cứng lại là chuyện vui."], [114, 131, "Còn ở nhà bạn,"], [142, 196, "cắn trúng vật cứng thường là chuyện đi nha sĩ."], [215, 276, "Chiếc bánh đó tên là galette des rois,"], [287, 324, "nghĩa là bánh của các vị vua."], [341, 390, "Người Pháp ăn nó quanh ngày 6 tháng Một,"], [398, 424, "ngày lễ Hiển linh."], [442, 479, "Theo một trang ẩm thực Paris,"], [491, 526, "lễ này nhắc việc ba nhà"], [526, 566, "thông thái đến thăm chúa hài đồng,"], [577, 613, "và được Giáo hội đưa vào phương"], [613, 648, "Tây từ khoảng thế kỷ thứ tư."], [668, 714, "Nhưng chiếc bánh thì kể một chuyện khác."], [733, 792, "Bánh làm bằng bột ngàn lớp, nhân hạnh nhân."], [811, 894, "Bên trong có giấu một vật rất nhỏ, gọi là fève."], [911, 945, "Fève nghĩa gốc là hạt đậu."], [959, 1014, "Ngày nay nó thường là một tượng sứ bé xíu."], [1031, 1098, "Cắt bánh xong, ai cắn trúng vật đó thì thắng."], [1115, 1126, "Thắng gì?"], [1136, 1167, "Được đội vương miện giấy,"], [1176, 1234, "làm vua hoặc làm hoàng hậu trong ngày hôm ấy."], [1254, 1285, "Cách chia bánh cũng có luật."], [1302, 1385, "Theo Wikipedia, người nhỏ tuổi nhất chui xuống gầm bàn,"], [1394, 1439, "rồi gọi tên người nhận từng miếng bánh."], [1457, 1512, "Nghĩa là người chia không biết miếng nào có gì."], [1529, 1584, "Đứa nhỏ nhất bỗng có quyền lực nhất bàn."], [1603, 1632, "Vì sao lại là hạt đậu?"], [1649, 1700, "Có người cho rằng tục này bắt"], [1700, 1758, "nguồn từ lễ Saturnalia của người La Mã."], [1776, 1840, "Trong lễ đó, chủ và nô lệ đổi vai cho nhau,"], [1852, 1903, "và người ta dùng một chiếc bánh giấu hạt"], [1903, 1960, "đậu để chọn ra một \"hoàng tử của lễ hội\"."], [1978, 2061, "Nhưng Wikipedia ghi rõ đây chỉ là điều nhiều người tin,"], [2072, 2096, "và còn bị nghi ngờ."], [2115, 2172, "Nên mình chỉ dám nói: có thể là vậy."], [2189, 2247, "Chuyện thời Trung cổ thì chắc hơn một chút."], [2265, 2329, "Theo Wikipedia, người được chọn làm vua phải"], [2329, 2365, "đãi cả bàn một vòng đồ uống."], [2385, 2410, "Và để tránh gian lận,"], [2420, 2484, "hạt đậu ăn được đã được đổi thành hạt sứ."], [2502, 2535, "Cắn trúng thì được làm vua."], [2545, 2588, "Cắn mạnh quá thì được làm bệnh nhân."], [2606, 2663, "Còn ở miền nam nước Pháp, người ta làm kiểu khác:"], [2676, 2742, "bánh mì ngọt hình vương miện, phủ trái cây ép đường."], [2761, 2791, "Cái hay nằm ở chỗ này."], [2810, 2860, "Người cắn trúng được tôn lên làm vua."], [2878, 2899, "Nhưng ngày xưa,"], [2908, 2953, "vua phải trả tiền đồ uống cho cả bàn."], [2972, 3029, "Vậy cắn trúng hạt đậu là may hay xui?"], [3047, 3097, "Nếu bạn là đứa nhỏ ngồi dưới gầm bàn,"], [3107, 3153, "bạn sẽ gọi miếng nào cho chính mình?"]];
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
