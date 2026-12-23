// Ideas (NGHIEN-CUU-Y-TUONG.csv) as the pages need them: source-check state, posting windows. Loaded once, refreshed on demand.
import { ideaByVideo } from './logic.mjs';
let list = [], map = {}, loading = null;
export const allIdeas = () => list;
export const ideaOf = stt => map[Number(stt)];
export function loadIdeas(force = false) {
  if (!loading || force) loading = fetch('/api/research').then(r => r.json()).then(d => { list = d.ideas || []; map = ideaByVideo(list); }).catch(() => { /* pages still work without ideas */ });
  return loading;
}
