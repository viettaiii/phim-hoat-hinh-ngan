// Vietnamese text helpers: accent-insensitive tokens and a simple overlap similarity.
export const fold = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();
const STOP = new Set(['va', 'la', 'cua', 'co', 'khong', 'nhung', 'cho', 'mot', 'cac', 'nay', 'the', 'nao', 'sao', 'vi', 'khi', 'da', 'duoc', 'tai', 'trong', 'voi', 'nhu', 've', 'den', 'tu', 'ma', 'thi', 'se', 'cung', 'nhieu', 'rat', 'hay', 'bi', 'ra', 'lai', 'moi', 'nguoi', 'tap', 'the', 'is', 'of', 'the', 'and']);
export const norm = s => fold(s).replace(/[^a-z0-9]+/g, ' ').trim();
export const tokens = s => [...new Set(norm(s).split(' ').filter(t => t && !STOP.has(t) && (t.length > 1 || /\d/.test(t))))];
// Cosine-style similarity on tokens (shared / sqrt(|A|*|B|)) + how many tokens are shared.
// Not the overlap coefficient: that calls any short title ("Hà Nội") a copy of every long title containing it.
export function similarity(a, b) {
  const A = tokens(a), B = new Set(tokens(b));
  if (!A.length || !B.size) return { sim: 0, shared: 0 };
  const shared = A.filter(t => B.has(t)).length;
  return { sim: shared / Math.sqrt(A.length * B.size), shared };
}
export const isSame = (a, b) => { const n = norm(a) === norm(b) && norm(a) !== ''; if (n) return true; const { sim, shared } = similarity(a, b); return shared >= 2 && sim >= 0.6; };
export const hasPhrase = (text, phrase) => ` ${norm(text)} `.includes(` ${norm(phrase)} `);
export const decodeEntities = s => String(s ?? '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&');
