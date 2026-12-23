// Google Trends VN: public daily RSS. Real search-volume buckets ("2000+"), no API key.
import { xmlBlocks, xmlTag } from '../lib/http.mjs';
import { decodeEntities } from '../lib/text.mjs';

export const id = 'google-trends';
export const name = 'Google Trends (RSS)';
export const parseTraffic = s => { const m = String(s).replace(/[,.\s]/g, '').match(/^(\d+)([KMkm]?)\+?$/); return m ? Number(m[1]) * ({ K: 1e3, M: 1e6 }[m[2].toUpperCase()] || 1) : null; };

export function parse(xml, { url, fetchedAt }) {
  return xmlBlocks(xml, 'item').map(b => ({
    source: id, kind: 'trend', title: decodeEntities(xmlTag(b, 'title')), url, collectedAt: fetchedAt,
    publishedAt: xmlTag(b, 'pubDate') ? new Date(xmlTag(b, 'pubDate')).toISOString() : null,
    metrics: { approxSearches: parseTraffic(xmlTag(b, 'ht:approx_traffic')) },
    related: xmlBlocks(b, 'ht:news_item').map(n => ({ title: decodeEntities(xmlTag(n, 'ht:news_item_title')), url: decodeEntities(xmlTag(n, 'ht:news_item_url')), source: decodeEntities(xmlTag(n, 'ht:news_item_source')) })).filter(n => n.title),
  })).filter(s => s.title);
}
export async function fetchSignals({ cfg, fetchText }) {
  const url = `https://trends.google.com/trending/rss?geo=${encodeURIComponent(cfg.geo || 'VN')}`;
  const r = await fetchText(url);
  return parse(r.text, r);
}
