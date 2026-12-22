import { getDistrict } from './mexico-districts.js';
import { getHotel } from './mexico-hotels.js';
import { savedVariantCheck } from './saved-plan-view.js';
import { budgetTripFields } from './budget-input.js';
import { copy, intlLocale } from './locale.js';
import { accessRoute } from './access-view.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const words = copy.comparison;

export function comparisonModel(variants, draft) {
  return variants.map(variant => {
    const record = draft.budgets?.[`${variant.area}:${variant.hotel}`] || {};
    const own = record.snapshot?.valid === true ? record.snapshot : null;
    const candidate = own || record.receivedEstimate;
    const estimate = candidate?.schemaVersion === 2 && Number.isFinite(candidate.total)
      && ['USD', 'CAD'].includes(candidate.currency) ? candidate : null;
    const changed = Boolean(estimate && draft.budgetTrip && budgetTripFields.some(field => field !== 'currency'
      && Object.hasOwn(draft.budgetTrip, field) && String(draft.budgetTrip[field]) !== String(estimate.input?.[field])));
    return { variant, estimate, received: !own && Boolean(estimate), changed,
      signature: estimate ? JSON.stringify([estimate.currency, ...budgetTripFields.filter(field => field !== 'currency').map(field => estimate.input?.[field] ?? null)]) : null };
  });
}

export function planComparisonMarkup(variants, draft) {
  if (variants.length < 2) return '';
  const model = comparisonModel(variants, draft);
  const dates = new Intl.DateTimeFormat(intlLocale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const tripText = ({ estimate }) => {
    if (!estimate?.input) return words.noEstimate;
    const { checkIn, checkOut, guests, children, rooms } = estimate.input;
    const start = new Date(checkIn), end = new Date(checkOut);
    return Number.isFinite(start.getTime()) && Number.isFinite(end.getTime()) && start <= end
      ? `${dates.formatRange(start, end)} · ${copy.budget.group(Number(guests), Number(children), Number(rooms))}` : words.noEstimate;
  };
  const total = item => {
    if (!item.estimate) return escape(words.noEstimate);
    const money = new Intl.NumberFormat(intlLocale, { style: 'currency', currency: item.estimate.currency, currencyDisplay: 'code' });
    return `<strong>${escape(money.format(item.estimate.total))}</strong>${item.received ? `<small>${escape(words.received)}</small>` : ''}${item.changed ? `<small class="mj-budget-gap">${escape(copy.budget.tripChanged)}</small>` : ''}`;
  };
  const missing = ({ estimate }) => !estimate ? words.noEstimate
    : [...new Set([...(estimate.unknown || []), ...(estimate.recheck || [])])].map(key => copy.budget.expenses[key]).filter(Boolean).join(', ') || words.noMissing;
  const mismatch = model.some(item => item.changed || (item.received && (!item.estimate.input?.departureAirport || !item.estimate.input?.arrivalAirport)))
    || new Set(model.map(item => item.signature).filter(Boolean)).size > 1;
  const rows = [
    [words.trip, item => escape(tripText(item))],
    [words.total, total],
    [words.meals, item => escape(words.board[item.estimate?.breakdown?.stay?.details?.board || item.estimate?.mealPlan || 'unknown'] || words.board.unknown)],
    [words.road, item => escape(accessRoute(item.variant.area, null, item.estimate?.input?.arrivalAirport || draft.budgetTrip?.arrivalAirport))],
    [words.missing, item => `<span${item.estimate?.unknown?.length ? ' class="mj-budget-gap"' : ''}>${escape(missing(item))}</span>`],
    [words.check, item => escape(savedVariantCheck(item.variant))],
    [words.open, (_, index) => `<button type="button" class="mj-button" data-mj-compare-open="${index}">${escape(words.open)}</button>`],
  ];
  return `<details class="mj-comparison-details"><summary>${escape(words.title)} · ${variants.length}</summary>
    <p>${escape(words.hint)}</p>${mismatch ? `<p class="mj-budget-gap">${escape(words.align)}</p>` : ''}<p class="mj-comparison-swipe">${escape(words.swipe)}</p>
    <div class="mj-comparison-scroll" role="region" tabindex="0" aria-label="${escape(words.title)}">
      <table class="mj-comparison-table"><caption>${escape(words.caption)}</caption><thead><tr><th scope="col">${escape(words.option)}</th>
        ${model.map(({ variant }) => `<th scope="col">${escape(getDistrict(variant.area).name)}<small>${escape(getHotel(variant.area, variant.hotel)?.name || copy.hotelPending)}</small></th>`).join('')}
      </tr></thead><tbody>${rows.map(([label, cell]) => `<tr><th scope="row">${escape(label)}</th>${model.map((item, index) => `<td>${cell(item, index)}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div></details>`;
}
