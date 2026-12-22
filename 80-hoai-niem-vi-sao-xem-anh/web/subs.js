// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 34, "Cái cảm giác nhói khi xem"], [34, 74, "ảnh cũ từng bị coi là bệnh."], [92, 154, "Tí đang dọn tủ thì một tấm ảnh lớp rơi ra."], [172, 204, "Sân trường có cây bàng,"], [211, 249, "cả lũ đứng cười không thấy mắt."], [267, 299, "Tí mở luôn bản đồ trên"], [299, 332, "mạng để tìm lại cổng trường."], [350, 383, "Cái cổng giờ sơn màu khác,"], [391, 427, "quán bánh rán cũng chẳng còn."], [446, 475, "Tự nhiên ngực Tí thắt lại,"], [481, 519, "vừa vui vừa buồn khó tả."], [538, 592, "Tên tiếng Việt của cảm giác ấy là hoài niệm."], [612, 645, "Còn tên phương Tây của nó"], [645, 683, "do một sinh viên y đặt ra."], [701, 780, "Đó là năm 1688, trong một luận văn."], [799, 854, "Ông ghép chữ trở về nhà với chữ nỗi đau."], [874, 910, "Người ông nói đến là lính"], [910, 945, "đánh thuê Thụy Sĩ xa quê."], [964, 1002, "Họ nhớ nhà đến mức suy sụp,"], [1010, 1041, "và bị xem là mắc bệnh."], [1060, 1072, "Ngày nay,"], [1072, 1130, "giới tâm lý học nhìn nó khác đi nhiều rồi."], [1147, 1183, "Đó là niềm thương nhớ quá khứ,"], [1191, 1229, "ngọt ngào mà pha chút buồn."], [1246, 1283, "Phần lớn người ta gặp nó luôn,"], [1283, 1309, "chẳng cần đi xa nhà."], [1327, 1348, "Một bài hát cũ,"], [1357, 1407, "một mùi hương quen cũng đủ gọi nó về."], [1428, 1492, "Gặp lại người bạn lâu năm cũng khiến nó kéo đến."], [1511, 1536, "Lúc lướt mạng xã hội,"], [1545, 1580, "người ta cũng hay thấy nhớ hơn."], [1598, 1660, "Trong ký ức hoài niệm, thường không chỉ có cảnh vật."], [1677, 1704, "Phần nhiều là người thân,"], [1714, 1752, "bạn bè và những dịp quan trọng."], [1770, 1792, "Tí nhìn cổng trường,"], [1800, 1840, "nhưng thật ra đang nhớ đứa ngồi cạnh."], [1857, 1891, "Hai đứa từng chia đôi một"], [1891, 1931, "cái bánh rán sau giờ tan học."], [1951, 1995, "Nghiên cứu còn thấy nó hay ghé"], [1995, 2038, "vào lúc ta buồn hoặc cô đơn."], [2056, 2072, "Trong thí nghiệm,"], [2080, 2143, "người ta được mời nhớ lại một kỷ niệm như thế."], [2160, 2191, "Sau đó nhiều người thấy mình"], [2191, 2222, "gắn bó với người khác hơn."], [2241, 2284, "Họ thấy cuộc sống có ý nghĩa"], [2284, 2327, "hơn và lạc quan hơn một chút."], [2345, 2377, "Họ cũng thấy mình hôm nay"], [2377, 2414, "vẫn nối liền với mình ngày xưa."], [2434, 2445, "Nghe vậy,"], [2445, 2497, "Tí định ngày nào cũng ngồi lục ảnh cho vui."], [2517, 2569, "Khoan đã, chuyện ngoài đời không gọn"], [2569, 2604, "gàng như trong phòng thí nghiệm."], [2621, 2657, "Một nhóm khác cho người ta"], [2657, 2693, "ghi lại cảm xúc hằng ngày."], [2710, 2737, "Ngày nào hoài niệm nhiều,"], [2745, 2781, "họ thường cũng thấy kém vui hơn."], [2801, 2858, "Đó cũng hay là ngày gặp chuyện buồn với bạn bè,"], [2863, 2875, "học hành."], [2893, 2926, "Cô đơn hôm trước cũng đi"], [2926, 2965, "kèm hoài niệm nhiều hơn hôm sau."], [2981, 3015, "Sao hai kiểu nghiên cứu lại"], [3015, 3050, "cho kết quả khác nhau thế?"], [3072, 3112, "Vì khi được hỏi kỷ niệm nhớ nhất,"], [3119, 3152, "người ta chọn chuyện rất đẹp."], [3171, 3203, "Còn nỗi nhớ bất chợt ngày"], [3203, 3236, "thường thì nhạt và buồn hơn."], [3256, 3294, "Vậy hoài niệm không hẳn là thuốc,"], [3300, 3323, "cũng không hẳn là bệnh."], [3341, 3377, "Nó giống một lời nhắc rằng"], [3377, 3413, "ta từng thuộc về đâu đó."], [3431, 3464, "Na bảo nhớ đứa ngồi cạnh"], [3464, 3497, "thì nhắn cho nó một câu."], [3515, 3573, "Tí lần mãi mới ra cái tên trong danh bạ cũ."], [3591, 3650, "Tí gửi tấm ảnh lớp kèm câu còn nhớ tao không?"], [3668, 3741, "Một lúc sau, điện thoại rung, bạn ấy trả lời thật."], [3757, 3793, "Tin nhắn viết rằng nhớ chứ,"], [3803, 3843, "mày còn nợ tao cái bánh rán."]];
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
