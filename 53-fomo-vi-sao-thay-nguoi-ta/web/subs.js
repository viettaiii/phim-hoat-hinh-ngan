// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 36, "Tí không hề thèm bánh tráng."], [54, 108, "Cho đến khi thấy một hàng người đang xếp dài."], [126, 173, "Năm phút sau, Tí đứng cuối hàng."], [190, 244, "Tí hỏi người đứng trước: ở đây bán gì vậy?"], [261, 323, "Người đó đáp: em cũng không biết."], [340, 394, "Vì sao thấy người ta mua là mình cũng muốn mua?"], [412, 471, "Cảm giác sợ bị bỏ lỡ có tên là FOMO."], [489, 523, "Năm 2013,"], [532, 614, "nhóm của nhà tâm lý Przybylski mô tả nó thế này."], [631, 710, "Đó là nỗi bồn chồn rằng người khác đang được hưởng điều hay,"], [720, 745, "mà mình thì vắng mặt."], [765, 811, "Nó dễ kéo ta vào hai cái bẫy."], [831, 882, "Bẫy thứ nhất: đông người là chắc phải hay."], [901, 941, "Năm 1969,"], [951, 1008, "các nhà tâm lý làm một thử nghiệm trên phố."], [1027, 1055, "Họ cho vài người đứng lại,"], [1062, 1097, "cùng ngước nhìn lên một tòa nhà."], [1113, 1154, "Trên đó chẳng có gì đáng xem."], [1172, 1219, "Vậy mà người qua đường cũng ngước nhìn."], [1237, 1302, "Nhóm ngước nhìn càng đông, càng nhiều người làm theo."], [1321, 1365, "Na giải thích: khi không chắc,"], [1373, 1404, "ta mượn mắt của người khác."], [1421, 1448, "Cách đó thường có ích."], [1467, 1512, "Nhưng nếu ai cũng đang mượn mắt nhau,"], [1520, 1557, "thì chẳng còn ai thật sự nhìn."], [1575, 1616, "Năm 2006,"], [1626, 1676, "một nghiên cứu lớn thử điều này với âm nhạc."], [1694, 1760, "Hơn 14.000 người vào nghe những bài hát chưa ai biết,"], [1773, 1804, "rồi tải về bài mình thích."], [1822, 1872, "Có nhóm không thấy người khác chọn gì."], [1890, 1928, "Có nhóm thấy được số lượt tải."], [1945, 2014, "Khi thấy số, bài đang đông càng được chọn thêm."], [2034, 2081, "Bài nào sẽ thắng cũng khó đoán hơn."], [2098, 2132, "Chất lượng vẫn có vai trò."], [2150, 2182, "Nhưng nó không quyết định hết."], [2201, 2255, "Bẫy thứ hai: sắp hết nên chắc quý."], [2272, 2309, "Năm 1975,"], [2318, 2378, "người ta mời các tình nguyện viên chấm điểm bánh quy."], [2397, 2417, "Cùng một loại bánh,"], [2431, 2500, "khi còn rất ít thì được đánh giá là đáng muốn hơn."], [2519, 2556, "Nếu bánh ít đi vì nhiều người lấy,"], [2563, 2591, "điểm còn cao hơn nữa."], [2608, 2652, "Vừa đông người giành, vừa sắp hết."], [2669, 2733, "Hai cái bẫy cộng lại, Tí đứng nắng 40 phút."], [2751, 2762, "Tới lượt,"], [2773, 2831, "Tí mới biết đó là quầy phát số bốc thăm."], [2848, 2911, "Bánh tráng ở tiệm bên cạnh, không ai xếp hàng."], [2928, 2951, "Na không cười Tí."], [2957, 2990, "Na chỉ đưa ba câu hỏi."], [3008, 3073, "Một: nếu không ai mua, mình có còn muốn không?"], [3092, 3101, "Hai:"], [3106, 3161, "chữ sắp hết có làm mình vội hơn là mình cần?"], [3179, 3241, "Ba: mai nghĩ lại, mình có vui vì đã làm không?"], [3258, 3308, "Trả lời chưa được, thì chờ một đêm."], [3327, 3376, "Muốn theo đám đông cũng chẳng sao."], [3395, 3433, "Miễn là chính mình chọn,"], [3440, 3479, "chứ không phải nỗi sợ chọn giùm."], [3496, 3556, "Tí gật đầu, rồi bỗng nhìn sang bên kia đường."], [3574, 3615, "Ở đó, có một hàng người mới."], [3633, 3651, "Tí chạy mất."], [3670, 3679, "Còn bạn,"], [3688, 3762, "lần gần nhất bạn mua vì thấy ai cũng mua là món gì?"]];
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
