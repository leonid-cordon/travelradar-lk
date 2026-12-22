const day = 86400000;

export const lodgingQuoteEndpoint = '/api/my-journey/lodging-quote';
export const lodgingPreviewEndpoint = '/api/my-journey/lodging-preview';

export function isLodgingPreview(url) {
  return url.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
}

export function isLodgingQuoteSite(url) {
  return isLodgingPreview(url) || (url.protocol === 'https:' && ['travelradarlk.com', 'www.travelradarlk.com'].includes(url.hostname));
}

function stayDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time : NaN;
}

export function lodgingQuery(hotel, input) {
  if (typeof hotel !== 'string' || !input || typeof input !== 'object') return null;
  const { checkIn, checkOut, currency } = input;
  const adults = Number(input.guests);
  const nights = (stayDate(checkOut) - stayDate(checkIn)) / day;
  if (!Number.isInteger(nights) || nights < 1 || nights > 60 || !Number.isInteger(adults) || adults < 1 || adults > 12
      || Number(input.children) !== 0 || Number(input.rooms) !== 1 || !['USD', 'CAD'].includes(currency)) return null;
  return { hotel, checkIn, checkOut, nights, guests: adults, children: 0, rooms: 1, currency };
}
