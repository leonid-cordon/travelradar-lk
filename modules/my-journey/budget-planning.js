import { intlLocale, language } from './locale.js';

const guide = name => `https://travelradarlk.com/${language === 'ru' ? 'ru' : 'en'}/content/${name}`;

const cancunBudget = guide('cancun-budget-2026');
const cancunHotels = guide('best-budget-mid-range-hotels-cancun-hotel-zone');
const tulumHotels = guide('where-to-stay-in-tulum-beach-zone-vs-town-vs-aldea-zama');
const playaHotels = guide('best-budget-all-inclusive-playa-del-carmen');
const northernResorts = guide('best-adults-only-resorts-playa-mujeres-costa-mujeres');
const resortGuide = guide('cancun-riviera-maya-punta-cana-all-inclusive');
const luxuryResorts = guide('best-luxury-resorts-riviera-maya');
const akumalHotels = guide('best-resorts-akumal-snorkeling-turtles');
const islaHotels = guide('best-hotels-isla-mujeres');
const cozumelResorts = guide('best-all-inclusive-resorts-cozumel');

// Approximate USD per night for one room and two adults. Editorial guide bands
// are kept apart from the monthly hotel observations and live booking prices.
const districts = {
  'cancun-hotel': [130, 230, cancunHotels, 'room-only'],
  'cancun-downtown': [40, 80, cancunBudget, 'room-only'],
  playa: [70, 90, playaHotels, 'room-only'],
  'tulum-town': [60, 180, tulumHotels, 'room-only'],
  'tulum-beach': [200, 450, tulumHotels, 'room-only'],
  'tulum-aldea': [120, 280, tulumHotels, 'room-only'],
  'playa-mujeres': [650, 1000, northernResorts, 'all-inclusive'],
  'costa-mujeres': [450, 1000, northernResorts, 'all-inclusive'],
  playacar: [220, 260, playaHotels, 'all-inclusive'],
  'playa-inland': [70, 90, playaHotels, 'room-only'],
  'puerto-morelos': [70, 180, guide('where-to-stay-puerto-morelos-hotels'), 'room-only'],
  mayakoba: [700, 2200, luxuryResorts, 'room-only'],
  'akumal-bay': [150, 260, akumalHotels, 'room-only'],
  'isla-mujeres-norte': [180, 400, islaHotels, 'room-only'],
  'isla-mujeres-centro': [80, 180, islaHotels, 'room-only'],
  holbox: [150, 300, guide('best-hotels-holbox'), 'room-only'],
  'cozumel-san-miguel': [80, 150, guide('best-hotels-dive-resorts-cozumel'), 'room-only'],
  'cozumel-north': [250, 400, cozumelResorts, 'all-inclusive'],
  'cozumel-south': [180, 400, cozumelResorts, 'all-inclusive'],
};

const hotelExamples = {
  'hyatt-ziva-cancun': [270, 460, resortGuide, 'all-inclusive'],
  'fairmont-mayakoba': [700, 1500, luxuryResorts, 'room-only'],
  'banyan-tree-mayakoba': [900, 2200, luxuryResorts, 'room-only'],
  'secrets-akumal': [400, 650, akumalHotels, 'all-inclusive'],
};

const money = new Intl.NumberFormat(intlLocale, {
  style: 'currency', currency: 'USD', currencyDisplay: 'code', maximumFractionDigits: 0,
});

export function journeyStayGuide(area, hotel) {
  const comparable = hotel?.id && Object.hasOwn(hotelExamples, hotel.id) ? hotelExamples[hotel.id] : null;
  const record = comparable || (Object.hasOwn(districts, area) ? districts[area] : null);
  if (!record) return null;
  const [low, high, url, board] = record;
  return { range: [low, (low + high) / 2, high], url, board, scope: comparable ? 'hotel' : 'area' };
}

export function journeyBudgetExample(lodging, flightRange) {
  if (!lodging || !flightRange) return '';
  const [stayLow, , stayHigh] = lodging.range;
  const [flightLow, , flightHigh] = flightRange;
  const range = (low, high) => `${money.format(low)} – ${money.format(high)}`;
  const stayCost = range(stayLow * 7, stayHigh * 7);
  const flightCost = range(flightLow * 2, flightHigh * 2);
  const total = range(stayLow * 7 + flightLow * 2, stayHigh * 7 + flightHigh * 2);
  if (language === 'en') return `
    <p><strong>Sample trip: 7 nights for two adults, one room</strong></p>
    <p>Lodging: ${stayCost} · Round-trip airfare from New York (JFK) to Cancún: ${flightCost}</p>
    <p><strong>Lodging and airfare: ${total}</strong></p>
    <p>Use this range as a starting point. Enter your dates, departure airport, and group size for your own estimate.
      <a class="mj-guide" href="${lodging.url}" target="_blank" rel="noopener">See the lodging price guide</a>
    </p>`;
  return `
    <p><strong>Пример на 7 ночей для двоих · 1 номер</strong></p>
    <p>Жильё ${stayCost} · Перелёт из Нью-Йорка (JFK) до Канкуна и обратно ${flightCost}</p>
    <p><strong>Жильё и перелёт вместе ${total}</strong></p>
    <p>Ориентир для планирования. Укажите свои даты, аэропорт и состав поездки.
      <a class="mj-guide" href="${lodging.url}" target="_blank" rel="noopener">Источник по жилью</a>
    </p>`;
}
