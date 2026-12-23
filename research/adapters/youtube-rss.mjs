// YouTube channel RSS (public, no key): last ~15 videos with REAL view counts. Needs a channel list in config/sources.json.
import { xmlBlocks, xmlTag } from '../lib/http.mjs';
import { decodeEntities } from '../lib/text.mjs';

export const id = 'youtube-rss';
export const name = 'YouTube RSS (kênh đối thủ)';
export function parse(xml, { fetchedAt }) {
  const channel = decodeEntities(xmlTag(xml.slice(0, xml.indexOf('<entry>') > 0 ? xml.indexOf('<entry>') : undefined), 'title'));
  return xmlBlocks(xml, 'entry').map(b => {
    const views = b.match(/<media:statistics[^>]*views="(\d+)"/);
    const link = b.match(/<link[^>]*href="([^"]+)"/);
    return { source: id, kind: 'competitor-video', title: decodeEntities(xmlTag(b, 'title')), url: link ? decodeEntities(link[1]) : '', collectedAt: fetchedAt, publishedAt: xmlTag(b, 'published') || null, metrics: { views: views ? Number(views[1]) : null, channel }, related: [] };
  }).filter(s => s.title);
}
export async function fetchSignals({ cfg, fetchText }) {
  const ids = (cfg.channels || []).map(c => (typeof c === 'string' ? c : c.id)).filter(Boolean);
  if (!ids.length) { const e = new Error('Chưa có kênh đối thủ nào trong config/sources.json (youtube-rss.channels).'); e.skip = true; throw e; }
  const out = await Promise.allSettled(ids.map(async cid => { const r = await fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(cid)}`); return parse(r.text, r); }));
  const ok = out.filter(o => o.status === 'fulfilled').flatMap(o => o.value);
  if (!ok.length) throw out.find(o => o.status === 'rejected').reason;
  return ok;
}
