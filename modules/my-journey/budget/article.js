import './travel-radar-budget.js';

const mount = document.querySelector('[data-mj-article-budget]');

if (mount) {
  window.TravelRadarBudget.mount(mount, {
    language: 'ru',
    context: 'article',
    currentArticleUrl: location.href,
    ratesUrl: new URL('./lodging-rates-2027.json', import.meta.url).href,
    openTrip: true,
    initialValues: {
      departureAirport: 'OTHER', arrivalAirport: 'CUN', area: 'cancun-hotel',
      departureDate: '', checkIn: '', checkOut: '', flightMode: 'unknown', stayMode: 'unknown',
    },
  });
}
