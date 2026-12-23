// VnExpress newest-news RSS. Gives what is in the news (no popularity number), used to corroborate and to give context.
import { xmlBlocks, xmlTag } from '../lib/http.mjs';
import { decodeEntities } from '../lib/text.mjs';

export const id = 'vnexpress-rss';
export const name = 'VnExpress (RSS tin mới)';
export function parse(xml, { fetchedAt }) {
  return xmlBlocks(xml, 'item').map(b => ({
    source: id, kind: 'news', title: decodeEntities(xmlTag(b, 'title')), url: decodeEntities(xmlTag(b, 'link')), collectedAt: fetchedAt,
    publishedAt: xmlTag(b, 'pubDate') ? new Date(xmlTag(b, 'pubDate')).toISOString() : null, metrics: {}, related: [],
  })).filter(s => s.title && s.url);
}
export async function fetchSignals({ cfg, fetchText }) {
  const r = await fetchText(cfg.url || 'https://vnexpress.net/rss/tin-moi-nhat.rss');
  return parse(r.text, r);
}
