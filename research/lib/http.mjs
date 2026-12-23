// Fetch with timeout. fetchImpl can be injected so tests never touch the network.
export async function fetchText(url, { timeoutMs = 15000, fetchImpl = globalThis.fetch, headers = {} } = {}) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    const res = await fetchImpl(url, { signal: ctl.signal, redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (local research tool)', ...headers } });
    if (!res.ok) throw new Error(`HTTP ${res.status} từ ${url}`);
    return { text: await res.text(), url, fetchedAt: new Date().toISOString() };
  } catch (e) {
    throw new Error(e.name === 'AbortError' ? `Quá ${timeoutMs / 1000} giây không có phản hồi: ${url}` : e.message);
  } finally { clearTimeout(t); }
}
export const xmlTag = (block, tag) => { const m = block.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`)); return m ? m[1].trim() : ''; };
export const xmlBlocks = (xml, tag) => [...xml.matchAll(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, 'g'))].map(m => m[1]);
