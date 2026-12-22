// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 34, "Sao hàng bên cạnh lúc nào"], [34, 68, "cũng nhanh hơn hàng của bạn?"], [87, 109, "Tí ra siêu thị,"], [118, 178, "trước mặt có ba quầy tính tiền dài như nhau."], [197, 225, "Tí ngắm nghía rất lâu,"], [232, 280, "rồi chọn hàng giữa với vẻ mặt tự tin."], [299, 322, "Mời bạn chơi cùng,"], [322, 379, "bạn sẽ đặt cược vào hàng nào trong ba hàng?"], [398, 435, "Nếu ba hàng giống hệt nhau,"], [447, 490, "không hàng nào được ưu tiên hơn cả."], [509, 545, "Cơ hội hàng bạn chọn về đích"], [545, 581, "đầu tiên chỉ là 1/3."], [599, 635, "Nghĩa là có đến 2/3"], [635, 671, "khả năng một hàng khác nhanh hơn."], [690, 742, "Vậy thua hàng bên cạnh không phải là xui,"], [748, 772, "mà là chuyện thường."], [790, 820, "Nhưng Tí không tính toán,"], [820, 879, "Tí chỉ thấy bà cụ phía trước đếm tiền lẻ."], [898, 967, "Trong khi đó, hàng bên trái cứ nhích lên vun vút."], [984, 1021, "Còn hàng bên phải đang chậm"], [1021, 1058, "thì Tí chẳng buồn nhìn tới."], [1076, 1106, "Đây là một cái bẫy quen"], [1106, 1137, "thuộc của đôi mắt chúng ta."], [1156, 1189, "Ta có nhiều hàng để so,"], [1194, 1235, "và dễ chỉ để ý hàng thắng mình."], [1253, 1315, "Trên đường kẹt xe, hai nhà nghiên cứu cũng"], [1315, 1348, "thấy một ảo giác tương tự."], [1367, 1403, "Máy tính của họ mô phỏng"], [1403, 1438, "hai làn xe nhanh ngang nhau."], [1457, 1491, "Vậy mà người lái thường bị"], [1491, 1525, "vượt lâu hơn là được vượt."], [1544, 1593, "Lý do là xe đi nhanh thì giãn ra,"], [1597, 1625, "đi chậm thì dồn lại."], [1643, 1668, "Lúc mình chạy nhanh,"], [1679, 1727, "mình vượt cả đám xe chỉ trong chớp mắt."], [1745, 1767, "Lúc mình đứng im,"], [1775, 1824, "từng chiếc một thong thả lướt qua trước mặt."], [1841, 1881, "Họ còn chiếu một đoạn phim đường"], [1881, 1921, "đông cho học viên lái xe xem."], [1939, 1976, "Làn bên thật ra hơi chậm hơn,"], [1985, 2029, "nhưng 70% bảo nhanh hơn."], [2048, 2070, "Quay lại siêu thị,"], [2082, 2125, "Tí bắt đầu đảo mắt như ra đa."], [2144, 2186, "Một nghiên cứu khác đã quan sát"], [2186, 2228, "những người xếp hàng ở siêu thị."], [2246, 2284, "Phần lớn những ai đổi hàng đều"], [2284, 2321, "đang đứng cuối khi quyết định đổi."], [2340, 2381, "Đứng chót làm người ta khó chịu,"], [2387, 2424, "dù phía trước chẳng đông hơn."], [2441, 2477, "Thử nghiệm trên hàng chờ ảo"], [2477, 2518, "còn cho thấy một chuyện trớ trêu."], [2537, 2592, "Người đổi hàng rốt cuộc thường chờ lâu hơn,"], [2601, 2624, "trung bình gần một phút."], [2643, 2677, "Đó là hàng chờ trên máy,"], [2689, 2741, "nên siêu thị thật có thể khác đôi chút."], [2760, 2795, "Nhưng nó nhắc ta đừng vội"], [2795, 2830, "tin vào cảm giác sốt ruột."], [2849, 2920, "Vậy lần sau đứng xếp hàng, bạn có thể làm gì?"], [2940, 2954, "Trước khi đổi,"], [2962, 3020, "hãy nhìn xem giỏ hàng phía trước đầy hay vơi."], [3038, 3085, "Hãy nhìn cả hàng đang chậm hơn mình,"], [3095, 3119, "đừng chỉ nhìn hàng nhanh."], [3136, 3173, "Nếu chẳng có gì khác rõ ràng,"], [3180, 3223, "đứng yên cũng là một lựa chọn."], [3242, 3281, "Còn nơi nào xếp chung một hàng,"], [3289, 3326, "bạn khỏi lo chọn nhầm quầy."], [3346, 3380, "Ai đến trước thì được gọi trước,"], [3385, 3433, "chẳng còn hàng bên cạnh để ghen tị."], [3451, 3483, "Na đứng cạnh giải thích cho"], [3483, 3516, "Tí nghe hết từng điều một."], [3533, 3601, "Tí gật đầu lia lịa, hứa sẽ kiên nhẫn đến cùng."], [3619, 3637, "Đúng lúc đó,"], [3643, 3689, "máy in hóa đơn của hàng giữa hết giấy."], [3707, 3767, "Lời hứa của Tí sống thọ được đúng 7 giây."], [3784, 3858, "Tí ôm giỏ, phóng thẳng sang hàng bên trái đang vắng."], [3876, 3894, "Vừa đứng vào,"], [3894, 3953, "người phía trước lôi ra cả xấp phiếu giảm giá."], [3971, 4006, "Còn hàng giữa thì vừa thay"], [4006, 4041, "giấy xong và chạy vèo vèo."], [4060, 4086, "Tí không chọn hàng chậm,"], [4092, 4136, "chỉ là hàng chậm đi theo Tí."]];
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
