import { lodgingQuery } from './lodging-query.js';

const cloudbedsHotels = { 'una-vida-tulum': 'Wd6ZRS' };

function roomName(room) {
  const name = Array.isArray(room.name) ? room.name.find(item => item?.['@language'] === 'en') ?? room.name[0] : null;
  return String(name?.['@value'] || (typeof room.name === 'string' ? room.name : '')).slice(0, 140);
}

function nonRefundableRate(offer, rate) {
  if (/\bnon[- ]refundable\b/i.test(rate)) return true;
  if (!/\bNR\b/i.test(rate) || !Array.isArray(offer.additionalProperty)) return false;
  const policy = offer.additionalProperty.find(property => property?.name === 'cancellationPolicy')?.value;
  return typeof policy === 'string' && /non[- ]refundable rate\s*\(NR\)/i.test(policy);
}

function cloudbedsOffer(data, query, property, now) {
  const search = data?.availabilitySearch;
  if (search?.propertyCode !== property || search.checkIn !== query.checkIn || search.checkOut !== query.checkOut
      || search.nights !== query.nights || search.adults !== query.guests || search.children !== 0
      || search.currencyCode !== query.currency || !Array.isArray(data.containsPlace)) return { status: 'unavailable' };
  let best;
  for (const room of data.containsPlace) {
    if (!Array.isArray(room?.offers)) continue;
    for (const offer of room.offers) {
      const price = offer?.priceSpecification;
      if (offer?.availability !== 'https://schema.org/InStock' || offer.validFrom !== query.checkIn || offer.validThrough !== query.checkOut
          || price?.unitText !== 'total stay (tax-inclusive)' || price.referenceQuantity?.value !== query.nights
          || price.priceCurrency !== query.currency || !Number.isFinite(price.price) || price.price <= 0
          || (best && price.price >= best.amount)) continue;
      const rate = typeof offer.name === 'string' ? offer.name.slice(0, 140) : '';
      best = { amount: price.price, room: roomName(room), rate, nonRefundable: nonRefundableRate(offer, rate) };
    }
  }
  if (!best) return { status: data.containsPlace.length ? 'unavailable' : 'no-rooms' };
  return { status: 'quote', ...best, currency: query.currency, checkedAt: now.toISOString() };
}

export async function requestLodgingQuote(input, fetchQuote = fetch, now = new Date()) {
  const query = lodgingQuery(input?.hotel, input);
  if (!query || !Object.hasOwn(cloudbedsHotels, query.hotel)) return { status: 'unsupported' };
  if (query.checkIn < now.toISOString().slice(0, 10)) return { status: 'unsupported' };
  const property = cloudbedsHotels[query.hotel];
  const url = new URL('https://hotels.cloudbeds.com/booking-agents/v1/availability');
  url.search = new URLSearchParams({
    propertyCode: property, checkIn: query.checkIn, checkOut: query.checkOut,
    adults: String(query.guests), children: '0', currencyCode: query.currency, lang: 'en', ratePlans: 'all',
  });
  try {
    const response = await fetchQuote(url, { redirect: 'manual', signal: AbortSignal.timeout(8000) });
    if (!response.ok) return { status: 'unavailable' };
    return cloudbedsOffer(await response.json(), query, property, now);
  } catch {
    return { status: 'unavailable' };
  }
}
