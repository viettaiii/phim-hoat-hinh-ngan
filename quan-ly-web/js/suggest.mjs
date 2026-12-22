// "Nên đăng hôm nay": picks which videos and Facebook posts to put out today.
// Pure functions with no DOM, so they can be tried with node. The page (pages/overview.mjs) builds the inputs.
// The web cannot tell what is trending: Claude (skill tim-de-tai-video) writes each video's posting window
// ("Đăng từ" / "Đăng đến" in NGHIEN-CUU-Y-TUONG.csv) and this file only ranks by it.
export const HOT_TOPIC = 'Lừa đảo, pháp luật';   // money / police warnings were the most shared (Facebook review, 12/2026)

const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const parseDay = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((s || '').trim()); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
export const daysBetween = (a, b) => Math.round((midnight(b) - midnight(a)) / 864e5);

// win = { from, to } as yyyy-mm-dd (either may be empty). Result kind: free | early | open | late.
export function windowState(win, now) {
  const from = parseDay(win?.from), to = parseDay(win?.to);
  if (!from && !to) return { kind: 'free' };
  if (from && daysBetween(now, from) > 0) return { kind: 'early', days: daysBetween(now, from) };
  if (to) { const left = daysBetween(now, to); return left < 0 ? { kind: 'late', days: -left } : { kind: 'open', left }; }
  return { kind: 'open', left: null };
}

// items: [{ stt, title, topic, wide, part, taken, todo: [platform], win }]  (only videos with a file and something left to post)
// Returns { picks: [{ ...item, score, reasons }], late: [item], early: number }.
export function pickVideos(items, now, limit) {
  const live = [], late = []; let early = 0;
  for (const it of items) {
    const w = windowState(it.win, now);
    if (w.kind === 'late') { late.push({ ...it, lateDays: w.days }); continue; }
    if (w.kind === 'early') { early++; continue; }
    const reasons = []; let score = 0;
    if (w.kind === 'open' && w.left === 0) { score += 1000; reasons.push('Hạn đăng là hôm nay'); }
    else if (w.kind === 'open' && w.left !== null && w.left <= 3) { score += 500 - w.left * 50; reasons.push(`Còn ${w.left} ngày trong khoảng nên đăng`); }
    else if (w.kind === 'open' && w.left !== null) { score += 200 - Math.min(w.left, 60); reasons.push(`Đang đúng dịp, còn ${w.left} ngày`); }
    else if (w.kind === 'open') { score += 150; reasons.push('Đang đúng dịp'); }
    if (it.part) { score += 60; reasons.push('Phần trước đã đăng, nên đăng phần này sớm'); }
    if (it.taken) { score += 30; reasons.push('Đã đăng một phần nền tảng, đăng nốt'); }
    if (it.topic === HOT_TOPIC) { score += 40; reasons.push('Nhóm cảnh báo: kênh thấy chia sẻ nhiều'); }
    if (!it.wide) score += 10;
    live.push({ ...it, score, reasons, window: w });
  }
  live.sort((a, b) => b.score - a.score || b.stt - a.stt);
  const picks = [];
  // first pass: different topics, at most one landscape video (videos about to expire skip these checks); second pass: fill what is left
  for (const it of live) {
    if (picks.length >= limit) break;
    const urgent = it.window.kind === 'open' && it.window.left !== null && it.window.left <= 3;   // about to expire: never held back for variety
    if (!urgent && (picks.some(p => p.topic === it.topic) || (it.wide && picks.some(p => p.wide)))) continue;
    picks.push(it);
  }
  for (const it of live) { if (picks.length >= limit) break; if (!picks.includes(it)) picks.push(it); }
  picks.sort((a, b) => b.score - a.score || b.stt - a.stt);
  return { picks, late: late.sort((a, b) => a.stt - b.stt), early };
}

// Drafts first, oldest id first (so no draft goes stale).
export const pickPosts = (pending, limit) => [...pending].sort((a, b) => Number(a.ID) - Number(b.ID)).slice(0, Math.max(0, limit));
