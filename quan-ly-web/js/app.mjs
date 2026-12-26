// Entry point: menu, routing, reload. To add a page: create pages/<name>.mjs and import it here.
import { state, pages, el, load, afterSave, posted, live, today, remember } from './core.mjs';
import { NAMES } from './config.mjs';
import './pages/overview.mjs';
import './pages/videos.mjs';
import './pages/agents.mjs';
import './pages/baocao.mjs';

function chrome() {
  document.getElementById('menu').replaceChildren(...pages.map(p => {
    const count = p.count?.();
    return el('a', { href: '#/' + p.id, className: p.id === state.page ? 'on' : '' }, p.title, count ? el('span', { textContent: String(count) }) : null);
  }));
  document.getElementById('stats').textContent = [`${state.videos.length} video, ${state.videos.filter(posted).length} đã đăng`,
    ...NAMES.map(n => `${n}: ${state.videos.filter(v => live(v, n)).length}`)].join('\n');
}
function render() {
  const [, hashId, hashSelected = ''] = location.hash.split('/');
  const id = hashId || state.page, selected = hashId ? hashSelected : (hashSelected || (id === 'videos' ? state.selected : ''));
  // old links: the board, the landscape page and the calendar now live inside the Video page
  if (id === 'baidang') { location.hash = '#/overview'; return; }
  if (id === 'calendar') state.view = 'calendar';
  if (id === 'ngang') { state.view = 'list'; state.orient = 'h'; state.status = ''; }
  const page = pages.find(p => p.id === id) || pages.find(p => p.id === 'videos');
  state.page = page.id;
  if (selected && selected !== state.selected) { state.selected = selected; state.tab = ''; state.status = ''; }
  chrome();
  afterSave(() => { chrome(); page.saved?.(); });
  document.getElementById('page').replaceChildren(...page.render());
  if (location.hash !== '#/' + page.id + (page.id === 'videos' && state.selected ? '/' + state.selected : '')) history.replaceState(null, '', '#/' + page.id + (page.id === 'videos' && state.selected ? '/' + state.selected : ''));
  remember();
}
addEventListener('hashchange', render);
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', e => e.preventDefault());
document.addEventListener('reload', async () => { await load(); render(); });
let day = today();
// a new day can turn a scheduled post into a posted one even though no file changed
addEventListener('focus', async () => { const changed = await load(); if (changed || day !== today()) { day = today(); render(); } });
load().then(render);
