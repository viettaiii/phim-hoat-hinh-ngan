// One place to extend the manager. Used by both the browser and the server.
// A new platform or metric gets its CSV columns the first time a value is saved.
export const PLATFORMS = [
  { name: 'TikTok', short: 'TT' },
  { name: 'Facebook', short: 'FB' },
  { name: 'YouTube', short: 'YT' },
];
export const NAMES = PLATFORMS.map(p => p.name);
export const METRICS = ['Xem', 'Thích', 'Bình luận'];
export const KINDS = ['Đời thường', 'Chuyện thật', 'Lịch sử / dân gian', 'Bạn chọn gì?'];
export const DUE_DAYS = 7;   // when numbers should be entered
export const EDITABLE = [
  'Tiêu đề', 'Mô tả', 'Hashtag', 'Dạng video', 'Ghi chú', 'Lượt xem sau 7 ngày',
  ...NAMES.flatMap(p => [p, `Ngày đăng ${p}`, `Link ${p}`, ...METRICS.map(m => `${m} ${p}`)]),
];
