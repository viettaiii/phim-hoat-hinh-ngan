// Unified output structure for one proposed topic (brief section 7). Other modules read this.
export const CRITERIA = ['interest', 'engagement', 'emotion', 'novelty', 'fit', 'production'];
export const CRITERIA_VI = { interest: 'Mức độ quan tâm của khán giả', engagement: 'Tiềm năng thu hút và tương tác', emotion: 'Khả năng tạo cảm xúc', novelty: 'Tính mới lạ và khác biệt', fit: 'Mức độ phù hợp với kênh', production: 'Khả năng sản xuất' };
export const REQUIRED = ['name', 'summary', 'pillar', 'audience', 'audienceInsight', 'reason', 'hook', 'angle', 'format', 'platforms', 'sources', 'complexity'];
export const BASES = ['data', 'inference', 'hypothesis'];
export function validateTopic(t) {
  const errors = [];
  for (const k of REQUIRED) if (t[k] == null || t[k] === '' || (Array.isArray(t[k]) && !t[k].length)) errors.push(`thiếu "${k}"`);
  for (const s of t.sources || []) if (!s.url || !s.collectedAt) errors.push(`nguồn "${s.title || s.url || '?'}" thiếu url hoặc thời điểm thu thập`);
  for (const [k, c] of Object.entries(t.criteria || {})) {
    if (!CRITERIA.includes(k)) errors.push(`tiêu chí lạ "${k}"`);
    else if (c && c.score != null && (typeof c.score !== 'number' || c.score < 0 || c.score > 100)) errors.push(`điểm "${k}" phải từ 0 đến 100`);
    else if (c && c.score != null && !c.reason) errors.push(`tiêu chí "${k}" thiếu lý do chấm`);
  }
  return errors;
}
