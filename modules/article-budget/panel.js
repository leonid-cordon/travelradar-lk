// The article owns the disclosure. The shared calculator owns its form and maths.
const panel = document.querySelector('#calculator .cb-panel');
if (panel) {
  const mount = panel.querySelector('[data-mj-article-budget]');
  const note = panel.querySelector('[role="status"]');
  const retry = panel.querySelector('[data-retry]');
  const summary = panel.querySelector('summary');
  const base = '/modules/my-journey/budget/';
  const language = document.documentElement.lang.split('-')[0];
  let pending = false;
  let calculator;
  async function activate() {
    if (!panel.open || pending || calculator) return;
    pending = true;
    retry.hidden = true;
    note.hidden = false;
    note.textContent = note.dataset.loading;
    try {
      await import(base + 'travel-radar-budget.js');
      if (!panel.open) return;
      calculator = window.TravelRadarBudget.mount(mount, {
        context: 'article', language: language === 'uk' ? 'ua' : language,
        currentArticleUrl: location.href,
        ratesUrl: new URL(base + 'lodging-rates-2027.json', location.origin).href,
        openTrip: true,
        initialValues: {
          departureAirport: 'OTHER', arrivalAirport: 'CUN', area: 'cancun-hotel',
          departureDate: '', checkIn: '', checkOut: '',
          flightMode: 'unknown', stayMode: 'unknown'
        }
      });
      note.hidden = true;
    } catch (error) {
      note.textContent = note.dataset.error;
      retry.hidden = false;
      console.error(error);
    } finally { pending = false; }
  }
  panel.addEventListener('toggle', activate);
  retry.addEventListener('click', () => location.reload());
  panel.querySelector('[data-fold]').addEventListener('click', () => {
    panel.open = false;
    summary.focus({preventScroll:true});
    document.getElementById('calculator').scrollIntoView({block:'start'});
  });
  activate();
}
