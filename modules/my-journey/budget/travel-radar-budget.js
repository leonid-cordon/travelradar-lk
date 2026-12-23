/* Travel Radar LK · Mexico Budget 2.1.0 · built from src/ · no runtime dependencies */
(function(global) {
'use strict';

const factories = {
"src/mexico.js": function(exports, require) {
'use strict';
/**
 * Mexico configuration, independent from the calculation and translated UI.
 * Non-lodging allowances here are deliberately illustrative. Housing prices
 * come only from the separate monthly lodging dataset or explicit own quotes.
 * USD/CAD is a dated Bank of Canada indicative daily-average snapshot.
 */
const mexicoConfig = {
  id: 'mexico',
  countryCode: 'MX',
  version: 'mx-nonlodging-demo-2026-12-14',
  modelVersion: 'mx-2.1',
  calculationVersion: '2.1.0',
  releaseDate: '2026-12-14',
  rateReviewDate: null,
  dataStatus: 'demo',
  visitorTaxUrl: 'https://visitax.gob.mx/sitio/',
  baseCurrency: 'USD',
  defaults: { departureAirport: 'MIA', arrivalAirport: 'CUN', area: 'cancun-hotel', style: 'comfort' },
  currencies: ['USD', 'CAD'],
  fx: {
    version: 'boc-usdcad-2026-12-11',
    base: 'USD',
    rates: { USD: 1, CAD: 1.4371 },
    source: 'Bank of Canada — daily exchange rates',
    url: 'https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates-/',
    date: '2026-12-11',
    reviewedAt: '2026-12-13',
    status: 'verified-snapshot',
    purpose: 'indicative-daily-average',
  },
  limits: { guests: 16, children: 10, rooms: 8, nights: 60, money: 1000000, reserve: 50 },
  arrivalAirports: ['CUN', 'TQO'],
  arrivalWarnings: { TQO: ['tqoSchedule'] },
  departureAirports: ['JFK', 'MIA', 'LAX', 'DFW', 'IAH', 'ATL', 'ORD', 'YYZ', 'YUL', 'YYC', 'YVR', 'EUR', 'OTHER'],
  styles: ['budget', 'comfort', 'resort'],
  flightRanges: {
    // USD / traveler / return; not claims about direct-service availability.
    CUN: {
      JFK: [310, 450, 650], MIA: [220, 340, 500], LAX: [340, 500, 740],
      DFW: [260, 390, 580], IAH: [240, 360, 540], ATL: [260, 400, 590],
      ORD: [290, 430, 630], YYZ: [330, 470, 690], YUL: [350, 490, 710],
      YYC: null, YVR: null, EUR: [650, 880, 1250], OTHER: null,
    },
    TQO: {
      JFK: [350, 500, 760], MIA: [260, 390, 590], LAX: null,
      DFW: [300, 430, 650], IAH: [280, 410, 620], ATL: [300, 450, 680],
      ORD: null, YYZ: [370, 530, 800], YUL: null,
      YYC: null, YVR: null, EUR: null, OTHER: null,
    },
  },
  areas: {
    'cancun-hotel': { transportFactor: 1.0 },
    'cancun-downtown': { transportFactor: 0.85 },
    playa: { transportFactor: 0.8 },
    'tulum-town': { transportFactor: 1.25 },
    'tulum-beach': { transportFactor: 1.6 },
    'tulum-aldea': { transportFactor: 1.3 },
  },
  transfers: {
    // private: USD / vehicle (≤6 travelers) / return; shared: USD / person / return.
    CUN: {
      'cancun-hotel': { private: [65, 90, 125], shared: [26, 38, 55] },
      'cancun-downtown': { private: [55, 75, 105], shared: [20, 30, 45] },
      playa: { private: [105, 145, 200], shared: [40, 58, 80] },
      'tulum-town': { private: [165, 220, 310], shared: [55, 78, 110] },
      'tulum-beach': { private: [185, 245, 345], shared: [65, 90, 125] },
      'tulum-aldea': { private: [175, 230, 325], shared: [60, 84, 118] },
    },
    TQO: {
      'cancun-hotel': { private: [210, 285, 390], shared: [80, 110, 155] },
      'cancun-downtown': { private: [195, 265, 365], shared: [75, 100, 145] },
      playa: { private: [150, 205, 285], shared: [60, 85, 120] },
      'tulum-town': { private: [90, 125, 175], shared: [35, 50, 72] },
      'tulum-beach': { private: [110, 150, 210], shared: [45, 62, 88] },
      'tulum-aldea': { private: [100, 138, 195], shared: [40, 56, 80] },
    },
  },
  vehicleCapacity: 6,
  foodRanges: { budget: [22, 30, 42], comfort: [35, 48, 68], resort: [45, 62, 88] },
  mealCoverage: { 'room-only': 0, breakfast: 0.22, 'all-inclusive': 1, unknown: 0 },
  localTransportRanges: { low: [2, 4, 7], moderate: [6, 10, 17], high: [14, 23, 38] },
  activityRanges: { light: [5, 10, 18], balanced: [15, 24, 38], active: [30, 46, 70] },
  fees: { perRoomNight: [2, 4, 7] },
  season: {
    // An explicit DEMO sensitivity model; no date-based advance-booking urgency.
    festive: { flight: 1.3 },
    winter: { flight: 1.1 },
    shoulder: { flight: 1 },
    low: { flight: 0.9 },
  },
  seasonRules: [
    { from: '12-20', to: '01-05', key: 'festive' },
    { from: '01-06', to: '03-31', key: 'winter' },
    { from: '08-01', to: '10-31', key: 'low' },
  ],
  defaultSeason: 'shoulder',
  sources: {
    'demo-flights': { type: 'demo', checkedAt: null, unit: 'USD/person/return', note: 'Editorial demonstration ranges; route listed does not confirm service on selected dates.' },
    'demo-transfer': { type: 'demo', checkedAt: null, unit: 'USD/return', note: 'Demonstration private/shared airport-transfer allowance; no booking availability implied.' },
    'demo-food': { type: 'demo', checkedAt: null, unit: 'USD/person/day', note: 'Demonstration food allowance including arrival/departure days; prepaid meal coverage deducted once.' },
    'demo-local': { type: 'demo', checkedAt: null, unit: 'USD/person/day', note: 'Local travel excludes airport transfer and rental vehicle commitments.' },
    'demo-activities': { type: 'demo', checkedAt: null, unit: 'USD/person/day', note: 'Planning allowance, not admission prices.' },
    'demo-fees': { type: 'demo', checkedAt: null, unit: 'USD/room/night', note: 'Generic hotel/resort-extra allowance; VISITAX is separate and unknown unless supplied. No statutory tax amount is asserted.' },
    'manual-input': { type: 'traveler', checkedAt: null, unit: 'input currency', note: 'Traveler-supplied amount; verify scope with provider.' },
    'included-rate': { type: 'included', checkedAt: null, unit: 'already in fare/rate', note: 'Traveler states the expense is included in another price.' },
  },
};


exports["default"] = mexicoConfig;
exports["mexicoConfig"] = mexicoConfig;
},
"src/public-lodging-data.js": function(exports, require) {
'use strict';
// Generated from data/lodging-rates-2027.json by scripts/build.mjs. Do not edit by hand.
const publicLodgingData = {
  "schemaVersion": 1,
  "datasetVersion": "mx-lodging-2027-2026-12-14-a56d81882546",
  "asOf": "2026-12-14",
  "unit": "USD cents per room-night",
  "sourceKind": "hotel-direct",
  "stayProfile": {
    "style": "comfort",
    "adults": 2,
    "children": 0,
    "rooms": 1,
    "nights": 7,
    "board": "room-only",
    "cancellation": "refundable",
    "currency": "USD"
  },
  "rates": [
    {
      "area": "cancun-hotel",
      "period": "2027-01",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-02",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-03",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-04",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-05",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-06",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-07",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-08",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-09",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-10",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-11",
      "status": "unknown"
    },
    {
      "area": "cancun-hotel",
      "period": "2027-12",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-01",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-02",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-03",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-04",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-05",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-06",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-07",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-08",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-09",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-10",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-11",
      "status": "unknown"
    },
    {
      "area": "tulum-town",
      "period": "2027-12",
      "status": "unknown"
    }
  ]
};

exports["publicLodgingData"] = publicLodgingData;
},
"src/lodging.js": function(exports, require) {
'use strict';
/**
 * Versioned monthly lodging data, independent of the UI, FX and trip engine.
 * Pricing uses integer USD cents per room-night. An uncovered night leaves the
 * whole lodging line unknown; covered subtotals are explanatory only.
 */

const { publicLodgingData } = require("src/public-lodging-data.js");


const LODGING_SCHEMA_VERSION = 1;
const DEFAULT_LODGING_MAX_AGE_DAYS = 90;
const LODGING_UNIT = 'USD cents per room-night';
const DAY = 86400000;
const MAX_JSON_LENGTH = 1024 * 1024;
const MAX_CENTS = 100000000;
const MAX_ROWS = 2400;
const MODES = ['public', 'preview', 'test'];
const STATUSES = ['unknown', 'research-estimate', 'preview-estimate', 'test-estimate'];
const BOARDS = ['room-only', 'breakfast', 'all-inclusive', 'unknown'];
const CAPTURED_SCRIPT_URL = typeof document !== 'undefined' ? document.currentScript?.src || '' : '';

function freeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function text(value, limit = 160) { return typeof value === 'string' && value.trim().length > 0 && value.length <= limit; }
function stamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1900 || year > 2200) return NaN;
  const result = Date.UTC(year, month - 1, day), actual = new Date(result);
  return actual.getUTCFullYear() === year && actual.getUTCMonth() === month - 1 && actual.getUTCDate() === day ? result : NaN;
}
function monthValid(value) { return typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value) && Number.isFinite(stamp(value + '-01')); }
function nowDay(value) {
  const date = value instanceof Date ? value : new Date(value ?? Date.now());
  return Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : null;
}
function unique(values) { return [...new Set(values)]; }
function issue(code, path = '') { return { code, path }; }
function windowMatchesPeriod(window, period) {
  if (!monthValid(period)) return false;
  const monthStart = stamp(period + '-01');
  const [year, month] = period.split('-').map(Number);
  const nextMonth = Date.UTC(year, month, 1);
  return stamp(window.checkIn) < nextMonth && stamp(window.checkOut) > monthStart;
}
function publicationConfirmed(raw, rate) { return (rate.publicationStatus ?? raw.publicationStatus) === 'confirmed'; }
function sourceKind(raw, rate) { return rate.sourceKind || raw.sourceKind || (raw.scope === 'test-only' ? 'synthetic' : 'unspecified'); }
function normalizeMealEvidence(value, observationCount) {
  const count = v => Number.isSafeInteger(v) && v >= 0 && v <= 100000;
  if (!object(value) || !count(value.roomOnly) || !count(value.unspecified) ||
      value.roomOnly + value.unspecified !== observationCount) return null;
  const examples = [];
  for (const example of Array.isArray(value.examples) ? value.examples : []) {
    if (!object(example) || !['breakfast', 'all-inclusive'].includes(example.meals) ||
        !Number.isSafeInteger(example.lowCents) || !Number.isSafeInteger(example.highCents) ||
        example.lowCents < 1 || example.lowCents > example.highCents || example.highCents > MAX_CENTS ||
        !count(example.hotelCount) || example.hotelCount < 1 ||
        !count(example.observationCount) || example.observationCount < example.hotelCount ||
        examples.some(item => item.meals === example.meals)) continue;
    const { meals, lowCents, highCents, hotelCount, observationCount } = example;
    examples.push({ meals, lowCents, highCents, hotelCount, observationCount });
  }
  return { roomOnly: value.roomOnly, unspecified: value.unspecified, examples };
}
function scopedStatusAllowed(status, scope, mode) {
  if (status === 'unknown') return true;
  if (status === 'research-estimate') return scope === 'public';
  if (status === 'preview-estimate') return scope === 'internal-preview' && ['preview', 'test'].includes(mode);
  return status === 'test-estimate' && scope === 'test-only' && mode === 'test';
}
function staleReasons(rate, dataset, today, maxAgeDays) {
  const reasons = [], checkedAt = stamp(today);
  if (dataset.validThrough && checkedAt > stamp(dataset.validThrough)) reasons.push('datasetExpired');
  if (rate.validThrough && checkedAt > stamp(rate.validThrough)) reasons.push('rateExpired');
  if (Number.isFinite(stamp(rate.observedOn)) && (checkedAt - stamp(rate.observedOn)) / DAY > maxAgeDays) reasons.push('observationTooOld');
  return reasons;
}

/** Validate an object or JSON text. Expired data yields warnings and is never
 * used for pricing. Unconfirmed preview/test data cannot become public rates. */
function validateLodgingDataset(raw, { mode = 'public', now, maxAgeDays = DEFAULT_LODGING_MAX_AGE_DAYS } = {}) {
  const errors = [], warnings = [], checkedOn = nowDay(now);
  if (!MODES.includes(mode)) errors.push(issue('modeInvalid', 'mode'));
  if (!checkedOn) errors.push(issue('evaluationDateInvalid', 'now'));
  if (!Number.isInteger(maxAgeDays) || maxAgeDays < 0 || maxAgeDays > 3650) errors.push(issue('maxAgeInvalid', 'maxAgeDays'));
  if (typeof raw === 'string') {
    if (raw.length > MAX_JSON_LENGTH) errors.push(issue('datasetTooLarge', 'dataset'));
    else { try { raw = JSON.parse(raw.replace(/^\uFEFF/, '')); } catch { errors.push(issue('jsonInvalid', 'dataset')); } }
  }
  if (!object(raw)) errors.push(issue(raw == null ? 'datasetMissing' : 'datasetInvalid', 'dataset'));
  if (errors.length) return freeze({ valid: false, dataset: null, errors, warnings, mode, checkedOn });
  const scope = raw.scope || 'public';
  if (raw.schemaVersion !== LODGING_SCHEMA_VERSION) errors.push(issue('schemaVersionUnsupported', 'schemaVersion'));
  if (!text(raw.datasetVersion)) errors.push(issue('datasetVersionInvalid', 'datasetVersion'));
  if (raw.unit !== LODGING_UNIT) errors.push(issue('unitUnsupported', 'unit'));
  if (!['public', 'internal-preview', 'test-only'].includes(scope)) errors.push(issue('scopeInvalid', 'scope'));
  if (scope === 'internal-preview' && mode === 'public') errors.push(issue('previewNotPublic', 'scope'));
  if (scope === 'test-only' && mode !== 'test') errors.push(issue('testDataNotAllowed', 'scope'));
  if (raw.asOf != null && !Number.isFinite(stamp(raw.asOf))) errors.push(issue('asOfInvalid', 'asOf'));
  if (raw.asOf && Number.isFinite(stamp(raw.asOf)) && stamp(raw.asOf) > stamp(checkedOn)) errors.push(issue('asOfInFuture', 'asOf'));
  if (raw.validThrough != null && !Number.isFinite(stamp(raw.validThrough))) errors.push(issue('validThroughInvalid', 'validThrough'));
  if (raw.validThrough && raw.asOf && stamp(raw.validThrough) < stamp(raw.asOf)) errors.push(issue('validityBeforeObservation', 'validThrough'));
  if (raw.sourceKind !== undefined && !text(raw.sourceKind, 80)) errors.push(issue('sourceKindInvalid', 'sourceKind'));
  if (raw.caveat !== undefined && (typeof raw.caveat !== 'string' || raw.caveat.length > 5000)) errors.push(issue('caveatInvalid', 'caveat'));
  if (raw.planningNotes !== undefined && (!object(raw.planningNotes)
      || !['en', 'ru'].every(lang => typeof raw.planningNotes[lang] === 'string' && raw.planningNotes[lang].length <= 1800))) {
    errors.push(issue('caveatInvalid', 'planningNotes'));
  }
  if (raw.mandatoryChargesConfirmed !== undefined && typeof raw.mandatoryChargesConfirmed !== 'boolean') errors.push(issue('caveatInvalid', 'mandatoryChargesConfirmed'));
  const profile = raw.stayProfile;
  if (!object(profile)) errors.push(issue('profileMissing', 'stayProfile'));
  else {
    if (!text(profile.style, 40)) errors.push(issue('profileStyleInvalid', 'stayProfile.style'));
    for (const [field, minimum, maximum] of [['adults', 1, 16], ['children', 0, 16], ['rooms', 1, 8], ['nights', 1, 366]]) {
      if (!Number.isInteger(profile[field]) || profile[field] < minimum || profile[field] > maximum) errors.push(issue('profileCountInvalid', `stayProfile.${field}`));
    }
    if (!BOARDS.includes(profile.board)) errors.push(issue('profileBoardInvalid', 'stayProfile.board'));
    if (!text(profile.cancellation, 80)) errors.push(issue('profileCancellationInvalid', 'stayProfile.cancellation'));
    if (profile.currency !== 'USD') errors.push(issue('profileCurrencyUnsupported', 'stayProfile.currency'));
  }
  if (!Array.isArray(raw.rates) || raw.rates.length > MAX_ROWS) errors.push(issue('ratesInvalid', 'rates'));
  if (raw.exactStays !== undefined) {
    const publicObserved = scope === 'public' && raw.sourceKind === 'lodging-observed' && raw.publicationStatus === 'confirmed';
    if ((!publicObserved && scope !== 'internal-preview') || !Array.isArray(raw.exactStays) || raw.exactStays.length > MAX_ROWS) {
      errors.push(issue('ratesInvalid', 'exactStays'));
    } else {
      const windows = new Set();
      raw.exactStays.forEach((stay, index) => {
        const path = `exactStays[${index}]`;
        const start = stamp(stay?.checkIn), end = stamp(stay?.checkOut), observed = stamp(stay?.observedOn);
        if (!object(stay) || typeof stay.area !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(stay.area)
            || !Number.isInteger(profile?.nights) || end - start !== profile.nights * DAY
            || stay.checkIn.slice(0, 7) !== new Date(end - DAY).toISOString().slice(0, 7)
            || !Number.isFinite(observed) || observed > stamp(checkedOn) || observed > start
            || !Number.isSafeInteger(stay.totalCents) || stay.totalCents < profile.nights || stay.totalCents > MAX_CENTS) {
          errors.push(issue('rateInvalid', path));
          return;
        }
        const key = `${stay.area}|${stay.checkIn}|${stay.checkOut}`;
        if (windows.has(key)) errors.push(issue('duplicateRate', path));
        windows.add(key);
        if (publicObserved && (!Array.isArray(raw.rates) || !raw.rates.some(rate => object(rate) && rate.area === stay.area
            && rate.period === stay.checkIn.slice(0, 7) && rate.status === 'research-estimate'
            && Array.isArray(rate.stayWindows) && rate.stayWindows.some(window => object(window) && window.checkIn === stay.checkIn && window.checkOut === stay.checkOut)))) {
          errors.push(issue('rateInvalid', path));
        }
      });
    }
  }
  const seen = new Set();
  if (Array.isArray(raw.rates) && raw.rates.length <= MAX_ROWS) raw.rates.forEach((rate, index) => {
    const path = `rates[${index}]`;
    if (!object(rate)) { errors.push(issue('rateInvalid', path)); return; }
    if (!text(rate.area, 80) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(rate.area)) errors.push(issue('areaInvalid', path + '.area'));
    if (!monthValid(rate.period)) errors.push(issue('periodInvalid', path + '.period'));
    const key = `${rate.area}|${rate.period}`;
    if (seen.has(key)) errors.push(issue('duplicateRate', path));
    seen.add(key);
    if (!STATUSES.includes(rate.status)) errors.push(issue('statusUnsupported', path + '.status'));
    else if (!scopedStatusAllowed(rate.status, scope, mode)) errors.push(issue('statusScopeMismatch', path + '.status'));
    if (rate.status === 'unknown') {
      if (['lowCents', 'midCents', 'highCents'].some(key_ => rate[key_] !== undefined && rate[key_] !== null)) errors.push(issue('unknownRateContainsPrice', path));
      return;
    }
    if (!STATUSES.includes(rate.status)) return;
    for (const key_ of ['lowCents', 'midCents', 'highCents']) {
      if (!Number.isSafeInteger(rate[key_]) || rate[key_] <= 0 || rate[key_] > MAX_CENTS) errors.push(issue('centsInvalid', path + '.' + key_));
    }
    if (rate.lowCents > rate.midCents || rate.midCents > rate.highCents) errors.push(issue('rangeInvalid', path));
    if (!Number.isFinite(stamp(rate.observedOn))) errors.push(issue('observedOnInvalid', path + '.observedOn'));
    else if (stamp(rate.observedOn) > stamp(checkedOn)) errors.push(issue('observationInFuture', path + '.observedOn'));
    if (rate.validThrough != null && !Number.isFinite(stamp(rate.validThrough))) errors.push(issue('validThroughInvalid', path + '.validThrough'));
    if (rate.validThrough && stamp(rate.validThrough) < stamp(rate.observedOn)) errors.push(issue('validityBeforeObservation', path + '.validThrough'));
    for (const count of ['hotelCount', 'observationCount']) {
      if (rate[count] != null && (!Number.isInteger(rate[count]) || rate[count] < 1 || rate[count] > 100000)) errors.push(issue('sampleCountInvalid', path + '.' + count));
    }
    if (rate.hotelCount && rate.observationCount && rate.observationCount < rate.hotelCount) errors.push(issue('sampleCountMismatch', path));
    if (rate.stayWindows !== undefined && (!Array.isArray(rate.stayWindows) || rate.stayWindows.length > 1000)) errors.push(issue('stayWindowsInvalid', path + '.stayWindows'));
    else if (Array.isArray(rate.stayWindows)) rate.stayWindows.forEach((window, wi) => {
      if (!object(window) || !Number.isFinite(stamp(window.checkIn)) || !Number.isFinite(stamp(window.checkOut)) || stamp(window.checkOut) <= stamp(window.checkIn) || !windowMatchesPeriod(window, rate.period)) errors.push(issue('stayWindowInvalid', `${path}.stayWindows[${wi}]`));
    });
    if (rate.status === 'research-estimate') {
      if (!['hotel-direct', 'lodging-observed'].includes(sourceKind(raw, rate))) errors.push(issue('researchSourceUnconfirmed', path + '.sourceKind'));
      if (!publicationConfirmed(raw, rate)) errors.push(issue('publicationUnconfirmed', path + '.publicationStatus'));
      if (!Number.isInteger(rate.hotelCount) || !Number.isInteger(rate.observationCount) || !Array.isArray(rate.stayWindows) || !rate.stayWindows.length) errors.push(issue('researchEvidenceIncomplete', path));
    }
    for (const code of staleReasons(rate, raw, checkedOn, maxAgeDays)) warnings.push(issue(code, path));
  });
  const previewBoardConfirmed = scope === 'internal-preview' && profile?.boardConfirmed === true && profile.board !== 'unknown';
  if (scope === 'internal-preview') {
    warnings.push(issue('publicationUnconfirmed', 'scope'));
    if (!previewBoardConfirmed) warnings.push(issue('boardUncertain', 'stayProfile.board'));
  }
  if (scope === 'test-only') warnings.push(issue('syntheticData', 'scope'));
  if (errors.length) return freeze({ valid: false, dataset: null, errors, warnings, mode, checkedOn });
  // Project only aggregate fields; hotel identities and private proof documents
  // must not leak into the public calculation/export through extra JSON keys.
  const dataset = {
    schemaVersion: raw.schemaVersion, datasetVersion: raw.datasetVersion, scope,
    asOf: raw.asOf || null, unit: LODGING_UNIT, sourceKind: raw.sourceKind || (scope === 'test-only' ? 'synthetic' : 'unspecified'),
    publicationStatus: raw.publicationStatus === 'confirmed' ? 'confirmed' : 'unconfirmed',
    validThrough: raw.validThrough || null,
    planningRange: ['hotel', 'area'].includes(raw.planningRange) ? raw.planningRange : null,
    stayProfile: { style: profile.style, adults: profile.adults, children: profile.children, rooms: profile.rooms, nights: profile.nights, board: profile.board, cancellation: profile.cancellation, currency: 'USD',
      ...(profile.children === 1 && Number.isInteger(profile.childAge) && profile.childAge >= 0 && profile.childAge <= 17 ? { childAge: profile.childAge } : {}),
      ...(previewBoardConfirmed ? { boardConfirmed: true } : {}) },
    caveat: raw.caveat || '',
    ...(raw.planningNotes ? { planningNotes: { en: raw.planningNotes.en, ru: raw.planningNotes.ru } } : {}),
    ...(raw.mandatoryChargesConfirmed === false ? { mandatoryChargesConfirmed: false } : {}),
    ...(raw.exactStays ? { exactStays: raw.exactStays.map(({ area, checkIn, checkOut, observedOn, totalCents }) => ({
      area, checkIn, checkOut, observedOn, totalCents,
    })) } : {}),
    rates: raw.rates.map(rate => rate.status === 'unknown' ? { area: rate.area, period: rate.period, status: 'unknown' } : {
      area: rate.area, period: rate.period, status: rate.status,
      lowCents: rate.lowCents, midCents: rate.midCents, highCents: rate.highCents,
      observedOn: rate.observedOn, validThrough: rate.validThrough || null,
      hotelCount: rate.hotelCount ?? null, observationCount: rate.observationCount ?? null,
      stayWindows: (rate.stayWindows || []).map(window => ({ checkIn: window.checkIn, checkOut: window.checkOut })),
      ...(scope === 'internal-preview' ? { mealEvidence: normalizeMealEvidence(rate.mealEvidence, rate.observationCount) } : {}),
      sourceKind: sourceKind(raw, rate), publicationStatus: publicationConfirmed(raw, rate) ? 'confirmed' : 'unconfirmed'
    })
  };
  return freeze({ valid: true, dataset, errors: [], warnings, mode, checkedOn });
}

const publicLodgingDataset = freeze(clone(publicLodgingData));

function monthSegments(checkIn, checkOut) {
  const start = stamp(checkIn), end = stamp(checkOut), nights = (end - start) / DAY;
  if (!Number.isInteger(nights) || nights < 1 || nights > 366) return null;
  const months = [];
  for (let cursor = start; cursor < end; cursor += DAY) {
    const period = new Date(cursor).toISOString().slice(0, 7);
    const last = months[months.length - 1];
    if (last && last.period === period) last.nights += 1;
    else months.push({ period, nights: 1 });
  }
  return { nights, months };
}
function profileReasons(input, profile) {
  const adult = Number(input.adults ?? input.guests ?? 2);
  const children = Number(input.children ?? (input.hasChildren ? 1 : 0));
  const rooms = Number(input.rooms ?? 1), reasons = [];
  if (profile.style !== 'comfort' || profile.adults !== 2 || ![0, 1].includes(profile.children) || profile.rooms !== 1) reasons.push('referenceProfileUnsupported');
  if ((input.style || 'comfort') !== profile.style) reasons.push('styleNotCovered');
  if (!Number.isInteger(adult) || adult !== profile.adults || !Number.isInteger(rooms) || rooms !== profile.rooms) reasons.push('occupancyNotCovered');
  if (!Number.isInteger(children) || children !== profile.children) reasons.push('familyQuoteRequired');
  if ((input.board || 'room-only') !== profile.board) reasons.push('boardNotCovered');
  if (input.cancellation && input.cancellation !== profile.cancellation) reasons.push('cancellationNotCovered');
  return reasons;
}

/** Monthly evaluation in USD; the trip engine owns conversion and the budget.
 * If one night is unpriced, amountUSD is 0 and the WHOLE stay is unknown.
 * coveredSubtotalUSD is explanatory and must not be added as a complete stay. */
function getLodgingEstimate(input = {}, raw = null, options = {}) {
  const mode = options.mode || options.dataMode || 'public';
  const maxAgeDays = options.maxAgeDays ?? DEFAULT_LODGING_MAX_AGE_DAYS;
  const validation = raw?.valid !== undefined && Object.prototype.hasOwnProperty.call(raw, 'dataset')
    ? validateLodgingDataset(raw.valid ? raw.dataset : null, { ...options, mode, maxAgeDays })
    : validateLodgingDataset(raw, { ...options, mode, maxAgeDays });
  const dataset = validation.dataset, dates = monthSegments(input.checkIn, input.checkOut);
  const reasons = [], warnings = [];
  if (!dates) reasons.push('stayDatesInvalid');
  if (!validation.valid) reasons.push(...validation.errors.map(item => item.code));
  const profile = dataset?.stayProfile || null;
  const mismatches = profile ? profileReasons(input, profile) : [];
  reasons.push(...mismatches);
  if (dates && profile && dates.nights !== profile.nights) warnings.push('durationExtrapolation');
  const uncertainPreviewBoard = dataset?.scope === 'internal-preview' && !profile?.boardConfirmed;
  if (dataset?.scope === 'internal-preview') warnings.push('publicationUnconfirmed');
  if (uncertainPreviewBoard) warnings.push('boardUncertain');
  if (dataset?.scope === 'test-only') warnings.push('syntheticData');
  const exactStay = dates && !mismatches.length && dataset?.exactStays?.find(stay =>
    stay.area === input.area && stay.checkIn === input.checkIn && stay.checkOut === input.checkOut);
  const exactRate = exactStay && {
    status: dataset.scope === 'public' ? 'research-estimate' : 'preview-estimate', observedOn: exactStay.observedOn, hotelCount: 1, observationCount: 1,
    validThrough: dataset.rates.find(rate => rate.area === exactStay.area && rate.period === exactStay.checkIn.slice(0, 7))?.validThrough || null,
    stayWindows: [{ checkIn: exactStay.checkIn, checkOut: exactStay.checkOut }],
  };
  const months = (dates?.months || []).map(segment => {
    const rate = exactRate || dataset?.rates.find(row => row.area === input.area && row.period === segment.period);
    const unavailable = !dataset ? ['datasetUnavailable'] : mismatches.length ? mismatches : !rate ? ['monthNotCovered'] : rate.status === 'unknown' ? ['rateUnknown'] : staleReasons(rate, dataset, validation.checkedOn, maxAgeDays);
    const priced = unavailable.length === 0;
    const amount = field => priced ? exactStay?.totalCents ?? rate[field] * segment.nights : 0;
    return {
      period: segment.period, nights: segment.nights, status: priced ? rate.status : 'unknown',
      priced, reason: unavailable[0] || null, reasons: unavailable,
      lowCents: amount('lowCents'), midCents: amount('midCents'), highCents: amount('highCents'),
      perNight: priced && !exactStay ? { lowCents: rate.lowCents, midCents: rate.midCents, highCents: rate.highCents } : null,
      observedOn: rate?.observedOn || null, validThrough: rate?.validThrough || dataset?.validThrough || null,
      hotelCount: rate?.hotelCount ?? null, observationCount: rate?.observationCount ?? null,
      stayWindows: rate?.stayWindows || []
    };
  });
  const pricedNights = months.reduce((sum, month) => sum + (month.priced ? month.nights : 0), 0);
  const totalNights = dates?.nights || 0, unpricedNights = totalNights - pricedNights;
  const complete = Boolean(dates && validation.valid && !mismatches.length && pricedNights === totalNights);
  const covered = {
    lowCents: months.reduce((sum, row) => sum + row.lowCents, 0),
    midCents: months.reduce((sum, row) => sum + row.midCents, 0),
    highCents: months.reduce((sum, row) => sum + row.highCents, 0)
  };
  const observedOn = unique(months.map(month => month.observedOn).filter(Boolean)).sort();
  const stayWindows = [...new Map(months.flatMap(month => month.stayWindows).map(window => [`${window.checkIn}|${window.checkOut}`, window])).values()];
  const knownStatuses = unique(months.filter(month => month.priced).map(month => month.status));
  const status = complete && knownStatuses.length === 1 ? knownStatuses[0] : 'unknown';
  if (unpricedNights) reasons.push('uncoveredNights');
  if (pricedNights && unpricedNights) reasons.push('partialCoverage');
  reasons.push(...months.flatMap(month => month.reasons));
  const sourceVerified = complete && status === 'research-estimate';
  const board = uncertainPreviewBoard ? 'unknown' : profile?.board || 'unknown';
  const source = {
    datasetVersion: dataset?.datasetVersion || null, schemaVersion: dataset?.schemaVersion || null,
    sourceKind: dataset?.sourceKind || 'unavailable', scope: dataset?.scope || null, asOf: dataset?.asOf || null,
    observedOn, checkedOn: validation.checkedOn, maxAgeDays,
    publicationStatus: sourceVerified ? 'confirmed' : 'unconfirmed',
    planningRange: dataset?.planningRange || null,
    verification: sourceVerified ? 'declared-in-dataset' : 'not-confirmed', caveat: dataset?.caveat || '',
    ...(dataset?.planningNotes ? { planningNotes: clone(dataset.planningNotes) } : {})
  };
  const coverage = {
    totalNights, pricedNights, unpricedNights, coveredNights: pricedNights, uncoveredNights: unpricedNights,
    complete, months, segments: months, profile,
    observedOn, observedDates: observedOn, stayWindows,
    ...(exactStay && complete ? { exactStay: true } : {}),
    sampleSizes: months.filter(month => month.priced).map(month => ({ period: month.period, hotelCount: month.hotelCount, observationCount: month.observationCount })),
    hotelCount: months.length === 1 ? months[0].hotelCount : null,
    observationCount: months.length === 1 ? months[0].observationCount : null,
    coveredSubtotalUSD: { low: covered.lowCents / 100, amount: covered.midCents / 100, high: covered.highCents / 100 },
    coveredSubtotalCents: covered,
    extrapolated: warnings.includes('durationExtrapolation'),
    extrapolation: warnings.includes('durationExtrapolation') ? ['stayLengthDiffersFromReference'] : []
  };
  const lowCents = complete ? covered.lowCents : 0, amountCents = complete ? covered.midCents : 0, highCents = complete ? covered.highCents : 0;
  return freeze({
    status, amountUSD: amountCents / 100, lowUSD: lowCents / 100, highUSD: highCents / 100,
    amount: amountCents / 100, low: lowCents / 100, high: highCents / 100, amountCents, lowCents, highCents,
    coverage, source, profile, observedDates: observedOn, stayWindows,
    datasetVersion: source.datasetVersion, sourceKind: source.sourceKind,
    board, taxesIncluded: complete && dataset?.mandatoryChargesConfirmed !== false, sourceVerified, extrapolated: coverage.extrapolated,
    reasons: unique(reasons), warnings: unique(warnings), issues: unique([...reasons, ...warnings]),
    validation: { valid: validation.valid, errors: validation.errors, warnings: validation.warnings }
  });
}
function evaluateLodging(input, dataset, options) { return getLodgingEstimate(input, dataset, options); }

/** Relative to the loaded calculator script, never the clean page URL. */
function resolveLodgingRatesUrl(ratesUrl, { moduleUrl = CAPTURED_SCRIPT_URL, pageUrl = typeof location !== 'undefined' ? location.href : '' } = {}) {
  if (ratesUrl && /^[a-z][a-z\d+.-]*:/i.test(ratesUrl)) return new URL(ratesUrl).href;
  if (ratesUrl?.startsWith('/')) {
    if (!moduleUrl && !pageUrl) throw new TypeError('An absolute module/page URL is required for a root-relative rates URL.');
    return new URL(ratesUrl, moduleUrl || pageUrl).href;
  }
  if (!moduleUrl) throw new TypeError('Pass ratesUrl as an absolute/root-relative URL when using native ES modules.');
  const base = new URL(moduleUrl);
  const defaultPath = /\/dist\/travel-radar-budget\.js$/.test(base.pathname) ? '../modules/lodging-rates-2027.json' : 'lodging-rates-2027.json';
  return new URL(ratesUrl || defaultPath, base).href;
}

/** GET only. Failure yields unavailable data, never a new draft or market price.
 * file:// uses embedded unknown data or user-imported JSON, without fetch(). */
async function loadLodgingDataset(options = {}, extraOptions = {}) {
  options = typeof options === 'string' ? { ...extraOptions, ratesUrl: options } : { ...extraOptions, ...(options || {}) };
  const { ratesUrl, moduleUrl, pageUrl, mode = 'public', now, maxAgeDays = DEFAULT_LODGING_MAX_AGE_DAYS, signal } = options;
  const failed = (code, url = null) => freeze({ valid: false, dataset: null, errors: [issue(code, 'ratesUrl')], warnings: [], mode, checkedOn: nowDay(now), url, loadStatus: code === 'fileImportRequired' ? 'local-import-needed' : 'failed' });
  let url;
  try { url = resolveLodgingRatesUrl(ratesUrl, { moduleUrl, pageUrl }); }
  catch { return failed('ratesUrlInvalid'); }
  const protocol = new URL(url).protocol;
  if (protocol === 'file:') return failed('fileImportRequired', url);
  if (!['http:', 'https:'].includes(protocol)) return failed('ratesProtocolUnsupported', url);
  const fetcher = options.fetchImpl || globalThis.fetch;
  if (typeof fetcher !== 'function') return failed('fetchUnavailable', url);
  try {
    const response = await fetcher(url, { method: 'GET', cache: 'no-store', credentials: 'same-origin', signal });
    if (!response.ok) return failed('ratesHttpError', url);
    if (Number(response.headers?.get?.('content-length')) > MAX_JSON_LENGTH) return failed('datasetTooLarge', url);
    const raw = await response.text();
    const validated = validateLodgingDataset(raw, { mode, now, maxAgeDays });
    return freeze({ ...validated, url, loadStatus: validated.valid ? 'loaded' : 'invalid' });
  } catch (error) {
    return failed(error?.name === 'AbortError' ? 'ratesLoadAborted' : 'ratesNetworkError', url);
  }
}

exports["LODGING_SCHEMA_VERSION"] = LODGING_SCHEMA_VERSION;
exports["DEFAULT_LODGING_MAX_AGE_DAYS"] = DEFAULT_LODGING_MAX_AGE_DAYS;
exports["LODGING_UNIT"] = LODGING_UNIT;
exports["validateLodgingDataset"] = validateLodgingDataset;
exports["publicLodgingDataset"] = publicLodgingDataset;
exports["getLodgingEstimate"] = getLodgingEstimate;
exports["evaluateLodging"] = evaluateLodging;
exports["resolveLodgingRatesUrl"] = resolveLodgingRatesUrl;
exports["loadLodgingDataset"] = loadLodgingDataset;
},
"src/money.js": function(exports, require) {
'use strict';
/** Locale-aware money parsing. Interpretation is separate from quote approval. */
const monetaryFields = [
  'flightPrice', 'stayPrice', 'baggagePrice', 'transferPrice', 'feesPrice',
  'visitorTaxPrice', 'foodPrice', 'transportPrice', 'activitiesPrice',
  'additionalPrice', 'budget', 'deposit',
];

function normalizeMoneyLocale(locale) {
  const value = String(locale || 'en').toLowerCase();
  return value.startsWith('ru') ? 'ru' : value.startsWith('uk') || value.startsWith('ua') ? 'ua' : 'en';
}

const unique = values => values.filter((value, index) => values.findIndex(other => Object.is(value, other)) === index);
const separatorPattern = separator => separator === '.' ? '\\.' : separator;

function parseStyled(text, decimal, grouping) {
  const parts = text.split(decimal);
  if (parts.length > 2) return null;
  let integer = parts[0], fraction = parts[1] ?? '';
  if (parts.length === 2 && !/^\d+$/.test(fraction)) return null;
  if (!integer && fraction) integer = '0';
  if (integer.includes(grouping)) {
    if (!new RegExp(`^\\d{1,3}(?:${separatorPattern(grouping)}\\d{3})+$`).test(integer)) return null;
    integer = integer.split(grouping).join('');
  } else if (!/^\d+$/.test(integer)) return null;
  const value = Number(`${integer}${fraction ? '.' + fraction : ''}`);
  return Number.isFinite(value) ? { value, fractionalDigits: fraction.length } : null;
}

/**
 * EN: 1,250 => 1250. RU/UA: 1 250,50 => 1250.50 (NBSP accepted).
 * Foreign formats and ambiguous three-digit decimal/grouping forms require
 * an explicit interpretation receipt before they can enter a saved estimate.
 * No caller's raw string is changed.
 */
function parseMoney(raw, locale = 'en') {
  const language = normalizeMoneyLocale(locale);
  const base = { valid: false, value: null, requiresConfirmation: false, candidates: [], reason: null, raw, locale: language };
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) return { ...base, reason: 'notFinite' };
    if (raw < 0) return { ...base, reason: 'negative' };
    return { ...base, valid: true, value: raw, candidates: [raw] };
  }
  if (raw === null || raw === undefined || raw === '') return { ...base, reason: 'empty' };
  if (typeof raw !== 'string') return { ...base, reason: 'invalidType' };
  let text = raw.replace(/[\u00a0\u202f\u2009]/g, ' ').trim().replace(/ +/g, ' ');
  if (!text) return { ...base, reason: 'empty' };
  if (text === '-' || text === '+' || /^[.,]$/.test(text)) return { ...base, reason: 'incomplete' };
  if (text.startsWith('-')) return { ...base, reason: 'negative' };
  if (text.startsWith('+')) text = text.slice(1);
  if (!/^[\d., ]+$/.test(text)) return { ...base, reason: 'invalidCharacters' };
  if (/[.,]$/.test(text)) return { ...base, reason: 'incomplete' };

  const preferred = language === 'en' ? parseStyled(text, '.', ',') : parseStyled(text, ',', ' ');
  const interpretations = [
    parseStyled(text, '.', ','), parseStyled(text, ',', ' '),
    parseStyled(text, ',', '.'), parseStyled(text, '.', ' '),
  ].filter(Boolean);
  if (preferred && preferred.fractionalDigits <= 2) {
    return { ...base, valid: true, value: preferred.value, candidates: [preferred.value] };
  }
  if (preferred) {
    const candidates = unique([preferred.value, ...interpretations.map(item => item.value)]);
    return { ...base, valid: true, value: preferred.value, requiresConfirmation: true, candidates,
      reason: candidates.length > 1 ? 'ambiguousSeparators' : 'extraPrecision' };
  }
  const candidates = unique(interpretations.map(item => item.value));
  if (!candidates.length) return { ...base, reason: 'invalidGrouping' };
  return { ...base, valid: true, value: candidates[0], requiresConfirmation: true, candidates,
    reason: candidates.length > 1 ? 'ambiguousSeparators' : 'foreignFormat' };
}

function resolveMoneyInput(input, field, options = {}) {
  const locale = normalizeMoneyLocale(input.moneyLocales?.[field] || input.moneyLocale || options.language || 'en');
  const parsed = parseMoney(input[field], locale);
  const confirmation = input.moneyConfirmations?.[field];
  const accepted = parsed.valid && confirmation && confirmation.schemaVersion === 1 &&
    confirmation.raw === input[field] && confirmation.locale === locale &&
    confirmation.currency === (input.currency || 'USD') &&
    Number.isFinite(confirmation.value) && parsed.candidates.includes(confirmation.value);
  return accepted
    ? { ...parsed, value: confirmation.value, requiresConfirmation: false, confirmedInterpretation: true, confirmation }
    : { ...parsed, confirmedInterpretation: !parsed.requiresConfirmation, confirmation: null };
}

/** Returns a new input; a candidate must be chosen if several are possible. */
function confirmMoneyInput(input, field, locale, value, options = {}) {
  const language = normalizeMoneyLocale(locale || input.moneyLocales?.[field] || input.moneyLocale || 'en');
  const parsed = parseMoney(input[field], language);
  if (!parsed.valid) return { ...input };
  const chosen = value === undefined && parsed.candidates.length === 1 ? parsed.candidates[0] : value;
  if (!Number.isFinite(chosen) || !parsed.candidates.includes(chosen)) return { ...input };
  const date = options.now instanceof Date ? options.now : new Date(options.now ?? Date.now());
  if (!Number.isFinite(date.getTime())) return { ...input };
  return {
    ...input,
    moneyLocales: { ...input.moneyLocales, [field]: language },
    moneyConfirmations: {
      ...input.moneyConfirmations,
      [field]: { schemaVersion: 1, raw: input[field], locale: language, currency: input.currency || 'USD', value: chosen, confirmedAt: date.toISOString() },
    },
  };
}

/** Editing one field clears only that field's number-interpretation receipt. */
function updateMoneyInput(input, field, raw, locale) {
  const confirmations = { ...input.moneyConfirmations };
  const origins = { ...input.moneyOrigins };
  delete confirmations[field];
  delete origins[field];
  return { ...input, [field]: raw, moneyLocales: { ...input.moneyLocales, [field]: normalizeMoneyLocale(locale) }, moneyConfirmations: confirmations, moneyOrigins: origins };
}

exports["monetaryFields"] = monetaryFields;
exports["normalizeMoneyLocale"] = normalizeMoneyLocale;
exports["parseMoney"] = parseMoney;
exports["resolveMoneyInput"] = resolveMoneyInput;
exports["confirmMoneyInput"] = confirmMoneyInput;
exports["updateMoneyInput"] = updateMoneyInput;
},
"src/quotes.js": function(exports, require) {
'use strict';

const { resolveMoneyInput } = require("src/money.js");


const quoteDefinitions = {
  flights: { fields: ['flightPrice'], depends: ['departureAirport', 'arrivalAirport', 'departureDate', 'checkOut', 'guests', 'children', 'flightPriceBasis'] },
  stay: { fields: ['stayPrice'], depends: ['area', 'checkIn', 'checkOut', 'guests', 'children', 'rooms', 'style', 'board', 'stayPriceBasis'] },
  transfer: { fields: ['transferPrice'], depends: ['arrivalAirport', 'area', 'checkIn', 'checkOut', 'guests', 'children'] },
  baggage: { fields: ['baggagePrice'], depends: ['departureAirport', 'arrivalAirport', 'departureDate', 'checkOut', 'guests', 'children', 'baggagePriceBasis'] },
  food: { fields: ['foodPrice'], depends: ['area', 'checkIn', 'checkOut', 'guests', 'children', 'board', 'foodPriceBasis'] },
  localTransport: { fields: ['transportPrice'], depends: ['area', 'checkIn', 'checkOut', 'guests', 'children', 'transportPriceBasis'] },
  activities: { fields: ['activitiesPrice'], depends: ['area', 'checkIn', 'checkOut', 'guests', 'children', 'activitiesPriceBasis'] },
  fees: { fields: ['feesPrice'], depends: ['area', 'checkIn', 'checkOut', 'guests', 'children', 'rooms'] },
  visitorTax: { fields: ['visitorTaxPrice'], depends: ['checkIn', 'checkOut', 'guests', 'children'] },
  additional: { fields: ['additionalPrice'], depends: ['departureDate', 'checkIn', 'checkOut', 'guests', 'children', 'area', 'additionalLabel'] },
};

const integerFields = new Set(['guests', 'children', 'rooms']);
const defaults = { children: 0, board: 'room-only', baggagePriceBasis: 'person', foodPriceBasis: 'personDay', transportPriceBasis: 'personDay', activitiesPriceBasis: 'personDay', additionalLabel: '' };

function quoteContextFor(input, lineId) {
  const definition = quoteDefinitions[lineId];
  if (!definition) return null;
  const context = { destination: input.destination || 'mexico' };
  for (const field of definition.depends) {
    const value = input[field] ?? defaults[field] ?? null;
    context[field] = integerFields.has(field) ? Number(value) : value;
  }
  return context;
}

function assessQuote(input, lineId, options = {}) {
  const currentContext = quoteContextFor(input, lineId);
  const record = input.quoteContexts?.[lineId];
  const base = { status: 'recheck', reasons: [], changedFields: [], previousContext: record?.context || null, currentContext, record: record || null };
  if (!currentContext || !record || record.schemaVersion !== 1 || !record.context || !record.prices || !record.confirmedAt) {
    return { ...base, reasons: ['unconfirmed'] };
  }
  for (const [field, value] of Object.entries(currentContext)) {
    if (record.context[field] !== value) base.changedFields.push(field);
  }
  base.reasons.push(...base.changedFields);
  for (const field of quoteDefinitions[lineId].fields) {
    const parsed = resolveMoneyInput(input, field, options);
    const price = record.prices[field];
    if (!parsed.valid || parsed.requiresConfirmation) base.reasons.push('moneyUnconfirmed');
    else if (!price || !Number.isFinite(price.displayValue) || price.displayCurrency !== (input.currency || 'USD')) base.reasons.push('priceCurrencyChanged');
    else {
      const tolerance = Number.EPSILON * 64 * Math.max(1, parsed.value, price.displayValue);
      if (Math.abs(parsed.value - price.displayValue) > tolerance) base.reasons.push('priceChanged');
    }
  }
  base.reasons = [...new Set(base.reasons)];
  return { ...base, status: base.reasons.length ? 'recheck' : 'confirmed' };
}

/**
 * Called only for a newly supplied quote or an explicit reconfirmation.
 * It never interprets an ambiguous number on the traveler's behalf.
 */
function confirmQuote(input, lineId, options = {}) {
  const definition = quoteDefinitions[lineId];
  if (!definition) return { ...input };
  const prices = {};
  for (const field of definition.fields) {
    const parsed = resolveMoneyInput(input, field, options);
    if (!parsed.valid || parsed.requiresConfirmation) return { ...input };
    prices[field] = {
      raw: input[field], locale: parsed.locale, currency: input.currency || 'USD', value: parsed.value,
      displayCurrency: input.currency || 'USD', displayValue: parsed.value,
    };
  }
  const date = options.now instanceof Date ? options.now : new Date(options.now ?? Date.now());
  if (!Number.isFinite(date.getTime())) return { ...input };
  return {
    ...input,
    moneyLocales: { ...input.moneyLocales, ...Object.fromEntries(Object.entries(prices).map(([field, price]) => [field, price.locale])) },
    quoteContexts: {
      ...input.quoteContexts,
      [lineId]: { schemaVersion: 1, context: quoteContextFor(input, lineId), confirmedAt: date.toISOString(), prices },
    },
  };
}

const captureQuoteContext = confirmQuote;

/** Currency conversion keeps the original raw/currency record for provenance. */
function convertQuoteRecords(input, converted, ratio, newCurrency) {
  const records = {};
  for (const [id, record] of Object.entries(input.quoteContexts || {})) {
    const prices = {};
    for (const [field, price] of Object.entries(record.prices || {})) {
      prices[field] = price.displayCurrency === input.currency && Number.isFinite(price.displayValue)
        ? { ...price, displayCurrency: newCurrency, displayValue: price.displayValue * ratio }
        : { ...price };
    }
    records[id] = { ...record, context: { ...record.context }, prices };
  }
  return { ...converted, quoteContexts: records };
}

exports["quoteDefinitions"] = quoteDefinitions;
exports["quoteContextFor"] = quoteContextFor;
exports["assessQuote"] = assessQuote;
exports["confirmQuote"] = confirmQuote;
exports["captureQuoteContext"] = captureQuoteContext;
exports["convertQuoteRecords"] = convertQuoteRecords;
},
"src/engine.js": function(exports, require) {
'use strict';

const { mexicoConfig } = require("src/mexico.js");


const { getLodgingEstimate, publicLodgingDataset } = require("src/lodging.js");


const { monetaryFields, parseMoney, resolveMoneyInput, confirmMoneyInput, updateMoneyInput, normalizeMoneyLocale } = require("src/money.js");


const { quoteDefinitions, quoteContextFor, assessQuote, confirmQuote, captureQuoteContext, convertQuoteRecords } = require("src/quotes.js");


const DAY = 86400000;
const SNAPSHOT_SCHEMA_VERSION = 2;
const expenseIds = ['flights', 'stay', 'transfer', 'food', 'localTransport', 'activities', 'baggage', 'fees', 'visitorTax', 'additional'];
const lineStatuses = ['unknown', 'recheck', 'custom', 'research-estimate', 'preview-estimate', 'test-estimate', 'demo', 'zero', 'included'];
const openStatuses = new Set(['unknown', 'recheck']);
const boardValues = ['room-only', 'breakfast', 'all-inclusive', 'unknown'];
function freeze(value) { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); for (const child of Object.values(value)) freeze(child); } return value; }
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function sum(values) { return values.reduce((a, b) => a + b, 0); }
function multiply(range, factor) { return range.map(value => value * factor); }
function unique(values) { return [...new Set(values)]; }

function createDefaultInput(overrides = {}, config = mexicoConfig) {
  const legacyBoard = overrides.board === undefined && overrides.meals !== undefined
    ? ({ none: 'room-only', breakfast: 'breakfast', all: 'all-inclusive' }[overrides.meals] || 'unknown') : undefined;
  return {
    destination: config.id, departureAirport: config.departureAirports[0], arrivalAirport: config.arrivalAirports[0], area: Object.keys(config.areas)[0],
    departureDate: '2027-01-04', checkIn: '2027-01-05', checkOut: '2027-01-12',
    guests: 2, children: 0, rooms: 1, currency: config.baseCurrency, style: config.styles[0],
    flightMode: 'unknown', flightPrice: '', flightPriceBasis: 'person',
    stayMode: 'estimate', stayPrice: '', stayPriceBasis: 'roomNight', board: legacyBoard || 'room-only',
    baggageIncluded: true, baggagePrice: '', baggagePriceBasis: 'person', transferMode: 'private', transferPrice: '',
    foodMode: 'demo', foodPrice: '', foodPriceBasis: 'personDay',
    transportMode: 'demo', transportPrice: '', transportPriceBasis: 'personDay',
    activitiesMode: 'demo', activitiesPrice: '', activitiesPriceBasis: 'personDay',
    feesMode: 'estimate', feesPrice: '', visitorTaxMode: 'unknown', visitorTaxPrice: '',
    additionalMode: 'zero', additionalPrice: '', additionalLabel: '',
    activities: 'balanced', transport: 'moderate', reservePercent: 10, budget: '', deposit: 0,
    moneyLocales: {}, moneyConfirmations: {}, quoteContexts: {}, ...config.defaults, ...overrides,
  };
}
function calendarStamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1900 || year > 2200 || month < 1 || month > 12 || day < 1 || day > 31) return NaN;
  const stamp = Date.UTC(year, month - 1, day), actual = new Date(stamp);
  return actual.getUTCFullYear() === year && actual.getUTCMonth() === month - 1 && actual.getUTCDate() === day ? stamp : NaN;
}
function calendarDaysBetween(start, end) { return (calendarStamp(end) - calendarStamp(start)) / DAY; }
function journeyNeedsDeparture(input) { return !['unknown', 'zero'].includes(input.flightMode) || input.baggageIncluded === false; }
function integer(value) { if (typeof value === 'number') return value; if (typeof value !== 'string' || !/^[+]?\d+(?:\.0+)?$/.test(value.trim())) return NaN; return Number(value); }
function selectJourneyLodging(input, profiles) {
  const candidates = profiles.filter(data => data.stayProfile.children === Number(input.children));
  const start = calendarStamp(input.checkIn), end = calendarStamp(input.checkOut);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return candidates[0] || null;
  const periods = new Set();
  for (let day = start; day < end; day += DAY) periods.add(new Date(day).toISOString().slice(0, 7));
  const perMonth = [...periods].map(period => ({ period,
    data: candidates.find(data => data.rates.some(rate => rate.period === period && rate.status !== 'unknown')),
  }));
  const reference = perMonth[0]?.data?.stayProfile;
  if (perMonth.every(row => row.data?.scope === 'public' && row.data.publicationStatus === 'confirmed'
      && ['hotel-direct', 'lodging-observed'].includes(row.data.sourceKind)
      && ['adults', 'children', 'rooms', 'style', 'currency', 'nights', 'childAge']
        .every(field => row.data.stayProfile[field] === reference[field]))) {
    const selected = [...new Set(perMonth.map(row => row.data))];
    if (selected.length === 1) return selected[0];
    const base = selected[0], boards = new Set(selected.map(data => data.stayProfile.board));
    const refunds = new Set(selected.map(data => data.stayProfile.cancellation));
    const planningNotes = Object.fromEntries(['en', 'ru'].map(lang => [lang, perMonth
      .filter(row => row.data.planningNotes?.[lang])
      .map(row => `${row.period}: ${row.data.planningNotes[lang]}`).join(' ')]));
    return { ...base,
      sourceKind: 'lodging-observed',
      datasetVersion: `${base.datasetVersion.slice(0, 32)}-combined-${[...periods].join('-')}`,
      asOf: selected.map(data => data.asOf).filter(Boolean).sort().at(-1) || base.asOf,
      validThrough: selected.map(data => data.validThrough).filter(Boolean).sort()[0] || null,
      planningRange: selected.every(data => data.planningRange === 'hotel') ? 'hotel' : 'area',
      stayProfile: { ...base.stayProfile, board: boards.size === 1 ? base.stayProfile.board : 'unknown',
        cancellation: refunds.size === 1 ? base.stayProfile.cancellation : 'observed-terms' },
      ...(planningNotes.en || planningNotes.ru ? { planningNotes } : {}),
      mandatoryChargesConfirmed: selected.every(data => data.mandatoryChargesConfirmed !== false),
      rates: perMonth.flatMap(row => row.data.rates.filter(rate => rate.period === row.period)),
      exactStays: perMonth.flatMap(row => (row.data.exactStays || []).filter(stay => stay.checkIn.startsWith(row.period))),
    };
  }
  return candidates.find(data => [...periods].every(period => data.rates.some(rate => rate.period === period && rate.status !== 'unknown')))
    || candidates[0] || null;
}
function option(errors, value, key, allowed) { if (!allowed.includes(value)) errors[key] = 'unsupportedOption'; }
function activeMoneyFields(input) {
  const fields = ['budget', 'deposit', 'reservePercent'];
  for (const [mode, price] of [['flightMode', 'flightPrice'], ['stayMode', 'stayPrice'], ['transferMode', 'transferPrice'], ['foodMode', 'foodPrice'], ['transportMode', 'transportPrice'], ['activitiesMode', 'activitiesPrice'], ['feesMode', 'feesPrice'], ['visitorTaxMode', 'visitorTaxPrice'], ['additionalMode', 'additionalPrice']]) if (input[mode] === 'custom') fields.push(price);
  if (!input.baggageIncluded) fields.push('baggagePrice');
  return fields;
}
function validateInput(input = {}, config = mexicoConfig, options = {}) {
  if (!object(input)) return { input: 'inputStructure' };
  const x = createDefaultInput(input, config), errors = {};
  for (const key of ['departureDate', 'checkIn', 'checkOut']) {
    if (!x[key]) errors[key] = 'required'; else if (!Number.isFinite(calendarStamp(x[key]))) errors[key] = 'dateInvalid';
  }
  if (!errors.checkIn && !errors.checkOut) {
    const nights = calendarDaysBetween(x.checkIn, x.checkOut);
    if (nights < 1) errors.checkOut = 'checkOutOrder';
    else if (nights > config.limits.nights) errors.checkOut = 'stayLength';
  }
  if (!errors.departureDate && !errors.checkIn) { const gap = calendarDaysBetween(x.departureDate, x.checkIn); if (gap < 0) errors.departureDate = 'departureAfterCheckIn'; else if (gap > 2) errors.departureDate = 'arrivalGap'; }
  const adults = integer(x.guests), children = integer(x.children), rooms = integer(x.rooms);
  for (const [key, number, minimum, maximum, error] of [['guests', adults, 1, config.limits.guests, 'guestsRange'], ['children', children, 0, config.limits.children ?? 10, 'childrenRange'], ['rooms', rooms, 1, config.limits.rooms, 'roomsRange']]) {
    if (!Number.isInteger(number)) errors[key] = 'integer'; else if (number < minimum || number > maximum) errors[key] = error;
  }
  if (!errors.guests && !errors.children && adults + children > config.limits.guests) errors.children = 'partySize';
  if (!errors.rooms && !errors.guests && rooms > adults) errors.rooms = 'roomsExceedGuests';
  if (!config.currencies.includes(x.currency)) errors.currency = 'currencyUnsupported';
  option(errors, x.departureAirport, 'departureAirport', config.departureAirports);
  option(errors, x.arrivalAirport, 'arrivalAirport', config.arrivalAirports);
  option(errors, x.area, 'area', Object.keys(config.areas)); option(errors, x.style, 'style', config.styles); option(errors, x.board, 'board', boardValues);
  option(errors, x.flightMode, 'flightMode', ['estimate', 'demo', 'custom', 'unknown', 'zero']);
  option(errors, x.stayMode, 'stayMode', ['estimate', 'research', 'custom', 'unknown', 'zero']);
  option(errors, x.flightPriceBasis, 'flightPriceBasis', ['person', 'group']); option(errors, x.stayPriceBasis, 'stayPriceBasis', ['roomNight', 'total']); option(errors, x.baggagePriceBasis, 'baggagePriceBasis', ['person', 'group']);
  option(errors, x.transferMode, 'transferMode', ['private', 'shared', 'included', 'custom', 'unknown', 'zero']);
  for (const key of ['foodMode', 'transportMode', 'activitiesMode']) option(errors, x[key], key, ['demo', 'estimate', 'custom', 'zero', 'unknown']);
  for (const key of ['foodPriceBasis', 'transportPriceBasis', 'activitiesPriceBasis']) option(errors, x[key], key, ['personDay', 'groupDay', 'total']);
  option(errors, x.feesMode, 'feesMode', ['estimate', 'demo', 'included', 'custom', 'unknown', 'zero']); option(errors, x.visitorTaxMode, 'visitorTaxMode', ['included', 'custom', 'unknown', 'zero']); option(errors, x.additionalMode, 'additionalMode', ['custom', 'unknown', 'zero']);
  option(errors, x.activities, 'activities', Object.keys(config.activityRanges)); option(errors, x.transport, 'transport', Object.keys(config.localTransportRanges));
  if (typeof x.baggageIncluded !== 'boolean') errors.baggageIncluded = 'unsupportedOption';
  if (typeof x.additionalLabel !== 'string' || x.additionalLabel.length > 120) errors.additionalLabel = 'additionalLabelTooLong';
  for (const key of ['moneyLocales', 'moneyConfirmations', 'quoteContexts']) if (!object(x[key])) errors[key] = 'inputStructure';
  for (const field of monetaryFields) if (x[field] != null && !['number', 'string'].includes(typeof x[field]) || typeof x[field] === 'number' && !Number.isFinite(x[field])) errors[field] = 'amountInvalid';
  for (const field of activeMoneyFields(x)) {
    if (field === 'budget' && (x[field] === '' || x[field] === null || x[field] === undefined)) continue;
    const parsed = resolveMoneyInput(x, field, options);
    if (!parsed.valid) errors[field] = field === 'reservePercent' ? 'reserveRange' : 'amountInvalid';
    else if (parsed.requiresConfirmation) errors[field] = 'moneyConfirmationRequired';
    else if (parsed.value > (field === 'reservePercent' ? config.limits.reserve : config.limits.money * (config.fx.rates[x.currency] || 1))) errors[field] = field === 'reservePercent' ? 'reserveRange' : 'amountTooLarge';
  }
  return errors;
}
function seasonFor(date, config) { const day = date.slice(5); const rule = config.seasonRules.find(r => r.from <= r.to ? day >= r.from && day <= r.to : day >= r.from || day <= r.to); return config.season[rule?.key ?? config.defaultSeason]; }
function manualCoverage(input, nights, status) {
  const months = [];
  for (let cursor = calendarStamp(input.checkIn); cursor < calendarStamp(input.checkOut); cursor += DAY) { const period = new Date(cursor).toISOString().slice(0, 7), last = months[months.length - 1]; if (last?.period === period) last.nights += 1; else months.push({ period, nights: 1, status, priced: !openStatuses.has(status), reason: openStatuses.has(status) ? status : null }); }
  const complete = !openStatuses.has(status);
  return { totalNights: nights, pricedNights: complete ? nights : 0, unpricedNights: complete ? 0 : nights, coveredNights: complete ? nights : 0, uncoveredNights: complete ? 0 : nights, complete,
    months, segments: months, profile: { adults: integer(input.guests), children: integer(input.children), rooms: integer(input.rooms), board: input.board, style: input.style }, observedOn: [], observedDates: [], stayWindows: [], extrapolated: false, sampleSizes: [] };
}

/** Counted costs only. Every unpriced/recheck line remains explicit. */
function calculate(input = {}, config = mexicoConfig, options = {}) {
  if (!object(input)) return freeze({ valid: false, errors: { input: 'inputStructure' } });
  const x = createDefaultInput(input, config), errors = validateInput(x, config, options), dataMode = options.dataMode || 'public';
  const fieldErrors = {};
  if (options.context === 'hub') {
    // A flight date or an unfinished quote only affects its own expense.
    const ownPrices = activeMoneyFields(x).filter(field => field.endsWith('Price'));
    for (const field of ['departureDate', ...ownPrices]) {
      if (errors[field] && (field === 'departureDate' || ['string', 'number'].includes(typeof x[field]))) {
        fieldErrors[field] = errors[field];
        delete errors[field];
      }
    }
  }
  if (['journey', 'article'].includes(options.context) && !journeyNeedsDeparture(x) && x.departureDate === '' && errors.departureDate === 'required') {
    fieldErrors.departureDate = errors.departureDate;
    delete errors.departureDate;
  }
  if (!['public', 'preview', 'test'].includes(dataMode)) errors.dataMode = 'unsupportedOption';
  if (Object.keys(errors).length) return freeze({ valid: false, errors });
  const now = options.now instanceof Date ? options.now : new Date(options.now ?? Date.now());
  if (!Number.isFinite(now.getTime())) return freeze({ valid: false, errors: { assessmentDate: 'dateInvalid' } });
  const adults = integer(x.guests), children = integer(x.children), guests = adults + children, rooms = integer(x.rooms);
  const nights = calendarDaysBetween(x.checkIn, x.checkOut), days = nights + 1, family = children > 0, fx = config.fx.rates[x.currency];
  const familyPlanning = options.context === 'journey' && adults === 2 && children === 1;
  if (!Number.isFinite(fx) || fx <= 0) return freeze({ valid: false, errors: { currency: 'currencyUnsupported' } });
  const money = field => resolveMoneyInput(x, field, options).value;
  const lines = [], warnings = [], included = [], exclusions = ['insurance', 'passportsVisas', 'shopping', 'tips', 'rentalCar', 'originAirportTravel', 'mobileData', 'transitNights'];
  if (family) warnings.push('familyQuoteRequired', 'childAgesAtBooking');
  if (calendarDaysBetween(x.departureDate, x.checkIn) > 0) warnings.push('overnightFlight');
  warnings.push(...(config.arrivalWarnings?.[x.arrivalAirport] || []));
  function add(id, range, status, unit, quantity = 1, sourceIds = [], assumptionKeys = [], details = {}) {
    const values = openStatuses.has(status) || ['included', 'zero'].includes(status) ? [0, 0, 0] : range;
    const line = { id, amount: values[1], low: values[0], high: values[2], status, basis: { unit, quantity, rate: quantity ? values[1] / quantity : 0 }, sourceIds, assumptionKeys: unique(assumptionKeys), details };
    if (status === 'included') included.push(id);
    lines.push(line); return line;
  }
  const unknownLine = (id, reasons = [], details = {}) => add(id, [0, 0, 0], 'unknown', 'groupTrip', 1, [], reasons, { ...details, reasons });
  const zeroLine = (id, unit = 'groupTrip', quantity = 1) => add(id, [0, 0, 0], 'zero', unit, quantity, ['user-zero'], ['explicitZero']);
  const includedLine = (id, assumptions = [], details = {}) => add(id, [0, 0, 0], 'included', 'groupTrip', 1, ['included-rate'], assumptions, details);
  const demo = (id, range, unit, quantity, source, assumptions = [], details = {}) => add(id, multiply(range, quantity * fx), 'demo', unit, quantity, [source], ['demonstrationAllowance', ...assumptions], details);
  function custom(id, field, unit, quantity = 1, details = {}) {
    if (fieldErrors[field]) return unknownLine(id, ['priceNeedsInput'], details);
    const quote = assessQuote(x, id, options);
    if (quote.status !== 'confirmed') return add(id, [0, 0, 0], 'recheck', unit, quantity, ['manual-input'], quote.reasons, { ...details, quote, enteredUnitPrice: money(field), reasons: quote.reasons });
    const price = money(field), range = [price * quantity, price * quantity, price * quantity];
    return add(id, range, price === 0 ? 'zero' : 'custom', unit, quantity, ['manual-input'], price === 0 ? ['explicitZero'] : [], { ...details, quote });
  }
  const flightRange = config.flightRanges[x.arrivalAirport]?.[x.departureAirport];
  if (x.flightMode === 'zero') zeroLine('flights');
  else if (fieldErrors.departureDate && (x.flightMode !== 'unknown' || x.departureDate)) unknownLine('flights', ['flightDateNeedsInput']);
  else if (x.flightMode === 'unknown') unknownLine('flights', ['fareUnknown']);
  else if (x.flightMode === 'custom') {
    if (family && x.flightPriceBasis !== 'group') unknownLine('flights', ['familyGroupQuoteRequired'], { enteredUnitPrice: money('flightPrice') });
    else custom('flights', 'flightPrice', x.flightPriceBasis === 'person' ? 'personRoundTrip' : 'groupTrip', x.flightPriceBasis === 'person' ? adults : 1);
  } else if (family && !familyPlanning) unknownLine('flights', ['familyGroupQuoteRequired']);
  else if (!flightRange) unknownLine('flights', ['routeNotPriced']);
  else { const factor = seasonFor(x.departureDate, config).flight; demo('flights', multiply(flightRange, factor), 'personRoundTrip', familyPlanning ? guests : adults, 'demo-flights', ['roundTrip', 'scheduleUnconfirmed'], { seasonMultiplier: factor, ...(familyPlanning ? { childAtAdultRate: true } : {}) }); }

  const lodgingData = config.journeyLodgingProfiles
    ? selectJourneyLodging(x, config.journeyLodgingProfiles)
    : options.lodgingData === undefined ? publicLodgingDataset : options.lodgingData;
  const guide = config.planningStay;
  const dataset = lodgingData?.dataset || lodgingData;
  const lodgingBoard = (guide || config.journeyLodgingProfiles) && x.stayMode === 'estimate' ? dataset?.stayProfile?.board || x.board : x.board;
  const lodging = getLodgingEstimate({ ...x, adults, board: lodgingBoard }, lodgingData, { mode: dataMode, now, maxAgeDays: options.maxLodgingAgeDays ?? 90 });
  const guideCanEstimate = guide && x.stayMode === 'estimate' && lodging.status === 'unknown'
    && !family && adults <= rooms * 2;
  let stayLine;
  if (x.stayMode === 'zero') stayLine = zeroLine('stay');
  else if (x.stayMode === 'unknown') stayLine = unknownLine('stay', ['stayUnknown']);
  else if (x.stayMode === 'custom') {
    if (family && x.stayPriceBasis !== 'total') stayLine = unknownLine('stay', ['familyTotalQuoteRequired'], { enteredUnitPrice: money('stayPrice') });
    else stayLine = custom('stay', 'stayPrice', x.stayPriceBasis === 'roomNight' ? 'roomNight' : 'groupTrip', x.stayPriceBasis === 'roomNight' ? rooms * nights : 1);
  } else if (guideCanEstimate) {
    stayLine = demo('stay', guide.range, 'roomNight', nights * rooms, 'district-lodging-guide', [], {
      guideUrl: guide.url, guideBoard: guide.board, guideScope: guide.scope, taxesIncluded: false,
    });
  } else {
    stayLine = add('stay', [lodging.lowUSD * fx, lodging.amountUSD * fx, lodging.highUSD * fx], lodging.status, 'roomNight', nights * rooms,
      lodging.status === 'unknown' ? [] : ['monthly-lodging'], lodging.issues,
      { coverage: lodging.coverage, source: lodging.source, board: lodging.board, taxesIncluded: lodging.taxesIncluded, sourceVerified: lodging.sourceVerified,
        coveredEstimate: lodging.coverage.coveredSubtotalUSD, observedDates: lodging.observedDates, reasons: lodging.reasons });
    warnings.push(...lodging.warnings);
  }
  const monthlyEstimate = ['estimate', 'research'].includes(x.stayMode) && !guideCanEstimate;
  const lodgingCoverage = monthlyEstimate ? lodging.coverage : manualCoverage(x, nights, stayLine.status);
  stayLine.details.coverage = lodgingCoverage;
  stayLine.details.observedDates ||= [];
  stayLine.details.board = guideCanEstimate ? 'unknown' : monthlyEstimate ? lodging.board : x.board;
  const familyRoomPriced = familyPlanning && rooms === 1
    && (['research-estimate', 'preview-estimate'].includes(stayLine.status)
      || (stayLine.status === 'custom' && x.stayPriceBasis === 'total'));
  if (guests > rooms * 2 && !familyRoomPriced) {
    warnings.push('roomOccupancy'); exclusions.push('extraOccupancy');
  }

  if (x.transferMode === 'included') includedLine('transfer');
  else if (x.transferMode === 'zero') zeroLine('transfer');
  else if (x.transferMode === 'unknown') unknownLine('transfer', ['transferUnknown']);
  else if (x.transferMode === 'custom') custom('transfer', 'transferPrice', 'groupTrip');
  else if (family && !familyPlanning) unknownLine('transfer', ['familyTransferQuoteRequired']);
  else {
    const quantity = x.transferMode === 'private' ? Math.ceil(guests / config.vehicleCapacity) : guests, range = config.transfers[x.arrivalAirport]?.[x.area]?.[x.transferMode];
    if (!range) unknownLine('transfer', ['routeNotPriced']);
    else demo('transfer', range, x.transferMode === 'private' ? 'vehicleRoundTrip' : 'personRoundTrip', quantity, 'demo-transfer', ['returnTransfer', 'arrivalUsesCheckIn'], { arrivalDate: x.checkIn, returnDate: x.checkOut, arrivalAirport: x.arrivalAirport, area: x.area, vehicleCapacity: config.vehicleCapacity });
  }
  const boardIsConfirmed = !openStatuses.has(stayLine.status) && stayLine.details.board !== 'unknown';
  const appliedBoard = boardIsConfirmed ? stayLine.details.board : 'unknown', foodCoverage = config.mealCoverage[appliedBoard] ?? 0, foodDays = days - nights * foodCoverage;
  const dailyQuantity = basis => basis === 'personDay' ? guests * days : basis === 'groupDay' ? days : 1;
  const dailyUnit = basis => basis === 'total' ? 'groupTrip' : basis;
  const transportFactor = config.areas[x.area].transportFactor;
  for (const [id, modeKey, priceKey, basisKey, range, source] of [
    ['food', 'foodMode', 'foodPrice', 'foodPriceBasis', config.foodRanges[x.style], 'demo-food'],
    ['localTransport', 'transportMode', 'transportPrice', 'transportPriceBasis', Number.isFinite(transportFactor) ? multiply(config.localTransportRanges[x.transport], transportFactor) : null, 'demo-local'],
    ['activities', 'activitiesMode', 'activitiesPrice', 'activitiesPriceBasis', config.activityRanges[x.activities], 'demo-activities'],
  ]) {
    const details = id === 'food' ? { board: x.board, appliedBoard, boardConfirmed: boardIsConfirmed, coverageFraction: foodCoverage, coveredNights: nights, uncoveredDayEquivalent: foodDays, manualPriceIsNet: x[modeKey] === 'custom', packageAmount: 0 } : {};
    if (x[modeKey] === 'zero') zeroLine(id);
    else if (x[modeKey] === 'unknown') unknownLine(id, ['dailyCostUnknown'], details);
    else if (x[modeKey] === 'custom') custom(id, priceKey, dailyUnit(x[basisKey]), dailyQuantity(x[basisKey]), details);
    else if (!range) unknownLine(id, ['dailyCostUnknown'], details);
    else if (family && !familyPlanning) unknownLine(id, ['familyAllowanceRequired'], details);
    else if (id === 'food') demo(id, multiply(range, foodDays / days), 'personDay', guests * days, source, ['arrivalDepartureFood', appliedBoard === 'unknown' ? 'boardUnknownFullFoodAssumption' : 'mealCoverageApplied'], details);
    else demo(id, range, 'personDay', guests * days, source, id === 'localTransport' ? ['airportTransferExcluded'] : [], details);
  }
  if (foodCoverage > 0) included.push('mealPackage');
  if (appliedBoard === 'unknown') warnings.push('boardUnknownFullFoodAssumption');
  if (openStatuses.has(lines[0].status) && ((options.context === 'hub' && (x.baggageIncluded || fieldErrors.departureDate)) ||
      (options.context === 'journey' && fieldErrors.departureDate))) {
    unknownLine('baggage', ['fareUnknown']);
  } else if (x.baggageIncluded) includedLine('baggage');
  else if (family && x.baggagePriceBasis !== 'group') unknownLine('baggage', ['familyGroupQuoteRequired']);
  else custom('baggage', 'baggagePrice', x.baggagePriceBasis === 'person' ? 'personRoundTrip' : 'groupTrip', x.baggagePriceBasis === 'person' ? adults : 1);
  if (x.feesMode === 'included') includedLine('fees');
  else if (x.feesMode === 'zero') zeroLine('fees');
  else if (x.feesMode === 'custom') custom('fees', 'feesPrice', 'groupTrip', 1, { additionalToStayQuote: true });
  else if (x.feesMode === 'estimate' && x.quoteContexts.stay?.includedHotelFees === true && stayLine.status === 'custom') includedLine('fees', ['mandatoryStayFeesIncluded'], { includedIn: 'stay' });
  else if (['estimate', 'demo'].includes(x.feesMode) && lodging.taxesIncluded && ['estimate', 'research'].includes(x.stayMode)) includedLine('fees', ['mandatoryStayFeesIncluded'], { includedIn: 'stay', source: lodging.source });
  else if (x.feesMode === 'demo' && !family) demo('fees', config.fees.perRoomNight, 'roomNight', rooms * nights, 'demo-fees', ['genericFeeAllowance', 'visitorTaxExcluded']);
  else unknownLine('fees', ['hotelFeesNotConfirmed']);
  if (x.visitorTaxMode === 'included') includedLine('visitorTax');
  else if (x.visitorTaxMode === 'zero') zeroLine('visitorTax');
  else if (x.visitorTaxMode === 'custom') custom('visitorTax', 'visitorTaxPrice', 'groupTrip');
  else unknownLine('visitorTax', ['verifyVisitorTax']);
  if (x.additionalMode === 'zero') zeroLine('additional');
  else if (x.additionalMode === 'custom') custom('additional', 'additionalPrice', 'groupTrip', 1, { label: x.additionalLabel });
  else unknownLine('additional', ['additionalCostUnknown'], { label: x.additionalLabel });

  const unknown = lines.filter(line => openStatuses.has(line.status)).map(line => line.id), recheck = lines.filter(line => line.status === 'recheck').map(line => line.id), complete = unknown.length === 0;
  const subtotal = { amount: sum(lines.map(line => line.amount)), low: sum(lines.map(line => line.low)), high: sum(lines.map(line => line.high)) };
  const percent = money('reservePercent'), factor = percent / 100, reserve = { percent, base: subtotal.amount, amount: subtotal.amount * factor, low: subtotal.low * factor, high: subtotal.high * factor };
  const total = subtotal.amount + reserve.amount, range = { low: subtotal.low + reserve.low, high: subtotal.high + reserve.high };
  const hasBudget = x.budget !== '' && x.budget !== null && x.budget !== undefined, budgetAmount = hasBudget ? money('budget') : null;
  const tolerance = Number.EPSILON * 64 * Math.max(1, total, range.high, budgetAmount || 0), difference = hasBudget ? budgetAmount - total : null;
  const knownStatus = !hasBudget ? 'unset' : budgetAmount < total - tolerance ? 'below' : budgetAmount < range.high - tolerance ? 'within' : 'above';
  const budget = { amount: budgetAmount, status: !hasBudget ? 'unset' : !complete ? 'incomplete' : knownStatus, knownStatus, complete, scope: 'counted-only', difference: hasBudget && Math.abs(difference) <= tolerance ? 0 : difference };
  const containsDemo = lines.some(line => line.status === 'demo'), containsPreview = lines.some(line => line.status === 'preview-estimate'), containsResearch = lines.some(line => line.status === 'research-estimate');
  let snapshotInput;
  try {
    snapshotInput = clone(x);
    // The language of an entered amount belongs to that input, not future UI state.
    for (const field of [...monetaryFields, 'reservePercent']) snapshotInput.moneyLocales[field] = resolveMoneyInput(x, field, options).locale;
  } catch { return freeze({ valid: false, errors: { input: 'inputStructure' } }); }
  return freeze({
    schemaVersion: SNAPSHOT_SCHEMA_VERSION, valid: true, destination: config.id, currency: x.currency, adults, children, guests, rooms, nights, days, family, board: x.board,
    ...(Object.keys(fieldErrors).length ? { fieldErrors } : {}),
    lines, breakdown: Object.fromEntries(lines.map(line => [line.id, line])), subtotal, reserve, total, range, budget,
    complete, incomplete: !complete, empty: subtotal.amount === 0, unknown, recheck, majorUnknown: unknown.filter(id => ['flights', 'stay', 'transfer'].includes(id)),
    exclusions, included: unique(included), warnings: unique(warnings), deposit: { amount: money('deposit'), includedInTotal: false, status: 'temporary-funds' }, lodgingCoverage, input: snapshotInput,
    metadata: {
      calculationVersion: config.calculationVersion, modelVersion: config.modelVersion, ratesVersion: config.version,
      datasetVersion: lodging.datasetVersion, lodgingDatasetVersion: lodging.datasetVersion, lodgingSource: lodging.source,
      ...(stayLine.details?.source?.planningNotes && ['research-estimate', 'preview-estimate'].includes(stayLine.status)
        ? { lodgingNotes: clone(stayLine.details.source.planningNotes) } : {}),
      ...(familyPlanning ? { referenceChildAge: 7 } : {}),
      assessedAt: now.toISOString(), releaseDate: config.releaseDate, rateReviewDate: null, dataMode,
      dataStatus: containsDemo ? 'demo' : containsPreview ? 'preview' : containsResearch ? 'research' : 'own-prices', containsDemo, containsPreview, containsResearch,
      categorySources: Object.fromEntries(lines.map(line => [line.id, line.status])), fx: clone(config.fx), sources: { ...clone(config.sources), 'monthly-lodging': clone(lodging.source), 'user-zero': { type: 'user-decision' } },
    },
  });
}

function convertInputCurrency(input, newCurrency, config = mexicoConfig, options = {}) {
  if (!object(input) || !config.currencies.includes(newCurrency) || !config.currencies.includes(input.currency)) return { ...input };
  const x = createDefaultInput(input, config), errors = validateInput(x, config, options);
  if (activeMoneyFields(x).some(field => errors[field])) return { ...input };
  const ratio = config.fx.rates[newCurrency] / config.fx.rates[input.currency];
  if (!Number.isFinite(ratio) || ratio <= 0) return { ...input };
  const next = { ...input, currency: newCurrency, moneyConfirmations: { ...input.moneyConfirmations }, moneyOrigins: { ...input.moneyOrigins } };
  for (const field of monetaryFields) {
    if (input[field] === '' || input[field] === null || input[field] === undefined) continue;
    const parsed = resolveMoneyInput(input, field, options);
    if (!parsed.valid || parsed.requiresConfirmation) continue;
    const origin = input.moneyOrigins?.[field];
    const unchangedOrigin = origin?.displayCurrency === input.currency && near(origin.displayValue, parsed.value);
    next.moneyOrigins[field] = { ...(unchangedOrigin ? origin : { raw: input[field], locale: parsed.locale, currency: input.currency, value: parsed.value }), displayCurrency: newCurrency, displayValue: parsed.value * ratio };
    next[field] = parsed.value * ratio;
    if (next.moneyConfirmations[field]) next.moneyConfirmations[field] = { ...next.moneyConfirmations[field], raw: next[field], currency: newCurrency, value: next[field] };
  }
  // Percent has a locale receipt but is not a monetary amount to convert.
  if (next.moneyConfirmations.reservePercent) next.moneyConfirmations.reservePercent = { ...next.moneyConfirmations.reservePercent, currency: newCurrency };
  return convertQuoteRecords(input, next, ratio, newCurrency);
}
function roundedBreakdown(result) {
  if (!result?.valid) return null;
  const cent = number => Math.round((number + Number.EPSILON) * 100) / 100;
  const lineAmounts = Object.fromEntries(result.lines.map(line => [line.id, cent(line.amount)])), total = cent(result.total), reserve = cent(result.reserve.amount), difference = cent(total - reserve - sum(Object.values(lineAmounts)));
  let adjustedReserve = reserve;
  if (result.reserve.percent > 0) adjustedReserve = cent(reserve + difference);
  else if (difference !== 0) { const largest = result.lines.reduce((a, b) => a.amount > b.amount ? a : b); lineAmounts[largest.id] = cent(lineAmounts[largest.id] + difference); }
  return { total, lines: lineAmounts, reserve: adjustedReserve, range: { low: cent(result.range.low), high: cent(result.range.high) }, adjustment: difference };
}

const finiteAmount = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const near = (a, b) => typeof a === 'number' && typeof b === 'number' && Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= Number.EPSILON * 128 * Math.max(1, Math.abs(a), Math.abs(b));
const timestamp = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(value) && Number.isFinite(calendarStamp(value.slice(0, 10))) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 19) === value.slice(0, 19);
const textValue = value => typeof value === 'string' && value.length > 0 && value.length <= 1000;
const stringArray = value => Array.isArray(value) && value.every(item => typeof item === 'string') && new Set(value).size === value.length;
const sameArraySet = (actual, expected) => stringArray(actual) && actual.length === expected.length && actual.every(value => expected.includes(value));
function expectedCustomBasis(input, id, nights) {
  const people = integer(input.guests) + integer(input.children), days = nights + 1;
  if (id === 'flights') return [input.flightPriceBasis === 'person' ? 'personRoundTrip' : 'groupTrip', input.flightPriceBasis === 'person' ? integer(input.guests) : 1, input.flightMode === 'custom'];
  if (id === 'stay') return [input.stayPriceBasis === 'roomNight' ? 'roomNight' : 'groupTrip', input.stayPriceBasis === 'roomNight' ? integer(input.rooms) * nights : 1, input.stayMode === 'custom'];
  if (id === 'baggage') return [input.baggagePriceBasis === 'person' ? 'personRoundTrip' : 'groupTrip', input.baggagePriceBasis === 'person' ? integer(input.guests) : 1, input.baggageIncluded === false];
  const prefix = { food: 'food', localTransport: 'transport', activities: 'activities' }[id];
  if (prefix) { const basis = input[prefix + 'PriceBasis']; return [basis === 'total' ? 'groupTrip' : basis, basis === 'personDay' ? people * days : basis === 'groupDay' ? days : 1, input[prefix + 'Mode'] === 'custom']; }
  return ['groupTrip', 1, input[id + 'Mode'] === 'custom'];
}

/**
 * Validate the saved mathematical record, never recalculate it with today's data.
 * Version 2.0 records remain view-only historical evidence. Unknown or damaged
 * schemas are rejected; valid legacy raw values are not reinterpreted.
 */
function inspectSnapshot(value) {
  const errors = [], warnings = [];
  const fail = (code, path) => errors.push({ code, path });
  const base = { valid: false, legacy: false, version: null, errors, warnings, snapshot: null };
  if (!object(value)) { fail('snapshotStructure', '$'); return base; }
  let x;
  try {
    const serialized = JSON.stringify(value);
    if (serialized.length > 4000000) { fail('snapshotTooLarge', '$'); return base; }
    x = JSON.parse(serialized);
  } catch { fail('snapshotStructure', '$'); return base; }
  const version = x.metadata?.calculationVersion, legacy = version === '2.0.0';
  base.version = version || null; base.legacy = legacy;
  if (!['2.0.0', '2.1.0'].includes(version)) fail('unsupportedVersion', 'metadata.calculationVersion');
  if (!legacy && x.schemaVersion !== SNAPSHOT_SCHEMA_VERSION) fail('unsupportedSchema', 'schemaVersion');
  if (legacy && x.schemaVersion !== undefined && x.schemaVersion !== 1) fail('unsupportedSchema', 'schemaVersion');
  if (x.valid !== true || !textValue(x.destination) || !object(x.input) || !object(x.metadata)) { fail('snapshotStructure', '$'); return base; }
  const metadata = x.metadata, input = x.input, fx = metadata.fx;
  for (const key of ['calculationVersion', 'modelVersion', 'ratesVersion']) if (!textValue(metadata[key])) fail('versionMissing', `metadata.${key}`);
  if (!timestamp(metadata.assessedAt)) fail('dateInvalid', 'metadata.assessedAt');
  if (!Number.isFinite(calendarStamp(metadata.releaseDate))) fail('dateInvalid', 'metadata.releaseDate');
  if (!object(metadata.sources)) fail('sourcesMissing', 'metadata.sources');
  if (!object(fx) || !object(fx.rates) || !textValue(fx.base) || !finiteAmount(fx.rates?.[x.currency]) || fx.rates[x.currency] <= 0 || !near(fx.rates[fx.base], 1)) fail('currencyInvalid', 'metadata.fx');
  else {
    for (const [currency, rate] of Object.entries(fx.rates)) if (!/^[A-Z]{3}$/.test(currency) || !finiteAmount(rate) || rate <= 0) fail('currencyInvalid', `metadata.fx.rates.${currency}`);
    if (!textValue(fx.source) || !textValue(fx.url) || !/^https:\/\//.test(fx.url)) fail('sourceMissing', 'metadata.fx');
    if (!Number.isFinite(calendarStamp(fx.date))) fail('dateInvalid', 'metadata.fx.date');
    if (!legacy && !textValue(fx.version)) fail('versionMissing', 'metadata.fx.version');
  }
  if (typeof x.currency !== 'string' || x.currency !== input.currency) fail('currencyInvalid', 'currency');
  for (const field of ['checkIn', 'checkOut']) if (!Number.isFinite(calendarStamp(input[field]))) fail('dateInvalid', `input.${field}`);
  const nights = calendarDaysBetween(input.checkIn, input.checkOut), gap = calendarDaysBetween(input.departureDate, input.checkIn);
  if (!Number.isInteger(nights) || nights < 1 || nights > 60 || nights !== x.nights || x.days !== nights + 1) fail('stayLength', 'nights');
  if (!Number.isFinite(gap) || gap < 0 || gap > 2) {
    const departureError = !input.departureDate ? 'required' : !Number.isFinite(gap) ? 'dateInvalid' : gap < 0 ? 'departureAfterCheckIn' : 'arrivalGap';
    const flightLeftOpen = !legacy && typeof input.departureDate === 'string' &&
      x.fieldErrors?.departureDate === departureError &&
      ['unknown', 'zero'].includes(x.breakdown?.flights?.status) &&
      (x.breakdown?.flights?.status === 'zero' ? input.flightMode === 'zero' : x.breakdown?.baggage?.status === 'unknown');
    if (!flightLeftOpen) fail('dateInvalid', 'input.departureDate');
  }
  const adults = integer(input.guests), children = legacy ? 0 : integer(input.children), rooms = integer(input.rooms);
  if (!Number.isInteger(adults) || adults < 1 || adults > 16 || !Number.isInteger(children) || children < 0 || children > 10 || adults + children > 16 || x.guests !== adults + children) fail('partyInvalid', 'guests');
  if (!Number.isInteger(rooms) || rooms < 1 || rooms > 8 || rooms > adults || x.rooms !== rooms) fail('partyInvalid', 'rooms');
  if (!legacy && (x.adults !== adults || x.children !== children || x.family !== (children > 0) || x.board !== input.board || !boardValues.includes(x.board))) fail('partyInvalid', 'adults');
  for (const field of ['departureAirport', 'arrivalAirport', 'area', 'style']) if (!textValue(input[field])) fail('inputMissing', `input.${field}`);
  if (!Array.isArray(x.lines) || !object(x.breakdown)) { fail('linesMissing', 'lines'); return base; }
  const requiredIds = legacy ? expenseIds.filter(id => id !== 'additional') : expenseIds;
  if (x.lines.length !== requiredIds.length) fail('lineSetInvalid', 'lines');
  const ids = x.lines.map(line => line?.id);
  if (!sameArraySet(ids, requiredIds) || !sameArraySet(Object.keys(x.breakdown), requiredIds)) fail('lineSetInvalid', 'lines');
  const statusOptions = legacy ? ['estimate', 'custom', 'included', 'unknown'] : lineStatuses;
  const usable = x.lines.filter(object);
  for (const line of usable) {
    const path = `lines.${line.id}`;
    if (!statusOptions.includes(line.status)) fail('statusInvalid', `${path}.status`);
    for (const key of ['amount', 'low', 'high']) if (!finiteAmount(line[key])) fail('amountInvalid', `${path}.${key}`);
    if (line.low > line.amount || line.amount > line.high) fail('rangeInvalid', path);
    if (['unknown', 'recheck', 'included', 'zero'].includes(line.status) && [line.amount, line.low, line.high].some(amount => amount !== 0)) fail('unpricedAmount', path);
    if (line.status === 'custom' && (!near(line.low, line.amount) || !near(line.high, line.amount))) fail('customRangeInvalid', path);
    if (!object(line.basis) || !textValue(line.basis.unit) || !finiteAmount(line.basis.quantity) || !finiteAmount(line.basis.rate) || !near(line.basis.quantity * line.basis.rate, line.amount)) fail('basisInvalid', `${path}.basis`);
    if (!stringArray(line.sourceIds) || !stringArray(line.assumptionKeys) || !object(line.details)) fail('lineMetadataInvalid', path);
    if (line.sourceIds?.some(id => !Object.prototype.hasOwnProperty.call(metadata.sources, id))) fail('sourceMissing', `${path}.sourceIds`);
    if (JSON.stringify(x.breakdown[line.id]) !== JSON.stringify(line)) fail('breakdownMismatch', `breakdown.${line.id}`);
  }
  if (usable.length !== x.lines.length) fail('lineStructure', 'lines');
  const subtotal = { amount: sum(usable.map(line => line.amount)), low: sum(usable.map(line => line.low)), high: sum(usable.map(line => line.high)) };
  for (const key of ['amount', 'low', 'high']) if (!finiteAmount(x.subtotal?.[key]) || !near(x.subtotal[key], subtotal[key])) fail('subtotalMismatch', `subtotal.${key}`);
  const reserve = x.reserve;
  if (!object(reserve) || !finiteAmount(reserve.percent) || reserve.percent > 50 || !near(reserve.base, subtotal.amount)) fail('reserveInvalid', 'reserve');
  else for (const key of ['amount', 'low', 'high']) if (!finiteAmount(reserve[key]) || !near(reserve[key], subtotal[key] * reserve.percent / 100)) fail('reserveMismatch', `reserve.${key}`);
  if (!finiteAmount(x.total) || !near(x.total, subtotal.amount + reserve?.amount)) fail('totalMismatch', 'total');
  for (const key of ['low', 'high']) if (!finiteAmount(x.range?.[key]) || !near(x.range[key], subtotal[key] + reserve?.[key])) fail('rangeMismatch', `range.${key}`);
  if (x.range?.low > x.total || x.total > x.range?.high) fail('rangeInvalid', 'range');
  const unknown = usable.filter(line => openStatuses.has(line.status)).map(line => line.id), recheck = usable.filter(line => line.status === 'recheck').map(line => line.id);
  if (!sameArraySet(x.unknown, unknown)) fail('unknownMismatch', 'unknown');
  if (!stringArray(x.exclusions) || !stringArray(x.included) || !stringArray(x.warnings)) fail('caveatsInvalid', '$');
  const includedLines = usable.filter(line => line.status === 'included').map(line => line.id);
  if (includedLines.some(id => !x.included?.includes(id)) || x.included?.some(id => !includedLines.includes(id) && id !== 'mealPackage')) fail('includedMismatch', 'included');
  if (!object(x.deposit) || !finiteAmount(x.deposit.amount) || x.deposit.includedInTotal !== false) fail('depositInvalid', 'deposit');
  if (!object(x.budget) || !(x.budget.amount === null || finiteAmount(x.budget.amount))) fail('budgetInvalid', 'budget');
  else {
    const hasBudget = x.budget.amount !== null, tolerance = Number.EPSILON * 64 * Math.max(1, x.total, x.range?.high || 0, x.budget.amount || 0);
    const knownStatus = !hasBudget ? 'unset' : x.budget.amount < x.total - tolerance ? 'below' : x.budget.amount < x.range.high - tolerance ? 'within' : 'above';
    const expectedStatus = !legacy && hasBudget && unknown.length ? 'incomplete' : knownStatus;
    if (x.budget.status !== expectedStatus || (hasBudget ? !near(x.budget.difference, x.budget.amount - x.total) : x.budget.difference !== null)) fail('budgetMismatch', 'budget');
    if (!legacy && (x.budget.knownStatus !== knownStatus || x.budget.complete !== !unknown.length || x.budget.scope !== 'counted-only')) fail('budgetMismatch', 'budget');
    if (legacy && unknown.length && hasBudget) warnings.push('legacyBudgetIsPartial');
  }
  if (!legacy) {
    if (x.complete !== !unknown.length || x.incomplete !== !!unknown.length || x.empty !== (subtotal.amount === 0) || !sameArraySet(x.recheck, recheck) || !sameArraySet(x.majorUnknown, unknown.filter(id => ['flights', 'stay', 'transfer'].includes(id)))) fail('completenessMismatch', 'complete');
    if (!['public', 'preview', 'test'].includes(metadata.dataMode) || !['demo', 'preview', 'research', 'own-prices'].includes(metadata.dataStatus)) fail('dataModeInvalid', 'metadata');
    if (metadata.datasetVersion !== metadata.lodgingDatasetVersion || !(metadata.datasetVersion === null || textValue(metadata.datasetVersion))) fail('versionMissing', 'metadata.datasetVersion');
    if (!object(metadata.categorySources) || usable.some(line => metadata.categorySources[line.id] !== line.status)) fail('categorySourcesMismatch', 'metadata.categorySources');
    if (usable.some(line => line.status === 'preview-estimate') && metadata.dataMode !== 'preview') fail('previewInPublic', 'metadata.dataMode');
    if (usable.some(line => line.status === 'test-estimate') && metadata.dataMode !== 'test') fail('testInPublic', 'metadata.dataMode');
    for (const [key, status] of [['containsDemo', 'demo'], ['containsPreview', 'preview-estimate'], ['containsResearch', 'research-estimate']]) if (metadata[key] !== usable.some(line => line.status === status)) fail('dataStatusMismatch', `metadata.${key}`);
    const expectedDataStatus = metadata.containsDemo ? 'demo' : metadata.containsPreview ? 'preview' : metadata.containsResearch ? 'research' : 'own-prices';
    if (metadata.dataStatus !== expectedDataStatus) fail('dataStatusMismatch', 'metadata.dataStatus');
    const coverage = x.lodgingCoverage, stay = x.breakdown.stay;
    if (!object(coverage) || !Number.isInteger(coverage.pricedNights) || !Number.isInteger(coverage.unpricedNights) || coverage.pricedNights < 0 || coverage.unpricedNights < 0 || coverage.totalNights !== nights || coverage.pricedNights + coverage.unpricedNights !== nights || coverage.complete !== (coverage.unpricedNights === 0) || coverage.coveredNights !== coverage.pricedNights || coverage.uncoveredNights !== coverage.unpricedNights || JSON.stringify(stay?.details?.coverage) !== JSON.stringify(coverage)) fail('coverageInvalid', 'lodgingCoverage');
    else {
      const expectedMonths = manualCoverage(input, nights, 'unknown').months;
      if (!Array.isArray(coverage.months) || coverage.months.length !== expectedMonths.length || coverage.months.some((month, i) => month.period !== expectedMonths[i]?.period || month.nights !== expectedMonths[i]?.nights)) fail('coverageInvalid', 'lodgingCoverage.months');
      else if (coverage.months.some(month => typeof month.priced !== 'boolean') || sum(coverage.months.filter(month => month.priced).map(month => month.nights)) !== coverage.pricedNights) fail('coverageInvalid', 'lodgingCoverage.pricedNights');
      if (JSON.stringify(coverage.segments) !== JSON.stringify(coverage.months)) fail('coverageInvalid', 'lodgingCoverage.segments');
      for (const date of [...(coverage.observedDates || []), ...(coverage.observedOn || [])]) if (!Number.isFinite(calendarStamp(date)) || date > metadata.assessedAt.slice(0, 10)) fail('dateInvalid', 'lodgingCoverage.observedDates');
      if (coverage.coveredSubtotalUSD) for (const [field, cents] of [['low', 'lowCents'], ['amount', 'midCents'], ['high', 'highCents']]) {
        if (!finiteAmount(coverage.coveredSubtotalUSD[field]) || !near(coverage.coveredSubtotalUSD[field] * 100, sum((coverage.months || []).map(month => month[cents] || 0)))) fail('coverageAmountMismatch', `lodgingCoverage.coveredSubtotalUSD.${field}`);
      }
      if (['research-estimate', 'preview-estimate', 'test-estimate'].includes(stay.status) && !coverage.complete) fail('partialStayCounted', 'breakdown.stay');
    }
    for (const key of ['moneyLocales', 'moneyConfirmations', 'quoteContexts']) if (!object(input[key])) fail('inputStructure', `input.${key}`);
    for (const [field, values] of Object.entries({ flightMode: ['estimate', 'demo', 'custom', 'unknown', 'zero'], stayMode: ['estimate', 'research', 'custom', 'unknown', 'zero'], transferMode: ['private', 'shared', 'included', 'custom', 'unknown', 'zero'], feesMode: ['estimate', 'demo', 'included', 'custom', 'unknown', 'zero'], visitorTaxMode: ['included', 'custom', 'unknown', 'zero'], additionalMode: ['custom', 'unknown', 'zero'], flightPriceBasis: ['person', 'group'], stayPriceBasis: ['roomNight', 'total'], baggagePriceBasis: ['person', 'group'], foodMode: ['demo', 'estimate', 'custom', 'unknown', 'zero'], transportMode: ['demo', 'estimate', 'custom', 'unknown', 'zero'], activitiesMode: ['demo', 'estimate', 'custom', 'unknown', 'zero'], foodPriceBasis: ['personDay', 'groupDay', 'total'], transportPriceBasis: ['personDay', 'groupDay', 'total'], activitiesPriceBasis: ['personDay', 'groupDay', 'total'] })) if (!values.includes(input[field])) fail('inputOptionInvalid', `input.${field}`);
    if (typeof input.baggageIncluded !== 'boolean' || typeof input.additionalLabel !== 'string' || input.additionalLabel.length > 120) fail('inputStructure', 'input');
    for (const field of monetaryFields) if (input[field] != null && !['number', 'string'].includes(typeof input[field])) fail('inputStructure', `input.${field}`);
    for (const [field, locale] of Object.entries(input.moneyLocales || {})) if (![...monetaryFields, 'reservePercent'].includes(field) || !['en', 'ru', 'ua'].includes(locale)) fail('moneyLocaleInvalid', `input.moneyLocales.${field}`);
    if (object(input.moneyConfirmations)) for (const [field, receipt] of Object.entries(input.moneyConfirmations)) {
      if (![...monetaryFields, 'reservePercent'].includes(field) || !object(receipt) || receipt.schemaVersion !== 1 || !timestamp(receipt.confirmedAt) || !['en', 'ru', 'ua'].includes(receipt.locale) || !/^[A-Z]{3}$/.test(receipt.currency || '') || !finiteAmount(receipt.value) || !parseMoney(receipt.raw, receipt.locale).candidates.includes(receipt.value)) fail('moneyReceiptInvalid', `input.moneyConfirmations.${field}`);
    }
    if (object(input.quoteContexts)) for (const [id, record] of Object.entries(input.quoteContexts)) {
      const definition = quoteDefinitions[id], path = `input.quoteContexts.${id}`;
      if (!definition || !object(record) || record.schemaVersion !== 1 || !timestamp(record.confirmedAt) || !object(record.context) || !object(record.prices)) { fail('quoteReceiptInvalid', path); continue; }
      if (Object.keys(record.context).length !== definition.depends.length + 1 || !textValue(record.context.destination) || definition.depends.some(field => !(field in record.context))) fail('quoteContextInvalid', `${path}.context`);
      for (const field of definition.fields) {
        const price = record.prices[field];
        if (!object(price) || !finiteAmount(price.value) || !finiteAmount(price.displayValue) || !['en', 'ru', 'ua'].includes(price.locale) || !/^[A-Z]{3}$/.test(price.currency || '') || !/^[A-Z]{3}$/.test(price.displayCurrency || '') || !parseMoney(price.raw, price.locale).candidates.includes(price.value)) fail('quotePriceInvalid', `${path}.prices.${field}`);
      }
    }
    for (const line of usable) {
      const assessed = assessQuote(input, line.id);
      if ((line.status === 'custom' || line.status === 'zero' && line.details?.quote) && assessed.status !== 'confirmed') fail('quoteNotConfirmed', `lines.${line.id}`);
      if (line.status === 'recheck' && assessed.status !== 'recheck') fail('quoteRecheckMismatch', `lines.${line.id}`);
      if (['custom', 'recheck'].includes(line.status) && JSON.stringify(line.details?.quote?.currentContext) !== JSON.stringify(quoteContextFor(input, line.id))) fail('quoteContextMismatch', `lines.${line.id}.details`);
      if (['custom', 'recheck'].includes(line.status) || line.status === 'zero' && line.details?.quote) {
        const [unit, quantity, active] = expectedCustomBasis(input, line.id, nights);
        if (!active || line.basis.unit !== unit || line.basis.quantity !== quantity || !line.sourceIds.includes('manual-input')) fail('quoteBasisMismatch', `lines.${line.id}.basis`);
        if (JSON.stringify(line.details.quote) !== JSON.stringify(assessed)) fail('quoteReceiptMismatch', `lines.${line.id}.details.quote`);
        if (children > 0 && (line.id === 'flights' && input.flightPriceBasis !== 'group' || line.id === 'stay' && input.stayPriceBasis !== 'total' || line.id === 'baggage' && input.baggagePriceBasis !== 'group')) fail('familyQuoteInvalid', `lines.${line.id}`);
      }
      if (line.status === 'custom' || line.status === 'zero' && line.details?.quote) {
        const field = quoteDefinitions[line.id]?.fields[0], price = field ? resolveMoneyInput(input, field) : null;
        if (!price?.valid || price.requiresConfirmation || !near(price.value * line.basis.quantity, line.amount)) fail('quoteAmountMismatch', `lines.${line.id}`);
      }
    }
    for (const [field, amount] of [['deposit', x.deposit?.amount], ['reservePercent', reserve?.percent], ['budget', x.budget?.amount]]) {
      if (field === 'budget' && amount === null) { if (!['', null, undefined].includes(input.budget)) fail('moneyAmountMismatch', 'input.budget'); continue; }
      const parsed = resolveMoneyInput(input, field);
      if (!parsed.valid || parsed.requiresConfirmation || !near(parsed.value, amount)) fail('moneyAmountMismatch', `input.${field}`);
    }
  } else warnings.push('legacyReadOnly', 'historicalModelAndSources');
  if (errors.length) return base;
  return { ...base, valid: true, snapshot: freeze(x), readOnly: legacy, warnings,
    view: { adults, children, complete: unknown.length === 0, unknown: [...unknown], board: legacy ? ({ none: 'room-only', breakfast: 'breakfast', all: 'all-inclusive' }[input.meals] || 'unknown') : x.board } };
}

function validateSnapshot(value) {
  try { return inspectSnapshot(value); }
  catch { return { valid: false, legacy: false, version: null, errors: [{ code: 'snapshotStructure', path: '$' }], warnings: [], snapshot: null }; }
}

/** Compare immutable records; a disappeared price is never labelled a saving. */
function compareSnapshots(previousValue, currentValue) {
  const previousCheck = validateSnapshot(previousValue), currentCheck = validateSnapshot(currentValue);
  if (!previousCheck.valid || !currentCheck.valid) return { valid: false, errors: { previous: previousCheck.errors, current: currentCheck.errors } };
  const previous = previousCheck.snapshot, current = currentCheck.snapshot, currency = current.currency;
  const convert = (snapshot, amount) => {
    const rates = snapshot.metadata.fx.rates, rate = rates[currency] / rates[snapshot.currency];
    return Number.isFinite(rate) && rate > 0 ? amount * rate : null;
  };
  const conditionFields = ['destination', 'departureAirport', 'arrivalAirport', 'area', 'departureDate', 'checkIn', 'checkOut', 'guests', 'children', 'rooms', 'style', 'board'];
  const conditionValue = (snapshot, field) => field === 'destination' ? snapshot.destination : field === 'children' ? snapshot.input.children ?? 0 : field === 'board' ? snapshot.board || ({ none: 'room-only', breakfast: 'breakfast', all: 'all-inclusive' }[snapshot.input.meals] || 'unknown') : ['guests', 'rooms'].includes(field) ? Number(snapshot.input[field]) : snapshot.input[field];
  const conditionsChanged = conditionFields.filter(field => conditionValue(previous, field) !== conditionValue(current, field));
  const rows = unique([...previous.lines.map(line => line.id), ...current.lines.map(line => line.id)]).map(id => {
    const oldLine = previous.breakdown[id], newLine = current.breakdown[id], oldAmount = oldLine ? convert(previous, oldLine.amount) : null, newAmount = newLine ? convert(current, newLine.amount) : null;
    const comparable = !!oldLine && !!newLine && !openStatuses.has(oldLine.status) && !openStatuses.has(newLine.status) && oldAmount !== null && newAmount !== null;
    return { id, previous: oldAmount, current: newAmount, delta: comparable ? newAmount - oldAmount : null, countedDelta: oldAmount !== null && newAmount !== null ? newAmount - oldAmount : null, comparable,
      previousStatus: oldLine?.status || 'missing', currentStatus: newLine?.status || 'missing', reason: comparable ? null : 'unpricedOrMissing' };
  });
  const changes = {
    model: previous.metadata.calculationVersion !== current.metadata.calculationVersion || previous.metadata.modelVersion !== current.metadata.modelVersion,
    data: previous.metadata.ratesVersion !== current.metadata.ratesVersion || previous.metadata.lodgingDatasetVersion !== current.metadata.lodgingDatasetVersion || previous.metadata.dataMode !== current.metadata.dataMode,
    fx: JSON.stringify(previous.metadata.fx) !== JSON.stringify(current.metadata.fx),
  };
  const previousTotal = convert(previous, previous.total), currentTotal = convert(current, current.total), completeComparison = previousCheck.view.complete && currentCheck.view.complete && !conditionsChanged.length && rows.every(row => row.comparable);
  const warnings = [];
  if (!previousCheck.view.complete || !currentCheck.view.complete) warnings.push('incompleteTotals');
  if (conditionsChanged.length) warnings.push('tripConditionsChanged');
  if (changes.model) warnings.push('modelChanged');
  if (changes.data) warnings.push('dataChanged');
  if (changes.fx) warnings.push('fxChanged');
  if (previousCheck.legacy || currentCheck.legacy) warnings.push('legacyComparison');
  if (previousTotal === null || currentTotal === null) warnings.push('currencyComparisonUnavailable');
  const delta = (before, after) => before === null || after === null ? null : after - before;
  return freeze({ valid: true, currency, completeComparison, partial: !completeComparison, scope: completeComparison ? 'comparable-total' : 'counted-only', conditionsChanged, rows,
    totalDelta: delta(previousTotal, currentTotal), reserveDelta: delta(convert(previous, previous.reserve.amount), convert(current, current.reserve.amount)), depositDelta: delta(convert(previous, previous.deposit.amount), convert(current, current.deposit.amount)), warnings, changes,
    previous: { total: previousTotal, originalTotal: previous.total, currency: previous.currency, assessedAt: previous.metadata.assessedAt, unknown: previous.unknown, legacy: previousCheck.legacy },
    current: { total: currentTotal, originalTotal: current.total, currency: current.currency, assessedAt: current.metadata.assessedAt, unknown: current.unknown, legacy: currentCheck.legacy },
  });
}

exports["parseMoney"] = parseMoney;
exports["resolveMoneyInput"] = resolveMoneyInput;
exports["confirmMoneyInput"] = confirmMoneyInput;
exports["updateMoneyInput"] = updateMoneyInput;
exports["normalizeMoneyLocale"] = normalizeMoneyLocale;
exports["quoteContextFor"] = quoteContextFor;
exports["assessQuote"] = assessQuote;
exports["confirmQuote"] = confirmQuote;
exports["captureQuoteContext"] = captureQuoteContext;
exports["SNAPSHOT_SCHEMA_VERSION"] = SNAPSHOT_SCHEMA_VERSION;
exports["expenseIds"] = expenseIds;
exports["createDefaultInput"] = createDefaultInput;
exports["calendarDaysBetween"] = calendarDaysBetween;
exports["journeyNeedsDeparture"] = journeyNeedsDeparture;
exports["activeMoneyFields"] = activeMoneyFields;
exports["validateInput"] = validateInput;
exports["calculate"] = calculate;
exports["selectJourneyLodging"] = selectJourneyLodging;
exports["convertInputCurrency"] = convertInputCurrency;
exports["roundedBreakdown"] = roundedBreakdown;
exports["validateSnapshot"] = validateSnapshot;
exports["compareSnapshots"] = compareSnapshots;
},
"src/compact-locales.js": function(exports, require) {
'use strict';
/** Compact interface copy: EN / RU / UA. */
const compactMessages = {
  amountFormatHint: ['Check the dollar amount shown before you apply it.', 'Вводите в привычном формате. Проверьте понятую сумму перед применением цены.', 'Вводьте у звичному форматі. Перевірте зрозумілу суму перед застосуванням ціни.'],
  privacy: ['The budget is calculated in your browser without sending your travel dates, guest count or the prices you enter.', 'Калькулятор считает бюджет прямо в вашем браузере. Для расчёта даты поездки, число гостей и введённые цены никуда не отправляются.', 'Калькулятор рахує бюджет прямо у вашому браузері. Для розрахунку дати подорожі, кількість гостей і введені ціни нікуди не надсилаються.'],
  compactTitle: ['Your Mexico budget', 'Бюджет вашей Мексики', 'Бюджет вашої Мексики'],
  editTrip: ['Edit trip', 'Изменить поездку', 'Змінити подорож'],
  tripExample: ['Sample trip. Edit it to match yours.', 'Пример поездки · измените под себя', 'Приклад подорожі · змініть під себе'],
  tripFromPlan: ['Trip details from your plan', 'Параметры активного варианта', 'Параметри активного варіанта'],
  tripFromHub: ['Area passed from the Mexico hub', 'Район передан из хаба Мексики', 'Район передано з хабу Мексики'],
  countedTitle: ['Estimated total', 'Учтено', 'Враховано'],
  incompleteBudget: ['Some costs are still missing.', 'Некоторые расходы ещё не учтены.', 'Деякі витрати ще не враховано.'],
  fullEstimate: ['Estimate for the listed costs', 'Оценка перечисленных расходов', 'Оцінка перелічених витрат'],
  stillOpen: ['Still to price: {items}', 'Ещё не учтено: {items}', 'Ще не враховано: {items}'],
  recheckShort: ['Recheck: {items}', 'Перепроверить: {items}', 'Перевірити: {items}'],
  reserveShort: ['Includes a {percent}% cushion', 'С резервом {percent}%', 'Із резервом {percent}%'],
  depositShort: ['Refundable deposit outside the total: {amount}', 'Возвратный депозит отдельно: {amount}', 'Поворотний депозит окремо: {amount}'],
  helpLink: ['How the budget works', 'Как считается бюджет', 'Як рахується бюджет'],
  fullBreakdown: ['Full breakdown & sources', 'Полная разбивка и источники', 'Повна деталізація та джерела'],
  refineRows: ['Adjust your costs', 'Уточните расходы', 'Уточніть витрати'],
  refineHint: ['Open any cost to enter your own price. Your entries stay put when you close it.', 'Раскройте строку для редактирования. При закрытии ввод остаётся.', 'Розкрийте рядок для редагування. Після закриття ввід залишається.'],
  closeSection: ['Done with this section', 'Свернуть раздел', 'Згорнути розділ'],
  adults: ['Adults', 'Взрослые', 'Дорослі'],
  children: ['Children', 'Дети', 'Діти'],
  childrenHint: ['Give ages on the trip dates when requesting a quote.', 'При запросе цены укажите возраст детей на даты поездки.', 'Запитуючи ціну, вкажіть вік дітей на дати подорожі.'],
  familyNote: ['Family trip: confirm hotel occupancy and child fares for your whole family. No child discount is assumed.', 'Семейная поездка: вместимость номера и детские тарифы нужно подтвердить для всей семьи. Скидка на детей не предполагается.', 'Сімейна подорож: місткість номера й дитячі тарифи потрібно підтвердити для всієї родини. Знижка для дітей не припускається.'],
  familyAction: ['Check a family price', 'Проверить цену для семьи', 'Перевірити ціну для родини'],
  mealPlanShort: ['Meals: {plan}', 'Питание: {plan}', 'Харчування: {plan}'],
  familyQuoteHint: ['Enter the full family price; confirm children and their ages with the provider.', 'Введите полную цену на семью; детей и их возраст подтвердите у поставщика.', 'Введіть повну ціну для родини; дітей та їхній вік підтвердьте у постачальника.'],
  familyPlanningHint: ['Planning example for 2 adults and a 7-year-old. Airfare and daily allowances use the adult rate for all three. Check the room’s age and occupancy rules.', 'Пример для двоих взрослых и ребёнка 7 лет. Перелёт и ежедневные расходы посчитаны по взрослому ориентиру на троих. Вместимость и возрастные условия номера уточните при бронировании.', 'Приклад для двох дорослих і дитини 7 років. Переліт і щоденні витрати розраховано за дорослим орієнтиром на трьох. Уточніть місткість і вікові умови номера.'],
  familyObservedProfile: ['Observed prices for 2 adults, a 7-year-old, and one room. Meals follow the room rate shown.', 'Цены собраны на двоих взрослых и ребёнка 7 лет, один номер. Питание учитывается по условиям показанного тарифа.', 'Ціни зібрано на двох дорослих і дитину 7 років, один номер. Харчування враховано за умовами тарифу.'],
  coupleObservedProfile: ['Observed prices for 2 adults in one room. Meals follow the room rate shown.', 'Цены собраны на двоих взрослых, один номер. Питание учитывается по условиям показанного тарифа.', 'Ціни зібрано на двох дорослих, один номер. Харчування враховано за умовами тарифу.'],
  journeyRatesHelp: ['The estimate uses the selected hotel’s monthly observations when available, then observations for the area. A family rate covers 2 adults and a 7-year-old in one room. Prices can change. Confirm your dates, guest ages, meals, taxes, and cancellation terms before booking. Missing costs are listed separately.', 'Если есть собранные цены выбранного отеля на нужный месяц, используем их. Иначе показываем ориентир по району. Семейный тариф собран на двоих взрослых и ребёнка 7 лет в одном номере. Перед бронированием уточните цену на свои даты, возрастные условия, питание, сборы и отмену. Неучтённые расходы перечислены отдельно.', 'Використовуємо зібрані ціни обраного готелю на потрібний місяць, а за їх відсутності — орієнтир за районом. Сімейний тариф зібрано на двох дорослих і дитину 7 років в одному номері. Перед бронюванням уточніть ціну на свої дати, вікові умови, харчування, збори та скасування. Невраховані витрати перелічено окремо.'],
  observedHotelPrice: ['Hotel price observations', 'Ориентир по ценам отеля', 'Орієнтир за цінами готелю'],
  observedAreaPrice: ['Area price observations', 'Ориентир по ценам района', 'Орієнтир за цінами району'],
  publicData: ['Public table', 'Публичная таблица', 'Публічна таблиця'],
  previewData: ['Collected hotel rates · local review', 'Собранные цены отелей · локальный просмотр', 'Зібрані ціни готелів · локальний перегляд'],
  previewCaveat: ['Estimates from observed rates. Publication permission is not confirmed.', 'Ориентиры по собранным ценам. Основание для публикации пока не подтверждено.', 'Орієнтири за зібраними цінами. Підставу для публікації поки не підтверджено.'],
  previewProfile: ['Prices for 2 adults and 1 room. Food is budgeted separately.', 'Цены на двоих взрослых за один номер. Питание считается отдельно.', 'Ціни на двох дорослих за один номер. Харчування рахується окремо.'],
  previewMealSummary: ['Food budgeted separately', 'Питание отдельно', 'Харчування окремо'],
  previewNonrefundable: ['Nonrefundable rate', 'Невозвратный тариф', 'Тариф без повернення'],
  previewExactStay: ['Observed lodging price for these dates', 'Проверенная цена на эти даты', 'Перевірена ціна на ці дати'],
  previewExactStayNote: ['The hotel showed this price for these dates. Check the current total and availability before booking.', 'Отель показывал эту цену на выбранные даты. Проверьте текущую сумму и наличие перед бронированием.', 'Готель показував цю ціну на вибрані дати. Перевірте актуальну суму й наявність перед бронюванням.'],
  observedMeals: ['Rates without meals: {roomOnly}. Rates with meals unspecified: {unspecified}.', 'Тарифов без питания: {roomOnly}. Тарифов, где питание не указано: {unspecified}.', 'Тарифів без харчування: {roomOnly}. Тарифів, де харчування не вказано: {unspecified}.'],
  observedMealExample: ['{plan} · {price} for 7 nights for two adults. Hotels: {hotels}.', '{plan} · {price} за 7 ночей на двоих. Отелей: {hotels}.', '{plan} · {price} за 7 ночей на двох. Готелів: {hotels}.'],
  observedMealExampleNote: ['These examples are shown separately from the monthly estimate. To budget with a specific offer, select “Enter my price”.', 'Это отдельные примеры найденных цен. Для расчёта по конкретному тарифу выберите «Ввести свою цену».', 'Це окремі приклади знайдених цін. Для розрахунку за конкретним тарифом виберіть «Ввести власну ціну».'],
  status_unknown: ['Not included yet', 'Пока не учтено', 'Поки не враховано'],
  status_recheck: ['Previous price · recheck', 'Прежняя цена · перепроверить', 'Попередня ціна · перевірити'],
  status_custom: ['Your confirmed price', 'Ваша подтверждённая цена', 'Ваша підтверджена ціна'],
  status_research: ['Based on rates for this month', 'Исследованный ориентир месяца', 'Досліджений орієнтир місяця'],
  status_preview: ['Monthly estimate', 'Ориентир на месяц', 'Орієнтир на місяць'],
  status_test: ['Synthetic test data', 'Синтетические данные теста', 'Синтетичні дані тесту'],
  status_partial: ['Only covered nights counted', 'Учтены только покрытые ночи', 'Враховано лише покриті ночі'],
  status_demo: ['Planning estimate', 'Демонстрационный ориентир', 'Демонстраційний орієнтир'],
  status_zero: ['No expense planned', 'Расход не запланирован', 'Витрати не заплановано'],
  status_included: ['Already included', 'Уже включено', 'Уже включено'],
  status_temporary: ['Temporary funds', 'Временно нужные деньги', 'Тимчасово потрібні кошти'],
  monthlyEstimate: ['Estimate for your dates', 'Ориентир по датам', 'Орієнтир за датами'],
  journeyStayEstimate: ['Use an estimate', 'Использовать ориентир', 'Використати орієнтир'],
  guideEstimate: ['Guide-based estimate', 'Ориентир по путеводителю', 'Орієнтир за путівником'],
  areaStayEstimate: ['Area price range', 'Ориентир по району', 'Орієнтир за районом'],
  hotelStayEstimate: ['Hotel guide estimate', 'Ориентир по отелю из путеводителя', 'Орієнтир за готелем із путівника'],
  journeyGuideNote: ['Nightly guide range for two adults. Rates and availability for your dates haven’t been checked.', 'Диапазон за ночь для двоих. Цены и наличие на выбранные даты не проверены.', 'Діапазон за ніч для двох. Ціни й наявність на вибрані дати не перевірено.'],
  journeyGuideMeals: ['This range references all-inclusive rates. Confirm the meal plan before subtracting food costs.', 'Диапазон взят из тарифов «Всё включено». Уточните питание в своём тарифе перед пересчётом расходов на еду.', 'Діапазон узято з тарифів «Усе включено». Уточніть харчування у своєму тарифі перед перерахунком витрат на їжу.'],
  guideEstimateNote: ['Planning range for one room for two adults. Check the final rate and fees for your dates.', 'Приблизительный диапазон за номер для двоих. Итоговую цену и сборы проверьте на свои даты.', 'Орієнтовний діапазон за номер для двох. Перевірте остаточну ціну й збори на свої дати.'],
  guideEstimateSource: ['See the price guide', 'Источник', 'Джерело'],
  demoChoice: ['Use a planning estimate', 'Демонстрационный ориентир', 'Демонстраційний орієнтир'],
  zeroChoice: ['I won’t have this expense', 'Не планирую расход · мой выбор', 'Не планую витрат · мій вибір'],
  dailyCosts: ['Day-to-day costs', 'Расходы на месте', 'Витрати на місці'],
  extrasCosts: ['Extras & reserve', 'Доплаты и резерв', 'Доплати та резерв'],
  foodMode: ['Food outside your room rate', 'Питание вне цены номера', 'Харчування поза ціною номера'],
  perGroupDay: ['Whole group · per day', 'Вся группа · за день', 'Уся група · за день'],
  perPersonDay: ['Per person · per day', 'За человека · за день', 'За особу · за день'],
  totalTrip: ['Whole group · whole trip', 'Вся группа · вся поездка', 'Уся група · уся подорож'],
  customDailyHint: ['Your amount covers costs still to pay. Hotel inclusions are not deducted again.', 'Ваша сумма относится к ещё не оплаченным расходам. Включённое в отель повторно не вычитается.', 'Ваша сума стосується ще не оплачених витрат. Включене в готель повторно не віднімається.'],
  additional: ['Another expense', 'Дополнительный расход', 'Додаткові витрати'],
  additionalLabel: ['What is this for?', 'На что этот расход?', 'На що ці витрати?'],
  additionalHint: ['For example, insurance, a transit night or an extra meal.', 'Например, страховка, транзитная ночёвка или отдельное питание.', 'Наприклад, страхування, транзитна ночівля або окреме харчування.'],
  board: ['Meals in this room price', 'Питание в этой цене номера', 'Харчування в цій ціні номера'],
  autoHotelFees: ['Follow the lodging rate conditions', 'По условиям тарифа жилья', 'За умовами тарифу житла'],
  error_moneyConfirmationRequired: ['Confirm how this pasted amount should be read.', 'Подтвердите, как прочитать вставленную сумму.', 'Підтвердьте, як прочитати вставлену суму.'],
  error_partySize: ['Use at most 16 adults and children in total.', 'Всего допускается не больше 16 взрослых и детей.', 'Загалом допускається не більше 16 дорослих і дітей.'],
  error_additionalLabelTooLong: ['Keep this label within 120 characters.', 'Не больше 120 символов в названии.', 'Не більше 120 символів у назві.'],
  board_roomOnly: ['Room only', 'Без питания', 'Без харчування'],
  board_breakfast: ['Breakfast included', 'Завтрак включён', 'Сніданок включено'],
  board_all: ['All inclusive', 'Всё включено', 'Усе включено'],
  board_unknown: ['Not confirmed', 'Не уточнено', 'Не уточнено'],
  boardUnknownNote: ['Meals are not confirmed. The food allowance assumes separate payment; verify the room rate.', 'Питание не подтверждено. В ориентире предполагается отдельная оплата питания; уточните тариф.', 'Харчування не підтверджено. Орієнтир передбачає окрему оплату харчування; уточніть тариф.'],
  mealsProfileNote: ['Breakfast and all inclusive belong to a specific rate. No separate researched range for these profiles is supplied.', 'Завтрак и всё включено относятся к конкретному тарифу. Отдельных исследованных диапазонов для этих профилей нет.', 'Сніданок і все включено стосуються конкретного тарифу. Окремих досліджених діапазонів для цих профілів немає.'],
  mealDeductionNote: ['Included hotel meals are deducted once from the demonstration food allowance. Arrival/departure meals remain.', 'Включённое питание отеля вычитается один раз из демонстрационного ориентира. Питание в дни прилёта и отъезда остаётся.', 'Включене харчування готелю віднімається один раз із демонстраційного орієнтира. Харчування в дні прильоту й від’їзду залишається.'],
  researchProfile: ['Reference: 2 adults, no children, 1 room · room only.', 'Профиль: 2 взрослых, без детей, 1 номер · без питания.', 'Профіль: 2 дорослих, без дітей, 1 номер · без харчування.'],
  checkedOn: ['Observed: {date}', 'Проверено: {date}', 'Перевірено: {date}'],
  observedWindow: ['Observed stays: {dates}', 'Наблюдавшиеся даты: {dates}', 'Спостережені дати: {dates}'],
  sampleSize: ['Hotels sampled: {hotels} · Prices checked: {observations}', 'Отелей в выборке: {hotels} · Проверенных цен: {observations}', 'Готелів у вибірці: {hotels} · Перевірених цін: {observations}'],
  priceCanChange: ['The price can change by booking time.', 'К бронированию сумма может измениться.', 'До бронювання сума може змінитися.'],
  unknownNights: ['{missing} of {total} nights have no rate.', 'Нет ставки для {missing} из {total} ночей.', 'Немає ставки для {missing} із {total} ночей.'],
  coveredNights: ['Nights with rates: {covered} / {total}', 'Ставки найдены для ночей: {covered} / {total}', 'Ставки знайдено для ночей: {covered} / {total}'],
  wholeStayOpen: ['The entire stay remains unpriced until every night is covered or you enter a full quote.', 'Всё проживание остаётся открытым, пока нет ставок для всех ночей или вашей полной цены.', 'Усе проживання залишається відкритим, доки немає ставок для всіх ночей або вашої повної ціни.'],
  monthRate: ['{month} · {amount} per room-night', '{month} · {amount} за номеро-ночь', '{month} · {amount} за номеро-ніч'],
  noLodgingRate: ['No applicable lodging range. Enter your own price or keep this cost open.', 'Подходящего диапазона жилья нет. Введите свою цену или оставьте расход открытым.', 'Відповідного діапазону житла немає. Введіть власну ціну або залиште витрати відкритими.'],
  enterStayDates: ['Choose your check-in and check-out dates.', 'Выберите даты заезда и выезда.', 'Виберіть дати заїзду та виїзду.'],
  fixTripFields: ['Correct the highlighted field to see your budget.', 'Исправьте указанное поле, чтобы увидеть смету.', 'Виправте вказане поле, щоб побачити кошторис.'],
  noCountedCosts: ['No costs have been included yet.', 'Пока ни одна цена не вошла в смету.', 'До кошторису поки не додано жодної ціни.'],
  emptyJourneyEstimate: ['No costs to calculate yet. Enter a price below.', 'Пока нечего считать. Укажите хотя бы одну цену ниже.', 'Поки немає що рахувати. Вкажіть хоча б одну ціну нижче.'],
  showJourneyEstimate: ['View estimate', 'Посмотреть расчёт', 'Переглянути розрахунок'],
  flightDateLabel: ['Departure date · for flights', 'Дата вылета · для расчёта перелёта', 'Дата вильоту · для розрахунку перельоту'],
  flightDateNeedsInput: ['Check the departure date to add airfare.', 'Проверьте дату вылета, чтобы добавить перелёт.', 'Перевірте дату вильоту, щоб додати переліт.'],
  editFlightDate: ['Edit departure date', 'Указать дату вылета', 'Указати дату вильоту'],
  flightNeedsPrice: ['Airfare not included yet. Enter your ticket price.', 'Перелёт пока не учтён. Укажите цену билетов.', 'Переліт поки не враховано. Укажіть ціну квитків.'],
  stayNeedsPrice: ['Enter your lodging price.', 'Укажите свою цену жилья.', 'Укажіть власну ціну житла.'],
  stayFamily: ['Family rate unavailable. Enter the price for your whole family.', 'Для поездки с ребёнком укажите цену на всю семью.', 'Для подорожі з дитиною вкажіть ціну на всю родину.'],
  stayOneRoom: ['Estimate available for one room. Enter the total for all rooms.', 'Ориентир есть для одного номера. Укажите общую цену за все номера.', 'Орієнтир є для одного номера. Укажіть загальну ціну за всі номери.'],
  stayTwoAdults: ['Estimate available for two adults. Enter the price for your group.', 'Ориентир есть для двух взрослых. Укажите цену для вашего состава.', 'Орієнтир є для двох дорослих. Укажіть ціну для вашого складу.'],
  stayComfortOnly: ['Lodging estimates cover the Comfort level. Enter your price for this level.', 'Цены собраны для уровня «Комфорт». Укажите свою цену для выбранного уровня.', 'Ціни зібрано для рівня «Комфорт». Укажіть власну ціну для вибраного рівня.'],
  stayConditions: ['The available rates have different terms. Enter the price of your offer.', 'У собранных тарифов другие условия. Укажите цену вашего предложения.', 'Зібрані тарифи мають інші умови. Укажіть ціну вашої пропозиції.'],
  stayAreaOpen: ['No lodging estimate for this area yet. You can enter your own price.', 'Для этого района пока нет ориентира. Можно ввести свою цену.', 'Для цього району поки немає орієнтира. Можна ввести власну ціну.'],
  stayDatesOpen: ['No lodging estimate for these dates yet. You can enter your own price.', 'На эти даты пока нет ориентира. Можно ввести свою цену.', 'На ці дати поки немає орієнтира. Можна ввести власну ціну.'],
  enterStayPrice: ['Enter my lodging price', 'Ввести цену жилья', 'Ввести ціну житла'],
  staleRate: ['The observation is out of date. A new quote is needed.', 'Наблюдение устарело. Нужна новая цена.', 'Спостереження застаріло. Потрібна нова ціна.'],
  extrapolated: ['A different stay length is an extrapolation from the observed profile; confirm the actual total.', 'Другой срок — экстраполяция наблюдавшегося профиля; подтвердите итоговую цену.', 'Інший строк — екстраполяція спостереженого профілю; підтвердьте підсумкову ціну.'],
  taxesIncludedResearch: ['The researched room line includes taxes and mandatory hotel charges. No automatic hotel surcharge is added.', 'Налоги и обязательные сборы входят в исследованную строку жилья. Автоматическая доплата отеля не добавляется.', 'Податки й обов’язкові збори входять до дослідженого рядка житла. Автоматична доплата готелю не додається.'],
  lodgingChargesOpen: ['The lodging total includes the taxes itemized in the offer. Any unconfirmed mandatory charges remain open.', 'В сумму жилья входят налоги, показанные в предложении. Неуточнённые обязательные платежи остаются открытыми.', 'До суми житла входять податки, показані у пропозиції. Неуточнені обов’язкові платежі залишаються відкритими.'],
  confirmPrice: ['Apply this price', 'Применить эту цену', 'Застосувати цю ціну'],
  reconfirmPrice: ['Confirm for these details', 'Подтвердить для этих условий', 'Підтвердити для цих умов'],
  leaveUnknown: ['Leave unpriced', 'Оставить неизвестным', 'Залишити невідомим'],
  quoteChanged: ['Trip details changed. This price is excluded until you confirm or replace it.', 'Условия поездки изменились. Цена исключена из итога до подтверждения или замены.', 'Умови подорожі змінилися. Ціну виключено з підсумку до підтвердження або заміни.'],
  quotePending: ['Check the amount, what it covers, and your trip details. Then apply the price.', 'Проверьте понятую сумму, единицу и условия поездки, затем примените цену.', 'Перевірте зрозумілу суму, одиницю й умови подорожі, потім застосуйте ціну.'],
  quoteAccepted: ['Price applied to the current trip details.', 'Цена применена к текущим условиям поездки.', 'Ціну застосовано до поточних умов подорожі.'],
  interpreted: ['Understood as {amount}', 'Понято как {amount}', 'Зрозуміло як {amount}'],
  confirmNumber: ['Confirm the intended amount', 'Подтвердите нужную сумму', 'Підтвердьте потрібну суму'],
  useNumber: ['Use {amount}', 'Использовать {amount}', 'Використати {amount}'],
  numberPending: ['Confirm the number format before applying or exporting this estimate.', 'Подтвердите формат числа перед применением или выгрузкой оценки.', 'Підтвердьте формат числа перед застосуванням або вивантаженням оцінки.'],
  originalPrice: ['Original input: {raw} {currency}', 'Исходный ввод: {raw} {currency}', 'Початковий ввід: {raw} {currency}'],
  error_amountInvalid: ['Enter a non-negative amount. Check separators or confirm the interpretation.', 'Введите неотрицательную сумму. Проверьте разделители или подтвердите значение.', 'Введіть невід’ємну суму. Перевірте розділювачі або підтвердьте значення.'],
  error_moneyConfirmation: ['Confirm how this pasted amount should be read.', 'Подтвердите, как прочитать вставленную сумму.', 'Підтвердьте, як прочитати вставлену суму.'],
  error_moneyAmbiguous: ['Choose the intended amount below.', 'Выберите нужную сумму ниже.', 'Виберіть потрібну суму нижче.'],
  error_childrenRange: ['Enter a whole number from 0 to 10.', 'Укажите целое число от 0 до 10.', 'Укажіть ціле число від 0 до 10.'],
  error_familyTotal: ['Use a full-family price for this trip.', 'Для этой поездки укажите цену на всю семью.', 'Для цієї подорожі вкажіть ціну для всієї родини.'],
  error_generic: ['Check this value.', 'Проверьте это значение.', 'Перевірте це значення.'],
  error_amountTooLarge: ['Use at most the equivalent of USD 1,000,000.', 'Укажите не больше эквивалента 1 000 000 USD.', 'Укажіть не більше еквівалента 1 000 000 USD.'],
  invalidSummary: ['Complete or correct the marked fields. Your text is preserved.', 'Заполните или исправьте отмеченные поля. Введённый текст сохранён.', 'Заповніть або виправте позначені поля. Введений текст збережено.'],
  lastValidCaption: ['Previous valid estimate · not the current draft', 'Предыдущая корректная оценка · не текущий черновик', 'Попередня коректна оцінка · не поточна чернетка'],
  budgetIncomplete: ['Limit: {amount}. Only priced costs are compared; the full trip is not assessed.', 'Лимит: {amount}. Сравнивается учтённая часть; бюджет всей поездки пока не оценён.', 'Ліміт: {amount}. Порівнюється врахована частина; бюджет усієї подорожі поки не оцінено.'],
  budgetBelowNew: ['The priced part already exceeds your budget by {amount}.', 'Учтённая часть уже превышает бюджет на {amount}.', 'Врахована частина вже перевищує бюджет на {amount}.'],
  budgetCompleteNew: ['After the listed costs: {amount} remains. Personal costs outside this list may still apply.', 'После учтённых расходов остаётся {amount}. Личные расходы вне списка могут добавиться.', 'Після врахованих витрат залишається {amount}. Особисті витрати поза списком можуть додатися.'],
  compare: ['Compare an option', 'Сравнить вариант', 'Порівняти варіант'],
  journeyCompare: ['Compare with saved estimate', 'Сравнить с сохранённой сметой', 'Порівняти зі збереженим кошторисом'],
  keepComparison: ['Keep this estimate for comparison', 'Зафиксировать для сравнения', 'Зафіксувати для порівняння'],
  comparisonKept: ['Baseline kept. Change the trip to compare.', 'Оценка зафиксирована. Измените поездку для сравнения.', 'Оцінку зафіксовано. Змініть подорож для порівняння.'],
  compareTitle: ['Two estimates, side by side', 'Две оценки рядом', 'Дві оцінки поруч'],
  comparisonDelta: ['Change in accounted costs', 'Изменение учтённых расходов', 'Зміна врахованих витрат'],
  compareLimits: ['This is a difference in accounted costs, not the full trip price. Unknown or changed conditions are shown below.', 'Это разница учтённых расходов, а не полной цены поездки. Пропуски и изменённые условия показаны ниже.', 'Це різниця врахованих витрат, а не повної ціни подорожі. Пропуски й змінені умови показано нижче.'],
  compareCurrency: ['Currencies differ. Each snapshot keeps its exchange rate; do not subtract the displayed amounts directly.', 'Валюты различаются. Каждый снимок хранит свой курс; показанные суммы нельзя вычитать напрямую.', 'Валюти різняться. Кожен знімок зберігає свій курс; показані суми не можна віднімати напряму.'],
  compareRemove: ['Close comparison', 'Убрать сравнение', 'Прибрати порівняння'],
  changedConditions: ['Changed details: {items}', 'Изменились условия: {items}', 'Змінилися умови: {items}'],
  changedData: ['The lodging table or model version changed.', 'Изменилась таблица жилья или версия модели.', 'Змінилася таблиця житла або версія моделі.'],
  changedFX: ['The exchange-rate source, date or rate changed. Compare the original currencies and dates.', 'Изменились источник, дата или величина курса. Учитывайте исходные валюты и даты.', 'Змінилися джерело, дата або величина курсу. Враховуйте початкові валюти й дати.'],
  depositDifference: ['Refundable-deposit difference, outside the trip total: {amount}', 'Изменение возвратного депозита вне итога поездки: {amount}', 'Зміна поворотного депозиту поза підсумком подорожі: {amount}'],
  noChangedLines: ['No priced line changed.', 'Учтённые строки не изменились.', 'Враховані рядки не змінилися.'],
  saveJSON: ['Export estimate', 'Выгрузить оценку', 'Вивантажити оцінку'],
  exportDraft: ['Export draft', 'Выгрузить черновик', 'Вивантажити чернетку'],
  attachEstimate: ['Save estimate to my plan', 'Добавить расчёт в вариант', 'Додати розрахунок до варіанта'],
  backToOption: ['Back to my plan', 'К варианту', 'До варіанта'],
  changeTripHint: ['Changing route, dates or party may require confirmation of your own prices.', 'После смены маршрута, дат или состава свои цены может потребоваться подтвердить заново.', 'Після зміни маршруту, дат або складу власні ціни може знадобитися підтвердити знову.'],
  dataLoading: ['Loading the lodging table… Your entries stay available.', 'Загружаем таблицу жилья… Ваш ввод остаётся доступным.', 'Завантажуємо таблицю житла… Ваш ввід залишається доступним.'],
  dataUnavailable: ['The lodging table could not be loaded. Enter your own price; your draft is kept.', 'Не удалось загрузить таблицу жилья. Введите свою цену; черновик сохранён.', 'Не вдалося завантажити таблицю житла. Введіть власну ціну; чернетку збережено.'],
  importData: ['Import a local rate JSON', 'Импортировать локальный JSON ставок', 'Імпортувати локальний JSON ставок'],
  importDataHint: ['For local review. On the site, the adjacent JSON is loaded automatically.', 'Для локальной проверки. На сайте соседний JSON загружается автоматически.', 'Для локальної перевірки. На сайті сусідній JSON завантажується автоматично.'],
  importedData: ['Rate table imported. Saved estimates have not changed.', 'Таблица импортирована. Сохранённые оценки не изменены.', 'Таблицю імпортовано. Збережені оцінки не змінено.'],
  invalidData: ['This is not a valid or permitted rate table. Own prices remain available.', 'Файл не является корректной или допустимой таблицей ставок. Свои цены по-прежнему доступны.', 'Файл не є коректною або дозволеною таблицею ставок. Власні ціни залишаються доступними.'],
  reloadData: ['Check the current table', 'Проверить текущую таблицу', 'Перевірити поточну таблицю'],
  datasetVersion: ['Lodging table', 'Таблица жилья', 'Таблиця житла'],
  engineVersion: ['Calculator', 'Калькулятор', 'Калькулятор'],
  buildDate: ['Working release', 'Рабочая версия от', 'Робоча версія від'],
  observationsNone: ["No lodging observations in the selected table match this area and paid-night period.", "В выбранной таблице нет наблюдений жилья для этого района и периода оплачиваемых ночей.", "В обраній таблиці немає спостережень житла для цього району й періоду оплачуваних ночей."],
  statusPerCategory: ['Each category has its own source status. A researched room price does not verify flights or daily costs.', 'У каждой категории свой статус источника. Исследованная цена номера не подтверждает перелёт и повседневные расходы.', 'Кожна категорія має власний статус джерела. Досліджена ціна номера не підтверджує переліт і повсякденні витрати.'],
  helpStartTitle: ['1 · Start with your trip', '1 · Начните с поездки', '1 · Почніть із подорожі'],
  helpStart: ['Use “Edit trip” to change dates, hotel area, adults, children and rooms. Departure and hotel check-in are separate. A changed condition can make your own quote require confirmation; the original text stays.', 'Кнопка «Изменить поездку» открывает даты, район, взрослых, детей и номера. Дата вылета и заезд в отель разделены. После смены условий своя цена может потребовать подтверждения; исходный текст остаётся.', 'Кнопка «Змінити подорож» відкриває дати, район, дорослих, дітей і номери. Дату вильоту й заїзд у готель розділено. Після зміни умов власна ціна може потребувати підтвердження; початковий текст залишається.'],
  helpRatesTitle: ['2 · Where lodging estimates come from', '2 · Откуда берётся ориентир жилья', '2 · Звідки береться орієнтир житла'],
  helpRatesPublic: ["The monthly table uses dated hotel-direct observations cleared for use. The selected records show their review dates, stay dates and sample sizes below. Missing periods or areas stay unpriced; add your own quote to refine the estimate.", "Месячная таблица использует датированные прямые тарифы отелей с подтверждённым правом использования. Ниже указаны даты проверки, даты проживания и выборка выбранных записей. Пропущенные периоды и районы остаются без цены; оценку можно уточнить своей котировкой.", "Місячна таблиця використовує датовані прямі тарифи готелів із підтвердженим правом використання. Нижче вказано дати перевірки, дати проживання та вибірку обраних записів. Пропущені періоди й райони залишаються без ціни; оцінку можна уточнити власною котировкою."],
  helpRatesPreview: ['The lodging estimate uses observed hotel prices. See the dates checked, sample size and meal details below. Prices can change before you book.', 'Ориентир рассчитан по собранным ценам отелей. Ниже указаны даты проверки, размер выборки и условия питания. К моменту бронирования цена может измениться.', 'Орієнтир розраховано за зібраними цінами готелів. Нижче вказано дати перевірки, розмір вибірки й умови харчування. До моменту бронювання ціна може змінитися.'],
  helpSumHub: ['Lodging is calculated by the nights you pay for in each month. The day you check out is excluded. The total includes the prices available for your trip, the prices you add, and your chosen reserve. Open expenses are listed beside the total.', 'Жильё считается по оплаченным ночам каждого месяца. День выезда не начисляется. В итог входят найденные ориентиры, введённые вами цены и выбранный резерв. Остальные расходы перечислены рядом с итогом.', 'Житло рахується за оплаченими ночами кожного місяця. День виїзду не нараховується. До підсумку входять знайдені орієнтири, введені вами ціни та вибраний резерв. Решту витрат перелічено біля підсумку.'],
  helpSumTitle: ['3 · How costs add up', '3 · Как складывается сумма', '3 · Як складається сума'],
  helpSum: ['Lodging uses paid nights in each calendar month; check-out is not charged. Synthetic example: 30 January–3 February gives 2 × 120 + 2 × 180 = USD 600 for one room. These rates are only a test, not offers. Other accounted costs and your reserve are added. Nights without rates remain open.', 'Жильё считается по оплачиваемым ночам каждого месяца; день выезда не начисляется. Синтетический пример: 30 января–3 февраля — это 2 × 120 + 2 × 180 = 600 USD за один номер. Эти ставки служат только тестом, а не предложением. Затем добавляются остальные учтённые расходы и резерв. Ночи без ставки остаются открытыми.', 'Житло рахується за оплачуваними ночами кожного місяця; день виїзду не нараховується. Синтетичний приклад: 30 січня–3 лютого — це 2 × 120 + 2 × 180 = 600 USD за один номер. Ці ставки слугують лише тестом, а не пропозицією. Потім додаються інші враховані витрати й резерв. Ночі без ставки залишаються відкритими.'],
  helpDeposit: ['A refundable deposit needs available funds but is outside the trip total and reserve. Insurance, transit nights and personal costs can be entered as another expense.', 'Возвратный депозит требует доступных денег, но не входит в итог поездки и базу резерва. Страховку, транзитную ночёвку и личные расходы можно внести отдельной строкой.', 'Поворотний депозит потребує доступних коштів, але не входить до підсумку подорожі й бази резерву. Страхування, транзитну ночівлю та особисті витрати можна внести окремим рядком.'],
  helpRefineTitle: ['4 · Make the estimate yours', '4 · Как уточнить оценку', '4 · Як уточнити оцінку'],
  helpRefine: ['Open a category to enter your price, mark it included, deliberately choose zero or leave it unknown. Check the interpreted amount and unit before applying a quote. If the trip changes, a previous quote is excluded until reconfirmed. Included meals are not charged twice.', 'Раскройте категорию, чтобы ввести свою цену, отметить включённую услугу, осознанно выбрать ноль или оставить расход неизвестным. Перед применением проверьте понятую сумму и единицу. При смене поездки прежняя цена исключается до переподтверждения. Включённое питание не начисляется дважды.', 'Розкрийте категорію, щоб ввести власну ціну, позначити включену послугу, свідомо обрати нуль або залишити витрати невідомими. Перед застосуванням перевірте зрозумілу суму й одиницю. Після зміни подорожі попередню ціну виключено до повторного підтвердження. Включене харчування не нараховується двічі.'],
  helpVersionsTitle: ['5 · Versions and observations', '5 · Версии и наблюдения', '5 · Версії та спостереження'],
  helpVersions: ['The build date is not a market review date. Each row keeps its source and observation dates. A saved estimate retains its original values, table version and exchange rate. Checking a new table creates a comparison, never a silent rewrite.', 'Дата сборки не является датой проверки рынка. Каждая строка хранит свой источник и даты наблюдений. Сохранённая оценка остаётся со своими суммами, версией таблицы и курсом. Проверка новой таблицы создаёт сравнение, а не молчаливую замену.', 'Дата складання не є датою перевірки ринку. Кожен рядок зберігає власне джерело й дати спостережень. Збережена оцінка залишається зі своїми сумами, версією таблиці й курсом. Перевірка нової таблиці створює порівняння, а не мовчазну заміну.'],
  incompleteExport: ['Partial estimate · open expenses remain in the exported snapshot.', 'Неполная оценка · открытые расходы сохраняются в выгруженном снимке.', 'Неповна оцінка · відкриті витрати зберігаються у вивантаженому знімку.'],
  compareAmount: ['Amount', 'Сумма', 'Сума'],
  compareChange: ['Change', 'Разница', 'Різниця'],
  observationExpiry: ['Freshness policy: observations older than 90 days, or past their valid-through date, are left unpriced.', 'Правило актуальности: наблюдения старше 90 дней или после указанного срока действия не используются в сумме.', 'Правило актуальності: спостереження старші за 90 днів або після зазначеного строку дії не використовуються в сумі.'],
};

exports["compactMessages"] = compactMessages;
},
"src/locales.js": function(exports, require) {
'use strict';

const { compactMessages } = require("src/compact-locales.js");

/** All visitor-facing component and demo copy. Columns are EN / RU / UA (BCP-47: uk). */
const messages = {
  amountFormatHint: ['Enter amounts without thousands separators. A dot or comma is a decimal separator (1,200 means 1.2).', 'Вводите суммы без разделителей тысяч. Точка или запятая отделяет дробную часть (1,200 означает 1,2).', 'Вводьте суми без розділювачів тисяч. Крапка або кома відокремлює дробову частину (1,200 означає 1,2).'],
  eyebrow: ['MEXICO · YOUR TRIP, YOUR NUMBERS', 'МЕКСИКА · ВАША ПОЕЗДКА В ЦИФРАХ', 'МЕКСИКА · ВАША ПОДОРОЖ У ЦИФРАХ'],
  title: ['A little planning. A better trip.', 'Продуманный бюджет. Спокойный отдых.', 'Продуманий бюджет. Спокійний відпочинок.'],
  intro: ['See the whole trip, then make the numbers your own.', 'Посмотрите на всю поездку — и уточните расходы под себя.', 'Погляньте на всю подорож — і уточніть витрати під себе.'],
  language: ['Language', 'Язык', 'Мова'], currency: ['Currency', 'Валюта', 'Валюта'],
  demo: ['Demonstration rates', 'Демонстрационные ориентиры', 'Демонстраційні орієнтири'],
  demoNote: ['Trip prices are example planning allowances, not checked market quotes. Replace them with your prices as you plan.', 'Цены поездки — пример для планирования, а не проверенные предложения рынка. По мере подготовки подставляйте свои суммы.', 'Ціни подорожі — приклад для планування, а не перевірені ринкові пропозиції. Під час підготовки підставляйте власні суми.'],
  trip: ['Your trip', 'Поездка', 'Подорож'], costs: ['Your costs', 'Расходы', 'Витрати'], details: ['Fine-tune', 'Уточнения', 'Уточнення'],
  tripSub: ['Start with the route and the people.', 'Начните с маршрута и состава группы.', 'Почніть із маршруту та складу групи.'],
  costsSub: ['Use a starting point or enter a price you found.', 'Возьмите ориентир или укажите найденную цену.', 'Візьміть орієнтир або вкажіть знайдену ціну.'],
  detailsSub: ['Check what is included, and leave a little breathing room.', 'Проверьте включённые услуги и добавьте запас.', 'Перевірте включені послуги та додайте запас.'],
  from: ['Flying from', 'Аэропорт вылета', 'Аеропорт вильоту'], to: ['Arriving at', 'Аэропорт прилёта', 'Аеропорт прильоту'],
  area: ['Where you will stay', 'Район проживания', 'Район проживання'],
  routeNote: ['Your arrival airport and hotel area are separate choices. Transfer prices follow both.', 'Аэропорт и район — отдельные настройки. Трансфер считается между ними.', 'Аеропорт і район — окремі налаштування. Трансфер рахується між ними.'],
  scheduleNote: ['Airport choices are not a flight timetable. TQO routes can be seasonal; check your dates with the airline.', 'Список аэропортов не подтверждает рейс на ваши даты. Маршруты в TQO бывают сезонными; проверьте расписание авиакомпании.', 'Список аеропортів не підтверджує рейс на ваші дати. Маршрути до TQO бувають сезонними; перевірте розклад авіакомпанії.'],
  departure: ['Departure date', 'Дата вылета', 'Дата вильоту'], checkIn: ['Hotel check-in', 'Заезд в отель', 'Заїзд до готелю'], checkOut: ['Hotel check-out', 'Выезд из отеля', 'Виїзд із готелю'],
  overnight: ['Flying overnight? Set check-in to the day you reach your hotel. Check the transfer pickup against your ticket.', 'Ночной рейс? Укажите день прибытия в отель как дату заезда. Время встречи для трансфера сверьте с билетом.', 'Нічний рейс? Укажіть день прибуття до готелю як дату заїзду. Час зустрічі для трансферу звірте з квитком.'],
  guests: ['Travellers', 'Путешественники', 'Мандрівники'], rooms: ['Rooms', 'Номера', 'Номери'],
  guestsHint: ['1–16 people. The estimate uses the same allowance per person; enter group quotes for child discounts.', '1–16 человек. Ориентир одинаков для каждого; детские скидки учитывайте в своей цене на группу.', '1–16 осіб. Орієнтир однаковий для кожного; дитячі знижки враховуйте у власній ціні на групу.'],
  roomsHint: ['1–8 rooms. Check room capacity with the hotel.', '1–8 номеров. Допустимое размещение уточните у отеля.', '1–8 номерів. Допустиме розміщення уточніть у готелю.'],
  style: ['Your travel style', 'Формат отдыха', 'Формат відпочинку'], budgetStyle: ['Simple & local', 'Просто и экономно', 'Просто й ощадливо'], comfortStyle: ['A little comfort', 'С комфортом', 'Із комфортом'], resortStyle: ['Resort stay', 'Курортный отель', 'Курортний готель'],
  styleHint: ['Style sets the example hotel and daily allowances. Choose meal coverage separately.', 'Формат задаёт ориентиры жилья и ежедневных расходов. Питание настраивается отдельно.', 'Формат задає орієнтири житла й щоденних витрат. Харчування налаштовується окремо.'],
  flights: ['Flights', 'Перелёт', 'Переліт'], stay: ['Accommodation', 'Проживание', 'Проживання'],
  estimate: ['Use an example estimate', 'Использовать ориентир', 'Використати орієнтир'], custom: ['Enter my price', 'Ввести свою цену', 'Ввести власну ціну'], unknown: ['Leave it open for now', 'Пока неизвестно', 'Поки невідомо'],
  flightPrice: ['Round-trip airfare', 'Билеты туда и обратно', 'Квитки туди й назад'], priceBasis: ['Price is for', 'Цена указана за', 'Ціну вказано за'],
  perPerson: ['One person, return', 'Человека, туда и обратно', 'Особу, туди й назад'], wholeGroup: ['The whole group, return', 'Всю группу, туда и обратно', 'Усю групу, туди й назад'],
  flightHint: ['Use the full return fare including airline taxes. Bags are handled separately below.', 'Укажите полную цену туда и обратно с авиационными сборами. Багаж учитывается отдельно ниже.', 'Укажіть повну ціну туди й назад з авіаційними зборами. Багаж враховується окремо нижче.'],
  noFlight: ['No flight allowance for this route. Enter your price or leave flights open.', 'Для этого маршрута нет ориентира. Введите свою цену или оставьте перелёт открытым.', 'Для цього маршруту немає орієнтира. Введіть власну ціну або залиште переліт відкритим.'],
  stayPrice: ['Hotel price', 'Стоимость проживания', 'Вартість проживання'], roomNight: ['One room / night', 'Номер / ночь', 'Номер / ніч'], wholeStay: ['All rooms / whole stay', 'Все номера / всё проживание', 'Усі номери / усе проживання'],
  stayHint: ['Use the room quote including taxes already shown by the hotel. Add only unpaid extras in step 3.', 'Укажите цену номера с уже включёнными налогами. В шаге 3 добавьте только оставшиеся доплаты.', 'Укажіть ціну номера з уже включеними податками. У кроці 3 додайте лише решту доплат.'],
  transfer: ['Airport transfer', 'Трансфер из аэропорта', 'Трансфер з аеропорту'],
  private: ['Private vehicle, return', 'Частный трансфер, туда и обратно', 'Приватний трансфер, туди й назад'], shared: ['Shared shuttle, return', 'Общий шаттл, туда и обратно', 'Спільний шатл, туди й назад'],
  included: ['Already included', 'Уже включено', 'Уже включено'],
  transferPrice: ['Return transfer / whole group', 'Трансфер туда-обратно / вся группа', 'Трансфер туди-назад / уся група'],
  transferHint: ['Private transfer allows up to 6 passengers per vehicle. A shared shuttle is priced per person. Both directions use the same airport.', 'Частный трансфер рассчитан на 6 пассажиров в машине, шаттл — за человека. Оба направления через один аэропорт.', 'Приватний трансфер розрахований на 6 пасажирів у машині, шатл — за особу. Обидва напрямки через один аеропорт.'],
  meals: ['Hotel meal plan', 'Питание в отеле', 'Харчування в готелі'], none: ['No meal plan', 'Без питания', 'Без харчування'], breakfast: ['Breakfast', 'Завтрак', 'Сніданок'], all: ['All inclusive', 'Всё включено', 'Усе включено'],
  mealsIncluded: ['Meal plan is already in the hotel price', 'Питание уже включено в цену отеля', 'Харчування вже включено в ціну готелю'],
  mealPackageInFood: ['Includes a meal-plan allowance of {amount} for the whole group, added once.', 'Включён ориентир питания {amount} на всю группу, начисленный один раз.', 'Включено орієнтир харчування {amount} на всю групу, нарахований один раз.'],
  customGroupPrice: ['Your price · whole group', 'Ваша цена · вся группа', 'Ваша ціна · уся група'],
  occupancyWarning: ['More than two people per room. Confirm capacity and extra-guest charges with the hotel; these supplements are not in the estimate.', 'Более двух человек на номер. Уточните допустимое размещение и доплаты за гостей у отеля: эти доплаты не входят в расчёт.', 'Понад дві особи на номер. Уточніть допустиме розміщення й доплати за гостей у готелю: ці доплати не входять до розрахунку.'],
  mealsHint: ['If the meal plan is in your hotel price, it is not added again. Otherwise, its allowance is added once. Food outside the hotel and on arrival / departure days remains in the budget.', 'Питание в цене отеля повторно не начисляется. Если оно оплачивается отдельно, его ориентир добавляется один раз. Еда вне отеля и в дни заезда и выезда остаётся в бюджете.', 'Харчування в ціні готелю повторно не нараховується. Якщо воно оплачується окремо, його орієнтир додається один раз. Їжа поза готелем і в дні заїзду та виїзду залишається в бюджеті.'],
  food: ['Food & drinks', 'Еда и напитки', 'Їжа та напої'], localTransport: ['Getting around', 'Местный транспорт', 'Місцевий транспорт'], activities: ['Experiences', 'Развлечения', 'Розваги'],
  lowTransport: ['Mostly on foot', 'Преимущественно пешком', 'Переважно пішки'], moderateTransport: ['Bus + occasional taxi', 'Автобус и иногда такси', 'Автобус та іноді таксі'], highTransport: ['Frequent taxis', 'Частые поездки на такси', 'Часті поїздки на таксі'],
  lightActivities: ['Easy beach days', 'Пляж и спокойный отдых', 'Пляж і спокійний відпочинок'], balancedActivities: ['A few outings', 'Несколько экскурсий', 'Кілька екскурсій'], activeActivities: ['Something most days', 'Активный отдых', 'Активний відпочинок'],
  baggage: ['Baggage', 'Багаж', 'Багаж'], baggageIncluded: ['My baggage is covered by the airfare', 'Нужный багаж входит в билет', 'Потрібний багаж входить у квиток'],
  baggagePrice: ['Extra baggage / person / return', 'Доплата за багаж / человек / туда-обратно', 'Доплата за багаж / особа / туди-назад'],
  fees: ['Hotel & resort extras', 'Доплаты отелю и курорту', 'Доплати готелю та курорту'], feesPrice: ['Unpaid hotel extras / whole stay', 'Оставшиеся доплаты отелю / вся поездка', 'Решта доплат готелю / уся подорож'],
  feesHint: ['Check environmental charges, resort fees and taxes in the hotel quote. Add only charges not already included. This example allowance is not a statutory tax rate.', 'Проверьте экологические, курортные сборы и налоги в предложении отеля. Добавляйте только невключённые суммы. Этот ориентир не является ставкой налога.', 'Перевірте екологічні, курортні збори й податки в пропозиції готелю. Додавайте лише невключені суми. Цей орієнтир не є ставкою податку.'],
  visitorTax: ['VISITAX · check separately', 'VISITAX · уточните отдельно', 'VISITAX · уточніть окремо'],
  visitorTaxHint: ['The separate visitor contribution has no verified amount in this dataset. Check the official portal, then enter the group amount or confirm it is already included.', 'Для отдельного туристического взноса в данных нет проверенной суммы. Проверьте официальный портал, затем введите сумму на группу или подтвердите включение.', 'Для окремого туристичного внеску в даних немає перевіреної суми. Перевірте офіційний портал, потім введіть суму на групу або підтвердьте включення.'],
  officialPortal: ['Official VISITAX portal ↗', 'Официальный портал VISITAX ↗', 'Офіційний портал VISITAX ↗'],
  visitorTaxPrice: ['VISITAX / whole group', 'VISITAX / вся группа', 'VISITAX / уся група'],
  reserve: ['Room for the unexpected', 'Запас на непредвиденное', 'Запас на непередбачене'], reservePercent: ['Optional reserve, %', 'Необязательный резерв, %', 'Необов’язковий резерв, %'],
  reserveHint: ['10% is a planning choice. Change it or set 0%. It applies to the priced subtotal, including your quotes; unknown costs and deposits are excluded.', '10% — настройка для планирования. Измените её или поставьте 0%. Резерв начисляется на рассчитанные расходы, включая ваши цены, без неизвестных сумм и депозитов.', '10% — налаштування для планування. Змініть його або поставте 0%. Резерв нараховується на пораховані витрати, зокрема ваші ціни, без невідомих сум і депозитів.'],
  budget: ['Your budget, if you have one', 'Ваш бюджет, если уже определён', 'Ваш бюджет, якщо вже визначений'],
  budgetHint: ['For the whole group. Leave blank to skip comparison.', 'На всю группу. Оставьте пустым, чтобы не сравнивать.', 'На всю групу. Залиште порожнім, щоб не порівнювати.'],
  deposit: ['Refundable deposit / whole stay', 'Возвратный депозит / всё проживание', 'Депозит, що повертається / усе проживання'],
  depositHint: ['Optional known card hold. Shown separately; it is not a trip expense or part of the reserve.', 'Известная блокировка на карте, необязательно. Показывается отдельно, не входит в расходы и резерв.', 'Відома сума блокування на картці, необов’язково. Показується окремо, не входить до витрат і резерву.'],
  next: ['Next', 'Далее', 'Далі'], previous: ['Back', 'Назад', 'Назад'], showResult: ['Review my budget', 'Посмотреть бюджет', 'Переглянути бюджет'],
  estimateTitle: ['Your trip estimate', 'Ориентир поездки', 'Орієнтир подорожі'], partialTitle: ['Your priced subtotal + reserve', 'Учтённые расходы + резерв', 'Враховані витрати + резерв'],
  groupSummary: ['{guests} travellers · {nights} nights · {rooms} rooms', '{guests} чел. · {nights} ноч. · {rooms} ном.', '{guests} ос. · {nights} ноч. · {rooms} ном.'],
  range: ['Planning range', 'Диапазон для планирования', 'Діапазон для планування'],
  rangeHint: ['A lower-to-higher spending scenario, not a price guarantee or statistical confidence interval.', 'Сценарий меньших и больших трат, а не гарантия цены или статистический интервал.', 'Сценарій менших і більших витрат, а не гарантія ціни чи статистичний інтервал.'],
  includingReserve: ['Includes {percent}% reserve', 'С резервом {percent}%', 'Із резервом {percent}%'], withoutReserve: ['No reserve added', 'Резерв не добавлен', 'Резерв не додано'],
  withoutFlight: ['Flights are NOT included in this total.', 'В этой сумме НЕТ перелёта.', 'У цій сумі НЕМАЄ перельоту.'],
  unknownCosts: ['Still to price', 'Ещё нужно уточнить', 'Ще потрібно уточнити'], unknownNote: ['These open items are not in the total or the range.', 'Эти позиции не входят в итог и диапазон.', 'Ці позиції не входять до підсумку й діапазону.'],
  breakdown: ['Where the money goes', 'Из чего складывается сумма', 'Із чого складається сума'], pricedSubtotal: ['Priced subtotal', 'Учтённые расходы', 'Враховані витрати'], total: ['Total with reserve', 'Итого с резервом', 'Разом із резервом'],
  quote: ['Your price', 'Ваша цена', 'Ваша ціна'], estimated: ['Example', 'Ориентир', 'Орієнтир'], includedBadge: ['Included', 'Включено', 'Включено'], unknownBadge: ['Open', 'Неизвестно', 'Невідомо'],
  reserveRow: ['Reserve · {percent}%', 'Резерв · {percent}%', 'Резерв · {percent}%'], depositRow: ['Plus refundable hold', 'Отдельно: возвратный депозит', 'Окремо: депозит, що повертається'],
  unit_personRoundTrip: ['person · return', 'чел. · туда-обратно', 'ос. · туди-назад'], unit_groupTrip: ['group · trip', 'группа · поездка', 'група · подорож'],
  unit_roomNight: ['room-nights', 'номеро-ночей', 'номеро-ночей'], unit_personDay: ['person-days', 'человеко-дней', 'людино-днів'], unit_vehicleRoundTrip: ['vehicles · return', 'машин · туда-обратно', 'авто · туди-назад'], unit_personNight: ['person-nights', 'человеко-ночей', 'людино-ночей'], unit_total: ['whole trip', 'вся поездка', 'уся подорож'],
  perPersonSummary: ['About {amount} per traveller', 'Около {amount} на человека', 'Близько {amount} на особу'],
  excluded: ['Outside this estimate', 'Вне этого расчёта', 'Поза цим розрахунком'],
  excludedNote: ['Travel insurance, entry / visa costs where applicable, mobile data, tips, shopping, travel to your departure airport and extra nights outside these dates. Car rental is not modelled. Check these before booking.', 'Страховка, въездные документы при необходимости, мобильная связь, чаевые, покупки, дорога до аэропорта вылета и ночи вне выбранных дат. Аренда машины не моделируется. Проверьте эти расходы перед бронью.', 'Страхування, в’їзні документи за потреби, мобільний зв’язок, чайові, покупки, дорога до аеропорту вильоту й ночі поза вибраними датами. Оренда авто не моделюється. Перевірте ці витрати перед бронюванням.'],
  basis: ['How this is estimated', 'Как получился ориентир', 'Як отримано орієнтир'],
  basisText: ['Flights are return trips; hotel prices are per room-night. Food, local transport and activities use nights + 1 days at your destination. Each category has its own lower and higher allowance; the total adds those categories and the same reserve percentage. Known quotes have no added range.', 'Перелёт — туда и обратно; отель — за номеро-ночь. Еда, местный транспорт и развлечения рассчитаны на число ночей + 1 день на месте отдыха. Диапазон складывается из нижних и верхних ориентиров категорий с тем же резервом. Ваша цена не получает искусственный диапазон.', 'Переліт — туди й назад; готель — за номеро-ніч. Їжу, місцевий транспорт і розваги пораховано на кількість ночей + 1 день у місці відпочинку. Діапазон складається з нижніх і верхніх орієнтирів категорій із тим самим резервом. Ваша ціна не отримує штучного діапазону.'],
  rateDate: ['Trip rates checked', 'Проверка цен поездки', 'Перевірка цін подорожі'], unchecked: ['Not market-verified · demonstration dataset', 'Рынок не проверен · демонстрационные данные', 'Ринок не перевірено · демонстраційні дані'],
  datasetDate: ['Dataset prepared', 'Данные подготовлены', 'Дані підготовлено'], fx: ['Conversion', 'Конвертация', 'Конвертація'],
  fxNote: ['Bank of Canada daily average, {date}. Indicative snapshot; your card rate and fees may differ.', 'Средний дневной курс Банка Канады, {date}. Справочный снимок; курс карты и комиссии могут отличаться.', 'Середній денний курс Банку Канади, {date}. Довідковий знімок; курс картки й комісії можуть відрізнятися.'],
  budgetBelow: ['{amount} over your budget', 'На {amount} выше вашего бюджета', 'На {amount} вище вашого бюджету'],
  budgetWithin: ['Within budget, with limited headroom', 'В пределах бюджета, но запас небольшой', 'У межах бюджету, але запас невеликий'],
  budgetAbove: ['Your budget covers the full planning range', 'Бюджет покрывает весь расчётный диапазон', 'Бюджет покриває весь розрахунковий діапазон'],
  budgetPartial: ['Comparison covers priced items only. Add the open costs first.', 'Сравнение только по учтённым расходам. Сначала добавьте неизвестные суммы.', 'Порівняння лише за врахованими витратами. Спочатку додайте невідомі суми.'],
  invalidSummary: ['Finish the highlighted fields to update your estimate.', 'Исправьте отмеченные поля, чтобы обновить расчёт.', 'Виправте позначені поля, щоб оновити розрахунок.'],
  stale: ['Previous estimate · your changes are not calculated yet', 'Предыдущий расчёт · изменения пока не учтены', 'Попередній розрахунок · зміни поки не враховано'],
  reviewError: ['Please check the highlighted fields.', 'Проверьте отмеченные поля.', 'Перевірте позначені поля.'],
  compare: ['Find a stay in this area', 'Сравнить жильё в этом районе', 'Порівняти житло в цьому районі'],
  providerNote: ['Both links open the selected area. Enter dates, guests and rooms again on the provider’s site. Availability and final prices are checked there.', 'Обе ссылки открывают выбранный район. Даты, гостей и номера нужно указать заново на сайте сервиса. Там проверяются наличие и окончательная цена.', 'Обидва посилання відкривають вибраний район. Дати, гостей і номери потрібно вказати знову на сайті сервісу. Там перевіряються наявність і остаточна ціна.'],
  directStayLink: ['Check the price on the hotel website', 'Проверить цену на сайте отеля', 'Перевірити ціну на сайті готелю'],
  directStayTrip: ['The hotel search opens with the dates and guests from your estimate.', 'Поиск отеля откроется с датами и гостями из сметы.', 'Пошук готелю відкриється з датами та гостями з кошторису.'],
  directStayManual: ['Set your dates and guests on the hotel website.', 'Укажите даты и состав на сайте отеля.', 'Укажіть дати та склад на сайті готелю.'],
  directStayTotal: ['Enter the total for the stay', 'Ввести цену за весь заезд', 'Ввести ціну за весь період'],
  directStayCheck: ['Check the currency and total with fees.', 'Проверьте валюту и итог со сборами.', 'Перевірте валюту та підсумок зі зборами.'],
  directStayUnavailable: ['Direct booking for this hotel has not been confirmed. Enter your price if you already have one.', 'Прямое бронирование этого отеля пока не подтверждено. Если вы знаете цену, укажите её вручную.', 'Пряме бронювання цього готелю поки не підтверджено. Якщо ви знаєте ціну, вкажіть її вручну.'],
  directStayAvailable: ['Check the direct price', 'Можно проверить цену отеля', 'Можна перевірити ціну готелю'],
  journeyQuotePrivacy: ['Your estimate is calculated in the browser. A hotel price check sends dates and the number of guests to the hotel’s booking service.', 'Смета считается в браузере. При проверке цены даты и число гостей передаются в систему бронирования отеля.', 'Кошторис обчислюється в браузері. Під час перевірки ціни дати й кількість гостей передаються до системи бронювання готелю.'],
  journeyAllowances: ['Planning allowances: {items}.', 'В смете учтены ориентиры: {items}.', 'У кошторисі враховані орієнтири: {items}.'],
  related: ['A useful next read', 'Полезно для вашего выбора', 'Корисно для вашого вибору'],
  versionHistory: ['Version history', 'История версий', 'Історія версій'], release: ['Working release', 'Рабочая версия', 'Робоча версія'], close: ['Close', 'Закрыть', 'Закрити'],
  addToVariant: ['Add estimate to this option', 'Добавить расчёт в вариант', 'Додати розрахунок до варіанта'],
  backToVariant: ['Back to my option', 'К моему варианту', 'До мого варіанта'],
  snapshotNote: ['The option stores a snapshot with its currency, versions and dates. Saving the option is a separate step.', 'Вариант получает снимок с валютой, версиями и датами. Сохранение варианта — отдельный шаг.', 'Варіант отримує знімок із валютою, версіями й датами. Збереження варіанта — окремий крок.'],
  download: ['Download budget · JSON', 'Скачать расчёт · JSON', 'Завантажити розрахунок · JSON'],
  updated: ['Estimate updated', 'Расчёт обновлён', 'Розрахунок оновлено'], edit: ['Edit', 'Изменить', 'Змінити'],
  error_required: ['Please complete this field.', 'Заполните это поле.', 'Заповніть це поле.'],
  error_dateInvalid: ['Enter a valid calendar date.', 'Укажите существующую календарную дату.', 'Введіть коректну календарну дату.'],
  error_departureAfterCheckIn: ['Departure must be on or before check-in.', 'Дата вылета должна быть не позже заезда.', 'Дата вильоту має бути не пізніше заїзду.'],
  error_arrivalGap: ['Check-in must be within 2 days of departure. Price longer stopovers separately.', 'Заезд должен быть в течение 2 дней после вылета. Длительные остановки рассчитайте отдельно.', 'Заїзд має бути протягом 2 днів після вильоту. Тривалі зупинки порахуйте окремо.'],
  error_stayLength: ['Choose a stay of 1–60 nights.', 'Выберите проживание от 1 до 60 ночей.', 'Виберіть проживання від 1 до 60 ночей.'],
  error_checkOutOrder: ['Check-out must be after check-in.', 'Дата выезда должна быть позже даты заезда.', 'Дата виїзду має бути пізніше дати заїзду.'],
  error_integer: ['Enter a whole number.', 'Укажите целое число.', 'Укажіть ціле число.'],
  error_guestsRange: ['Use 1–16 travellers.', 'Укажите от 1 до 16 человек.', 'Укажіть від 1 до 16 осіб.'],
  error_roomsRange: ['Use 1–8 rooms.', 'Укажите от 1 до 8 номеров.', 'Укажіть від 1 до 8 номерів.'],
  error_roomsExceedGuests: ['Rooms cannot exceed the number of travellers in this model.', 'В этой модели номеров не может быть больше, чем людей.', 'У цій моделі номерів не може бути більше, ніж людей.'],
  error_unsupportedOption: ['Choose one of the available options.', 'Выберите один из доступных вариантов.', 'Виберіть один із доступних варіантів.'],
  error_amountInvalid: ['Enter a non-negative amount, using a dot or comma for decimals.', 'Укажите неотрицательную сумму. Дробную часть отделяйте точкой или запятой.', 'Укажіть невід’ємну суму. Дробову частину відокремлюйте крапкою або комою.'],
  error_amountTooLarge: ['Use an amount of 1,000,000 or less.', 'Укажите сумму не больше 1 000 000.', 'Укажіть суму не більшу за 1 000 000.'],
  error_reserveRange: ['Choose a reserve from 0 to 50%.', 'Укажите резерв от 0 до 50%.', 'Укажіть резерв від 0 до 50%.'],
  error_currencyUnsupported: ['Choose USD or CAD.', 'Выберите USD или CAD.', 'Виберіть USD або CAD.'],
  origin_MIA: ['Miami · MIA', 'Майами · MIA', 'Маямі · MIA'], origin_JFK: ['New York · JFK', 'Нью-Йорк · JFK', 'Нью-Йорк · JFK'], origin_LAX: ['Los Angeles · LAX', 'Лос-Анджелес · LAX', 'Лос-Анджелес · LAX'],
  origin_DFW: ['Dallas · DFW', 'Даллас · DFW', 'Даллас · DFW'], origin_IAH: ['Houston · IAH', 'Хьюстон · IAH', 'Г’юстон · IAH'], origin_ATL: ['Atlanta · ATL', 'Атланта · ATL', 'Атланта · ATL'], origin_ORD: ['Chicago · ORD', 'Чикаго · ORD', 'Чикаго · ORD'],
  origin_YYZ: ['Toronto · YYZ', 'Торонто · YYZ', 'Торонто · YYZ'], origin_YUL: ['Montréal · YUL', 'Монреаль · YUL', 'Монреаль · YUL'], origin_YYC: ['Calgary · YYC · own fare', 'Калгари · YYC · своя цена', 'Калгарі · YYC · власна ціна'], origin_YVR: ['Vancouver · YVR · own fare', 'Ванкувер · YVR · своя цена', 'Ванкувер · YVR · власна ціна'],
  origin_EUR: ['Europe · broad example', 'Европа · общий ориентир', 'Європа · загальний орієнтир'], origin_OTHER: ['Another airport · own fare', 'Другой аэропорт · своя цена', 'Інший аеропорт · власна ціна'],
  arrival_CUN: ['Cancún · CUN', 'Канкун · CUN', 'Канкун · CUN'], arrival_TQO: ['Tulum · TQO', 'Тулум · TQO', 'Тулум · TQO'],
  'area_cancun-hotel': ['Cancún · Hotel Zone', 'Канкун · отельная зона', 'Канкун · готельна зона'], 'area_cancun-downtown': ['Cancún · Downtown', 'Канкун · центр', 'Канкун · центр'], area_playa: ['Playa del Carmen', 'Плая-дель-Кармен', 'Плая-дель-Кармен'],
  'area_tulum-town': ['Tulum · Town', 'Тулум · город', 'Тулум · місто'], 'area_tulum-beach': ['Tulum · Beach', 'Тулум · пляжная зона', 'Тулум · пляжна зона'], 'area_tulum-aldea': ['Tulum · Aldea Zama', 'Тулум · Альдеа-Сама', 'Тулум · Альдеа-Сама'],
  navCalculator: ['Calculator', 'Калькулятор', 'Калькулятор'], navArticle: ['In an article', 'В статье', 'У статті'], navHub: ['Mexico hub', 'Хаб Мексики', 'Хаб Мексики'], navJourney: ['MY JOURNEY', 'MY JOURNEY', 'MY JOURNEY'],
  toggleTheme: ['Switch light / dark theme', 'Сменить светлую / тёмную тему', 'Змінити світлу / темну тему'],
  shellKicker: ['A TRAVEL RADAR LK TOOL', 'ИНСТРУМЕНТ TRAVEL RADAR LK', 'ІНСТРУМЕНТ TRAVEL RADAR LK'],
  shellTitle: ['Big plans. Clear numbers.', 'Большие планы. Понятный бюджет.', 'Великі плани. Зрозумілий бюджет.'],
  shellIntro: ['From the flight to the last beach day. Bring your Mexico trip into focus, one cost at a time.', 'От билета до последнего дня на пляже. Соберите бюджет поездки в Мексику и проверьте, что ещё предстоит уточнить.', 'Від квитка до останнього дня на пляжі. Складіть бюджет подорожі до Мексики й перевірте, що ще потрібно уточнити.'],
  shellFooter: ['Made for the way you actually plan. · Local review edition 2.1.0', 'Для реального планирования поездки. · Локальная версия для проверки 2.1.0', 'Для справжнього планування подорожі. · Локальна версія для перевірки 2.1.0'],
  skip: ['Skip to calculator', 'К калькулятору', 'До калькулятора'],
  articleKicker: ['MEXICO · BUDGET GUIDE', 'МЕКСИКА · ПУТЕВОДИТЕЛЬ ПО БЮДЖЕТУ', 'МЕКСИКА · ПЛАНУЄМО БЮДЖЕТ'],
  articleTitle: ['What will your Cancún trip really cost?', 'Сколько будет стоить ваша поездка в Канкун?', 'Скільки коштуватиме ваша подорож до Канкуна?'],
  articleIntro: ['A local integration preview of the budget article. Jump to a scenario or build a budget around your own plans.', 'Локальный пример встраивания в бюджетную статью. Перейдите к сценариям или соберите расчёт под свой план.', 'Локальний приклад вбудовування в бюджетну статтю. Перейдіть до сценаріїв або складіть розрахунок під свій план.'],
  contents: ['On this page', 'На этой странице', 'На цій сторінці'], scenarios: ['Trip scenarios', 'Сценарии поездки', 'Сценарії подорожі'],
  scenariosText: ['A simple city stay, a comfortable beach base or a resort holiday: the hotel is only one part of the total. The calculator below lets you compare the complete picture.', 'Городской отель, комфортный отдых у моря или курорт: жильё — только часть суммы. Калькулятор ниже поможет увидеть остальные расходы.', 'Міський готель, комфортний відпочинок біля моря чи курорт: житло — лише частина суми. Калькулятор нижче допоможе побачити решту витрат.'],
  hubKicker: ['MEXICO · PLAN THE ESSENTIALS', 'МЕКСИКА · ПЛАНИРУЕМ ГЛАВНОЕ', 'МЕКСИКА · ПЛАНУЄМО ГОЛОВНЕ'],
  hubTitle: ['Your next chapter, in Mexico.', 'Следующая глава — Мексика.', 'Наступний розділ — Мексика.'],
  hubIntro: ['Choose a base. Plan your arrival. Give the whole trip a budget.', 'Выберите район. Продумайте прилёт. Оцените весь бюджет.', 'Виберіть район. Продумайте приліт. Оцініть увесь бюджет.'],
  essentials: ['Book the essentials in the right sequence', 'Спланируйте бронирования по порядку', 'Сплануйте бронювання по порядку'],
  housingCard: ['01 · A place to stay', '01 · Где остановиться', '01 · Де зупинитися'], transferCard: ['02 · From airport to hotel', '02 · Из аэропорта в отель', '02 · З аеропорту до готелю'],
  housingText: ['Compare the same area on both booking sites. Check the room, meals and cancellation terms.', 'Сравните один район на двух сервисах. Проверьте номер, питание и условия отмены.', 'Порівняйте один район на двох сервісах. Перевірте номер, харчування та умови скасування.'],
  transferText: ['CUN and TQO are different arrival points. Your hotel area decides the rest of the journey.', 'CUN и TQO — разные точки прилёта. Дорога дальше зависит от района проживания.', 'CUN і TQO — різні точки прильоту. Подальша дорога залежить від району проживання.'],
  launch: ['Calculate my budget', 'Рассчитать бюджет', 'Розрахувати бюджет'], closeCalculator: ['Close calculator', 'Свернуть калькулятор', 'Згорнути калькулятор'],
  journeyKicker: ['MY JOURNEY · MEXICO', 'MY JOURNEY · МЕКСИКА', 'MY JOURNEY · МЕКСИКА'],
  journeyTitle: ['Our Mexico, our way.', 'Наша Мексика. Наш маршрут.', 'Наша Мексика. Наш маршрут.'],
  journeyIntro: ['Compare your options and keep the numbers with the plan.', 'Сравнивайте варианты и храните расчёт рядом с планом.', 'Порівнюйте варіанти й зберігайте розрахунок поруч із планом.'],
  optionOne: ['Cancún by the sea', 'Канкун у моря', 'Канкун біля моря'], optionTwo: ['Tulum at our own pace', 'Тулум в своём ритме', 'Тулум у власному ритмі'],
  selectedOption: ['Active option', 'Активный вариант', 'Активний варіант'], knownPrices: ['Known prices passed to calculator', 'Известные цены передаются в расчёт', 'Відомі ціни передаються в розрахунок'],
  knownPricesText: ['Return flights: USD 860 for the group. Hotel: USD 145 per room-night. 2 travellers, 1 room, 7 nights. Arrival airport: TQO.', 'Билеты туда-обратно: 860 USD на группу. Отель: 145 USD за номеро-ночь. 2 человека, 1 номер, 7 ночей. Аэропорт прилёта: TQO.', 'Квитки туди-назад: 860 USD на групу. Готель: 145 USD за номеро-ніч. 2 особи, 1 номер, 7 ночей. Аеропорт прильоту: TQO.'],
  noSavedEstimate: ['No estimate attached yet', 'Расчёт ещё не добавлен', 'Розрахунок ще не додано'], saveOption: ['Save this option locally', 'Сохранить вариант локально', 'Зберегти варіант локально'],
  optionSaved: ['Option saved on this browser', 'Вариант сохранён в этом браузере', 'Варіант збережено в цьому браузері'], optionUnsaved: ['Estimate attached · option not saved yet', 'Расчёт добавлен · вариант ещё не сохранён', 'Розрахунок додано · варіант ще не збережено'],
  localOnly: ['Demo storage stays in this browser. There is no account sync or server submission.', 'Данные демонстрации остаются в этом браузере. Синхронизации аккаунта и отправки на сервер нет.', 'Дані демонстрації залишаються в цьому браузері. Синхронізації облікового запису й надсилання на сервер немає.'],
  draftSaved: ['Draft kept when you return to the option', 'Черновик остаётся при возврате к варианту', 'Чернетка зберігається після повернення до варіанта'],
  storageUnavailable: ['Browser storage is unavailable. Your draft remains available until this page closes.', 'Хранилище браузера недоступно. Черновик сохранится до закрытия страницы.', 'Сховище браузера недоступне. Чернетка збережеться до закриття сторінки.'],
  replaceTitle: ['Replace this option’s estimate?', 'Заменить расчёт в этом варианте?', 'Замінити розрахунок у цьому варіанті?'],
  replaceText: ['The previous snapshot will be replaced only after you confirm. You still save the option separately.', 'Предыдущий снимок будет заменён только после подтверждения. Сам вариант сохраняется отдельно.', 'Попередній знімок буде замінено лише після підтвердження. Сам варіант зберігається окремо.'],
  replaceConfirm: ['Replace estimate', 'Заменить расчёт', 'Замінити розрахунок'], cancel: ['Keep previous estimate', 'Оставить предыдущий расчёт', 'Залишити попередній розрахунок'],
  oldEstimate: ['Previous estimate', 'Предыдущий расчёт', 'Попередній розрахунок'], newEstimate: ['New estimate', 'Новый расчёт', 'Новий розрахунок'],
  snapshot: ['Saved calculation data', 'Данные снимка расчёта', 'Дані знімка розрахунку'], assessed: ['Estimated on', 'Дата расчёта', 'Дата розрахунку'],
  mapTitle: ['Your coastal base', 'Ваша база на побережье', 'Ваша база на узбережжі'],
  caribbeanSea: ['CARIBBEAN SEA', 'КАРИБСКОЕ МОРЕ', 'КАРИБСЬКЕ МОРЕ'],
  mapNote: ['Route sketch, not a navigation map. Airport and hotel area are kept separately in your plan.', 'Схема маршрута, не навигационная карта. Аэропорт и район проживания хранятся в плане отдельно.', 'Схема маршруту, не навігаційна карта. Аеропорт і район проживання зберігаються в плані окремо.'],
  reviewWidth: ['Preview width', 'Ширина просмотра', 'Ширина перегляду'], widthFull: ['Wide plan', 'Широкий план', 'Широкий план'], widthCompact: ['Beside a map · 600 px', 'Рядом с картой · 600 px', 'Поруч із картою · 600 px'],
  privacy: ['Your entries stay on this device. No requests are sent until you open an external link.', 'Введённые данные остаются на устройстве. До открытия внешней ссылки запросов в сеть нет.', 'Введені дані залишаються на пристрої. До відкриття зовнішнього посилання запитів у мережу немає.'],
  unknownLegacyDate: ['Date not established', 'Точная дата не установлена', 'Точну дату не встановлено'], legacyVersion: ['Early calculator', 'Ранняя версия', 'Рання версія'],
};

Object.assign(messages, compactMessages);
const languageCodes = ['en', 'ru', 'ua'];
const localeCodes = { en: 'en-US', ru: 'ru-RU', ua: 'uk-UA' };
function normalizeLanguage(language) { return language === 'uk' ? 'ua' : languageCodes.includes(language) ? language : 'en'; }
function t(language, key, replacements = {}) {
  const index = languageCodes.indexOf(normalizeLanguage(language));
  const entry = messages[key];
  if (!entry) throw new Error(`Missing translation: ${key}`);
  if (index === 0 && key === 'groupSummary') {
    const { guests, nights, rooms } = replacements;
    return `${guests} ${Number(guests) === 1 ? 'traveller' : 'travellers'} · ${nights} ${Number(nights) === 1 ? 'night' : 'nights'} · ${rooms} ${Number(rooms) === 1 ? 'room' : 'rooms'}`;
  }
  return entry[index].replace(/\{(\w+)\}/g, (match, name) => replacements[name] ?? match);
}
function formatMoney(value, currency, language, decimals = 0) {
  return new Intl.NumberFormat(localeCodes[normalizeLanguage(language)], { style: 'currency', currency, currencyDisplay: 'code', minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
}
function formatDate(value, language) {
  if (!value) return '';
  const date = new Date(`${String(value).slice(0, 10)}T12:00:00Z`);
  return new Intl.DateTimeFormat(localeCodes[normalizeLanguage(language)], { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(date);
}

exports["messages"] = messages;
exports["languageCodes"] = languageCodes;
exports["localeCodes"] = localeCodes;
exports["normalizeLanguage"] = normalizeLanguage;
exports["t"] = t;
exports["formatMoney"] = formatMoney;
exports["formatDate"] = formatDate;
},
"src/history.js": function(exports, require) {
'use strict';
/** User-facing release history. The early entry is dated by its host article. */
const releaseHistory = [
  {
    version: '2.1.0', date: '2026-12-14', publicationDate: null,
    changes: {
      en: [
        ['Layout', 'A shorter summary, expandable expenses and a separate guide.'],
        ['Prices', 'If dates or routes change, the calculator flags prices to check again.'],
        ['Accommodation', 'Monthly estimates where available. Enter one price for the whole family.'],
        ['Compare and save', 'Compare estimates line by line. MY JOURNEY warns about changes in another tab.']
      ],
      ru: [
        ['Интерфейс', 'Короткий итог, раскрываемые расходы и отдельная справка.'],
        ['Свои цены', 'При смене дат или маршрута видно, какие цены нужно перепроверить.'],
        ['Жильё и семья', 'Ориентиры по месяцам и возможность указать свою цену на всю семью.'],
        ['Сравнение и сохранение', 'Сметы сравниваются по строкам. MY JOURNEY предупреждает о правках в другой вкладке.']
      ],
      ua: [
        ['Інтерфейс', 'Короткий підсумок, витрати, які можна розгорнути, й окрема довідка.'],
        ['Власні ціни', 'Якщо змінити дати чи маршрут, видно, які ціни треба перевірити ще раз.'],
        ['Житло й родина', 'Орієнтири за місяцями й можливість указати власну ціну на всю родину.'],
        ['Порівняння й збереження', 'Кошториси порівнюються за рядками. MY JOURNEY попереджає про зміни в іншій вкладці.']
      ]
    }
  },
  {
    version: '2.0.0', date: '2026-12-13', publicationDate: null,
    changes: {
      en: [
        ['Route', 'Choose your arrival airport and hotel area separately. The transfer follows that route.'],
        ['Budget', 'Enter flight and hotel prices, choose the number of rooms, and see the range, reserve and costs still to check.'],
        ['Languages and currency', 'One calculation for English, Russian and Ukrainian, with prices shown in USD or CAD.'],
        ['MY JOURNEY', 'Add a dated estimate to a trip option.']
      ],
      ru: [
        ['Маршрут', 'Аэропорт и район отеля выбираются отдельно. Трансфер считается по этому маршруту.'],
        ['Бюджет', 'Можно ввести свои цены, указать число номеров и увидеть диапазон, резерв и расходы без цены.'],
        ['Языки и валюта', 'Один расчёт на английском, русском и украинском. Суммы можно посмотреть в USD или CAD.'],
        ['MY JOURNEY', 'К варианту поездки можно добавить расчёт с датой.']
      ],
      ua: [
        ['Маршрут', 'Аеропорт і район готелю вибираються окремо. Трансфер розраховується за цим маршрутом.'],
        ['Бюджет', 'Можна ввести власні ціни, зазначити кількість номерів і побачити діапазон, резерв та витрати без ціни.'],
        ['Мови й валюта', 'Один розрахунок англійською, російською й українською. Суми можна переглянути в USD або CAD.'],
        ['MY JOURNEY', 'До варіанта подорожі можна додати розрахунок із датою.']
      ]
    }
  },
  {
    version: null, date: '2026-04-07',
    changes: {
      en: [
        ['First appearance', 'The calculator appeared in the Cancún budget guide. The date above is the date the guide was published.'],
        ['What it calculated', 'It estimated flights, accommodation and daily expenses from the trip dates, departure point and travel style.']
      ],
      ru: [
        ['Где появилась', 'Первая форма была в бюджетной статье о Канкуне. Выше указана дата публикации статьи.'],
        ['Что считала', 'Примерную стоимость перелёта, жилья и ежедневных расходов по датам, месту вылета и формату поездки.']
      ],
      ua: [
        ['Де з’явилася', 'Перша форма була у статті про бюджет подорожі до Канкуна. Вище вказана дата публікації статті.'],
        ['Що рахувала', 'Приблизну вартість перельоту, житла й щоденних витрат за датами, місцем вильоту та форматом подорожі.']
      ]
    }
  }
];

exports["releaseHistory"] = releaseHistory;
},
"src/articles.js": function(exports, require) {
'use strict';
/**
 * Travel Radar LK's supplied editorial catalog. This catalog is separate from
 * rates and calculation code. Add/edit translated copy and canonical URLs here.
 * Source: references/ARTICLE_LINKS.md supplied by the owner, 2026-12-13.
 */
const localized = (en, ru, ua) => ({ en, ru, ua });
const entry = (id, slug, titles, descriptions) => ({
  id, slug, titles, descriptions,
  urls: Object.fromEntries(['en', 'ru', 'ua'].map(language => [
    language, `https://travelradarlk.com/${language}/content/${slug}`
  ])),
  provenance: 'owner-supplied-catalog-2026-12-13'
});
const deepFreeze = value => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
};

const articleCatalog = deepFreeze([
  entry('compare-bases', 'cancun-vs-tulum-vs-playa-del-carmen-where-to-stay',
    localized('Cancún, Tulum or Playa del Carmen?', 'Канкун, Тулум или Плая-дель-Кармен?', 'Канкун, Тулум чи Плая-дель-Кармен?'),
    localized('Compare beaches, local transport and the feel of each base before choosing where to stay.', 'Сравните пляжи, транспорт и характер отдыха, прежде чем выбирать место проживания.', 'Порівняйте пляжі, транспорт і характер відпочинку, перш ніж обирати місце проживання.')),
  entry('cancun-budget', 'cancun-budget-2026',
    localized('What a Cancún trip can cost', 'Из чего складывается бюджет Канкуна', 'Із чого складається бюджет Канкуна'),
    localized('A guide to flights, stays, meals and everyday spending in Cancún.', 'Билеты, проживание, питание и повседневные расходы в Канкуне.', 'Квитки, проживання, харчування та щоденні витрати в Канкуні.')),
  entry('riviera-budget', 'riviera-maya-budget-guide',
    localized('Compare budgets across the Riviera Maya', 'Сравните расходы на Ривьере-Майя', 'Порівняйте витрати на Рив’єрі-Мая'),
    localized('See how the choice of Cancún, Playa del Carmen or Tulum changes the main costs.', 'Как выбор Канкуна, Плая-дель-Кармен или Тулума влияет на основные расходы.', 'Як вибір Канкуна, Плая-дель-Кармен або Тулума впливає на основні витрати.')),
  entry('tulum-budget', 'tulum-budget-2026',
    localized('Plan the rest of your Tulum budget', 'Повседневный бюджет в Тулуме', 'Щоденний бюджет у Тулумі'),
    localized('Meals, taxis and beach days by area. The article’s scenarios exclude flights.', 'Еда, такси и пляжные дни в разных районах. Сценарии статьи не включают перелёт.', 'Їжа, таксі та пляжні дні в різних районах. Сценарії статті не включають переліт.')),
  entry('cun-transfer', 'cancun-airport-transfer-options',
    localized('Getting from Cancún airport to your stay', 'Как добраться из аэропорта Канкуна', 'Як дістатися з аеропорту Канкуна'),
    localized('Compare ADO, shared shuttles and private transfers from CUN to Cancún, Playa or Tulum.', 'Сравните ADO, шаттлы и частный трансфер из CUN в Канкун, Плая-дель-Кармен или Тулум.', 'Порівняйте ADO, шатли та приватний трансфер із CUN до Канкуна, Плая-дель-Кармен або Тулума.')),
  entry('hotel-fees', 'mexico-resort-fees-hidden-costs',
    localized('Check hotel fees before you book', 'Проверьте доплаты отеля до бронирования', 'Перевірте доплати готелю до бронювання'),
    localized('Ask which taxes and charges are included in your room quote and which are paid separately.', 'Уточните, какие налоги и сборы входят в цену номера, а какие оплачиваются отдельно.', 'Уточніть, які податки та збори входять у ціну номера, а які сплачуються окремо.')),
  entry('cancun-checklist', 'cancun-hotel-booking-checklist',
    localized('A short checklist for a Cancún hotel', 'Что проверить при выборе отеля в Канкуне', 'Що перевірити, обираючи готель у Канкуні'),
    localized('Check the area, beach, room type, cancellation terms and final price together.', 'Проверьте район, пляж, тип номера, отмену и окончательную стоимость.', 'Перевірте район, пляж, тип номера, скасування та остаточну вартість.')),
  entry('tulum-areas', 'where-to-stay-in-tulum-beach-zone-vs-town-vs-aldea-zama',
    localized('Tulum: beach, town or Aldea Zama?', 'Тулум: пляж, центр или Альдеа-Сама?', 'Тулум: пляж, центр чи Альдеа-Сама?'),
    localized('Compare travel time and local transport costs between Tulum’s main areas.', 'Сравните время в дороге и расходы на транспорт в основных районах Тулума.', 'Порівняйте час у дорозі та витрати на транспорт в основних районах Тулума.')),
  entry('all-inclusive', 'cancun-vs-riviera-maya-all-inclusive-resorts',
    localized('All inclusive: Cancún or Riviera Maya?', 'Всё включено: Канкун или Ривьера-Майя?', 'Усе включено: Канкун чи Рив’єра-Мая?'),
    localized('Compare resort areas, beaches, airport transfers and day trips.', 'Сравните курортные зоны, пляжи, дорогу из аэропорта и поездки за пределы отеля.', 'Порівняйте курортні зони, пляжі, дорогу з аеропорту та поїздки за межі готелю.'))
]);

const areaIds = new Set(['cancun-hotel', 'cancun-downtown', 'playa', 'tulum-town', 'tulum-beach', 'tulum-aldea']);
const languageCode = language => language === 'uk' ? 'ua' : ['en', 'ru', 'ua'].includes(language) ? language : 'en';

/** Strip query, hash, trailing slash and content language to avoid a self-link
 * even after the component switches languages inside an existing article. */
function articleIdentity(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url, 'https://travelradarlk.com');
    if (!['travelradarlk.com', 'www.travelradarlk.com'].includes(parsed.hostname.toLowerCase())) return '';
    return parsed.pathname.replace(/\/+$/, '').replace(/\.html$/i, '').replace(/^\/(?:en|ru|ua)\/content\//, '/content/');
  } catch { return ''; }
}

/** Return at most two relevant, localized recommendations, with no self-link. */
function getArticleRecommendations({
  language = 'en', area, arrivalAirport = 'CUN', context = 'standalone',
  currentArticleUrl = '', decision = 'result', style = 'comfort'
} = {}) {
  if (!areaIds.has(area)) return [];
  const lang = languageCode(language);
  const tulum = area.startsWith('tulum-');
  const cancun = area.startsWith('cancun-');
  let ids;
  if (decision === 'area') {
    ids = tulum ? ['tulum-areas', 'compare-bases'] : ['compare-bases', 'riviera-budget'];
  } else if (tulum && arrivalAirport === 'CUN') {
    ids = ['cun-transfer', 'tulum-areas', 'tulum-budget'];
  } else if (tulum) {
    ids = ['tulum-budget', 'tulum-areas', 'hotel-fees'];
  } else if (style === 'resort') {
    ids = ['all-inclusive', 'hotel-fees'];
  } else if (cancun) {
    ids = context === 'article'
      ? ['cun-transfer', 'cancun-checklist', 'hotel-fees']
      : ['cancun-budget', 'cun-transfer', 'cancun-checklist'];
  } else {
    ids = ['riviera-budget', 'cun-transfer', 'compare-bases'];
  }
  const current = articleIdentity(currentArticleUrl);
  return ids
    .filter(id => !(id === 'cun-transfer' && arrivalAirport !== 'CUN'))
    .map(id => articleCatalog.find(article => article.id === id))
    .filter(article => article && (!current || articleIdentity(article.urls[lang]) !== current))
    .slice(0, 2)
    .map(article => {
      const title = article.id === 'cun-transfer' && tulum
        ? localized('From Cancún airport to Tulum', 'Из аэропорта Канкуна в Тулум', 'З аеропорту Канкуна до Тулума')[lang]
        : article.titles[lang];
      return {
        id: article.id, title, label: title,
        description: article.descriptions[lang], url: article.urls[lang],
        language: lang, source: article.provenance
      };
    });
}

exports["articleCatalog"] = articleCatalog;
exports["articleIdentity"] = articleIdentity;
exports["getArticleRecommendations"] = getArticleRecommendations;
},
"src/links.js": function(exports, require) {
'use strict';
/**
 * ONE replacement point for approved future affiliate links. Public district
 * pages were checked 2026-12-13. No dates, guests, rooms or currency are sent.
 * Providers control search expansion, language, cookies and live availability.
 * URL prices and property lists must never be used as calculator rate data.
 */
const freeze = value => {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
};
const lodgingProviders = freeze({
  booking: { label: 'Booking.com', origin: 'https://www.booking.com', passesDates: false, passesGuests: false, passesRooms: false },
  expedia: { label: 'Expedia', origin: 'https://www.expedia.com', passesDates: false, passesGuests: false, passesRooms: false }
});
const stayDestinations = freeze({
  'cancun-hotel': {
    scope: 'district', labels: { en: 'Cancún · Hotel Zone', ru: 'Канкун · отельная зона', ua: 'Канкун · готельна зона' },
    booking: '/district/mx/cancun/zonahotelera.html',
    expedia: '/Zona-Hotelera-Cancun-Hotels.0-n800022-0.Travel-Guide-Filter-Hotels'
  },
  'cancun-downtown': {
    scope: 'district', labels: { en: 'Cancún · Downtown', ru: 'Канкун · центр', ua: 'Канкун · центр' },
    booking: '/district/mx/cancun/downtown.html',
    expedia: '/Downtown-Cancun-Cancun-Hotels.0-n6050865-0.Travel-Guide-Filter-Hotels'
  },
  playa: {
    scope: 'city', labels: { en: 'Playa del Carmen', ru: 'Плая-дель-Кармен', ua: 'Плая-дель-Кармен' },
    booking: '/city/mx/playa-del-carmen.html',
    expedia: '/Playa-Del-Carmen-Hotels.d601751.Travel-Guide-Hotels'
  },
  'tulum-town': {
    scope: 'district', labels: { en: 'Tulum · Town', ru: 'Тулум · центр', ua: 'Тулум · центр' },
    booking: '/district/mx/sanya-cn/tulumcenter.html',
    expedia: '/Tulum-City-Center-Tulum-Hotels.0-n553248633981716254-0.Travel-Guide-Filter-Hotels'
  },
  'tulum-beach': {
    scope: 'district', labels: { en: 'Tulum · Beach Zone', ru: 'Тулум · пляжная зона', ua: 'Тулум · пляжна зона' },
    booking: '/district/mx/sanya-cn/zonahotelera.html',
    expedia: '/Zona-Hotelera-Tulum-Hotels.0-n553248635939575953-0.Travel-Guide-Filter-Hotels'
  },
  'tulum-aldea': {
    scope: 'district', labels: { en: 'Tulum · Aldea Zama', ru: 'Тулум · Альдеа-Сама', ua: 'Тулум · Альдеа-Сама' },
    booking: '/district/mx/sanya-cn/zama.html',
    expedia: '/Zama-Tulum-Hotels.0-n553248633981716059-0.Travel-Guide-Filter-Hotels'
  }
});

/** Link contract: accepted trip fields are intentionally not appended to URLs.
 * The UI must state that travelers re-enter dates, guests and rooms on-site.
 * Unknown destination IDs return no links rather than search a different area.
 */
function createStayLinks({ area, language = 'en' } = {}) {
  const destination = stayDestinations[area];
  if (!destination) return {};
  const lang = language === 'uk' ? 'ua' : ['en', 'ru', 'ua'].includes(language) ? language : 'en';
  return Object.fromEntries(Object.entries(lodgingProviders).map(([id, provider]) => [id, {
    id,
    label: provider.label,
    url: provider.origin + destination[id],
    destinationLabel: destination.labels[lang],
    area,
    scope: destination.scope,
    passesDates: provider.passesDates,
    passesGuests: provider.passesGuests,
    passesRooms: provider.passesRooms,
    passesCurrency: false,
    passesLanguage: false,
    checkedAt: '2026-12-13',
    verification: area === 'tulum-aldea' && id === 'booking' ? 'official-index-and-bot-challenge' : 'official-page-retrieved'
  }]));
}

exports["lodgingProviders"] = lodgingProviders;
exports["stayDestinations"] = stayDestinations;
exports["createStayLinks"] = createStayLinks;
},
"src/calculator.js": function(exports, require) {
'use strict';

const { calculate, createDefaultInput, validateInput, convertInputCurrency, roundedBreakdown, compareSnapshots, validateSnapshot, journeyNeedsDeparture, selectJourneyLodging } = require("src/engine.js");


const { parseMoney, confirmMoneyInput } = require("src/money.js");


const { confirmQuote, assessQuote } = require("src/quotes.js");


const { mexicoConfig } = require("src/mexico.js");


const { t, formatMoney, formatDate, normalizeLanguage, localeCodes, messages } = require("src/locales.js");


const { releaseHistory } = require("src/history.js");


const { getArticleRecommendations } = require("src/articles.js");


const { createStayLinks } = require("src/links.js");


const { validateLodgingDataset, loadLodgingDataset, publicLodgingDataset } = require("src/lodging.js");


let instanceSequence = 0;
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
const e = escapeHTML;
function icon(name, size = 20) {
  const paths = {
    plane: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    chevron: '<path d="m8 4 8 8-8 8"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    bed: '<path d="M3 18V8m18 10V8M3 14h18M6 14V9h12v5M3 18v3m18-3v3"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    wallet: '<path d="M20 8H5a2 2 0 0 1 0-4h13v4m2 0v12H5a2 2 0 0 1-2-2V6m17 6h-5v4h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    external: '<path d="M14 3h7v7M21 3 10 14M11 3H3v18h18v-8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
}

const MONEY_FIELDS = ['flightPrice','stayPrice','baggagePrice','transferPrice','feesPrice','visitorTaxPrice','budget','deposit','foodPrice','transportPrice','activitiesPrice','additionalPrice','reservePercent'];
const PRICE_CATEGORIES = { flightPrice:'flights',stayPrice:'stay',transferPrice:'transfer',baggagePrice:'baggage',foodPrice:'food',transportPrice:'localTransport',activitiesPrice:'activities',feesPrice:'fees',visitorTaxPrice:'visitorTax',additionalPrice:'additional' };
const CATEGORY_MODES = { flights:'flightMode',stay:'stayMode',transfer:'transferMode',food:'foodMode',localTransport:'transportMode',activities:'activitiesMode',fees:'feesMode',visitorTax:'visitorTaxMode',additional:'additionalMode' };
const clone = value => JSON.parse(JSON.stringify(value));
function dateText(value, language) { try { return formatDate(value,language); } catch { return String(value || '—'); } }
function formatGroup(input, language) {
  const count = (n, kind) => {
    const forms = {
      en:{adult:['adult','adults','adults'],child:['child','children','children'],night:['night','nights','nights'],room:['room','rooms','rooms']},
      ru:{adult:['взрослый','взрослых','взрослых'],child:['ребёнок','ребёнка','детей'],night:['ночь','ночи','ночей'],room:['номер','номера','номеров']},
      ua:{adult:['дорослий','дорослих','дорослих'],child:['дитина','дитини','дітей'],night:['ніч','ночі','ночей'],room:['номер','номери','номерів']}
    };
    const number = Number(n) || 0;
    const category = new Intl.PluralRules(localeCodes[language]).select(number);
    return number + ' ' + forms[language][kind][category==='one'?0:category==='few'?1:2];
  };
  return [count(input.adults ?? input.guests,'adult'),Number(input.children)>0?count(input.children,'child'):'',input.nights?count(input.nights,'night'):'',count(input.rooms,'room')].filter(Boolean).join(' · ');
}

/** The host owns persistence. Component changes emit drafts; commits emit immutable snapshots. */
class TravelBudgetCalculator {
  constructor(element,options={}) {
    if (!(element instanceof HTMLElement)) throw new TypeError('mount requires an HTMLElement');
    this.root=element; this.options=options; this.config=options.destination||mexicoConfig;
    this.hub=options.context==='hub';
    this.journey=options.context==='journey';
    this.language=normalizeLanguage(options.language||'en');
    const hubDefaults=this.hub?{
      departureAirport:'OTHER',departureDate:'',checkIn:'',checkOut:'',style:'comfort',transferMode:'unknown',
      foodMode:'unknown',transportMode:'unknown',activitiesMode:'unknown',additionalMode:'unknown'
    }:{};
    this.input=createDefaultInput({...hubDefaults,...options.initialValues},this.config);
    this.manualPricing=this.config.areas[this.input.area]?.manualPricing===true;
    if(this.hub){
      // Older hub drafts contain suggested demo modes. Keep actual entered quotes.
      for(const field of ['flightMode','foodMode','transportMode','activitiesMode']){
        if(['demo','estimate'].includes(this.input[field]))this.input[field]='unknown';
      }
      if(['private','shared'].includes(this.input.transferMode))this.input.transferMode='unknown';
      if(this.input.feesMode==='demo')this.input.feesMode='estimate';
    }
    this.input.moneyLocales={...this.input.moneyLocales};
    for (const field of MONEY_FIELDS) if (typeof this.input[field]==='string' && !this.input.moneyLocales[field]) this.input.moneyLocales[field]=this.language;
    this.prefix='trlk-'+(++instanceSequence); this.abort=new AbortController();
    this.opened=new Set(); this.tripOpen=(this.hub||options.openTrip)&&(!this.input.checkIn||!this.input.checkOut); this.touched=new Set();
    this.result=null; this.lastValid=null; this.comparison=options.comparison?clone(options.comparison):null;
    this.lodgingData=options.lodgingData===undefined?publicLodgingDataset:options.lodgingData; this.dataMode=options.dataMode||'public';
    this.dataState='ready'; this.dataMessage=''; this.loadSequence=0; this.destroyed=false;
    this.dialogTrigger=null; this.dialogScroll=0; this.liveTimer=null;
    this.recalculate(); this.render(); this.bindEvents();
    if (options.lodgingData===undefined && globalThis.location?.protocol!=='file:' && options.loadRates!==false) this.reloadDataset();
  }
  tr(key,values={}) {
    const custom=this.config.messages?.[this.language]?.[key];
    return custom?custom.replace(/\{(\w+)\}/g,(m,k)=>values[k]??m):t(this.language,key,values);
  }
  id(name) { return this.prefix+'-'+name; }
  money(value,currency=this.input.currency) { return formatMoney(Number(value)||0,currency,this.language,2); }
  label(kind,value) { return this.config.labels?.[this.language]?.[kind]?.[value] || this.tr(kind+'_'+value); }
  lineLabel(id) { return this.tr(id==='additional'?'additional':id); }
  now() { return typeof this.options.now==='function'?this.options.now():this.options.now; }
  statusText(status) {
    const keys={'research-estimate':'research','preview-estimate':'preview','test-estimate':'test',estimate:'demo','demo-estimate':'demo','needs-review':'recheck','needs-confirmation':'recheck','user-zero':'zero'};
    return this.tr('status_'+(keys[status]||(['unknown','recheck','custom','partial','demo','zero','included','temporary'].includes(status)?status:'unknown')));
  }
  recalculate() {
    if (this.config.journeyLodgingProfiles) this.lodgingData=selectJourneyLodging(this.input,this.config.journeyLodgingProfiles);
    this.result=calculate(this.input,this.config,{lodgingData:this.lodgingData,dataMode:this.dataMode,now:this.now(),language:this.language,context:this.options.context});
    if (this.result.valid) this.lastValid=this.result;
    return this.result;
  }
  field(name,label,control,hint='') {
    return '<div class="tc-field" data-field="'+e(name)+'"><label for="'+this.id(name)+'">'+e(label)+'</label>'+control+
      (hint?'<p class="tc-hint" id="'+this.id(name)+'-hint">'+e(hint)+'</p>':'')+
      '<div data-money-feedback="'+e(name)+'"></div><p class="tc-error" id="'+this.id(name)+'-error" hidden></p></div>';
  }
  attrs(name,hint) { return 'id="'+this.id(name)+'" name="'+e(name)+'" aria-describedby="'+(hint?this.id(name)+'-hint ':'')+this.id(name)+'-error"'; }
  inputField(name,label,hint='',kind='money') {
    const isMoney=kind==='money', suffix=isMoney?this.input.currency:kind==='percent'?'%':'';
    const type=kind==='date'?'type="date" min="1900-01-01" max="2200-12-31"':'type="text" inputmode="'+(kind==='integer'?'numeric':kind==='text'?'text':'decimal')+'" maxlength="'+(kind==='text'?100:30)+'" autocomplete="off"';
    return this.field(name,label+(isMoney?' · '+this.input.currency:''),'<div class="tc-input-wrap"><input '+this.attrs(name,!!hint)+' '+type+' value="'+e(this.input[name]??'')+'"'+(suffix?' class="tc-has-unit"':'')+'>'+(suffix?'<span class="tc-input-unit" aria-hidden="true">'+e(suffix)+'</span>':'')+'</div>',hint);
  }
  select(name,label,values,hint='') {
    return this.field(name,label,'<select '+this.attrs(name,!!hint)+'>'+values.map(([value,text])=>'<option value="'+e(value)+'"'+(this.input[name]===value?' selected':'')+'>'+e(text)+'</option>').join('')+'</select>',hint);
  }
  check(name,label) {
    return '<div class="tc-field"><label class="tc-check" for="'+this.id(name)+'"><input id="'+this.id(name)+'" name="'+e(name)+'" type="checkbox"'+(this.input[name]?' checked':'')+'><span>'+e(label)+'</span></label></div>';
  }
  choices(keys) { return keys.map(([value,key])=>[value,this.tr(key)]); }
  quoteBlock(category) { return '<div class="tc-quote-note" data-quote="'+category+'"></div>'; }
  costRow(id,title,iconName,fields) {
    return '<details class="tc-cost" data-section="'+id+'"'+(this.opened.has(id)?' open':'')+'><summary><span class="tc-row-symbol">'+icon(iconName,19)+'</span><span class="tc-row-title">'+e(title)+'<small data-row-source="'+id+'"></small></span><strong data-row-total="'+id+'"></strong><span class="tc-chevron" aria-hidden="true">'+icon('chevron',16)+'</span></summary><div class="tc-cost-body">'+fields+
      '<button class="tc-text-button tc-close-section" type="button" data-action="close-section" data-section-name="'+id+'">'+e(this.tr('closeSection'))+'</button></div></details>';
  }
  tripFields() {
    const tr=this.tr.bind(this);
    const dates=[this.inputField('checkIn',tr('checkIn'),'','date'),this.inputField('checkOut',tr('checkOut'),'','date')];
    const departure=this.inputField('departureDate',tr(this.hub?'flightDateLabel':'departure'),'','date');
    const airports='<div class="tc-grid">'+this.select('departureAirport',tr('from'),this.config.departureAirports.map(v=>[v,this.label('origin',v)]))+this.select('arrivalAirport',tr('to'),this.config.arrivalAirports.map(v=>[v,this.label('arrival',v)]))+'</div>';
    const area=this.select('area',tr('area'),Object.keys(this.config.areas).map(v=>[v,this.label('area',v)]),tr('routeNote'));
    const party='<div class="tc-grid tc-party">'+this.inputField('guests',tr('adults'),'','integer')+this.inputField('children',tr('children'),'','integer')+this.inputField('rooms',tr('rooms'),'','integer')+'</div>';
    const datesRow=fields=>'<div class="tc-grid tc-dates">'+fields.join('')+'</div>';
    const trip=this.journey
      ? '<div class="tc-grid tc-stay-dates">'+dates.join('')+'</div>'+party+airports+'<div data-visible="journey-departure">'+departure+'</div>'+area
      : airports+area+datesRow(this.hub?[...dates,departure]:[departure,...dates])+party;
    return trip+
      this.select('style',tr('style'),this.choices([['budget','budgetStyle'],['comfort','comfortStyle'],['resort','resortStyle']]))+
      '<p class="tc-hint">'+e(tr('changeTripHint'))+'</p><p class="tc-hint">'+e(tr('scheduleNote'))+'</p>'+
      '<button type="button" class="tc-button '+(this.journey?'tc-primary':'tc-secondary')+'" data-action="close-trip">'+e(tr(this.journey?'showJourneyEstimate':'closeSection'))+'</button>';
  }
  flightFields() {
    const tr=this.tr.bind(this);
    return this.select('flightMode',tr('flights'),this.choices([['unknown','unknown'],['custom','custom'],...(this.hub?[]:[['estimate','demoChoice']]),['zero','zeroChoice']]))+
      '<div data-visible="flight-custom"><div class="tc-grid">'+this.inputField('flightPrice',tr('flightPrice'))+this.select('flightPriceBasis',tr('priceBasis'),this.choices([['person','perPerson'],['group','wholeGroup']]))+'</div>'+this.quoteBlock('flights')+'</div>'+
      (this.hub||this.journey?'<div data-flight-date-note></div>':'')+
      '<p class="tc-hint">'+e(tr('flightHint'))+'</p><p class="tc-hint" data-family-note hidden>'+e(tr('familyQuoteHint'))+'</p>';
  }
  stayFields() {
    const tr=this.tr.bind(this);
    return this.select('stayMode',tr('stay'),this.choices([...(this.manualPricing&&!this.config.planningStay?[]:[['estimate',this.journey?'journeyStayEstimate':'monthlyEstimate']]),['custom','custom'],['unknown','unknown'],['zero','zeroChoice']]))+
      '<div data-visible="stay-custom"><div class="tc-grid">'+this.inputField('stayPrice',tr('stayPrice'))+this.select('stayPriceBasis',tr('priceBasis'),this.choices([['roomNight','roomNight'],['total','wholeStay']]))+'</div>'+this.select('board',tr('board'),this.choices([['room-only','board_roomOnly'],['breakfast','board_breakfast'],['all-inclusive','board_all'],['unknown','board_unknown']]))+this.quoteBlock('stay')+'</div>'+
      '<div data-lodging-details></div><p class="tc-hint" data-family-note hidden>'+e(tr('familyQuoteHint'))+'</p>'+
      (this.config.updateStayQuote?'<div data-stay-quote></div>':'')+'<div data-stay-links></div>';
  }
  transferFields() {
    const tr=this.tr.bind(this);
    const modes=[['private','private'],['shared','shared']];
    const available=this.journey?modes.filter(([mode])=>Object.values(this.config.transfers).some(areas=>areas[this.input.area]?.[mode])):modes;
    return this.select('transferMode',tr('transfer'),this.choices([...(this.hub?[]:available),['included','included'],['custom','custom'],['unknown','unknown'],['zero','zeroChoice']]),this.hub||!available.length?'':tr('transferHint'))+
      '<div data-visible="transfer-custom">'+this.inputField('transferPrice',tr('transferPrice'))+this.quoteBlock('transfer')+'</div>'+
      (this.config.ferry?'<div class="tc-hint" data-ferry-info></div>':'');
  }
  updateFerryInfo() {
    const node = this.root.querySelector('[data-ferry-info]');
    if (!node) return;

    const ferry = this.config.ferry;
    const { pier, route, operator, fareUrl, adultReturn, childNote, ground } = this.language === 'en'
      ? { ...ferry, ...ferry.english } : ferry;
    const { arrivalAirport, guests, children, currency } = this.input;
    const adults = Number(guests);
    const kids = Number(children || 0);
    const party = adults + kids;
    const english = this.language === 'en';
    const validParty = Number.isInteger(adults) && adults > 0 && adults <= this.config.limits.guests
      && Number.isInteger(kids) && kids >= 0 && kids <= this.config.limits.children;
    const road = ground[arrivalAirport];
    const roadUSD = validParty ? road?.fares.find(([capacity]) => party <= capacity)?.[1] : undefined;
    const ferryMXN = validParty && Number.isFinite(adultReturn) ? adultReturn * adults : undefined;
    const fx = this.config.transferMxnFx;
    const canConvert = fx && ['USD', 'CAD'].includes(currency);
    const roadAmount = canConvert && roadUSD != null ? roadUSD * (currency === 'CAD' ? fx.cadPerDollar : 1) : 0;
    const ferryAmount = canConvert && ferryMXN != null ? ferryMXN * fx.cadPerPeso / (currency === 'USD' ? fx.cadPerDollar : 1) : 0;
    const subtotal = roadAmount + ferryAmount;
    const money = (value, code) => new Intl.NumberFormat(localeCodes[this.language], {
      style: 'currency', currency: code, currencyDisplay: 'code', maximumFractionDigits: 0,
    }).format(value);
    const link = (url, label) => `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)}</a>`;
    const roadText = roadUSD == null
      ? (english ? 'Ask for a quote for your group.' : 'Уточните цену для вашей группы.')
      : money(roadUSD, 'USD');
    const ferryText = ferryMXN == null
      ? (english ? 'Check the fare and fees with the operator.' : 'Уточните тариф и сборы у перевозчика.')
      : (english ? `${money(ferryMXN, 'MXN')} for the adults.` : `${money(ferryMXN, 'MXN')} за взрослых.`);
    const rateSource = subtotal && (ferryAmount || currency === 'CAD')
      ? ` · ${link(this.config.fx.url, (english ? 'Exchange rate: ' : 'Курс от ') + fx.date)}` : '';
    node.innerHTML = `<p><strong>${english ? 'Round trip to the hotel' : 'До отеля и обратно'}</strong></p>
      <p><strong>${english ? 'Airport to ' : 'Аэропорт → '}${e(pier)}.</strong> ${e(roadText)}
      ${road ? link(road.url, english ? 'Transfer rates' : 'Тариф перевозчика') : ''}</p>
      <p><strong>${english ? 'Ferry: ' : 'Паром · '}${e(route)}.</strong> ${e(ferryText)}
      ${validParty && kids > 0 ? e(childNote) : ''} ${link(fareUrl, operator)}</p>
      <p><strong>${english ? 'Pier to hotel.' : 'Причал → отель.'}</strong>
      ${english ? 'Check local transportation costs.' : 'Уточните цену дороги на острове.'}</p>
      ${subtotal ? `<p data-ferry-subtotal><strong>${english ? 'Known legs: ' : 'Известные участки: '}${e(money(subtotal, currency))}</strong>${rateSource}</p>` : ''}
      <p>${english ? 'Enter the full round-trip cost under Transfers once you have the remaining prices.' : 'Когда уточните остальные цены, внесите полную сумму туда и обратно в раздел «Трансфер».'}</p>`;
  }
  dailyFields() {
    const tr=this.tr.bind(this);
    const entries=[['food','foodMode','foodPrice','foodPriceBasis','foodMode'],['localTransport','transportMode','transportPrice','transportPriceBasis','localTransport'],['activities','activitiesMode','activitiesPrice','activitiesPriceBasis','activities']];
    const estimateAvailable=category=>!this.hub&&(category!=='localTransport'||Number.isFinite(this.config.areas[this.input.area].transportFactor));
    return entries.map(([category,mode,price,basis,label])=>'<div class="tc-subsection">'+this.select(mode,tr(label),this.choices([...(estimateAvailable(category)?[['demo','demoChoice']]:[]),['custom','custom'],['zero','zeroChoice'],['unknown','unknown']]))+
      '<div data-visible="'+mode+'-custom"><div class="tc-grid">'+this.inputField(price,tr(label))+this.select(basis,tr('priceBasis'),this.choices([['personDay','perPersonDay'],['groupDay','perGroupDay'],['total','totalTrip']]))+'</div>'+this.quoteBlock(category)+'</div></div>').join('')+
      '<p class="tc-hint">'+e(tr('customDailyHint'))+'</p>'+(this.hub?'':'<p class="tc-hint">'+e(tr('mealDeductionNote'))+'</p>');
  }
  extrasFields() {
    const tr=this.tr.bind(this);
    return this.check('baggageIncluded',tr('baggageIncluded'))+'<div data-visible="baggage-custom"><div class="tc-grid">'+this.inputField('baggagePrice',tr('baggagePrice'))+this.select('baggagePriceBasis',tr('priceBasis'),this.choices([['person','perPerson'],['group','wholeGroup']]))+'</div>'+this.quoteBlock('baggage')+'</div>'+
      this.select('feesMode',tr('fees'),this.choices([...(this.manualPricing&&!this.input.quoteContexts.stay?.includedHotelFees?[]:[['estimate','autoHotelFees']]),['included','included'],['unknown','unknown'],['custom','custom'],['zero','zeroChoice']]))+'<div data-visible="fees-custom">'+this.inputField('feesPrice',tr('feesPrice'))+this.quoteBlock('fees')+'</div>'+
      this.select('visitorTaxMode',tr('visitorTax'),this.choices([['unknown','unknown'],['custom','custom'],['included','included'],['zero','zeroChoice']]),tr('visitorTaxHint'))+'<div data-visible="visitor-custom">'+this.inputField('visitorTaxPrice',tr('visitorTaxPrice'))+this.quoteBlock('visitorTax')+'</div>'+
      this.select('additionalMode',tr('additional'),this.choices([['zero','zeroChoice'],['custom','custom'],['unknown','unknown']]))+'<div data-visible="additional-custom">'+this.inputField('additionalLabel',tr('additionalLabel'),tr('additionalHint'),'text')+this.inputField('additionalPrice',tr('additional'))+this.quoteBlock('additional')+'</div>'+
      '<div class="tc-grid">'+this.inputField('reservePercent',tr('reservePercent'),tr('reserveHint'),'percent')+this.inputField('deposit',tr('deposit'),tr('depositHint'))+'</div>'+this.inputField('budget',tr('budget'),tr('budgetHint'));
  }
  render() {
    const tr=this.tr.bind(this);
    this.root.classList.add('trlk-calculator','tc21'); this.root.lang=this.language==='ua'?'uk':this.language;
    this.root.innerHTML='<div class="tc-topline"><span class="tc-eyebrow">'+e(tr('compactTitle'))+'</span><div class="tc-preferences"><label><span>'+e(tr('language'))+'</span><select name="uiLanguage" aria-label="'+e(tr('language'))+'">'+['en','ru','ua'].map(v=>'<option value="'+v+'"'+(v===this.language?' selected':'')+'>'+v.toUpperCase()+'</option>').join('')+'</select></label><label><span>'+e(tr('currency'))+'</span><select name="currency" aria-label="'+e(tr('currency'))+'">'+this.config.currencies.map(v=>'<option'+(v===this.input.currency?' selected':'')+'>'+v+'</option>').join('')+'</select></label></div></div>'+
      '<header class="tc-compact-summary" data-summary></header>'+
      '<section class="tc-trip-editor" data-trip-editor id="'+this.id('trip')+'"'+(this.tripOpen?'':' hidden')+'><h3 tabindex="-1">'+e(tr('editTrip'))+'</h3><form novalidate>'+this.tripFields()+'</form></section>'+
      '<div class="tc-editor-head"><h3>'+e(tr('refineRows'))+'</h3><p>'+e(tr('refineHint'))+'</p></div>'+
      '<form class="tc-form" novalidate>'+this.costRow('flights',tr('flights'),'plane',this.flightFields())+this.costRow('stay',tr('stay'),'bed',this.stayFields())+this.costRow('transfer',tr('transfer'),'pin',this.transferFields())+this.costRow('daily',tr('dailyCosts'),'list',this.dailyFields())+this.costRow('extras',tr('extrasCosts'),'wallet',this.extrasFields())+'</form>'+
      '<section data-comparison></section>'+
      '<details class="tc-breakdown" data-full-breakdown><summary>'+icon('list',17)+'<span>'+e(tr('fullBreakdown'))+'</span>'+icon('chevron',16)+'</summary><div data-breakdown-content></div></details>'+
      '<section class="tc-read-panel" data-articles></section>'+
      '<footer class="tc-footer"><span>v'+e(this.config.calculationVersion)+' · '+e(dateText(this.config.releaseDate,this.language))+'</span><button type="button" class="tc-text-button" data-action="history">'+e(tr('versionHistory'))+'</button></footer>'+
      '<p class="tc-privacy">'+e(tr(this.config.updateStayQuote?'journeyQuotePrivacy':'privacy'))+'</p><div class="tc-sr-only" role="status" aria-live="polite" aria-atomic="true" data-live></div>'+
      '<dialog class="tc-dialog" data-dialog aria-labelledby="'+this.id('dialog-title')+'"></dialog>';
    this.update();
  }
  summaryHTML() {
    const tr=this.tr.bind(this), current=this.result, r=current.valid?current:this.hub?null:this.lastValid;
    const summaryInput=(!current.valid&&r)?r.input:this.input;
    const context=this.options.context==='journey'?'tripFromPlan':this.options.context==='hub'?'tripFromHub':this.options.openTrip?'compactTitle':'tripExample';
    const group=r?formatGroup(r,this.language):formatGroup(this.input,this.language);
    const area=this.config.areas[summaryInput.area]?this.label('area',summaryInput.area):'';
    const dates=summaryInput.checkIn&&summaryInput.checkOut?e(dateText(summaryInput.checkIn,this.language))+' – '+e(dateText(summaryInput.checkOut,this.language)):e(tr('enterStayDates'));
    const summary='<p class="tc-context-source">'+e(tr(context))+'</p><p class="tc-trip-context"><strong>'+e(area)+'</strong> · '+e(summaryInput.arrivalAirport)+'<br>'+e(group)+' · '+dates+'</p>';
    let body;
    if (!r) {
      const errors=Object.entries(current.errors||{});
      const askingForDates=(this.hub||this.journey||this.options.openTrip)&&errors.length>0&&errors.every(([field,key])=>['checkIn','checkOut'].includes(field)&&key==='required');
      if(askingForDates) body='<p class="tc-hint" role="status">'+e(tr('enterStayDates'))+'</p>';
      else if(this.hub) body='<div class="tc-summary-warning" role="status">'+errors.map(([field,key])=>{
        const label=this.root.querySelector('[data-field="'+field+'"] label')?.textContent;
        const message=e(this.errorText(key));
        return '<p>'+(label?'<button type="button" class="tc-text-button" data-action="correct-field" data-field-name="'+e(field)+'">'+e(label)+'</button> · ':'')+message+'</p>';
      }).join('')+'</div>';
      else body='<div class="tc-summary-warning" role="status">'+e(tr('invalidSummary'))+'</div>';
    }
    else {
      const unknown=(r.unknown||[]), recheck=(r.recheck||[]);
      const allowances=this.journey?r.lines.filter(line=>line.status==='demo'):[];
      const complete=r.complete===true||(!unknown.length&&!recheck.length);
      body=((this.hub||this.journey)&&r.empty&&!complete?'<p class="tc-completeness" data-completeness>'+e(tr(this.journey?'emptyJourneyEstimate':'noCountedCosts'))+'</p>':
        '<div class="tc-total-row"><div><span class="tc-total-label">'+e(tr('countedTitle'))+'</span><div class="tc-total" data-total>'+e(this.money(r.total,r.currency))+'</div></div><span class="tc-reserve">'+e(tr('reserveShort',{percent:r.reserve.percent}))+'</span></div>'+
        '<p class="tc-range">'+e(this.money(r.range.low,r.currency))+' – '+e(this.money(r.range.high,r.currency))+'</p>'+
        '<p class="tc-completeness" data-completeness'+(complete?'':' data-missing-cost')+'>'+e(tr(complete?'fullEstimate':'incompleteBudget'))+'</p>')+
        (allowances.length?'<p class="tc-hint" data-journey-allowances>'+e(tr('journeyAllowances',{items:allowances.map(line=>this.lineLabel(line.id)).join(', ')}))+'</p>':'')+
        (unknown.length?'<p class="tc-open-costs" data-unknown data-missing-cost>'+e(tr('stillOpen',{items:unknown.map(id=>this.lineLabel(id)).join(', ')}))+'</p>':'')+
        (recheck.length?'<p class="tc-open-costs" data-recheck>'+e(tr('recheckShort',{items:recheck.map(id=>this.lineLabel(id)).join(', ')}))+'</p>':'')+
        (r.deposit.amount>0?'<p class="tc-deposit" data-deposit>'+e(tr('depositShort',{amount:this.money(r.deposit.amount,r.currency)}))+'</p>':'')+
        (!current.valid?'<p class="tc-summary-warning">'+e(tr('lastValidCaption'))+'. '+e(tr('invalidSummary'))+'</p>':'');
      if (current.valid && r.budget.amount!==null && r.budget.amount!==undefined) {
        const diff=r.budget.amount-r.total;
        const key=diff<0?'budgetBelowNew':complete?'budgetCompleteNew':'budgetIncomplete';
        body+='<p class="tc-budget-status" data-budget-status>'+e(tr(key,{amount:this.money(key==='budgetIncomplete'?r.budget.amount:Math.abs(diff),r.currency)}))+'</p>';
      }
    }
    const canCommit=current.valid&&(!current.empty||current.complete);
    const primary=this.journey && this.options.onCommit?'<button type="button" class="tc-button tc-primary" data-action="commit"'+(!canCommit?' disabled':'')+'>'+e(tr('attachEstimate'))+'</button>':'';
    return summary+body+
      '<div class="tc-summary-actions"><button type="button" class="tc-button '+(primary?'tc-secondary':'tc-primary')+'" data-action="edit-trip" aria-expanded="'+this.tripOpen+'" aria-controls="'+this.id('trip')+'">'+e(tr('editTrip'))+'</button>'+primary+
      (Number(this.input.children)>0?'<button type="button" class="tc-text-button" data-action="family">'+e(tr('familyAction'))+'</button>':'')+
      (this.options.onBack?'<button type="button" class="tc-text-button" data-action="back">'+e(tr('backToOption'))+'</button>':'')+'</div>'+
      '<div class="tc-utility-actions"><button type="button" class="tc-text-button" data-action="help">'+icon('info',15)+e(tr('helpLink'))+'</button><button type="button" class="tc-text-button" data-action="compare"'+(!current.valid?' disabled':'')+'>'+e(tr(this.journey?'journeyCompare':'compare'))+'</button>'+
      '<button type="button" class="tc-text-button" data-action="download"'+(!current.valid?' disabled':'')+'>'+icon('download',15)+e(tr('saveJSON'))+'</button></div>';
  }
  update() {
    if(this.hub){
      const checkout=this.root.querySelector('[name="checkOut"]'), start=Date.parse(this.input.checkIn+'T00:00:00Z');
      checkout.min=Number.isFinite(start)?new Date(start+86400000).toISOString().slice(0,10):'1900-01-01';
    }
    this.root.querySelector('[data-summary]').innerHTML=this.summaryHTML();
    this.updateVisibility(); this.updateErrors(); this.updateMoney(); this.updateQuotes(); this.updateRowSummaries(); this.updateLodging(); this.updateFerryInfo(); this.updateComparison(); this.updateBreakdown(); this.updateLinks();
  }
  updateVisibility() {
    const x=this.input;
    const visible={'flight-custom':x.flightMode==='custom','stay-custom':x.stayMode==='custom','transfer-custom':x.transferMode==='custom','baggage-custom':!x.baggageIncluded,'fees-custom':x.feesMode==='custom','visitor-custom':x.visitorTaxMode==='custom','additional-custom':x.additionalMode==='custom'};
    visible['journey-departure']=journeyNeedsDeparture(x)||Boolean(x.departureDate);
    for (const mode of ['foodMode','transportMode','activitiesMode']) visible[mode+'-custom']=x[mode]==='custom';
    for (const node of this.root.querySelectorAll('[data-visible]')) node.hidden=!visible[node.dataset.visible];
    for (const node of this.root.querySelectorAll('[data-family-note]')) {
      node.hidden=!(Number(x.children)>0);
      if(this.journey&&Number(x.guests)===2&&Number(x.children)===1)node.textContent=this.tr('familyPlanningHint');
      else node.textContent=this.tr('familyQuoteHint');
    }
  }
  updateErrors() {
    const errors=this.result.valid?(this.result.fieldErrors||{}):this.result.errors;
    for (const element of this.root.querySelectorAll('[data-field]')) {
      const field=element.dataset.field, error=errors?.[field], node=element.querySelector('.tc-error'), control=element.querySelector('[name="'+field+'"]');
      const visible=Boolean(error && (this.touched.has(field)||this.options.showInitialErrors||(this.hub&&String(this.input[field]??'')!=='')));
      if (node) { node.hidden=!visible; node.textContent=error?this.errorText(error):''; }
      if (control) control.setAttribute('aria-invalid',visible?'true':'false');
    }
  }
  errorText(error) { return this.tr(messages['error_'+error]?'error_'+error:'error_generic'); }
  updateMoney() {
    for (const field of MONEY_FIELDS) {
      const container=this.root.querySelector('[data-money-feedback="'+field+'"]');
      if (!container) continue;
      const raw=this.input[field];
      if (raw===''||raw===null||raw===undefined) { container.innerHTML=''; continue; }
      const locale=this.input.moneyLocales?.[field]||this.language, parsed=parseMoney(raw,locale);
      const confirmation=this.input.moneyConfirmations?.[field];
      if (parsed.valid && (!parsed.requiresConfirmation||confirmation?.raw===raw)) {
        const value=confirmation?.raw===raw?confirmation.value:parsed.value;
        container.innerHTML='<p class="tc-money-read">'+e(this.tr('interpreted',{amount:field==='reservePercent'?new Intl.NumberFormat(localeCodes[this.language]).format(value)+'%':this.money(value)}))+'</p>';
      } else if (parsed.requiresConfirmation && parsed.candidates?.length) {
        container.innerHTML='<div class="tc-number-confirm"><p>'+e(this.tr('confirmNumber'))+'</p>'+parsed.candidates.map(item=>{
          const value=typeof item==='number'?item:item.value;
          return '<button type="button" class="tc-button tc-secondary" data-action="confirm-money" data-field-name="'+field+'" data-value="'+value+'">'+e(this.tr('useNumber',{amount:field==='reservePercent'?new Intl.NumberFormat(localeCodes[this.language]).format(value)+'%':this.money(value)}))+'</button>';
        }).join('')+'</div>';
      } else container.innerHTML='';
    }
  }
  updateQuotes() {
    for (const node of this.root.querySelectorAll('[data-quote]')) {
      const category=node.dataset.quote, a=assessQuote(this.input,category), line=this.result.valid?this.result.breakdown[category]:null;
      const accepted=(!this.hub&&['confirmed','current','valid'].includes(a.status)) || ['custom','zero'].includes(line?.status);
      const stale=(a.reasons||[]).length>0 && Boolean(this.input.quoteContexts?.[category]);
      node.innerHTML='<p>'+e(this.tr(accepted?'quoteAccepted':stale?'quoteChanged':'quotePending'))+'</p>'+
        (stale?'<p class="tc-hint">'+e(this.reasonLabels(a.reasons||[]))+'</p>':'')+
        (!accepted?'<div class="tc-inline-actions"><button type="button" class="tc-button tc-primary" data-action="confirm-quote" data-category="'+category+'">'+e(this.tr(stale?'reconfirmPrice':'confirmPrice'))+'</button><button type="button" class="tc-text-button" data-action="leave-unknown" data-category="'+category+'">'+e(this.tr('leaveUnknown'))+'</button></div>':'');
      if(category==='baggage')node.querySelector('[data-action="leave-unknown"]')?.remove();
    }
  }
  reasonLabels(reasons) {
    const map={departureAirport:'from',arrivalAirport:'to',area:'area',departureDate:'departure',checkIn:'checkIn',checkOut:'checkOut',guests:'adults',adults:'adults',children:'children',rooms:'rooms',board:'board',flightPriceBasis:'priceBasis',stayPriceBasis:'priceBasis'};
    const keys=reasons.map(reason=>typeof reason==='string'?reason:reason.field||reason.key).filter(Boolean);
    return keys.map(key=>map[key]?this.tr(map[key]):this.tr('changeTripHint')).filter((v,i,a)=>a.indexOf(v)===i).join(' · ');
  }
  updateRowSummaries() {
    const r=this.result.valid?this.result:this.hub?null:this.lastValid;
    if (!r) {
      const key=!this.input.checkIn||!this.input.checkOut?'enterStayDates':'fixTripFields';
      for(const node of this.root.querySelectorAll('[data-row-source]')) node.textContent=this.hub?this.tr(key):'';
      for(const node of this.root.querySelectorAll('[data-row-total]')) node.textContent='—';
      return;
    }
    const groups={flights:['flights'],stay:['stay'],transfer:['transfer'],daily:['food','localTransport','activities'],extras:['baggage','fees','visitorTax','additional']};
    const missingLabels = new Set(['unknown','recheck'].map(status => this.statusText(status)));
    for (const [id,ids] of Object.entries(groups)) {
      const lines=ids.map(key=>r.breakdown[key]).filter(Boolean), amount=lines.reduce((s,l)=>s+l.amount,0);
      const allUnknown=lines.every(l=>l.status==='unknown'||l.status==='recheck');
      const includedOnly=this.hub&&!amount&&!lines.some(l=>l.status==='zero');
      this.root.querySelector('[data-row-total="'+id+'"]').textContent=allUnknown||includedOnly?'—':this.money(amount,r.currency);
      const texts=[...new Set(lines.map(l=>this.statusText(l.status)))];
      if(this.hub&&id==='flights'&&allUnknown) texts[0]=this.tr(
        r.fieldErrors?.departureDate&&(this.input.departureDate||this.input.flightMode==='custom')
          ?'flightDateNeedsInput':'flightNeedsPrice'
      );
      if (id==='stay') {
        const line=lines[0], detail=line?.details||{}, dates=detail.observedDates||r.coverage?.observedDates||[];
        if (detail.guideUrl && this.journey) texts[0]=this.tr(detail.guideScope==='hotel'?'hotelStayEstimate':'areaStayEstimate');
        if (line?.status==='research-estimate' && this.journey) texts[0]=this.tr(detail.source?.planningRange==='area'?'observedAreaPrice':'observedHotelPrice');
        if (line?.status==='research-estimate' && detail.coverage?.profile?.cancellation==='nonrefundable') texts.push(this.tr('previewNonrefundable'));
        if (detail.coverage?.exactStay) texts[0]=this.tr('previewExactStay');
        const periods=(detail.coverage?.months||[]).map(row=>row.period);
        if(this.hub&&allUnknown) texts[0]=this.stayMessage(r);
        if(this.config.updateStayQuote&&allUnknown&&this.input.stayMode!=='custom') texts[0]=this.tr('directStayAvailable');
        if(periods.length&&['preview-estimate','research-estimate','test-estimate'].includes(line?.status)) texts.push(periods.join(' / '));
        if (dates.length&&(!this.hub||!allUnknown)) texts.push(this.tr('checkedOn',{date:dates.map(v=>dateText(v,this.language)).join(', ')}));
        const planningNote = detail.source?.planningNotes?.[this.language] || detail.source?.planningNotes?.en;
        if (planningNote && !allUnknown && this.input.stayMode==='estimate') texts.push(planningNote.split('. ')[0]);
        if (line?.status==='preview-estimate') {
          if (detail.coverage?.profile?.cancellation==='nonrefundable') texts.push(this.tr('previewNonrefundable'));
          if (detail.board!=='all-inclusive') texts.push(this.tr('previewMealSummary'));
        }
        else if (line && ['custom','research-estimate','test-estimate'].includes(line.status)) texts.push(this.tr('mealPlanShort',{plan:this.tr({'room-only':'board_roomOnly',breakfast:'board_breakfast','all-inclusive':'board_all',unknown:'board_unknown'}[line.details?.board||this.input.board]||'board_unknown')}));
      }
      const source = this.root.querySelector('[data-row-source="'+id+'"]');
      source.innerHTML = texts.map((text,index) => missingLabels.has(text) || (allUnknown && index===0)
        ? '<span data-missing-cost>'+e(text)+'</span>' : e(text)).join(' · ');
    }
  }
  stayMessage(result) {
    if (!result) return this.tr(!this.input.checkIn||!this.input.checkOut?'enterStayDates':'fixTripFields');
    const line=result.breakdown.stay, reasons=line.details?.reasons||[], profile=(this.lodgingData?.dataset||this.lodgingData)?.stayProfile;
    if (line.status==='recheck') return this.tr('status_recheck');
    if (this.input.stayMode==='custom') return this.tr('stayNeedsPrice');
    if (this.input.stayMode==='unknown') return this.tr('status_unknown');
    if (reasons.includes('familyQuoteRequired')) return this.tr('stayFamily');
    if (profile&&Number(this.input.rooms)!==profile.rooms) return this.tr('stayOneRoom');
    if (reasons.includes('occupancyNotCovered')) return this.tr('stayTwoAdults');
    if (reasons.includes('styleNotCovered')) return this.tr('stayComfortOnly');
    if (reasons.includes('boardNotCovered')||reasons.includes('cancellationNotCovered')) return this.tr('stayConditions');
    if (reasons.some(v=>['rateExpired','datasetExpired','observationTooOld'].includes(v))) return this.tr('staleRate');
    if (result.lodgingCoverage?.coveredNights>0) return this.tr('wholeStayOpen');
    if (this.dataState==='loading') return this.tr('dataLoading');
    if (this.dataState==='error'||!this.lodgingData) return this.tr('dataUnavailable');
    const rates=(this.lodgingData?.dataset||this.lodgingData)?.rates||[];
    if (!rates.some(rate=>rate.area===this.input.area&&rate.status!=='unknown')) return this.tr('stayAreaOpen');
    return this.tr('stayDatesOpen');
  }
  selectedLodgingRecords() {
    const data=this.lodgingData?.dataset||this.lodgingData;
    if (this.result?.lodgingCoverage?.exactStay) return this.result.lodgingCoverage.months;
    const checkout=Date.parse(String(this.input.checkOut)+'T00:00:00Z');
    if(!Number.isFinite(checkout))return [];
    const lastPaidMonth=new Date(checkout-86400000).toISOString().slice(0,7);
    return (data?.rates||[]).filter(row=>row.area===this.input.area && row.period>=String(this.input.checkIn).slice(0,7) && row.period<=lastPaidMonth && row.observedOn && row.status!=='unknown');
  }
  observationHTML() {
    const tr=this.tr.bind(this),records=this.selectedLodgingRecords();
    if(!records.length)return '<p class="tc-hint">'+e(tr('observationsNone'))+'</p>';
    return records.map(row=>'<div class="tc-observation"><p><strong>'+e(row.period)+'</strong> · '+e(tr('checkedOn',{date:dateText(row.observedOn,this.language)}))+'. '+e(tr('priceCanChange'))+'</p>'+
      (row.hotelCount?'<p class="tc-hint">'+e(tr('sampleSize',{hotels:row.hotelCount,observations:row.observationCount}))+'</p>':'')+
      (row.stayWindows?.length?'<p class="tc-hint">'+e(tr('observedWindow',{dates:row.stayWindows.map(w=>dateText(w.checkIn,this.language)+' – '+dateText(w.checkOut,this.language)).join('; ')}))+'</p>':'')+
      this.mealEvidenceHTML(row.mealEvidence)+'</div>').join('');
  }
  mealEvidenceHTML(evidence) {
    if (!evidence) return '';
    const counts = '<p class="tc-hint">' + e(this.tr('observedMeals', evidence)) + '</p>';
    const examples = evidence.examples.map(example => {
      const low = this.money(example.lowCents / 100, 'USD');
      const high = this.money(example.highCents / 100, 'USD');
      return '<p class="tc-hint">' + e(this.tr('observedMealExample', {
        plan: this.tr(example.meals === 'breakfast' ? 'board_breakfast' : 'board_all'),
        price: low === high ? low : low + ' – ' + high,
        hotels: example.hotelCount
      })) + '</p>';
    }).join('');
    return counts + examples +
      (examples ? '<p class="tc-hint">' + e(this.tr('observedMealExampleNote')) + '</p>' : '');
  }
  updateLodging() {
    const node=this.root.querySelector('[data-lodging-details]'), tr=this.tr.bind(this);
    const r=this.result.valid?this.result:null, line=r?.breakdown.stay;
    if(this.hub||this.journey){
      const flightNote=this.root.querySelector('[data-flight-date-note]');
      const flightError=r?.fieldErrors?.departureDate||(this.journey?this.result.errors?.departureDate:null);
      const needsDate=this.journey?journeyNeedsDeparture(this.input):this.input.flightMode==='custom';
      flightNote.innerHTML=flightError&&(this.input.departureDate||needsDate)
        ?'<p class="tc-error">'+e(flightError==='required'?tr('flightDateNeedsInput'):this.errorText(flightError))+'</p>'+
          '<button type="button" class="tc-text-button" data-action="correct-field" data-field-name="departureDate">'+e(tr('editFlightDate'))+'</button>':'';
      if(this.hub&&!r){node.innerHTML='<p class="tc-hint">'+e(this.stayMessage(null))+'</p>';return;}
    }
    if (line?.details?.guideUrl && this.journey) {
      node.innerHTML='<p class="tc-hint">'+e(tr('journeyGuideNote'))+' <a href="'+e(line.details.guideUrl)+'" target="_blank" rel="noopener">'+e(tr('guideEstimateSource'))+'</a></p>'+
        (line.details.guideBoard==='all-inclusive'?'<p class="tc-hint">'+e(tr('journeyGuideMeals'))+'</p>':'');
      return;
    }
    if (this.input.stayMode==='custom') {
      node.innerHTML='<p class="tc-hint">'+e(tr('mealsProfileNote'))+'</p>'+
        (this.input.board==='unknown'?'<p class="tc-notice">'+e(tr('boardUnknownNote'))+'</p>':'');
      return;
    }
    const coverage=r?.lodgingCoverage || r?.coverage || line?.details?.coverage;
    if(this.journey&&this.config.directStayBooking&&!coverage?.coveredNights){node.textContent='';return;}
    let content='<p class="tc-hint">'+e(tr(this.journey?(Number(this.input.children)===1?'familyObservedProfile':'coupleObservedProfile'):this.dataMode==='preview'?'previewProfile':'researchProfile'))+'</p>';
    if (!line || line.status==='unknown') {
      content+='<p class="tc-notice">'+e(this.hub?this.stayMessage(r):tr('noLodgingRate'))+'</p>';
      if(this.hub) content+='<button type="button" class="tc-button tc-secondary" data-action="own-stay-price">'+e(tr('enterStayPrice'))+'</button>';
    }
    if(!this.hub&&(line?.details?.reasons||[]).some(v=>['rateExpired','datasetExpired','observationTooOld'].includes(v))) content+='<p class="tc-notice">'+e(tr('staleRate'))+'</p>';
    if (!this.hub && coverage?.coveredNights>0 && coverage?.uncoveredNights>0) content+='<p class="tc-notice">'+e(tr('wholeStayOpen'))+'</p>';
    if (coverage) {
      content+='<p class="tc-hint">'+e(tr('coveredNights',{covered:coverage.coveredNights??0,total:coverage.totalNights??r.nights}))+'</p>';
      if (!this.hub&&coverage.uncoveredNights>0) content+='<p class="tc-notice">'+e(tr('unknownNights',{missing:coverage.uncoveredNights,total:coverage.totalNights}))+'</p>';
    }
    if (this.dataMode==='preview' && this.options.context!=='hub') content+='<p class="tc-notice">'+e(tr(coverage?.exactStay?'previewExactStayNote':'previewCaveat'))+'</p>';
    if(!this.hub||coverage?.coveredNights>0&&this.input.stayMode==='estimate') content+=this.observationHTML();
    if (line && ['research-estimate','preview-estimate','test-estimate','partial'].includes(line.status)) content+='<p class="tc-hint">'+e(tr(line.details?.taxesIncluded === false ? 'lodgingChargesOpen' : 'taxesIncludedResearch'))+'</p>';
    const planningNote = line?.details?.source?.planningNotes?.[this.language] || line?.details?.source?.planningNotes?.en;
    if (planningNote && line?.status==='research-estimate') content+='<p class="tc-notice" data-lodging-planning-note>'+e(planningNote)+'</p>';
    if (r && r.nights!==7 && line && line.status!=='unknown') content+='<p class="tc-hint">'+e(tr('extrapolated'))+'</p>';
    if (this.dataState==='error') content+='<p class="tc-notice" role="status">'+e(tr('dataUnavailable'))+'</p>';
    if (this.dataState==='loading') content+='<p class="tc-hint" role="status">'+e(tr('dataLoading'))+'</p>';
    node.innerHTML=content;
  }
  updateLinks() {
    const links=Object.values((this.config.stayLinks||createStayLinks)({area:this.input.area,language:this.language}));
    const html='<div class="tc-stay-actions">'+links.map(link=>'<a class="tc-button tc-secondary" href="'+e(link.url)+'" target="_blank" rel="noopener noreferrer" data-external>'+e(link.label||link.name||link.provider)+icon('external',15)+'</a>').join('')+'</div><p class="tc-hint">'+e(this.tr('providerNote'))+'</p>';
    const direct=this.config.directStayBooking?.(this.input);
    let directHTML='';
    if(direct){
      const own=this.input.stayMode==='custom'?'':'<button type="button" class="tc-button tc-secondary" data-action="own-stay-price">'+e(this.tr('directStayTotal'))+'</button>';
      const link=direct.url?'<a class="tc-button tc-secondary" href="'+e(direct.url)+'" target="_blank" rel="noopener noreferrer" data-external data-direct-stay>'+e(this.tr('directStayLink'))+icon('external',15)+'</a>':'';
      const hint=direct.url?this.tr(direct.withTrip?'directStayTrip':'directStayManual')+' '+this.tr('directStayCheck'):this.tr('directStayUnavailable');
      directHTML='<div class="tc-stay-actions">'+link+own+'</div><p class="tc-hint">'+e(hint)+'</p>';
    }
    const slot=this.root.querySelector('[data-stay-links]'); if(slot) slot.innerHTML=this.journey&&direct?directHTML:directHTML+html;
    const offer=this.root.querySelector('[data-stay-quote]');
    if(offer)this.config.updateStayQuote(offer,this.input);
    const list=(this.config.articleRecommendations||getArticleRecommendations)({...this.input,language:this.language,context:this.options.context,currentArticleUrl:this.options.currentArticleUrl,decision:this.tripOpen?'area':'result'});
    const area=this.root.querySelector('[data-articles]');
    area.innerHTML=list.length?'<h3>'+e(this.tr('related'))+'</h3>'+list.map(article=>'<a href="'+e(article.url)+'" target="_blank" rel="noopener noreferrer" data-external><span>'+e(article.title)+'</span>'+icon('arrow',16)+'</a>').join(''):'';
  }
  updateBreakdown() {
    const node=this.root.querySelector('[data-breakdown-content]'), r=this.result.valid?this.result:this.hub?null:this.lastValid, tr=this.tr.bind(this);
    if (!r) {node.innerHTML='<p>'+e(tr('invalidSummary'))+'</p>';return;}
    const rounded=roundedBreakdown(r);
    node.innerHTML='<dl class="tc-breakdown-list">'+r.lines.map(line=>'<div><dt>'+e(this.lineLabel(line.id))+'<small>'+e(this.statusText(line.status))+'</small></dt><dd>'+e(line.status==='unknown'||line.status==='recheck'?'—':this.money(rounded.lines[line.id],r.currency))+'</dd></div>').join('')+
      '<div><dt>'+e(tr('reserve'))+' · '+e(r.reserve.percent)+'%</dt><dd>'+e(this.money(rounded.reserve,r.currency))+'</dd></div></dl>'+
      '<p class="tc-hint">'+e(tr('statusPerCategory'))+'</p>'+
      '<p class="tc-hint">'+e(tr('depositShort',{amount:this.money(r.deposit.amount,r.currency)}))+'</p>'+
      '<p class="tc-hint">'+e(tr('assessed'))+': '+e(dateText(r.metadata.assessedAt,this.language))+'</p>'+
      '<p class="tc-hint">'+e(tr('datasetVersion'))+': '+e(r.metadata.lodgingDatasetVersion||r.metadata.lodgingVersion||r.metadata.ratesVersion)+'<br>'+e(tr('engineVersion'))+': '+e(r.metadata.calculationVersion)+'</p>'+
      '<p class="tc-hint">USD/CAD · '+e(r.metadata.fx.source)+' · '+e(dateText(r.metadata.fx.date,this.language))+'</p>';
  }
  updateComparison() {
    const node=this.root.querySelector('[data-comparison]'), old=this.comparison, r=this.result, tr=this.tr.bind(this);
    if (!old||!r.valid) {node.innerHTML='';return;}
    const validation=validateSnapshot(old), comparison=compareSnapshots(old,r);
    if (!(validation===true||validation?.valid)) {node.innerHTML='';return;}
    const sameCurrency=old.currency===r.currency;
    const map=new Map((old.lines||[]).map(l=>[l.id,l]));
    const rows=new Map((comparison.rows||[]).map(row=>[row.id,row]));
    const lines=r.lines.filter(l=>Math.abs(l.amount-(map.get(l.id)?.amount||0))>.0000001||l.status!==map.get(l.id)?.status);
    const changed=['departureAirport','arrivalAirport','area','departureDate','checkIn','checkOut','guests','children','rooms','board'].filter(k=>old.input?.[k]!==r.input?.[k]);
    const oldData=old.metadata.lodgingDatasetVersion||old.metadata.lodgingVersion||old.metadata.ratesVersion;
    const newData=r.metadata.lodgingDatasetVersion||r.metadata.lodgingVersion||r.metadata.ratesVersion;
    const reserveChanged=Math.abs(comparison.reserveDelta||0)>.0000001;
    const reserveRow=reserveChanged?'<div><dt>'+e(tr('reserve'))+'<small>'+e(old.reserve.percent)+'% → '+e(r.reserve.percent)+'%</small></dt><dd>'+e(this.money(comparison.reserveDelta))+'</dd></div>':'';
    const depositChange=Math.abs(comparison.depositDelta||0)>.0000001?'<p class="tc-hint">'+e(tr('depositDifference',{amount:this.money(comparison.depositDelta)}))+'</p>':'';
    node.innerHTML='<div class="tc-comparison"><div class="tc-comparison-head"><h3>'+e(tr('compareTitle'))+'</h3><button type="button" class="tc-text-button" data-action="clear-compare">'+e(tr('compareRemove'))+'</button></div>'+
      '<div class="tc-compare-cards"><div><span>'+e(tr('oldEstimate'))+'</span><strong>'+e(this.money(old.total,old.currency))+'</strong><small>'+e(dateText(old.metadata.assessedAt,this.language))+'</small><p>'+e(tr('stillOpen',{items:(old.unknown||[]).map(id=>this.lineLabel(id)).join(', ')||'—'}))+'</p></div><div><span>'+e(tr('newEstimate'))+'</span><strong>'+e(this.money(r.total,r.currency))+'</strong><small>'+e(dateText(r.metadata.assessedAt,this.language))+'</small><p>'+e(tr('stillOpen',{items:(r.unknown||[]).map(id=>this.lineLabel(id)).join(', ')||'—'}))+'</p></div></div>'+
      '<p class="tc-notice">'+e(tr(sameCurrency?'compareLimits':'compareCurrency'))+'</p>'+
      (changed.length?'<p class="tc-hint">'+e(tr('changedConditions',{items:this.reasonLabels(changed)}))+'</p>':'')+
      (oldData!==newData||old.metadata.modelVersion!==r.metadata.modelVersion?'<p class="tc-hint">'+e(tr('changedData'))+'</p>':'')+
      (comparison.changes?.fx?'<p class="tc-hint">'+e(tr('changedFX'))+'</p>':'')+
      (sameCurrency?'<p class="tc-delta">'+e(tr('comparisonDelta'))+': <strong>'+e(this.money(r.total-old.total))+'</strong></p><dl class="tc-breakdown-list">'+lines.map(line=>{
        const prior=map.get(line.id), delta=rows.get(line.id)?.delta;
        return '<div><dt>'+e(this.lineLabel(line.id))+'<small>'+e(this.statusText(prior?.status||'unknown'))+' → '+e(this.statusText(line.status))+'</small></dt><dd>'+e(delta===null||delta===undefined?'—':this.money(delta))+'</dd></div>';
      }).join('')+reserveRow+'</dl>'+depositChange+(!lines.length&&!reserveChanged?'<p class="tc-hint">'+e(tr('noChangedLines'))+'</p>':''):'')+'</div>';
  }
  helpHTML() {
    const tr=this.tr.bind(this), data=this.lodgingData?.dataset||this.lodgingData;
    const links=Object.values((this.config.stayLinks||createStayLinks)({area:this.input.area,language:this.language}));
    return '<section><h3>'+e(tr('helpStartTitle'))+'</h3><p>'+e(tr('helpStart'))+'</p><button class="tc-button tc-secondary" type="button" data-action="help-edit">'+e(tr('editTrip'))+'</button></section>'+
      '<section><h3>'+e(tr('helpRatesTitle'))+'</h3><p>'+e(tr(this.journey?'journeyRatesHelp':this.dataMode==='preview'?'helpRatesPreview':'helpRatesPublic'))+'</p>'+(!this.journey?'<p>'+e(tr(this.dataMode==='preview'?'previewProfile':'researchProfile'))+'</p>':'')+this.observationHTML()+'<p>'+e(tr('observationExpiry'))+'</p></section>'+
      '<section><h3>'+e(tr('helpSumTitle'))+'</h3><p>'+e(tr(this.hub?'helpSumHub':'helpSum'))+'</p><p>'+e(tr('helpDeposit'))+'</p></section>'+
      '<section><h3>'+e(tr('helpRefineTitle'))+'</h3><p>'+e(tr('helpRefine'))+'</p><p>'+e(tr('familyNote'))+'</p><div class="tc-stay-actions">'+links.map(link=>'<a class="tc-button tc-secondary" href="'+e(link.url)+'" target="_blank" rel="noopener noreferrer" data-external>'+e(link.label||link.name||link.provider)+'</a>').join('')+'</div><p class="tc-hint">'+e(tr('providerNote'))+'</p></section>'+
      '<section><h3>'+e(tr('helpVersionsTitle'))+'</h3><p>'+e(tr('helpVersions'))+'</p><dl class="tc-version-grid"><dt>'+e(tr('engineVersion'))+'</dt><dd>'+e(this.config.calculationVersion)+'</dd><dt>'+e(tr('datasetVersion'))+'</dt><dd>'+e(data?.datasetVersion||this.result?.metadata?.lodgingDatasetVersion||'—')+'</dd><dt>'+e(tr('buildDate'))+'</dt><dd>'+e(dateText(this.config.releaseDate,this.language))+'</dd></dl><p>'+e(tr('statusPerCategory'))+'</p><p class="tc-hint">USD/CAD · '+e(this.config.fx.source)+' · '+e(dateText(this.config.fx.date,this.language))+'</p></section>'+
      (this.options.allowDataImport?'<section><h3>'+e(tr('importData'))+'</h3><p>'+e(tr('importDataHint'))+'</p><label class="tc-import-label" for="'+this.id('import-data')+'">'+e(tr('importData'))+'</label><input id="'+this.id('import-data')+'" type="file" accept=".json,application/json" data-import><p role="status" data-import-status>'+e(this.dataMessage)+'</p></section>':'');
  }
  historyHTML() {
    const groups = releaseHistory.map((entry, index) => {
      const version = entry.version ? 'v' + entry.version : this.tr('legacyVersion');
      const date = entry.date
        ? '<time datetime="' + e(entry.date) + '">' + e(dateText(entry.date, this.language)) + '</time>'
        : '<span>' + e(this.tr('unknownLegacyDate')) + '</span>';
      const items = entry.changes[this.language]
        .map(([topic, description]) => '<li><strong>' + e(topic) + '.</strong> ' + e(description) + '</li>')
        .join('');
      return '<details class="tc-history-entry"' + (index === 0 ? ' open' : '') + '>' +
        '<summary><span class="tc-history-title"><strong>' + e(version) + '</strong>' + date + '</span>' +
        '<span class="tc-history-toggle" aria-hidden="true"></span></summary>' +
        '<ul class="tc-history-changes">' + items + '</ul></details>';
    });
    return '<div class="tc-history">' + groups.join('') + '</div>';
  }
  openDialog(kind,trigger) {
    const dialog=this.root.querySelector('[data-dialog]');
    this.dialogTrigger=trigger;this.dialogTriggerAction=trigger?.dataset.action;this.dialogScroll=globalThis.scrollY;this.dialogKind=kind;
    const content=kind==='help'?this.helpHTML():this.historyHTML();
    dialog.innerHTML='<div class="tc-dialog-head"><h2 id="'+this.id('dialog-title')+'">'+e(this.tr(kind==='help'?'helpLink':'versionHistory'))+'</h2><button class="tc-icon-button" type="button" data-action="close-dialog" aria-label="'+e(this.tr('close'))+'">'+icon('close')+'</button></div><div class="tc-dialog-scroll">'+content+'</div><div class="tc-dialog-foot"><button type="button" class="tc-button tc-secondary" data-action="close-dialog">'+e(this.tr('close'))+'</button></div>';
    const scale=Math.max(.5,Math.min(5,this.root.getBoundingClientRect().width/(this.root.offsetWidth||1)));
    dialog.style.maxWidth=((globalThis.innerWidth-28)/scale)+'px';dialog.style.maxHeight=((globalThis.innerHeight-28)/scale)+'px';
    dialog.showModal();dialog.querySelector('[data-action="close-dialog"]').focus();
    dialog.addEventListener('close',()=>{const target=this.dialogTrigger?.isConnected?this.dialogTrigger:this.root.querySelector('[data-action="'+this.dialogTriggerAction+'"]');target?.focus({preventScroll:true});globalThis.scrollTo?.(0,this.dialogScroll);},{once:true});
  }
  closeDialog() {const dialog=this.root.querySelector('[data-dialog]');if(dialog?.open)dialog.close();}
  bindEvents() {
    const signal=this.abort.signal;
    this.root.addEventListener('submit',event=>event.preventDefault(),{signal});
    this.root.addEventListener('input',event=>{
      const field=event.target;
      if (!(field instanceof HTMLInputElement)||!field.name||['checkbox','radio','file'].includes(field.type)) return;
      this.handleField(field);
    },{signal});
    this.root.addEventListener('change',async event=>{
      const field=event.target;
      if (field.matches?.('[data-import]')) {await this.importDataset(field.files?.[0]);return;}
      if (!(field instanceof HTMLInputElement||field instanceof HTMLSelectElement)) return;
      if (field.name==='uiLanguage') {this.setLanguage(field.value);this.options.onLanguageChange?.(this.language);return;}
      if (field.name==='currency') {
        const errors=validateInput(this.input,this.config,{language:this.language});
        const invalid=Object.keys(errors).find(key=>MONEY_FIELDS.includes(key));
        if (invalid) {
          field.value=this.input.currency;this.touched.add(invalid);this.showField(invalid);this.updateErrors();return;
        }
        this.input=convertInputCurrency(this.input,field.value,this.config);
        this.recalculate();this.render();this.notifyDraft();this.root.querySelector('[name="currency"]')?.focus();return;
      }
      if (field instanceof HTMLSelectElement||field.type==='checkbox'||field.type==='radio') this.handleField(field);
    },{signal});
    this.root.addEventListener('toggle',event=>{
      const detail=event.target;
      if (!(detail instanceof HTMLDetailsElement)||!detail.dataset.section) return;
      if(detail.open)this.opened.add(detail.dataset.section);else this.opened.delete(detail.dataset.section);
    },{capture:true,signal});
    this.root.addEventListener('click',event=>{
      if(event.target.closest('[data-external]')) this.notifyDraft();
      const button=event.target.closest('button');
      if(!button||!this.root.contains(button))return;
      const action=button.dataset.action;
      if(action==='edit-trip')this.openSection('trip');
      if(action==='correct-field'){this.touched.add(button.dataset.fieldName);this.showField(button.dataset.fieldName);this.updateErrors();}
      if(action==='close-trip'){
        const invalidField=this.journey&&Object.keys(this.result.errors||{})[0];
        if(invalidField){this.touched.add(invalidField);this.showField(invalidField);this.updateErrors();return;}
        this.tripOpen=false;
        this.root.querySelector('[data-trip-editor]').hidden=true;
        this.root.querySelector('[data-summary]').innerHTML=this.summaryHTML();
        this.root.querySelector('[data-action="edit-trip"]')?.focus({preventScroll:this.journey});
        if(this.journey)this.root.closest('dialog')?.scrollTo({top:0,behavior:'instant'});
      }
      if(action==='close-section'){const detail=this.root.querySelector('[data-section="'+button.dataset.sectionName+'"]');detail.open=false;detail.querySelector('summary').focus();}
      if(action==='help'||action==='history')this.openDialog(action,button);
      if(action==='close-dialog')this.closeDialog();
      if(action==='help-edit'){this.closeDialog();this.openSection('trip');}
      if(action==='back'){this.notifyDraft();this.options.onBack?.(this.getInput());}
      if(action==='compare'&&this.result.valid){this.setComparison(this.result);this.announce(this.tr('comparisonKept'));this.root.querySelector('[data-comparison]')?.scrollIntoView({block:'nearest'});}
      if(action==='clear-compare'){this.comparison=null;this.updateComparison();this.root.querySelector('[data-action="compare"]')?.focus();}
      if(action==='download'&&this.result.valid)this.download();
      if(action==='commit'&&this.result.valid){this.notifyDraft();this.options.onCommit?.(this.result);}
      if(action==='confirm-money'){
        this.input=confirmMoneyInput(this.input,button.dataset.fieldName,this.input.moneyLocales?.[button.dataset.fieldName]||this.language,Number(button.dataset.value));
        this.recalculate();this.update();this.notifyDraft();this.root.querySelector('[name="'+button.dataset.fieldName+'"]')?.focus();
      }
      if(action==='confirm-quote'){
        const category=button.dataset.category;
        if((this.hub||this.journey)&&['flights','baggage'].includes(category)&&
           (this.result.fieldErrors||this.result.errors)?.departureDate){
          this.touched.add('departureDate');this.showField('departureDate');this.updateErrors();return;
        }
        try {
          this.input=confirmQuote(this.input,category,{now:this.now(),language:this.language});
          this.recalculate();this.update();this.notifyDraft();
          this.announce(this.tr(assessQuote(this.input,button.dataset.category).status==='confirmed'?'quoteAccepted':'numberPending'));
          for(const field of Object.keys(this.result.errors||{}))this.touched.add(field);this.updateErrors();
          const invalidField=Object.keys(this.result.errors||{})[0];
          const priceField=Object.keys(PRICE_CATEGORIES).find(name=>PRICE_CATEGORIES[name]===button.dataset.category);
          if(invalidField)this.showField(invalidField);else this.root.querySelector('[name="'+priceField+'"]')?.focus();
        } catch {
          this.recalculate();
          for(const field of Object.keys(this.result.errors||{}))this.touched.add(field);
          this.update();const field=Object.keys(this.result.errors||{})[0];if(field)this.showField(field);
        }
      }
      if(action==='leave-unknown'){
        const category=button.dataset.category,mode=CATEGORY_MODES[category];
        if(mode)this.input[mode]='unknown';
        this.recalculate();this.render();this.notifyDraft();
        this.root.querySelector('[name="'+mode+'"]')?.focus();
      }
      if(action==='family'||action==='own-stay-price'){this.input.stayMode='custom';this.input.stayPriceBasis='total';this.recalculate();this.render();this.notifyDraft();this.showField('stayPrice');}
    },{signal});
  }
  handleField(field) {
    this.input[field.name]=field.type==='checkbox'?field.checked:field.value;
    if(MONEY_FIELDS.includes(field.name)){
      this.input.moneyLocales={...this.input.moneyLocales,[field.name]:this.language};
      this.input.moneyConfirmations={...this.input.moneyConfirmations};delete this.input.moneyConfirmations[field.name];
      this.input.moneyOrigins={...this.input.moneyOrigins};delete this.input.moneyOrigins[field.name];
    }
    this.touched.add(field.name);this.recalculate();this.update();this.notifyDraft();
    clearTimeout(this.liveTimer);this.liveTimer=setTimeout(()=>{
      const result=this.result;
      const message=result.valid
        ? this.journey&&result.empty&&!result.complete?this.tr('emptyJourneyEstimate'):this.tr('countedTitle')+' '+this.money(result.total)
        : this.tr('invalidSummary');
      this.announce(message);
    },600);
  }
  announce(text) {const node=this.root.querySelector('[data-live]');if(node)node.textContent=text;}
  notifyDraft() {this.options.onDraftChange?.(this.getInput());}
  showField(field) {
    const section=['departureAirport','arrivalAirport','area','departureDate','checkIn','checkOut','guests','children','rooms','style'].includes(field)?'trip':
      field.startsWith('flight')?'flights':field.startsWith('stay')||field==='board'?'stay':field.startsWith('transfer')?'transfer':['foodMode','foodPrice','foodPriceBasis','transportMode','transportPrice','transportPriceBasis','activitiesMode','activitiesPrice','activitiesPriceBasis'].includes(field)?'daily':'extras';
    this.openSection(section);this.root.querySelector('[name="'+field+'"]')?.focus({preventScroll:true});this.root.querySelector('[name="'+field+'"]')?.scrollIntoView({block:'center'});
  }
  openSection(name) {
    if(name==='trip'){
      this.tripOpen=true;this.root.querySelector('[data-trip-editor]').hidden=false;
      this.root.querySelector('[data-summary]').innerHTML=this.summaryHTML();
      const field=this.root.querySelector(this.hub?'[name="checkIn"]':'[data-trip-editor] input,[data-trip-editor] select');field?.focus({preventScroll:true});field?.scrollIntoView({block:'center'});
    } else {
      const detail=this.root.querySelector('[data-section="'+name+'"]');
      if(!detail)return;detail.open=true;this.opened.add(name);
      const field=detail.querySelector('select,input');field?.focus({preventScroll:true});field?.scrollIntoView({block:'center'});
    }
  }
  async reloadDataset() {
    const sequence=++this.loadSequence;this.dataState='loading';this.updateLodging();
    const response=await loadLodgingDataset(this.options.ratesUrl,{mode:this.dataMode,now:this.now(),signal:this.abort.signal});
    if(this.destroyed||sequence!==this.loadSequence)return;
    if(response.valid){this.lodgingData=response.dataset;this.dataState='ready';}
    else {this.lodgingData=null;this.dataState='error';}
    this.recalculate();this.update();this.options.onDataChange?.({status:this.dataState,version:this.lodgingData?.datasetVersion});
    return response;
  }
  setDataset(data,mode=this.dataMode) {
    this.loadSequence++;this.dataMode=mode;
    const valid=validateLodgingDataset(data,{mode,now:this.now()});
    this.lodgingData=valid.valid?valid.dataset:null;this.dataState=valid.valid?'ready':'error';
    this.recalculate();this.update();return valid;
  }
  async importDataset(file) {
    if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      const result=this.setDataset(data,this.dataMode);
      this.dataMessage=this.tr(result.valid?'importedData':'invalidData');
    }catch{this.setDataset(null,this.dataMode);this.dataMessage=this.tr('invalidData');}
    const status=this.root.querySelector('[data-import-status]');if(status)status.textContent=this.dataMessage;
  }
  setComparison(snapshot) {this.comparison=snapshot?clone(snapshot):null;this.updateComparison();}
  setLanguage(language) {const next=normalizeLanguage(language);if(next===this.language)return;this.language=next;this.closeDialog();this.render();this.root.querySelector('[name="uiLanguage"]')?.focus();}
  setInput(values) {this.input=createDefaultInput({...this.input,...values},this.config);this.recalculate();this.render();this.notifyDraft();}
  getInput() {return clone(this.input);}
  getResult() {return this.result;}
  focus() {this.root.querySelector('[data-action="edit-trip"]')?.focus();}
  download(value=this.result,filename='travel-radar-mexico-budget.json') {
    if(value===this.result&&!this.result.valid)return;
    const blob=new Blob([JSON.stringify(value,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=filename;link.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  exportDraft() {const draft={type:'travel-radar-budget-draft',version:'2.1.0',input:this.getInput()};this.download(draft,'travel-radar-mexico-draft.json');return draft;}
  destroy() {this.destroyed=true;this.loadSequence++;clearTimeout(this.liveTimer);this.closeDialog();this.abort.abort();this.root.innerHTML='';this.root.classList.remove('trlk-calculator','tc21');}
}
function mount(element,options={}) {return new TravelBudgetCalculator(element,options);}

exports["escapeHTML"] = escapeHTML;
exports["icon"] = icon;
exports["formatGroup"] = formatGroup;
exports["TravelBudgetCalculator"] = TravelBudgetCalculator;
exports["mount"] = mount;
}
};
const cache = Object.create(null);
function require(id) {
  if (Object.prototype.hasOwnProperty.call(cache, id)) return cache[id];
  if (!Object.prototype.hasOwnProperty.call(factories, id)) { throw new Error('Unknown bundled module: ' + id); }
  const exports = Object.create(null);
  cache[id] = exports;
  factories[id](exports, require);
  return exports;
}
const api = Object.assign({}, require("src/calculator.js"), require("src/engine.js"), require("src/mexico.js"), require("src/links.js"), require("src/articles.js"), require("src/lodging.js"), require("src/money.js"), require("src/quotes.js"));
delete api.default;
Object.defineProperty(api, '__require', { value: require, enumerable: false });
Object.defineProperty(global, 'TravelRadarBudget', { value: Object.freeze(api), configurable: true });
})(typeof window !== 'undefined' ? window : globalThis);
