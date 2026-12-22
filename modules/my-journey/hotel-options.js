import { recommendHotels } from './mexico-hotels.js';
import { preferences } from './mexico-recommendations.js';
import { copy } from './locale.js';
import { hotelMediaMarkup } from './hotel-media.js';

const preferenceLabels = Object.fromEntries(preferences);

export function savedHotelEditorMarkup(variant, order, groupName, index, children) {
  const { area, hotel: selectedId } = variant;
  const shortlist = recommendHotels(area, order, selectedId, children);
  if (!shortlist) return '';

  const { guide, hotels, otherHotels } = shortlist;
  const activeCount = [...hotels, ...otherHotels].filter(hotel => hotel.recommend !== false).length;
  return `
    <details class="mj-hotel-options" data-hotel-editor="${index}">
      <summary>
        <span class="mj-hotel-summary-title" data-hotel-summary>${selectedId ? copy.editHotel : copy.hotelOptions}</span>
        <span class="mj-hotel-summary-count">${copy.hotelOptionCount(activeCount)}</span>
      </summary>
      <fieldset class="mj-hotel-choices" aria-label="${copy.hotelOptions}">
        ${hotelChoice(groupName, '', copy.hotelLater, selectedId, 'mj-hotel-later')}
        ${hotelListMarkup(hotels, groupName, selectedId)}
        ${otherHotels.length ? `<details class="mj-more-hotels">
          <summary>${copy.moreHotels}</summary>
          ${hotelListMarkup(otherHotels, groupName, selectedId)}
        </details>` : ''}
      </fieldset>
      <p class="mj-variant-feedback mj-hotel-status" data-hotel-edit-status role="status"></p>
      <p class="mj-hotel-hint">${copy.hotelEditorialNote}</p>
      <a class="mj-guide" href="${guide}">${copy.hotelGuide}</a>
    </details>`;
}

function hotelListMarkup(hotels, groupName, selectedId) {
  return `<ul class="mj-hotel-list" role="list">
    ${hotels.map(hotel => `
      <li class="mj-hotel-option">
        ${hotelChoice(groupName, hotel.id, hotel.name, selectedId, '', hotel.recommend === false)}
        ${hotel.minimumAge ? `<p class="mj-hotel-age">${copy.ageMinimum(hotel.minimumAge)}</p>` : ''}
        <p>${hotel.reason}</p>
        ${hotel.fit.length ? `<p><strong>${copy.fit}</strong> ${hotel.fit.map(key => preferenceLabels[key]).join(' · ')}</p>` : ''}
        <p><strong>${copy.hotelCheck}</strong> ${hotel.check}</p>
        ${hotelMediaMarkup(hotel)}
      </li>`).join('')}
  </ul>`;
}

function hotelChoice(groupName, id, label, selectedId, className = '', disabled = false) {
  return `
    <label class="mj-hotel-radio ${className}">
      <span class="mj-hotel-name">${label}</span>
      <input type="radio" name="${groupName}" value="${id}" data-hotel-choice${id === selectedId ? ' checked' : ''}${disabled ? ' disabled' : ''}>
      <span class="mj-hotel-mark" aria-hidden="true">✓</span>
    </label>`;
}

export function districtActionMarkup(area) {
  return `
    <div class="mj-variant-choice" data-district-area="${area}">
      <div class="mj-result-actions">
        <button type="button" class="mj-button mj-button--primary" data-save-district>${copy.saveDistrict}</button>
      </div>
      <p class="mj-variant-feedback" data-variant-feedback role="status"></p>
      <div class="mj-result-actions" data-mj-after-save hidden>
        <button type="button" class="mj-button mj-button--primary" data-mj-saved-hotel>${copy.hotelOptions}</button>
        <button type="button" class="mj-button" data-mj-keep-browsing>${copy.keepComparing}</button>
      </div>
    </div>`;
}
