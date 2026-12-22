import { snapshotSummary } from './budget.js';
import { getDistrict } from './mexico-districts.js';
import { getHotel } from './mexico-hotels.js';
import { hotelPartnerMarkup } from './mexico-hotel-partners.js';
import { describeDistrict, preferences } from './mexico-recommendations.js';
import { copy, intlLocale } from './locale.js';
import { districtThumbnail, savedVariantCheck } from './saved-plan-view.js';
import { hotelMediaMarkup, hotelPhotoCredit } from './hotel-media.js';
import { journeyPlanEndpoint, shareCodePattern, sharedPlanData } from './share-data.js';
import { journeyDraftKeys } from './draft-store.js';
import { saveReceivedPlan } from './plan-copy.js';
import { createTripMap } from './mexico-map.js';
import { accessMarkup, sharedMapMarkup } from './access-view.js';

const dateFormat = new Intl.DateTimeFormat(intlLocale, { dateStyle: 'long', timeZone: 'UTC' });
const words = copy.shared;
const labels = Object.fromEntries(preferences);

function variantMarkup(variant, trip, index) {
  const district = getDistrict(variant.area);
  const hotel = getHotel(variant.area, variant.hotel);
  const matched = describeDistrict(variant.area, variant.priorities).strong.slice(0, 2).map(key => labels[key]);
  const estimate = variant.estimate;
  return `
    <article class="mj-result mj-plan-variant mj-shared-variant" data-mj-shared-variant>
      <header class="mj-district-heading">
        <button type="button" class="mj-shared-thumb" data-mj-shared-photo="district" data-index="${index}" aria-label="${copy.openPlacePhoto}">${districtThumbnail(district.photo)}</button>
        <div class="mj-district-name"><h4>${district.name}</h4><p>${hotel ? `${copy.hotelLabel} · ${hotel.name}` : copy.hotelPending}</p></div>
      </header>
      ${hotel?.photo ? `<figure class="mj-hotel-photo"><button type="button" class="mj-shared-photo-trigger" data-mj-shared-photo="hotel" data-index="${index}" aria-label="${copy.openPlacePhoto}"><img src="${hotel.photo}" alt="" loading="lazy" decoding="async"></button><figcaption class="mj-photo-credit">${hotelPhotoCredit(hotel)}</figcaption></figure>` : hotelMediaMarkup(hotel)}
      <p>${district.reason}</p>
      ${matched.length ? `<p><strong>${copy.planWhy}</strong> ${matched.join(' · ')}</p>` : ''}
      <p class="mj-result-note">${savedVariantCheck(variant, hotel)}</p>
      <div class="mj-result-actions">
        ${hotelPartnerMarkup(hotel?.id)}
        <button type="button" class="mj-button" data-mj-shared-show="${index}">${copy.showArea}</button>
        <a class="mj-guide" href="${district.guide}">${copy.areaGuide}</a>
      </div>
      <div class="mj-budget-card">
        ${estimate ? `<div class="mj-budget-snapshot" data-mj-shared-estimate>
          <h5>${copy.budget.title}</h5>${snapshotSummary(estimate, trip)}
          <p>${words.estimateDate(dateFormat.format(new Date(estimate.metadata.assessedAt)))}</p>
        </div>` : `<p data-mj-shared-no-estimate>${words.noEstimate}</p>`}
      </div>
    </article>`;
}

export async function mountSharedPlan(root, code, { copyRequested = false } = {}) {
  root.classList.add('mj-shared-open');
  const hubLink = document.querySelector(`.country-nav-item[href="#${root.id}"]`);
  if (hubLink) hubLink.textContent = words.title;
  root.innerHTML = `
    <section class="mj-panel" aria-labelledby="${root.id}-shared-title">
      <header class="mj-stage-bar">
        <div class="mj-stage-heading">
          <h3 id="${root.id}-shared-title">${copy.start}</h3>
          <p class="mj-stage-context">${words.title}</p>
        </div>
        <div class="mj-result-actions"><button type="button" class="mj-button mj-button--primary" data-mj-copy-shared disabled>${words.copy}</button>
          <a class="mj-button" href="#my-journey">${words.openOwn}</a></div>
      </header>
      <div class="mj-workspace">
        <p class="mj-shared-status" role="status">${words.loading}</p>
        <div class="mj-shared-copy" data-mj-copy-panel hidden>
          <p>${words.copyHint}</p><p data-mj-copy-status role="status"></p>
          <a class="mj-button" data-mj-copy-new-tab target="_blank" rel="noopener" hidden>${words.copyNewTab}</a>
        </div>
        <div data-mj-shared-content hidden></div>
      </div>
    </section>`;
  root.insertAdjacentHTML('beforeend', `<dialog class="mj-shared-photo-dialog" data-mj-shared-photo-dialog aria-labelledby="${root.id}-photo-title">
    <header><h4 id="${root.id}-photo-title"></h4><button type="button" class="mj-button" data-mj-shared-photo-close>${copy.closePhoto}</button></header>
    <img alt="" decoding="async"><div class="mj-photo-credit" data-mj-shared-photo-credit></div></dialog>`);
  const status = root.querySelector('.mj-shared-status');
  const content = root.querySelector('[data-mj-shared-content]');
  let untouched = true;
  for (const type of ['pointerdown', 'wheel', 'touchstart', 'keydown']) {
    window.addEventListener(type, () => { untouched = false; }, { once: true, passive: true });
  }
  const alignInitialPlan = () => requestAnimationFrame(() => {
    if (untouched) root.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  alignInitialPlan();
  Promise.resolve(document.fonts?.ready).then(alignInitialPlan);

  if (!shareCodePattern.test(code)) {
    status.textContent = words.invalid;
    return;
  }
  try {
    const response = await fetch(journeyPlanEndpoint(code), { cache: 'no-store' });
    if (response.status === 404) {
      status.textContent = words.expired;
      return;
    }
    if (!response.ok) throw new Error('unavailable');
    const { plan } = await response.json();
    const shared = sharedPlanData(plan);
    if (!shared) throw new Error('invalid plan');
    const { trip, variants } = shared;
    const copyButton = root.querySelector('[data-mj-copy-shared]');
    const copyPanel = root.querySelector('[data-mj-copy-panel]');
    const copyStatus = root.querySelector('[data-mj-copy-status]');
    const newTab = root.querySelector('[data-mj-copy-new-tab]');
    newTab.href = `#my-journey-copy=${code}`;
    const copyPlan = () => {
      copyPanel.hidden = false;
      copyStatus.textContent = words.copying;
      let result;
      try { result = saveReceivedPlan(sessionStorage, journeyDraftKeys(location.pathname, root.id), shared, code); }
      catch { result = 'unavailable'; }
      if (result === 'saved') {
        location.hash = '#my-journey';
        return;
      }
      copyStatus.textContent = result === 'conflict' ? words.copyConflict : words.copyUnavailable;
      newTab.hidden = result !== 'conflict';
    };
    copyButton.disabled = false;
    copyButton.addEventListener('click', copyPlan);
    const familyExample = variants.some(variant => variant.estimate?.metadata?.referenceChildAge === 7);
    const route = trip?.departureAirport && trip?.arrivalAirport ? ` · ${trip.departureAirport} → ${trip.arrivalAirport}` : '';
    const tripMarkup = trip ? `<p class="mj-shared-trip"><strong>${dateFormat.formatRange(new Date(trip.checkIn), new Date(trip.checkOut))}</strong> · ${copy.budget.group(trip.guests, trip.children, trip.rooms)}${familyExample ? ` · ${copy.budget.familyExample}` : ''}${route}</p>` : '';
    content.innerHTML = `${tripMarkup}<div class="mj-shared-variants">${variants.map((variant, index) => variantMarkup(variant, trip, index)).join('')}</div>
      <details class="mj-shared-map"><summary>${words.map}</summary><div class="mj-shared-map-actions" role="group" aria-label="${copy.mapTitle}">
        ${variants.map((variant, index) => `<button type="button" class="mj-button" data-mj-shared-map="${index}" data-kind="district" aria-pressed="false">${getDistrict(variant.area).name}</button>${variant.hotel ? `<button type="button" class="mj-button" data-mj-shared-map="${index}" data-kind="hotel" aria-pressed="false">${copy.hotelLabel} · ${getHotel(variant.area, variant.hotel).name}</button>` : ''}`).join('')}
      </div>${sharedMapMarkup(root.id)}</details>`;
    const mapDetails = content.querySelector('.mj-shared-map');
    const mapPanel = mapDetails.querySelector('.mj-map');
    const map = createTripMap(mapPanel);
    const selectMap = (index, kind) => {
      const variant = variants[index];
      if (!variant) return;
      const hotel = kind === 'hotel' ? getHotel(variant.area, variant.hotel) : null;
      map.select(variant.area, variants.filter((_, position) => position !== index).map(item => item.area), hotel);
      mapPanel.querySelector('[data-mj-shared-map-caption]').textContent = hotel ? copy.hotelMapLabel(hotel.name) : getDistrict(variant.area).name;
      mapPanel.querySelector('[data-mj-access]').innerHTML = accessMarkup(variant.area, hotel, trip?.arrivalAirport);
      content.querySelectorAll('[data-mj-shared-map]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.mjSharedMap) === index && button.dataset.kind === kind)));
      if (mapDetails.open) map.open();
    };
    selectMap(0, variants[0].hotel ? 'hotel' : 'district');
    mapDetails.addEventListener('toggle', () => { if (mapDetails.open) map.open(); });
    const photoDialog = root.querySelector('[data-mj-shared-photo-dialog]');
    root.querySelector('[data-mj-shared-photo-close]').addEventListener('click', () => photoDialog.close());
    content.addEventListener('click', event => {
      const mapButton = event.target.closest('[data-mj-shared-map], [data-mj-shared-show]');
      if (mapButton) {
        const index = Number(mapButton.dataset.mjSharedMap ?? mapButton.dataset.mjSharedShow);
        mapDetails.open = true;
        selectMap(index, mapButton.dataset.kind || (variants[index]?.hotel ? 'hotel' : 'district'));
        if (mapButton.hasAttribute('data-mj-shared-show')) mapDetails.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      const photoButton = event.target.closest('[data-mj-shared-photo]');
      if (!photoButton) return;
      const variant = variants[Number(photoButton.dataset.index)];
      if (!variant) return;
      const place = photoButton.dataset.mjSharedPhoto === 'hotel' ? getHotel(variant.area, variant.hotel) : getDistrict(variant.area);
      if (!place?.photo) return;
      photoDialog.querySelector('h4').textContent = place.name;
      const image = photoDialog.querySelector('img');
      image.src = place.photo;
      image.alt = place.name;
      photoDialog.querySelector('[data-mj-shared-photo-credit]').innerHTML = photoButton.dataset.mjSharedPhoto === 'hotel' ? hotelPhotoCredit(place) : '';
      photoDialog.showModal();
    });
    content.hidden = false;
    status.hidden = true;
    alignInitialPlan();
    if (copyRequested) copyPlan();
  } catch {
    status.textContent = words.unavailable;
  }
}
