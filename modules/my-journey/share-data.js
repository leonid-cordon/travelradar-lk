import { getDistrict } from './mexico-districts.js';
import { getHotel } from './mexico-hotels.js';
import { validPreferences } from './mexico-recommendations.js';
import { variantLimit } from './trip-variants.js';

const expenseIds = ['flights', 'stay', 'transfer', 'food', 'localTransport', 'activities', 'baggage', 'fees', 'visitorTax', 'additional'];
const dayMs = 24 * 60 * 60 * 1000;
export const shareCodePattern = /^[0-9a-f]{32}$/;
const sharedAnchor = '#my-journey=';
const departureAirports = new Set(['JFK', 'MIA', 'LAX', 'DFW', 'IAH', 'ATL', 'ORD', 'YYZ', 'YUL', 'YYC', 'YVR', 'EUR', 'OTHER']);
const arrivalAirports = new Set(['CUN', 'TQO']);

export const sharedPlanCode = hash => hash.startsWith(sharedAnchor) ? hash.slice(sharedAnchor.length) : null;
export const sharedPlanAnchor = code => `${sharedAnchor}${code}`;

export function journeyPlanEndpoint(code) {
  return `/api/my-journey/plans${code ? `/${code}` : ''}`;
}

function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const year = Number(value.slice(0, 4));
  if (year < 1900 || year > 2200) return NaN;
  const stamp = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value ? stamp : NaN;
}

function tripFields(value) {
  if (!value) return null;
  const { departureDate = '', checkIn, checkOut } = value;
  const guests = Number(value.guests);
  const children = Number(value.children);
  const rooms = Number(value.rooms);
  const nights = (date(checkOut) - date(checkIn)) / dayMs;
  const arrival = (date(checkIn) - date(departureDate)) / dayMs;
  if (!(nights >= 1 && nights <= 60) || (departureDate !== '' && !(arrival >= 0 && arrival <= 2)) || ![guests, children, rooms].every(Number.isInteger)
      || guests < 1 || children < 0 || children > 10 || guests + children > 16 || rooms < 1 || rooms > 8 || rooms > guests) return null;
  return { departureDate, checkIn, checkOut, guests, children, rooms,
    ...(departureAirports.has(value.departureAirport) ? { departureAirport: value.departureAirport } : {}),
    ...(arrivalAirports.has(value.arrivalAirport) ? { arrivalAirport: value.arrivalAirport } : {}),
  };
}

export function estimateFields(value) {
  if (!value || value.schemaVersion !== 2 || !['USD', 'CAD'].includes(value.currency)
      || !Number.isFinite(value.total) || value.total < 0
      || !Array.isArray(value.unknown) || !Array.isArray(value.recheck)) return null;
  const input = tripFields(value.input);
  const assessed = value.metadata?.assessedAt;
  if (!input || typeof assessed !== 'string' || assessed.length > 32 || !Number.isFinite(Date.parse(assessed))) return null;
  const { calculationVersion, lodgingDatasetVersion } = value.metadata;
  const unknown = expenseIds.filter(key => value.unknown.includes(key));
  const recheck = unknown.filter(key => value.recheck.includes(key));
  const mealPlan = value.mealPlan || value.breakdown?.stay?.details?.board;
  const notes = value.metadata.lodgingNotes;
  const lodgingNotes = notes && typeof notes === 'object'
    && ['en', 'ru'].every(lang => typeof notes[lang] === 'string' && notes[lang].length <= 1800)
    ? { en: notes.en, ru: notes.ru } : null;
  return {
    schemaVersion: 2, currency: value.currency, total: value.total,
    adults: input.guests, children: input.children, rooms: input.rooms,
    complete: !unknown.length, empty: value.total === 0, unknown, recheck, input,
    ...(['room-only', 'breakfast', 'all-inclusive', 'unknown'].includes(mealPlan) ? { mealPlan } : {}),
    metadata: {
      assessedAt: new Date(assessed).toISOString(), containsDemo: value.metadata.containsDemo === true,
      containsResearch: value.metadata.containsResearch === true || value.metadata.containsPreview === true,
      ...(value.metadata.referenceChildAge === 7 && input.children === 1 ? { referenceChildAge: 7 } : {}),
      ...(lodgingNotes ? { lodgingNotes } : {}),
      calculationVersion: typeof calculationVersion === 'string' && /^[\w.-]{1,40}$/.test(calculationVersion) ? calculationVersion : null,
      lodgingDatasetVersion: typeof lodgingDatasetVersion === 'string' && /^[\w.-]{1,80}$/.test(lodgingDatasetVersion) ? lodgingDatasetVersion : null,
    },
  };
}

export function sharedPlanData(value) {
  if (value?.schemaVersion !== 1 || !Array.isArray(value.variants)
      || !value.variants.length || value.variants.length > variantLimit) return null;
  const variants = [];
  const stays = new Set();
  for (const variant of value.variants) {
    if (!getDistrict(variant?.area) || typeof variant.hotel !== 'string'
        || (variant.hotel && !getHotel(variant.area, variant.hotel))) return null;
    const key = `${variant.area}:${variant.hotel}`;
    if (stays.has(key)) return null;
    stays.add(key);
    const estimate = estimateFields(variant.estimate);
    if (variant.estimate && !estimate) return null;
    variants.push({ area: variant.area, hotel: variant.hotel, priorities: validPreferences(variant.priorities), estimate });
  }
  const trip = tripFields(value.trip);
  if (value.trip && !trip) return null;
  return { schemaVersion: 1, trip, variants };
}

export function shareDraftData(draft, variants) {
  return sharedPlanData({
    schemaVersion: 1,
    trip: tripFields(draft.budgetTrip),
    variants: variants.map(variant => {
      const record = draft.budgets?.[`${variant.area}:${variant.hotel}`];
      const estimate = estimateFields(record?.snapshot) || estimateFields(record?.receivedEstimate);
      return { ...variant, estimate };
    }),
  });
}
