// Phrases that ask readers to interact, which Meta treats as engagement bait. Rules: anh-fb/quy-tac-bai-dang.md
const END = '(?![\\p{L}\\p{N}])';
const PATTERNS = [
  `(?:ở|dưới|vào)\\s+(?:phần\\s+)?(?:bình luận|comment)${END}`,
  `(?:bình luận|comment)\\s+(?:["“'][^"”'\\n]{1,30}["”']|(?:[A-D]|đúng|sai|được)${END})`,
  `(?<=^|[.!?…:]\\s*|👉\\s*)(?:hãy\\s+)?(?:bình luận|comment)\\s+[^.?!\\n]{0,40}`,
  `(?:tag|gắn thẻ)\\s+(?:ngay\\s+)?(?:bạn|một|đứa|người)${END}`,
  `(?:thả|bấm)\\s+(?:tim|like)${END}`,
  `(?:chia sẻ|share|like|thả tim)${END}[^.?!\\n]{0,30}(?<!\\p{L})nếu${END}`,
  `nhớ\\s+(?:like|share|chia sẻ|theo dõi|bình luận)${END}`,
].map(p => new RegExp('(?<!\\p{L})' + p, 'gimu'));

export function findBait(text) {
  const spans = PATTERNS.flatMap(re => [...String(text || '').normalize('NFC').matchAll(re)].map(m => [m.index, m.index + m[0].length, m[0].trim()]));
  spans.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  let end = 0;
  return spans.filter(([from, to]) => from >= end && (end = to)).map(s => s[2]);
}
