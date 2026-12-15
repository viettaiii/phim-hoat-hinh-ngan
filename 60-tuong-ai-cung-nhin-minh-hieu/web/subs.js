// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 62, "Một vết mực to bằng quả trứng, ngay giữa áo!"], [80, 136, "Tí đứng chết trân giữa sân trường."], [154, 217, "Tí thấy như có đèn sân khấu rọi thẳng xuống mình."], [235, 258, "Cả trường đang nhìn."], [276, 305, "Bác bảo vệ đang nhìn."], [324, 377, "Đến con chim trên cành cũng đang nhìn."], [394, 453, "Tí ôm cặp che ngực, đi ngang như cua."], [472, 524, "Na ngạc nhiên: cậu bị đau bụng à?"], [543, 586, "Tí thì thào: áo tớ dính mực,"], [590, 620, "ai cũng thấy hết rồi."], [637, 702, "Na hỏi: ai cũng thấy, là bao nhiêu người?"], [719, 765, "Tí đáp ngay: 100%."], [783, 807, "Khoan đã."], [824, 882, "Có mấy nhà tâm lý học ở đại học Cornell,"], [882, 910, "từng thử đúng chuyện này."], [929, 989, "Họ bảo một sinh viên mặc chiếc áo phông,"], [989, 1041, "in mặt ca sĩ Barry Manilow thật to."], [1059, 1120, "Với sinh viên thời đó, mặc áo này là khá ngượng."], [1139, 1174, "Người mặc bước vào một phòng,"], [1184, 1225, "nơi mấy bạn khác đang ngồi điền giấy."], [1244, 1282, "Ngồi xuống đối diện họ một lát,"], [1289, 1317, "rồi được gọi ra ngoài."], [1336, 1386, "Ngoài hành lang, người mặc áo phải đoán:"], [1392, 1440, "bao nhiêu người trong phòng biết trên áo là ai?"], [1459, 1498, "Theo bạn, người mặc đoán cao hơn,"], [1506, 1532, "hay thấp hơn sự thật?"], [1551, 1619, "Đoán xong, người ta vào hỏi thật những người trong phòng."], [1636, 1678, "Người mặc áo đoán gần một nửa."], [1696, 1742, "Sự thật chỉ chừng một phần tư."], [1760, 1782, "Đoán cao đúng gấp đôi."], [1782, 1849, "Tí cãi: tại cái áo đó kỳ quá thôi."], [1868, 1888, "Vậy họ thử lại,"], [1888, 1950, "cho người tham gia tự chọn một chiếc áo mà mình thích,"], [1955, 1973, "mình tự hào."], [1990, 2050, "Lần này, chắc ai cũng phải trầm trồ chứ?"], [2069, 2132, "Kết quả: người mặc đoán cao gấp sáu lần sự thật."], [2151, 2208, "Áo xấu người ta ít để ý hơn bạn sợ."], [2226, 2273, "Áo đẹp, cũng ít để ý hơn bạn mong."], [2292, 2324, "Ngay cả câu bạn lỡ lời,"], [2335, 2390, "hay câu bạn nói thật hay trong buổi thảo luận,"], [2397, 2457, "bạn cũng tưởng người khác nhớ kỹ hơn thực tế."], [2475, 2543, "Các tác giả gọi đó là hiệu ứng đèn sân khấu."], [2561, 2587, "Vì sao lại thế?"], [2605, 2645, "Vì vết mực nằm trên áo bạn,"], [2655, 2692, "nên đầu bạn cứ quay về nó."], [2711, 2751, "Bạn lấy cảm giác của mình làm mốc,"], [2760, 2806, "rồi đoán người khác cũng thấy gần như vậy."], [2825, 2872, "Bạn có trừ bớt đi, nhưng trừ chưa đủ."], [2889, 2906, "Trong khi đó,"], [2910, 2990, "người bên cạnh còn đang bận lo cái mụn trên mũi của chính họ."], [3009, 3026, "Nhưng nhớ nhé,"], [3026, 3077, "ít hơn không có nghĩa là không ai thấy."], [3096, 3153, "Và đây là vài nhóm sinh viên nhỏ ở một trường,"], [3159, 3189, "không phải tất cả mọi người."], [3208, 3255, "Lần sau lỡ ngượng, hãy thử hỏi:"], [3263, 3325, "nếu người khác bị thế này, mình nhớ được bao lâu?"], [3343, 3372, "Thế bạn từng ngại chuyện gì,"], [3381, 3417, "mà hóa ra chẳng ai để ý?"], [3434, 3464, "Tí buông cặp, ưỡn ngực,"], [3468, 3508, "bước qua sân trường như người mẫu."], [3528, 3551, "Không một ai quay lại."], [3570, 3628, "Na cười, rồi hỏi: thế hôm qua,"], [3639, 3694, "tớ ngồi cạnh cậu cả ngày, tớ mặc áo màu gì?"], [3714, 3736, "Tí nghĩ rất lâu."], [3753, 3815, "Rồi hỏi lại: hôm qua cậu có đi học à?"]];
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
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
