// One place to extend the manager. Used by both the browser and the server.
// A new platform or metric gets its CSV columns the first time a value is saved.
export const PLATFORMS = [
  { name: 'TikTok', short: 'TT', upload: 'https://www.tiktok.com/tiktokstudio/upload' },
  { name: 'Facebook', short: 'FB', upload: 'https://www.facebook.com/reels/create' },
  { name: 'YouTube', short: 'YT', upload: 'https://studio.youtube.com' },
];
export const NAMES = PLATFORMS.map(p => p.name);
export const METRICS = ['Xem', 'Thích', 'Bình luận'];
export const KINDS = ['Đời thường', 'Chuyện thật', 'Lịch sử / dân gian', 'Bạn chọn gì?', 'Kiến thức', 'Video ngang'];
export const WIDE_KIND = 'Video ngang';
export const WIDE_PLATFORMS = ['Facebook', 'YouTube'];   // landscape videos are never posted to TikTok
export const WIDE_GOAL = 8;       // default length goal in minutes: 8 min is where YouTube mid-roll ads start (unverified)   // independent 16:9 videos, never a re-cut of a short
// Content topic of a video or idea (colour class used by the Research and Video pages).
export const TOPICS = { 'Lừa đảo, pháp luật': 'luadao', 'Khoa học, thiên văn': 'khoa', 'Tâm lý, hành vi': 'tam', 'Văn hóa, Tết': 'van', 'Lịch sử, dân gian': 'su', 'Đời thường': 'doi' };
export const EDITABLE = [
  'Tiêu đề', 'Mô tả', 'Hashtag', 'Dạng video', 'Chủ đề', 'Ghi chú', 'Lượt xem sau 7 ngày',
  'Mục tiêu phút', 'Chương', 'Xem TB YouTube', 'Giữ chân YouTube',
  ...NAMES.flatMap(p => [p, `Ngày đăng ${p}`, `Link ${p}`, ...METRICS.map(m => `${m} ${p}`)]),
];
