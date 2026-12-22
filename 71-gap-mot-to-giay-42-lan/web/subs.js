// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 42, "Một tờ giấy mỏng dính có thể"], [42, 84, "đưa bạn lên tới Mặt Trăng không?"], [101, 143, "Tí cầm tờ giấy lên, cười khẩy,"], [148, 185, "bảo chuyện này nghe xạo quá."], [203, 232, "Na chỉ hỏi một câu,"], [241, 283, "cậu nghĩ phải gấp đôi nó bao nhiêu lần?"], [301, 378, "Bạn cũng đoán thử đi, 1.000 lần, 1.000.000 lần,"], [378, 395, "hay ít hơn?"], [415, 471, "Đáp án trên giấy tờ chỉ là 42 lần."], [490, 552, "Giả sử tờ giấy dày 0,1 mm."], [569, 631, "Gấp một lần, ta có hai lớp chồng lên nhau."], [649, 684, "Gấp hai lần thành bốn lớp,"], [699, 733, "gấp ba lần thành tám lớp."], [752, 820, "Cứ thêm một lần gấp là độ dày lại nhân đôi."], [839, 883, "Mới đầu trông chẳng có gì ghê gớm,"], [887, 917, "nên Tí ngáp một cái."], [936, 1011, "Đến lần thứ bảy, xấp giấy có 128 lớp."], [1030, 1115, "Nó dày khoảng gần 13 mm, cỡ một đốt ngón tay."], [1135, 1177, "Nhưng gấp 20 lần thì xấp"], [1177, 1219, "giấy đã cao hơn 100 mét."], [1239, 1302, "Gấp 30 lần, nó cao hơn 100 cây số."], [1321, 1414, "Gấp 41 lần, nó cao gần 220.000 cây số."], [1432, 1492, "Con số đó mới nhỉnh hơn nửa đường tới Mặt Trăng."], [1510, 1595, "Thêm đúng một lần nữa, nó vọt lên gần 440.000."], [1611, 1704, "Trong khi Mặt Trăng cách ta trung bình khoảng 384.000."], [1722, 1784, "Phép nhân đôi là như vậy, lúc đầu hiền lành,"], [1792, 1815, "lúc sau phát hoảng."], [1833, 1853, "Tí mắt sáng rực,"], [1864, 1922, "tuyên bố tối nay sẽ đi Mặt Trăng bằng giấy."], [1940, 1991, "Tí gấp một lần, hai lần, ba lần,"], [1991, 2010, "dễ như ăn bánh."], [2028, 2046, "Đến lần thứ năm,"], [2058, 2102, "mấy ngón tay bắt đầu phải gồng lên."], [2120, 2139, "Đến lần thứ bảy,"], [2144, 2210, "cục giấy cứng như cục gạch nhỏ và bật tung ra."], [2229, 2248, "Vì mỗi lần gấp,"], [2256, 2309, "tờ giấy vừa dày gấp đôi vừa bị thu nhỏ."], [2328, 2363, "Phần giấy ở chỗ uốn cong"], [2363, 2403, "cũng bị ăn mất ngày càng nhiều."], [2421, 2455, "Có một công thức tính được"], [2455, 2494, "chiều dài giấy tối thiểu cần dùng."], [2513, 2588, "Gấp theo một chiều, tờ giấy 30 cm được sáu lần."], [2605, 2678, "Muốn gấp lần thứ bảy, nó phải dài gần 90 cm."], [2697, 2731, "Nhiều người từng tin rằng không"], [2731, 2765, "ai gấp quá được tám lần."], [2783, 2813, "Năm 2002,"], [2823, 2882, "một nữ sinh trung học đã phá niềm tin đó."], [2901, 2940, "Bạn ấy gấp được 12 lần,"], [2945, 2984, "sau khi tự tìm ra công thức."], [3001, 3037, "Nhưng cuộn giấy lụa dùng để"], [3037, 3072, "gấp dài hơn một cây số."], [3089, 3129, "Vậy muốn gấp 42 lần"], [3129, 3170, "thì cần tờ giấy dài bao nhiêu?"], [3188, 3209, "Theo công thức đó,"], [3216, 3272, "nó phải dài hơn 100.000 năm ánh sáng."], [3290, 3321, "Dài hơn cả bề ngang dải"], [3321, 3357, "Ngân Hà mà chúng ta đang ở."], [3375, 3415, "Còn nếu lấy tờ giấy vở bình"], [3415, 3461, "thường rồi cứ chia đôi mãi thì sao?"], [3478, 3503, "Sau 42 lần,"], [3512, 3572, "mỗi mảnh còn hẹp hơn sợi tóc hàng trăm lần."], [3591, 3630, "Tức là con đường lên Mặt Trăng"], [3630, 3669, "này chỉ đi được bằng phép tính."], [3686, 3706, "Phép tính thì đúng,"], [3715, 3777, "còn tờ giấy thì nhất quyết không chịu hợp tác."], [3791, 3847, "Na hỏi Tí còn muốn lên Mặt Trăng nữa hay thôi."], [3866, 3901, "Tí xoa mấy ngón tay đỏ ửng,"], [3909, 3940, "rồi nghiêm túc suy nghĩ."], [3959, 3983, "Tí bảo vẫn đi chứ,"], [3993, 4035, "nhưng lần này sẽ gấp máy bay giấy."]];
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
