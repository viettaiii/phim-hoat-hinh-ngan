// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 12, "Chủ nhật."], [30, 75, "Bạn nằm trên giường, không làm gì cả."], [93, 123, "Và bạn thấy có lỗi."], [142, 157, "Bạn nghỉ rồi."], [166, 196, "Nhưng đầu vẫn đang làm việc."], [214, 276, "Nếu bạn từng như vậy, bạn không lạ một mình."], [294, 382, "Tháng 9 năm 2026, một báo cáo về môi trường làm"], [382, 419, "việc được công bố ở Hà Nội."], [438, 489, "Khảo sát có 211 người trả lời."], [499, 572, "Gồm nhân viên, lãnh đạo và người làm nhân sự."], [590, 629, "Hơn một nửa nói rằng họ khó"], [629, 673, "ngừng nghĩ về công việc sau giờ làm."], [692, 775, "Hơn 40% nói họ thường xuyên căng thẳng vì công việc."], [793, 881, "Gần 30% đang cân nhắc nghỉ việc hoặc tìm việc khác."], [900, 949, "Bài báo ghi rõ: nhóm này không đại diện"], [949, 982, "cho toàn bộ người lao động."], [1002, 1066, "Nên bạn đừng hiểu đây là con số của cả nước."], [1084, 1140, "Nhưng có một điều trong bài đáng để dừng lại."], [1159, 1195, "Một giảng viên của Đại học Quốc"], [1195, 1232, "gia Hà Nội nói về tâm lý."], [1252, 1322, "Áp lực kéo dài, thay đổi liên tục, xung đột,"], [1334, 1368, "và cảm giác không được ghi nhận,"], [1380, 1418, "đều có thể bào mòn con người."], [1438, 1501, "Người này nói thêm: khi một người gắn giá trị"], [1501, 1535, "bản thân chặt chẽ với thành tích,"], [1547, 1586, "chỉ một lần không đạt kỳ vọng"], [1586, 1630, "cũng đủ khiến họ nghi ngờ chính mình."], [1649, 1674, "Bạn thử nghĩ xem."], [1691, 1729, "Nếu giá trị của bạn nằm ở"], [1729, 1772, "việc hôm nay bạn đã làm được gì,"], [1781, 1817, "thì ngày nghỉ sẽ như thế nào?"], [1835, 1866, "Một ngày không làm gì,"], [1878, 1930, "nghĩa là một ngày giá trị của bạn bằng không."], [1947, 1969, "Từ góc nhìn đó,"], [1975, 2023, "có thể hiểu vì sao nghỉ lại thấy có lỗi."], [2042, 2068, "Không phải vì bạn lười."], [2086, 2109, "Mà vì trong đầu bạn,"], [2117, 2159, "nghỉ ngơi và giá trị đang bị"], [2159, 2200, "đặt ở hai đầu một cái cân."], [2218, 2260, "Đây là cách hiểu để bạn tự soi."], [2271, 2298, "Không phải lời chẩn đoán."], [2318, 2346, "Mỗi người một hoàn cảnh."], [2358, 2422, "Có khi bạn không nghỉ được vì việc thật sự nhiều,"], [2430, 2449, "hạn thật sự gấp."], [2467, 2524, "Khi đó, chuyện không nằm ở suy nghĩ của bạn."], [2536, 2584, "Chuyện nằm ở cách công việc được sắp xếp."], [2602, 2632, "Chính báo cáo cũng nói vậy."], [2653, 2702, "Nếu mục tiêu cứ tăng, mà nhân sự,"], [2707, 2780, "thời gian và quyền chủ động sắp xếp việc không đổi,"], [2791, 2835, "áp lực sẽ cứ sinh ra mỗi ngày."], [2852, 2881, "Vậy bạn làm được gì?"], [2900, 2919, "Thử một câu hỏi,"], [2929, 2971, "vào lúc bạn thấy có lỗi vì nghỉ."], [2989, 3046, "Hỏi mình: nếu hôm nay mình không làm gì,"], [3046, 3088, "mình có bớt đi một con người không?"], [3106, 3136, "Nếu câu trả lời là không,"], [3145, 3203, "thì cảm giác có lỗi kia đang nói về thói quen,"], [3211, 3245, "không nói về giá trị của bạn."], [3264, 3298, "Thử tách hai thứ này ra."], [3316, 3370, "Việc bạn làm trong ngày là một chuyện."], [3390, 3431, "Bạn là ai là một chuyện khác."], [3451, 3493, "Và thử đặt một giờ nghỉ cố định,"], [3503, 3527, "như đặt một cuộc họp,"], [3534, 3577, "rồi coi nó là việc phải làm."], [3595, 3647, "Nghỉ ngơi cũng là một việc có trong lịch."], [3664, 3740, "Nếu cảm giác này kéo dài nhiều tuần, kèm mất ngủ,"], [3749, 3816, "lo âu, hoặc không còn hứng thú với điều từng thích,"], [3827, 3889, "hãy nói chuyện với bác sĩ hoặc chuyên gia tâm lý."], [3906, 3937, "Đó không phải yếu đuối."], [3955, 3988, "Hôm nay bạn nghỉ thì sao?"], [4006, 4027, "Bạn vẫn là bạn."]];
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
