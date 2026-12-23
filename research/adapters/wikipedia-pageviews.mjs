// Vietnamese Wikipedia most-viewed articles of a recent day (Wikimedia REST API, open data, no key).
export const id = 'wikipedia-pageviews';
export const name = 'Wikipedia tiếng Việt (bài xem nhiều)';
const pad = n => String(n).padStart(2, '0');

export function parse(json, { url, fetchedAt, limit = 40 }) {
  const day = json?.items?.[0];
  if (!day) return [];
  return day.articles.filter(a => !a.article.includes(':')).slice(0, limit).map(a => ({
    source: id, kind: 'pageview', title: a.article.replace(/_/g, ' '), url: `https://vi.wikipedia.org/wiki/${encodeURIComponent(a.article)}`,
    collectedAt: fetchedAt, publishedAt: `${day.year}-${day.month}-${day.day}`, metrics: { views: a.views, rank: a.rank, day: `${day.year}-${day.month}-${day.day}`, apiUrl: url }, related: [],
  }));
}
// The newest day is often not ready yet, so try yesterday, then up to 3 days back.
export async function fetchSignals({ cfg, fetchText, now }) {
  let lastErr;
  for (let back = 1; back <= 3; back++) {
    const d = new Date(now.getTime() - back * 864e5);
    const url = `https://wikimedia.org/api/rest_v1/metrics/pageviews/top/${cfg.project || 'vi.wikipedia'}/all-access/${d.getUTCFullYear()}/${pad(d.getUTCMonth() + 1)}/${pad(d.getUTCDate())}`;
    try { const r = await fetchText(url); return parse(JSON.parse(r.text), { ...r, limit: cfg.limit }); } catch (e) { lastErr = e; }
  }
  throw lastErr;
}
