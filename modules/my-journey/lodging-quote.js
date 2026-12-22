import { isLodgingPreview, isLodgingQuoteSite, lodgingPreviewEndpoint, lodgingQuery, lodgingQuoteEndpoint } from './lodging-query.js';
import { intlLocale, language } from './locale.js';

const quoteLifetime = 10 * 60 * 1000;
let previewAvailability;

export async function previewLodgingEstimate(hotel) {
  if (!hotel || !isLodgingPreview(new URL(location.href))) return null;
  const query = new URLSearchParams({ hotel: hotel.id });
  try {
    const response = await fetch(`${lodgingPreviewEndpoint}?${query}`, {
      cache: 'no-store', signal: AbortSignal.timeout(1800),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export function previewLodgingQuotesAvailable() {
  if (!isLodgingQuoteSite(new URL(location.href))) return false;
  previewAvailability ??= fetch(lodgingQuoteEndpoint, { cache: 'no-store', signal: AbortSignal.timeout(1800) })
    .then(response => response.ok ? response.json() : null)
    .then(data => data?.enabled === true)
    .catch(() => {
      previewAvailability = undefined;
      return false;
    });
  return previewAvailability;
}

export function hotelBooking(hotel, input) {
  if (!hotel.officialBookingUrl) return { url: '', withTrip: false };
  const site = new URL(hotel.officialBookingUrl);
  const query = lodgingQuery(hotel.id, input);
  if (query && hotel.bookingPath && query.guests === 2) {
    const booking = new URL(`${hotel.bookingPath}${query.checkIn}/${query.checkOut}/2/0/`, site);
    booking.search = 'rrc=1&adults=2&occp=1';
    return { url: booking.href, withTrip: true };
  }
  if (query && hotel.bookingSite === 'casa-mexicana' && query.guests === 2 && query.currency === 'USD') {
    site.pathname = '/en/availability';
    site.search = new URLSearchParams({
      occupancy: '2', currency: query.currency, checkin: query.checkIn, checkout: query.checkOut,
    });
    return { url: site.href, withTrip: true };
  }
  if (query && hotel.bookingSite === 'accor-ibis-centro' && query.guests === 2) {
    site.pathname = '/booking/en/accor/hotel/7118';
    site.search = new URLSearchParams({
      dateIn: query.checkIn, nights: String(query.nights), compositions: '2', stayplus: 'false', snu: 'false',
    });
    return { url: site.href, withTrip: true };
  }
  if (query && hotel.bookingSite === 'hotel-caribe' && query.guests === 2) {
    const hotelDate = value => new Date(value).toUTCString().slice(5, 16).replaceAll(' ', '-');
    site.search = new URLSearchParams({
      check_in: hotelDate(query.checkIn), check_out: hotelDate(query.checkOut),
    });
    return { url: site.href, withTrip: true };
  }
  if (query && hotel.liveLodgingQuote) {
    site.search = new URLSearchParams({
      checkin: query.checkIn, checkout: query.checkOut, adults: String(query.guests), children: '0',
      currency: query.currency.toLowerCase(),
    });
    return { url: site.href, withTrip: true };
  }
  return { url: site.href, withTrip: false };
}

const russian = {
  'no-rooms': 'На эти даты отель не предложил подходящего номера. Можно проверить другие даты напрямую.',
  unavailable: 'Сейчас не удалось подтвердить полную цену. Проверьте её на сайте отеля.',
  unsupported: 'Для этих параметров проверьте цену на сайте отеля.',
  expired: 'Цена могла измениться. Запросите её ещё раз.',
  applied: 'Цена внесена в расчёт. Её можно изменить вручную.',
  check: 'Проверить цену на мои даты', apply: 'Использовать в смете', replace: 'Заменить введённую цену',
  waiting: 'Для проверки укажите даты. Запрос доступен для одного номера без детей.',
  loading: 'Проверяем предложения отеля…', ready: 'Отель получит даты и число гостей при проверке цены.',
  details: (details, date, nonRefundable) => ` за весь заезд с налогами и сборами из ответа отеля.${details ? ` ${details}.` : ''} ${nonRefundable ? 'Невозвратный тариф.' : 'Условия отмены уточните у отеля.'} Проверено ${date}.`,
};

const english = {
  'no-rooms': 'The hotel didn’t return a room that fits these dates. Try other dates on the hotel’s website.',
  unavailable: 'We couldn’t confirm the full price. Check the hotel’s website for the latest rate.',
  unsupported: 'Check the hotel’s website for a rate that fits your trip.',
  expired: 'This rate may have changed. Check it again before applying it.',
  applied: 'Price added to your estimate. You can still edit it.',
  check: 'Check my dates', apply: 'Use this price', replace: 'Replace my price',
  waiting: 'Enter your dates to check one room for adults only.',
  loading: 'Checking hotel rates…', ready: 'Checking rates sends your dates and guest count to the hotel.',
  details: (details, date, nonRefundable) => ` for the entire stay, including the taxes and fees shown by the hotel.${details ? ` ${details}.` : ''} ${nonRefundable ? 'Nonrefundable rate.' : 'Check the hotel’s cancellation policy.'} Checked ${date}.`,
};
const messages = language === 'en' ? english : russian;

function button(label, action) {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = 'tc-button tc-secondary';
  node.textContent = label;
  node.addEventListener('click', action);
  return node;
}

export function createLodgingQuoteView(hotelId, calculator, engine) {
  let slot, query, signature, request, quote, state, replacing, appliedAmount;
  let status, check, apply;

  function reset() {
    request?.abort();
    request = quote = state = appliedAmount = undefined;
  }

  function render() {
    if (!slot?.isConnected) return;
    if (status?.parentNode !== slot) {
      status = document.createElement('p');
      status.className = 'tc-hint';
      status.setAttribute('role', 'status');
      const actions = document.createElement('div');
      actions.className = 'tc-stay-actions';
      check = button(messages.check, checkPrice);
      apply = button(messages.apply, applyPrice);
      apply.className = 'tc-button tc-primary';
      actions.append(check, apply);
      slot.replaceChildren(actions, status);
    }
    check.disabled = !query;
    check.setAttribute('aria-disabled', String(!query || state === 'loading'));
    apply.hidden = !quote;
    apply.textContent = replacing ? messages.replace : messages.apply;
    if (quote) {
      const amount = new Intl.NumberFormat(intlLocale, {
        style: 'currency', currency: quote.currency, currencyDisplay: 'code',
      }).format(quote.amount);
      const details = [quote.room, quote.rate].filter(Boolean).join(' · ');
      const date = new Intl.DateTimeFormat(intlLocale, { dateStyle: 'short', timeStyle: 'short' }).format(new Date(quote.checkedAt));
      const total = document.createElement('strong');
      total.textContent = amount;
      status.replaceChildren(total, messages.details(details, date, quote.nonRefundable === true));
    } else {
      status.textContent = !query ? messages.waiting : state === 'loading' ? messages.loading : messages[state] || messages.ready;
    }
  }

  async function checkPrice() {
    if (!query || request) return;
    const controller = new AbortController();
    request = controller;
    quote = undefined;
    state = 'loading';
    render();
    try {
      const response = await fetch(lodgingQuoteEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(query), signal: controller.signal,
      });
      const result = response.ok ? await response.json() : { status: 'unavailable' };
      if (request !== controller) return;
      const stamp = Date.parse(result.checkedAt);
      if (result.status === 'quote' && Number.isFinite(result.amount) && result.amount > 0
          && result.currency === query.currency && Number.isFinite(stamp)) quote = result;
      state = quote ? 'quote' : ['no-rooms', 'unsupported', 'unavailable'].includes(result.status) ? result.status : 'unavailable';
    } catch {
      if (request === controller) state = 'unavailable';
    } finally {
      if (request === controller) {
        request = undefined;
        render();
      }
    }
  }

  function applyPrice() {
    if (!quote) return;
    const editor = calculator();
    const input = editor?.getInput();
    if (!input || JSON.stringify(lodgingQuery(hotelId, input)) !== signature) return;
    if (Date.now() - Date.parse(quote.checkedAt) > quoteLifetime) {
      quote = undefined;
      state = 'expired';
      render();
      return;
    }
    const moneyOrigins = { ...input.moneyOrigins };
    const moneyConfirmations = { ...input.moneyConfirmations };
    delete moneyOrigins.stayPrice;
    delete moneyConfirmations.stayPrice;
    const inferFees = !['included', 'custom', 'zero'].includes(input.feesMode);
    const priced = engine.confirmQuote({
      ...input, stayMode: 'custom', stayPriceBasis: 'total', stayPrice: quote.amount, board: 'unknown',
      feesMode: inferFees ? 'estimate' : input.feesMode,
      moneyOrigins, moneyConfirmations,
    }, 'stay', { language: 'ru' });
    if (inferFees && priced.quoteContexts.stay) priced.quoteContexts.stay.includedHotelFees = true;
    appliedAmount = quote.amount;
    quote = undefined;
    state = 'applied';
    editor.setInput(priced);
    slot?.querySelector('button')?.focus({ preventScroll: true });
  }

  return {
    update(nextSlot, input) {
      const nextQuery = lodgingQuery(hotelId, input);
      const nextSignature = JSON.stringify(nextQuery);
      const nextReplacing = input.stayMode === 'custom' && input.stayPrice !== '';
      const changedAfterApply = state === 'applied' && (!nextReplacing || Number(input.stayPrice) !== appliedAmount);
      if (slot === nextSlot && nextSignature === signature && nextReplacing === replacing && !changedAfterApply) return;
      if (nextSignature !== signature) reset();
      if (changedAfterApply) state = undefined;
      slot = nextSlot;
      query = nextQuery;
      signature = nextSignature;
      replacing = nextReplacing;
      render();
    },
    dispose: reset,
  };
}
