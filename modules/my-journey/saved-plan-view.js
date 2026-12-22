import { savedHotelEditorMarkup } from './hotel-options.js';
import { getHotel } from './mexico-hotels.js';
import { hotelPartnerMarkup } from './mexico-hotel-partners.js';
import { getDistrict } from './mexico-districts.js';
import { describeDistrict, preferences } from './mexico-recommendations.js';
import { copy } from './locale.js';
import { budgetCardMarkup } from './budget.js';

const preferenceLabels = Object.fromEntries(preferences);
const districtIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></svg>';
const hotelIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18V7m18 11v-5a3 3 0 0 0-3-3h-6v6M3 16h18M7 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg>';

export function districtThumbnail(photo) {
  return `<img class="mj-district-thumb" src="${photo}" alt="" loading="lazy" decoding="async">`;
}

export function entryPreviewMarkup(variants) {
  const places = variants.length
    ? variants.map(({ area, hotel }) => [area, getHotel(area, hotel)?.name || copy.hotelPending])
    : [['cancun-hotel', copy.previewBeach], ['playa', copy.previewWalk]];

  return places.map(([area, caption]) => {
    const { name, photo } = getDistrict(area);
    return `
      <span class="mj-entry-place">
        <span class="mj-entry-place-thumb">${districtThumbnail(photo)}</span>
        <span class="mj-entry-place-copy">
          <span>${name}</span>
          <strong>${caption}</strong>
        </span>
      </span>`;
  }).join('');
}

export function hotelDisplayMarkup(hotel, previewId) {
  if (!hotel) {
    return `<button type="button" class="mj-plan-place mj-plan-place--empty" data-mj-preview="hotel" data-mj-hotel-pending aria-expanded="false" aria-controls="${previewId}">
      <span class="mj-hotel-empty-photo" aria-hidden="true"></span>
      <span>${copy.hotelPending}</span>
    </button>`;
  }
  return placeButton('hotel', copy.hotelLabel, hotel.name, hotelIcon, hotel.photo, previewId);
}

export function hotelPreviewMarkup(hotel) {
  if (hotel?.photo) {
    return `<img src="${hotel.photo}" alt="" loading="lazy" decoding="async">`;
  }
  return `${hotelIcon}<span>${hotel ? copy.hotelPhotoPending : copy.hotelPending}</span>`;
}

function placeButton(kind, label, name, icon, photo, previewId) {
  const preview = photo
    ? ` data-mj-photo="${photo}"`
    : ` aria-description="${copy.hotelPhotoPending}"`;
  return `
    <button type="button" class="mj-plan-place mj-plan-place--${kind}" data-mj-preview="${kind}" aria-expanded="false" aria-controls="${previewId}"${preview}>
      ${icon}
      <span class="mj-place-label">${label}</span>
      <strong>${name}</strong>
    </button>`;
}

export function savedVariantCheck(variant, hotel = getHotel(variant.area, variant.hotel)) {
  if (hotel?.minimumAge) return `${copy.ageMinimum(hotel.minimumAge)}. ${hotel.check}`;
  return hotel?.check || describeDistrict(variant.area, variant.priorities).compromise;
}

export function savedPlanMarkup(variants, groupPrefix, currentPriorities, draft) {
  if (!variants.length) return `<p class="mj-variant-summary">${copy.emptyPlan}</p>`;

  return variants.map((variant, index) => {
    const district = describeDistrict(variant.area, variant.priorities);
    const hotel = getHotel(variant.area, variant.hotel);
    const cardId = `${groupPrefix}-${index}`;
    const previewId = `${cardId}-photo`;
    const reasons = district.strong.slice(0, 2).map(key => preferenceLabels[key]);
    return `
      <article class="mj-result mj-plan-variant" data-result="${variant.area}">
        <header class="mj-plan-heading" data-mj-preview-kind="district">
          <button type="button" class="mj-plan-media" data-mj-thumbnail aria-label="${copy.openPlacePhoto}" aria-expanded="false" aria-controls="${previewId}">
            ${districtThumbnail(district.photo)}
            <span class="mj-plan-media-hotel" data-mj-hotel-media aria-hidden="true">${hotelPreviewMarkup(hotel)}</span>
            <svg class="mj-plan-media-expand" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3H3v3m7-3h3v3M3 10v3h3m7-3v3h-3"/></svg>
          </button>
          <div class="mj-plan-places">
            <h4>${placeButton('district', copy.area, district.name, districtIcon, district.photo, previewId)}</h4>
            <div data-mj-hotel-display>${hotelDisplayMarkup(hotel, previewId)}</div>
          </div>
          <div class="mj-place-photo" id="${previewId}" hidden>
            <img alt="" decoding="async" hidden>
            <div class="mj-place-photo-empty" data-mj-photo-empty hidden>
              ${hotelIcon}
              <span data-mj-photo-caption>${copy.hotelPhotoPending}</span>
              <button type="button" class="mj-button mj-button--primary" data-mj-photo-choose-hotel hidden>${copy.hotelOptions}</button>
            </div>
            <div class="mj-photo-credit" data-mj-photo-credit></div>
            <button type="button" data-mj-photo-close aria-label="${copy.closePhoto}">×</button>
          </div>
        </header>
        ${budgetCardMarkup(variant, index, draft)}
        <dl class="mj-plan-facts">
          <div>
            <dt>${reasons.length ? copy.planWhy : copy.planAbout}</dt>
            <dd>${reasons.length ? reasons.join(' · ') : district.reason}</dd>
          </div>
          <div class="mj-plan-check">
            <dt>${copy.planCheck}</dt>
            <dd data-mj-plan-check>${savedVariantCheck(variant, hotel)}</dd>
          </div>
        </dl>
        <div class="mj-result-actions">
          ${hotelPartnerMarkup(hotel?.id)}
          <button type="button" class="mj-button" data-show-area="${variant.area}" aria-pressed="false">${copy.showArea}</button>
          <button type="button" class="mj-button" data-show-hotel="${index}" aria-pressed="false"${hotel?.point ? '' : ' hidden'}>${copy.showHotelMap}</button>
          <button type="button" class="mj-plan-remove" data-remove-variant="${index}">${copy.removeVariant}</button>
        </div>
        ${savedHotelEditorMarkup(variant, variant.priorities || currentPriorities, cardId, index, draft.budgetTrip?.children)}
      </article>`;
  }).join('');
}
