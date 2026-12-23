import { getDistrict } from './mexico-districts.js';
import { getHotel } from './mexico-hotels.js';
import { copy, intlLocale, language } from './locale.js';
import { budgetTripFields, initialBudgetInput, journeyBudgetDestination, journeyPrefillVersion } from './budget-input.js';
import { journeyBudgetExample, journeyStayGuide } from './budget-planning.js';
import { createLodgingQuoteView, hotelBooking, previewLodgingQuotesAvailable } from './lodging-quote.js';
import { journeyLodgingProfiles } from './lodging-catalog.js';
import { estimateFields } from './share-data.js';

const words = copy.budget;
const formatDate = new Intl.DateTimeFormat(intlLocale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
let assets;

const keyFor = variant => `${variant.area}:${variant.hotel}`;
const recordFor = (draft, key) => draft.budgets?.[key] || {};
const escapeText = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

function loadBudgetAssets() {
  if (assets) return assets;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('./budget/travel-radar-budget.css', import.meta.url);
  const ready = new Promise((resolve, reject) => {
    css.onload = resolve;
    css.onerror = reject;
    document.head.append(css);
  });
  assets = Promise.all([
    ready,
    import('./budget/travel-radar-budget.js'),
    import('./budget/journey-adapter.js'),
  ]).catch(error => {
    css.remove();
    assets = undefined;
    throw error;
  });
  return assets;
}

function expenseNames(keys) {
  return keys.filter(key => Object.hasOwn(words.expenses, key)).map(key => words.expenses[key]).join(', ');
}

function validSnapshot(snapshot) {
  return snapshot?.valid === true && snapshot.schemaVersion === 2 && Number.isFinite(snapshot.total)
    && ['USD', 'CAD'].includes(snapshot.currency) && Array.isArray(snapshot.unknown) && Array.isArray(snapshot.recheck);
}

export function snapshotSummary(snapshot, trip) {
  const lodgingNote = snapshot.metadata?.lodgingNotes?.[language] || snapshot.metadata?.lodgingNotes?.en;
  const total = new Intl.NumberFormat(intlLocale, { style: 'currency', currency: snapshot.currency, currencyDisplay: 'code' });
  const recheck = expenseNames(snapshot.recheck);
  const unknown = expenseNames(snapshot.unknown.filter(key => !snapshot.recheck.includes(key)));
  const dates = [snapshot.input?.checkIn, snapshot.input?.checkOut].map(date => new Date(date));
  const datesText = dates[0] <= dates[1] ? formatDate.formatRange(...dates) : '';
  const tripChanged = trip && budgetTripFields.some(key => key !== 'currency' && Object.hasOwn(trip, key)
    && String(trip[key]) !== String(snapshot.input?.[key]));
  return `
    ${snapshot.empty && !snapshot.complete ? `<p>${words.empty}</p>` : `<p class="mj-budget-total">${words.counted} <strong>${total.format(snapshot.total)}</strong></p>`}
    <p>${datesText}${datesText ? ' · ' : ''}${words.group(Number(snapshot.adults), Number(snapshot.children), Number(snapshot.rooms))}${snapshot.metadata?.referenceChildAge === 7 && Number(snapshot.children) === 1 ? ` · ${words.familyExample}` : ''}</p>
    ${unknown ? `<p class="mj-budget-gap"><strong>${words.open}</strong> ${unknown}</p>` : ''}
    ${recheck ? `<p class="mj-budget-gap"><strong>${words.recheck}</strong> ${recheck}</p>` : ''}
    ${snapshot.metadata?.containsDemo || snapshot.metadata?.containsResearch ? `<p>${words.demo}</p>` : ''}
    ${snapshot.metadata?.containsPreview ? `<p>${words.localEstimate}</p>` : ''}
    ${lodgingNote ? `<p class="mj-budget-gap" data-mj-lodging-note>${escapeText(lodgingNote)}</p>` : ''}
    ${snapshot.breakdown?.stay?.details?.guideUrl && snapshot.breakdown?.food?.details?.coverageFraction > 0
      ? `<p class="mj-budget-gap">${words.mealsRecheck}</p>` : ''}
    ${tripChanged ? `<p class="mj-budget-gap">${words.tripChanged}</p>` : ''}`;
}

function cardContents(variant, draft) {
  const { snapshot, receivedEstimate: source } = recordFor(draft, keyFor(variant));
  const receivedEstimate = estimateFields(source);
  const hasBudget = validSnapshot(snapshot);
  return `
    ${hasBudget ? `<div class="mj-budget-snapshot" data-mj-budget-snapshot>${snapshotSummary(snapshot, draft.budgetTrip)}</div>` : ''}
    ${!hasBudget && receivedEstimate ? `<div class="mj-budget-snapshot mj-budget-received" data-mj-received-estimate><h5>${words.received}</h5>${snapshotSummary(receivedEstimate, draft.budgetTrip)}<p>${words.receivedHint}</p></div>` : ''}
    ${hasBudget && receivedEstimate ? `<details class="mj-budget-received" data-mj-received-reference><summary>${words.received}</summary>${snapshotSummary(receivedEstimate, draft.budgetTrip)}</details>` : ''}
    <button type="button" class="mj-button" data-mj-budget-open aria-haspopup="dialog">${hasBudget ? words.edit : words.start}</button>`;
}

export function budgetCardMarkup(variant, index, draft) {
  return `<div class="mj-budget-card" data-mj-budget-card="${index}">${cardContents(variant, draft)}</div>`;
}

export function mountJourneyBudget(root, draft, save, getVariants) {
  const id = root.id;
  root.insertAdjacentHTML('beforeend', `
    <dialog class="mj-budget-dialog" data-mj-budget-dialog aria-labelledby="${id}-budget-title">
      <header class="mj-budget-header">
        <div><h4 id="${id}-budget-title">${words.title}</h4><p data-mj-budget-context></p></div>
        <button type="button" class="mj-button" data-mj-budget-close>${words.close}</button>
      </header>
      <p class="mj-budget-status" data-mj-budget-status role="status"></p>
      <p class="mj-budget-status" data-mj-budget-prefill hidden></p>
      <div class="mj-budget-snapshot" data-mj-budget-example hidden></div>
      <div class="mj-budget-editor" data-mj-budget-editor></div>
    </dialog>
    <dialog class="mj-budget-dialog mj-budget-confirm" data-mj-budget-confirm aria-labelledby="${id}-budget-confirm-title">
      <h4 id="${id}-budget-confirm-title">${words.replace}</h4>
      <div class="mj-budget-review" data-mj-budget-review></div>
      <form method="dialog">
        <button class="mj-button" value="keep" autofocus>${words.keep}</button>
        <button class="mj-button mj-button--primary" value="replace">${words.apply}</button>
      </form>
    </dialog>`);
  const dialog = root.querySelector('[data-mj-budget-dialog]');
  const confirm = root.querySelector('[data-mj-budget-confirm]');
  const editor = root.querySelector('[data-mj-budget-editor]');
  const context = root.querySelector('[data-mj-budget-context]');
  const status = root.querySelector('[data-mj-budget-status]');
  const prefill = root.querySelector('[data-mj-budget-prefill]');
  const example = root.querySelector('[data-mj-budget-example]');
  let active;

  function refreshCards() {
    const variants = getVariants();
    root.querySelectorAll('[data-mj-budget-card]').forEach(card => {
      const variant = variants[Number(card.dataset.mjBudgetCard)];
      if (variant) card.innerHTML = cardContents(variant, draft);
    });
    root.dispatchEvent(new CustomEvent('mj:budget-change'));
  }

  function keepRecord(variantId, changes, budgetTrip = draft.budgetTrip) {
    return save({ budgetTrip, budgets: { ...draft.budgets, [variantId]: { ...recordFor(draft, variantId), ...changes } } });
  }

  function approveReplacement({ previous, snapshot }) {
    confirm.querySelector('[data-mj-budget-review]').innerHTML = `
      <div><h5>${words.previous}</h5>${snapshotSummary(previous)}</div>
      <div><h5>${words.proposed}</h5>${snapshotSummary(snapshot)}</div>`;
    confirm.returnValue = '';
    confirm.showModal();
    return new Promise(resolve => confirm.addEventListener('close', () => resolve(confirm.returnValue === 'replace'), { once: true }));
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  async function open(trigger) {
    const index = Number(trigger.closest('[data-mj-budget-card]').dataset.mjBudgetCard);
    const variant = getVariants()[index];
    if (active || !variant) return;
    const key = keyFor(variant);
    const current = recordFor(draft, key);
    const snapshot = validSnapshot(current.snapshot) ? current.snapshot : null;
    const revision = snapshot?.metadata?.assessedAt ?? null;
    const session = { key, trigger };
    active = session;
    const district = getDistrict(variant.area);
    const hotel = getHotel(variant.area, variant.hotel);
    context.textContent = `${district.name} · ${hotel?.name || copy.hotelPending}`;
    status.textContent = words.loading;
    prefill.hidden = true;
    example.hidden = true;
    dialog.showModal();
    dialog.scrollTop = 0;

    try {
      const [, canCheckPrice, profiles] = await Promise.all([
        loadBudgetAssets(),
        hotel?.liveLodgingQuote && previewLodgingQuotesAvailable(),
        journeyLodgingProfiles(hotel, district.id),
      ]);
      if (active !== session || !dialog.open) return;
      const engine = window.TravelRadarBudget;
      const destination = { ...journeyBudgetDestination(engine.mexicoConfig, district) };
      destination.planningStay = journeyStayGuide(district.id, hotel);
      destination.journeyFlightEstimate = true;
      const selectedProfile = profiles.find(data => data.stayProfile.children === Number(draft.budgetTrip?.children || 0));
      const validated = selectedProfile && engine.validateLodgingDataset(selectedProfile);
      const selectedDataset = validated?.valid && (validated.dataset.rates.some(rate => rate.area === variant.area)
          || validated.dataset.exactStays?.some(stay => stay.area === variant.area))
        ? validated.dataset : undefined;
      if (selectedDataset) {
        if (destination.areas[variant.area].manualPricing) {
          destination.areas = {
            ...destination.areas,
            [variant.area]: { ...destination.areas[variant.area], manualPricing: false },
          };
        }
        const inclusive = selectedDataset.stayProfile.boardConfirmed === true && selectedDataset.stayProfile.board === 'all-inclusive';
        const nonRefundable = selectedDataset.stayProfile.cancellation === 'nonrefundable';
        const variesByMonth = hotel?.id === 'posada-del-mar-isla-mujeres';
        const priceCurrency = { 'hotel-caribe': 'MXN', 'accor-ibis-centro': 'EUR' }[hotel?.bookingSite];
        destination.messages = { en: {
          monthlyEstimate: 'Monthly lodging estimate',
          previewCaveat: priceCurrency ? `This estimate converts rates quoted in ${priceCurrency}. Check the total and cancellation terms for your dates with the hotel.`
            : 'This estimate is based on rates observed for this hotel. Confirm the final price and cancellation terms for your dates.',
          ...(inclusive ? { previewProfile: 'The all-inclusive rate covers two adults in one room, with meals.' } : nonRefundable ? {
            previewProfile: 'Nonrefundable promotional rate for two adults in one room. Meals are budgeted separately.',
          } : variesByMonth ? {
            previewProfile: 'Flexible rates without meals for two adults in one room. The room category can vary by month.',
          } : {}),
        }, ru: {
          monthlyEstimate: 'Ориентир за месяц',
          previewCaveat: priceCurrency ? `Ориентир пересчитан из ${priceCurrency}. Проверьте цену и условия отмены на свои даты у отеля.`
            : 'Ориентир по наблюдениям для выбранного отеля. Проверьте цену и условия отмены на свои даты.',
          ...(inclusive ? {
            previewProfile: 'Два взрослых, один номер. Питание входит в тариф «Всё включено».',
          } : nonRefundable ? {
            previewProfile: 'Невозвратный тариф по акции, на двоих в одном номере. Питание считается отдельно.',
          } : variesByMonth ? {
            previewProfile: 'Гибкие тарифы без питания на двоих в одном номере. Категория номера может отличаться по месяцам.',
          } : {}),
        } };
      }
      if (destination.planningStay) {
        destination.sources = {
          ...destination.sources, 'district-lodging-guide': { type: 'planning', url: destination.planningStay.url },
        };
      }
      const updateExample = input => {
        const hasTrip = Boolean(input.checkIn || input.checkOut || input.departureDate)
          || input.departureAirport !== 'OTHER' || input.arrivalAirport !== 'CUN'
          || Number(input.guests) !== 2 || Number(input.children) !== 0 || Number(input.rooms) !== 1
          || input.currency !== destination.baseCurrency;
        example.hidden = !example.innerHTML || hasTrip;
      };
      if (hotel) destination.directStayBooking = input => hotelBooking(hotel, input);
      destination.journeyLodgingProfiles = profiles;
      if (canCheckPrice) {
        session.lodgingQuote = createLodgingQuoteView(hotel.id, () => session.adapter.getCalculator(), engine);
        destination.updateStayQuote = session.lodgingQuote.update;
      }
      session.adapter = window.TravelRadarJourneyAdapter.create({
        element: editor,
        language,
        destination,
        lodgingData: selectedDataset || null,
        ratesUrl: new URL('./budget/lodging-rates-2027.json', import.meta.url).href,
        host: {
          onDraft({ variantId, input }) {
            if (!getVariants().some(item => keyFor(item) === variantId)) return;
            updateExample(input);
            const trip = Object.fromEntries(budgetTripFields.map(field => [field, input[field]]));
            if (input.currency === session.currency && draft.budgetTrip?.currency) trip.currency = draft.budgetTrip.currency;
            session.currency = input.currency;
            keepRecord(variantId, { input, prefillVersion: journeyPrefillVersion, mealPlanReviewed: true }, trip);
          },
          confirmReplacement: approveReplacement,
          onAttach({ variantId, expectedRevision, snapshot: estimate }) {
            const latest = recordFor(draft, variantId).snapshot;
            const currentRevision = validSnapshot(latest) ? latest.metadata?.assessedAt ?? null : null;
            if (active !== session || !dialog.open || variantId !== key || estimate.input.area !== variant.area
                || currentRevision !== expectedRevision || !getVariants().some(item => keyFor(item) === variantId)) {
              status.textContent = words.saveError;
              return;
            }
            session.notice = keepRecord(variantId, { snapshot: estimate }) ? words.saved : words.savedHere;
            close();
          },
          onReturn: close,
          onError() { status.textContent = words.saveError; },
        },
      });
      const { input, reused } = initialBudgetInput({
        draft, variantId: key, previous: current.input || snapshot?.input, area: variant.area, destination,
        mealPlanReviewed: current.mealPlanReviewed, prefillVersion: current.prefillVersion,
        hasSnapshot: Boolean(snapshot), engine,
      });
      if (selectedDataset && !current.input?.style && !snapshot?.input?.style) input.style = selectedDataset.stayProfile.style;
      example.innerHTML = journeyBudgetExample(destination.planningStay, destination.flightRanges.CUN.JFK);
      updateExample(input);
      session.currency = input.currency;
      session.adapter.openVariant({ id: key, revision, input, snapshot });
      status.textContent = '';
      prefill.textContent = reused.length > 1 ? words.reusedFlightAndBaggage : words.reusedFlight;
      prefill.hidden = !reused.length;
      if (!input.checkIn || !input.checkOut) editor.querySelector('[data-action="edit-trip"]')?.click();
    } catch {
      if (active === session) status.textContent = words.loadError;
    }
  }

  dialog.querySelector('[data-mj-budget-close]').addEventListener('click', close);
  dialog.addEventListener('close', () => {
    const session = active;
    if (!session) return;
    active = undefined;
    if (confirm.open) confirm.close();
    session.lodgingQuote?.dispose();
    session.adapter?.destroy();
    const card = session.trigger.closest('[data-mj-budget-card]');
    refreshCards();
    const trigger = card?.querySelector('[data-mj-budget-open]');
    trigger?.focus({ preventScroll: true });
    if (session.notice) root.querySelector('[data-mj-plan-status]').textContent = session.notice;
  });

  root.addEventListener('click', event => {
    const trigger = event.target.closest('[data-mj-budget-open]');
    if (trigger) open(trigger);
  });

  return { close, refreshCards };
}
