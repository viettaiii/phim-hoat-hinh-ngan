// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[4, 58, "Mình thử bạn một việc rất đơn giản nhé."], [96, 191, "Trong 10 giây, đừng nghĩ đến một con gấu trắng."], [231, 272, "Không hình ảnh nào của nó cả."], [323, 379, "10 giây, bắt đầu."], [729, 754, "Hết 10 giây rồi."], [782, 822, "Bạn có nghĩ đến con gấu trắng không?"], [859, 932, "Nếu có, bạn hoàn toàn bình thường."], [967, 1084, "Năm 1987, nhà tâm lý học Daniel Wegner làm"], [1085, 1151, "một thí nghiệm rất giống trò vừa rồi."], [1182, 1235, "Ông nhờ sinh viên ngồi một mình"], [1236, 1291, "và nói thành tiếng mọi ý nghĩ."], [1324, 1369, "Việc của họ là 5 phút đầu"], [1370, 1430, "không được nghĩ đến con gấu trắng."], [1460, 1526, "Nhưng hễ nghĩ tới, thì phải bấm chuông."], [1567, 1648, "Trung bình, chuông vang lên khoảng một lần mỗi phút."], [1686, 1731, "Rồi ông đổi sang bước thứ hai."], [1757, 1824, "Sau đó, họ được phép nghĩ thoải mái."], [1858, 1899, "Điều bất ngờ là họ nghĩ"], [1900, 1958, "đến nó nhiều hơn một nhóm khác,"], [1971, 2027, "vốn được nghĩ thoải mái ngay từ đầu."], [2065, 2146, "Hiện tượng này gọi là hiệu ứng bật lại."], [2193, 2234, "Vậy vì sao lại thế?"], [2269, 2314, "Wegner đưa ra một giả thuyết,"], [2329, 2385, "gọi là quá trình mỉa mai."], [2419, 2473, "Khi bạn cố không nghĩ đến điều gì,"], [2490, 2535, "não chạy hai việc cùng lúc."], [2565, 2646, "Việc thứ nhất là tìm cách nghĩ sang chuyện khác."], [2676, 2726, "Việc thứ hai là liên tục kiểm"], [2727, 2786, "tra xem mình đã tránh được chưa."], [2816, 2851, "Mà muốn kiểm tra xem có"], [2852, 2897, "đang nghĩ đến con gấu không,"], [2911, 2969, "thì não phải nhắc đến con gấu."], [3002, 3092, "Vậy là chính việc kiểm tra lại kéo nó trở về."], [3145, 3178, "Vậy có cách nào không?"], [3212, 3291, "Cách thứ nhất là cho phép ý nghĩ đó đến,"], [3303, 3342, "rồi nhìn nó đi qua."], [3367, 3473, "Chỉ cần nói: à, mình đang nghĩ đến gấu trắng."], [3503, 3536, "Rồi để nó trôi."], [3574, 3617, "Cách thứ hai là chủ động"], [3618, 3712, "chuyển sự chú ý sang việc khác, thật chi tiết,"], [3732, 3804, "như đếm các món đồ màu đỏ quanh phòng."], [3848, 3936, "Cần nói thật, đây không phải cách chữa bệnh gì cả."], [3962, 4048, "Nếu bạn có những ý nghĩ ám ảnh làm mình khổ sở,"], [4062, 4105, "hãy nói chuyện với chuyên gia."], [4133, 4190, "Và các nghiên cứu về hiệu ứng"], [4191, 4252, "này đến nay vẫn còn tranh cãi."], [4284, 4336, "Ra lệnh cho đầu óc thường không"], [4337, 4402, "hiệu quả bằng hướng nó sang chỗ khác."], [4453, 4497, "Bây giờ thì bạn thử xem."], [4525, 4574, "Đừng nghĩ đến một con gấu trắng."], [4622, 4649, "Bạn thấy rồi đó."]];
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
