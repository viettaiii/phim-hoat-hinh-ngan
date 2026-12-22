// Post 50: danh sách đáng lưu, 5 việc trước khi chia sẻ video. Góc dưới phải trống cho logo.
const C19 = '#fff6e6', Y19 = '#ffe45e', I19 = '#2f2430';
const ROWS19 = [['TÌM NHÃN AI', '#e8484c'], ['AI ĐĂNG ĐẦU TIÊN?', '#f08a3c'], ['BÁO UY TÍN CÓ ĐƯA?', '#4c9a72'], ['XIN TIỀN GẤP: GỌI LẠI', '#3f74b5'], ['CHƯA CHẮC: CHƯA GỬI', '#9b6bb3']];
window.renderFrame = () => { ctx.setTransform(1, 0, 0, 1, 0, 0); sunburst(0, '#1f2a78', '#2f3d9a');
  big('5 VIỆC TRƯỚC KHI', 540, 120, 1, 96, C19, -.02); big('CHIA SẺ VIDEO', 540, 245, 1, 110, Y19, .01);
  ROWS19.forEach(([t, c], i) => { const y = 400 + i * 120; box(70, y - 50, 760, 100, 26, C19, 9); ell(135, y, 36, 36, c, 7); words(String(i + 1), 135, y + 3, 44, C19); words(t, 480, y + 4, t.length > 18 ? 40 : 46, I19); }); };
