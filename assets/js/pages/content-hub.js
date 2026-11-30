import { readState, stateHash, scoreRecord } from './content-hub-search.mjs';

const root = document.querySelector('[data-content-hub]');
// Prevent the browser from restoring an unfiltered document before the index
// arrives. BFCache returns do not execute this module a second time.
const returning = root && performance.getEntriesByType('navigation')[0]?.type === 'back_forward' &&
  history.state?.contentHub?.path === location.pathname && history.state.contentHub.hash === location.hash;
if (returning) history.scrollRestoration = 'manual';
if (root) start().catch(error => {
  // A failed enhancement must leave the complete static catalog usable.
  document.querySelectorAll('.content-card').forEach(card => { card.hidden = false; });
  root.querySelector('.hub-controls').hidden = true;
  document.querySelector('.hub-results').hidden = true;
  document.querySelector('.hub-empty').hidden = true;
  root.querySelector('.hub-fallback').hidden = false;
  history.scrollRestoration = 'auto';
  console.warn('Catalog search unavailable:', error.message);
});

async function start() {
  const copy = JSON.parse(document.getElementById('hub-copy').textContent);
  const response = await fetch(root.dataset.index);
  if (!response.ok) throw new Error(`Index HTTP ${response.status}`);
  const index = await response.json();
  if (!Array.isArray(index.records)) throw new Error('Invalid index');
  const records = new Map();
  for (const r of index.records) {
    if (!r || typeof r.slug !== 'string' || records.has(r.slug) || r.lang !== root.dataset.lang ||
        !Array.isArray(r.catalog_directions) || !r.catalog_directions.length ||
        !r.catalog_directions.includes(r.country) ||
        new Set(r.catalog_directions).size !== r.catalog_directions.length ||
        (r.catalog_directions.includes('generic') && r.catalog_directions.length !== 1) ||
        r.catalog_directions.some(d => !['mexico', 'egypt', 'turkey', 'dominican-republic', 'caribbean', 'generic'].includes(d)) ||
        !r.search_fields || ['title', 'metadata', 'description'].some(k =>
          !Array.isArray(r.search_fields[k]) || r.search_fields[k].some(v => typeof v !== 'string'))) {
      throw new Error('Invalid catalog record');
    }
    records.set(r.slug, r);
  }
  const cards = [...document.querySelectorAll('a.content-card[data-slug]')];
  const section = root.dataset.section;
  const scoped = index.records.filter(r => section === 'all' || r.primary_section === section);
  if (scoped.length !== cards.length || new Set(cards.map(c => c.dataset.slug)).size !== cards.length ||
      cards.some(c => !records.has(c.dataset.slug) || !scoped.includes(records.get(c.dataset.slug)))) {
    throw new Error('Static cards and index disagree');
  }
  const entries = cards.map((card, order) => ({ card, order, record: records.get(card.dataset.slug) }));
  const grid = document.querySelector('.destinations-grid');
  const input = root.querySelector('input');
  const select = root.querySelector('select');
  const directions = [...select.options].map(o => o.value).filter(Boolean);
  const toggle = root.querySelector('.hub-filter-toggle');
  const panel = root.querySelector('.hub-direction');
  const results = document.querySelector('.hub-results');
  const count = results.querySelector('[role="status"]');
  const active = results.querySelector('.hub-active');
  const reset = results.querySelector('.hub-reset');
  const general = results.querySelector('.hub-general');
  const empty = document.querySelector('.hub-empty');
  const clearDirection = empty.querySelector('button');
  const nav = document.querySelector('.quick-nav-list');
  let state = readState(location.hash, directions);
  let timer, composing = false, lastSignature = '', keyboardCard = '';
  const historyWrite = payload => {
    try { history.replaceState({ ...history.state, contentHub: payload }, '', location.href); } catch { /* private browsing */ }
  };
  function syncLinks() {
    document.querySelectorAll('a[data-hub-link]').forEach(link => {
      const url = new URL(link.href);
      url.hash = stateHash(state);
      link.href = url.pathname + url.search + url.hash;
    });
    general.href = location.pathname + stateHash({ ...state, direction: 'generic' });
    window.dispatchEvent(new Event('contenthub:statechange'));
  }
  function updateAddress() {
    const hash = stateHash(state, location.hash);
    try { history.replaceState({ ...history.state, contentHub: { ...history.state?.contentHub, hash } }, '', location.pathname + location.search + hash); } catch { /* filters still work */ }
    syncLinks();
  }
  function chip(text, remove) {
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'hub-chip';
    button.textContent = `${text} ×`;
    button.setAttribute('aria-label', `${copy.remove}: ${text}`);
    button.addEventListener('click', remove);
    active.append(button);
  }
  function render() {
    const signature = JSON.stringify(state);
    if (signature === lastSignature) { syncLinks(); return; }
    lastSignature = signature;
    let matches = 0, genericCount = 0;
    const ranked = entries.map(entry => ({ ...entry, score: scoreRecord(entry.record, state.q) }));
    for (const item of ranked) {
      const searchMatch = item.score >= 0;
      const directionMatch = !state.direction || item.record.catalog_directions.includes(state.direction);
      item.card.hidden = !(searchMatch && directionMatch);
      if (!item.card.hidden) matches++;
      if (searchMatch && item.record.country === 'generic') genericCount++;
    }
    ranked.sort((a, b) => (state.q ? b.score - a.score : 0) || a.order - b.order);
    // One batch; preserve the actual anchors and their focus/listeners.
    const fragment = document.createDocumentFragment();
    ranked.forEach(item => fragment.append(item.card));
    grid.append(fragment);
    count.textContent = `${copy.results}: ${matches} / ${cards.length}`;
    results.querySelector('.hub-order').textContent = state.q ? copy.relevance : copy.order;
    active.replaceChildren();
    if (state.q) chip(`“${state.q}”`, () => { input.value = ''; change({ q: '' }); input.focus(); });
    if (state.direction) chip(copy.geo[state.direction], () => { change({ direction: '' }); input.focus(); });
    reset.hidden = !state.q && !state.direction;
    toggle.textContent = `${copy.filters}${state.direction ? ' (1)' : ''}`;
    general.hidden = !state.direction || state.direction === 'generic' || !genericCount;
    general.textContent = `${copy.general} (${genericCount})`;
    empty.hidden = matches !== 0;
    clearDirection.hidden = !state.direction;
    select.value = state.direction;
    updateAddress();
  }
  function change(patch) { state = { ...state, ...patch }; render(); }
  function flush() {
    clearTimeout(timer);
    if (!composing) change({ q: input.value.trim().slice(0, 200) });
  }
  input.value = state.q;
  input.addEventListener('compositionstart', () => { composing = true; clearTimeout(timer); });
  input.addEventListener('compositionend', () => { composing = false; flush(); });
  input.addEventListener('input', () => { if (!composing) { clearTimeout(timer); timer = setTimeout(flush, 150); } });
  root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); flush(); });
  select.addEventListener('change', () => { const direction = select.value; flush(); change({ direction }); });
  reset.addEventListener('click', () => { clearTimeout(timer); input.value = ''; change({ q: '', direction: '' }); input.focus(); });
  clearDirection.addEventListener('click', () => change({ direction: '' }));
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(expanded)); panel.classList.toggle('is-open', expanded);
  });
  function remember() {
    const anchor = [...entries].filter(e => !e.card.hidden && e.card.getBoundingClientRect().bottom > 0)
      .sort((a, b) => a.card.getBoundingClientRect().top - b.card.getBoundingClientRect().top)[0];
    historyWrite({ hash: location.hash, path: location.pathname, y: scrollY,
      anchor: anchor?.record.slug, offset: anchor?.card.getBoundingClientRect().top, focus: keyboardCard });
  }
  function leaving(event) {
    const link = event.target.closest('a');
    if (!link) return;
    flush();
    if (link.matches('.content-card')) keyboardCard = event.detail === 0 ? link.dataset.slug : '';
    remember();
  }
  document.addEventListener('click', leaving, true);
  document.addEventListener('auxclick', leaving, true);
  window.addEventListener('pagehide', remember);
  function fromAddress() { state = readState(location.hash, directions); input.value = state.q; render(); }
  window.addEventListener('hashchange', fromAddress);
  window.addEventListener('popstate', fromAddress);
  window.addEventListener('pageshow', event => { if (event.persisted) syncLinks(); });

  const saved = history.state?.contentHub;
  root.querySelector('.hub-controls').hidden = false;
  results.hidden = false;
  render();
  // On BFCache the existing DOM and browser position are already correct. Only
  // reconstruct on a fresh document reached through Back/Forward.
  if (returning) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const anchor = entries.find(e => e.record.slug === saved.anchor && !e.card.hidden)?.card;
      const y = anchor && Number.isFinite(saved.offset) ? scrollY + anchor.getBoundingClientRect().top - saved.offset : saved.y;
      if (Number.isFinite(y)) scrollTo(0, y);
      entries.find(e => e.record.slug === saved.focus && !e.card.hidden)?.card.focus({ preventScroll: true });
      history.scrollRestoration = 'auto';
    }));
  }
  function navOverflow() {
    const overflow = nav.scrollWidth > nav.clientWidth + 2;
    document.querySelector('.hub-scroll-hint').hidden = !overflow;
    nav.classList.toggle('is-overflowing', overflow);
  }
  new ResizeObserver(navOverflow).observe(nav);
  navOverflow();
}
