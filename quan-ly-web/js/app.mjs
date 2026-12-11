// Entry point: menu, routing, reload. To add a page: create pages/<name>.mjs and import it here.
import { state, pages, el, load, afterSave, posted, live, today } from './core.mjs';
import { NAMES } from './config.mjs';
import './pages/overview.mjs';
import './pages/videos.mjs';
import './pages/calendar.mjs';
import './pages/stats.mjs';
import './pages/cleanup.mjs';

function chrome() {
  document.getElementById('menu').replaceChildren(...pages.map(p => {
    const count = p.count?.();
    return el('a', { href: '#/' + p.id, className: p.id === state.page ? 'on' : '' }, p.title, count ? el('span', { textContent: String(count) }) : null);
  }));
  document.getElementById('stats').textContent = [`${state.videos.length} video, ${state.videos.filter(posted).length} đã đăng`,
    ...NAMES.map(n => `${n}: ${state.videos.filter(v => live(v, n)).length}`)].join('\n');
}
function render() {
  const [, id, selected = ''] = location.hash.split('/');
  const page = pages.find(p => p.id === id) || pages.find(p => p.id === 'videos');
  state.page = page.id;
  if (selected && selected !== state.selected) { state.selected = selected; state.tab = ''; state.status = ''; }
  chrome();
  afterSave(() => { chrome(); page.saved?.(); });
  document.getElementById('page').replaceChildren(...page.render());
}
addEventListener('hashchange', render);
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', e => e.preventDefault());
document.addEventListener('reload', async () => { await load(); render(); });
let day = today();
// a new day can turn a scheduled post into a posted one even though no file changed
addEventListener('focus', async () => { const changed = await load(); if (changed || day !== today()) { day = today(); render(); } });
load().then(render);
