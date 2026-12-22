export const budgetTripFields = [
  'departureDate', 'checkIn', 'checkOut', 'guests', 'children', 'rooms', 'departureAirport', 'arrivalAirport', 'currency',
];

// Planning ranges in USD for a return trip by private vehicle. Sources and date are in the My Journey journal.
const districtTransfers = {
  CUN: {
    playacar: [125, 165, 180],
    'playa-inland': [115, 155, 180],
    'playa-mujeres': [100, 110, 130],
    'costa-mujeres': [110, 135, 150],
    'puerto-morelos': [85, 110, 130],
    mayakoba: [160, 180, 200],
    'akumal-bay': [160, 200, 245],
  },
  TQO: {
    playacar: [310, 370, 400],
    'playa-inland': [310, 370, 400],
    'playa-mujeres': [470, 525, 640],
    'costa-mujeres': [420, 490, 500],
    'puerto-morelos': [375, 420, 525],
    mayakoba: [350, 445, 465],
    'akumal-bay': [295, 320, 375],
  },
};
const playaTransportAreas = new Set(['playacar', 'playa-inland']);
const paradiseRates = 'https://www.paradisetransfers.com/rates.html';
const ultramarRates = 'https://www.ultramarferry.com/es/tarifas';
// Indicative daily averages for both currencies from the same Bank of Canada observation.
const transferMxnFx = { date: '2026-12-21', cadPerPeso: 0.07213, cadPerDollar: 1.4394 };
const islandFerries = {
  holbox: {
    pier: 'Чикила́',
    route: 'Чикила́ → Хольбош',
    operator: 'Holbox Express',
    fareUrl: 'https://www.holboxexpressferry.com/es',
    adultReturn: 660,
    childNote: 'У Holbox Express детская категория зависит от возраста и роста. Проверьте её перед покупкой.',
    english: {
      pier: 'Chiquilá', route: 'Chiquilá to Holbox',
      childNote: 'Holbox Express bases child fares on age and height. Check the rules before you buy.',
    },
    ground: {
      CUN: { fares: [[6, 475]], url: 'https://yesmytransfer.com/cancun-airport-to-holbox-round-trip/' },
      TQO: { fares: [[3, 1002.24], [7, 1042.84]], url: 'https://canadatransfers.com/transfers-rate/tulum-airport/holbox' },
    },
  },
  'isla-mujeres': {
    pier: 'Пуэрто-Хуарес',
    route: 'Пуэрто-Хуарес → Исла-Мухерес',
    operator: 'Ultramar',
    fareUrl: ultramarRates,
    childNote: 'У Ultramar детская категория зависит от роста. Проверьте её перед покупкой.',
    english: {
      pier: 'Puerto Juárez', route: 'Puerto Juárez to Isla Mujeres',
      childNote: 'Ultramar bases child fares on height. Check the rules before you buy.',
    },
    ground: {
      CUN: { fares: [[2, 115], [7, 120]], url: paradiseRates },
      TQO: { fares: [[2, 450], [7, 460]], url: paradiseRates },
    },
  },
  cozumel: {
    pier: 'Плая-дель-Кармен',
    route: 'Плая-дель-Кармен → Косумель',
    operator: 'Ultramar',
    fareUrl: ultramarRates,
    childNote: 'У Ultramar детская категория зависит от роста.',
    english: {
      pier: 'Playa del Carmen', route: 'Playa del Carmen to Cozumel',
      childNote: 'Ultramar bases child fares on height.',
    },
    ground: {
      CUN: { fares: [[7, 218.08]], url: 'https://canadatransfers.com/transfers-rate/cancun-airport/playa-del-carmen' },
      TQO: { fares: [[3, 416.44], [7, 432.68]], url: 'https://canadatransfers.com/transfers-rate/tulum-airport/playa-del-carmen' },
    },
  },
};
export const journeyPrefillVersion = 2;

export function journeyBudgetDestination(config, { id, name }) {
  if (Object.hasOwn(config.areas, id)) return config;
  const area = { manualPricing: true };
  if (playaTransportAreas.has(id)) area.transportFactor = config.areas.playa.transportFactor;

  const transfers = { ...config.transfers };
  for (const [airport, areas] of Object.entries(districtTransfers)) {
    if (Object.hasOwn(areas, id)) transfers[airport] = { ...transfers[airport], [id]: { private: areas[id] } };
  }
  const labels = Object.fromEntries(['ru', 'en', 'ua'].map(language => {
    const existing = config.labels?.[language];
    return [language, { ...existing, area: { ...existing?.area, [id]: name } }];
  }));
  const island = id === 'holbox' ? id : id.startsWith('isla-mujeres-') ? 'isla-mujeres' : id.startsWith('cozumel-') ? 'cozumel' : '';
  return { ...config, areas: { [id]: area }, labels, transfers, ferry: islandFerries[island], transferMxnFx };
}

function flightSources(budgets, variantId) {
  return Object.entries(budgets || {})
    .filter(([id]) => id !== variantId)
    .map(([, record]) => record?.input || record?.snapshot?.input)
    .filter(input => input?.flightMode === 'custom' && typeof input.quoteContexts?.flights?.confirmedAt === 'string')
    .sort((left, right) => right.quoteContexts.flights.confirmedAt.localeCompare(left.quoteContexts.flights.confirmedAt));
}

function copyQuote(input, source, category, priceField, fields) {
  const copy = { ...input };
  for (const key of fields) copy[key] = source[key];
  for (const key of ['moneyLocales', 'moneyConfirmations', 'moneyOrigins']) {
    if (Object.hasOwn(source[key] || {}, priceField)) copy[key] = { ...input[key], [priceField]: source[key][priceField] };
  }
  copy.quoteContexts = { ...input.quoteContexts, [category]: source.quoteContexts[category] };
  return copy;
}

export function initialBudgetInput({ draft, variantId, previous, area, destination, mealPlanReviewed, prefillVersion, hasSnapshot, engine }) {
  const shared = draft.budgetTrip || {};
  const previousSettings = { ...previous };
  // Earlier Journey drafts could inherit a meal plan from the district.
  if (!mealPlanReviewed && (previousSettings.stayMode !== 'custom' || !previousSettings.quoteContexts?.stay)) {
    delete previousSettings.board;
  }
  const district = destination.areas[area];
  const localCosts = ['transfer', 'food', 'transport', 'activities'];
  // Earlier drafts opened these districts with all four costs unset. Keep any entered local costs or choices.
  if (district.manualPricing && !prefillVersion && localCosts.every(cost =>
    previousSettings[`${cost}Mode`] === 'unknown' && previousSettings[`${cost}Price`] === '')) {
    for (const cost of localCosts) delete previousSettings[`${cost}Mode`];
  }
  if (destination.journeyFlightEstimate && !hasSnapshot && prefillVersion !== journeyPrefillVersion) {
    for (const cost of ['flight', 'stay']) {
      if (previousSettings[`${cost}Mode`] === 'unknown' && !previousSettings[`${cost}Price`]
        && !previousSettings.quoteContexts?.[cost === 'flight' ? 'flights' : 'stay']) {
        delete previousSettings[`${cost}Mode`];
      }
    }
  }
  let input = engine.createDefaultInput({
    departureAirport: 'OTHER', departureDate: '', checkIn: '', checkOut: '', transferMode: 'unknown',
    ...(district.manualPricing ? { stayMode: destination.planningStay ? 'estimate' : 'unknown', feesMode: 'unknown' } : {}),
    ...(Number.isFinite(district.transportFactor) ? {} : { transportMode: 'unknown' }),
    board: 'unknown',
    ...previousSettings, ...shared, currency: previousSettings.currency || shared.currency || destination.baseCurrency, area,
  }, destination);

  const reused = [];
  if (input.flightMode === 'unknown' && input.flightPrice === '' && !input.quoteContexts?.flights && input.departureDate && input.checkOut) {
    for (const source of flightSources(draft.budgets, variantId)) {
      const route = { ...input };
      // Drafts saved before airports became shared may have the route only in the confirmed airfare.
      for (const field of ['departureAirport', 'arrivalAirport']) {
        if (!(field in shared) && !(field in previousSettings)) route[field] = source[field];
      }
      const withFlight = copyQuote(route, source, 'flights', 'flightPrice', ['flightMode', 'flightPrice', 'flightPriceBasis']);
      if (engine.assessQuote(withFlight, 'flights').status !== 'confirmed') continue;
      input = withFlight;
      reused.push('flights');

      if (input.baggageIncluded && input.baggagePrice === '' && !input.quoteContexts?.baggage
          && !source.baggageIncluded && source.quoteContexts.baggage) {
        const withBaggage = copyQuote(input, source, 'baggage', 'baggagePrice', ['baggageIncluded', 'baggagePrice', 'baggagePriceBasis']);
        if (engine.assessQuote(withBaggage, 'baggage').status === 'confirmed') {
          input = withBaggage;
          reused.push('baggage');
        }
      }
      break;
    }
  }

  const arrivalGap = engine.calendarDaysBetween(input.departureDate, input.checkIn);
  if (!Object.hasOwn(previousSettings, 'flightMode') && input.flightMode === 'unknown'
      && (destination.journeyFlightEstimate
        || (arrivalGap >= 0 && arrivalGap <= 2 && destination.flightRanges[input.arrivalAirport]?.[input.departureAirport]))) {
    input.flightMode = 'estimate';
  }
  if (!Object.hasOwn(previousSettings, 'transferMode')
      && destination.transfers[input.arrivalAirport]?.[area]?.private) {
    input.transferMode = 'private';
  }
  return { input, reused };
}
