import { snapshotSummary } from './budget.js';
import { getDistrict } from './mexico-districts.js';
import { getHotel } from './mexico-hotels.js';
import { hotelPartnerMarkup } from './mexico-hotel-partners.js';
import { describeDistrict, preferences } from './mexico-recommendations.js';
import { copy, intlLocale } from './locale.js';
import { districtThumbnail, savedVariantCheck } from './saved-plan-view.js';
import { hotelMediaMarkup } from './hotel-media.js';
import { journeyPlanEndpoint, shareCodePattern, sharedPlanData } from './share-data.js';

const dateFormat = new Intl.DateTimeFormat(intlLocale, { dateStyle: 'long', timeZone: 'UTC' });
const words = copy.shared;
const labels = Object.fromEntries(preferences);

function variantMarkup(variant, trip) {
  const district = getDistrict(variant.area);
  const hotel = getHotel(variant.area, variant.hotel);
  const matched = describeDistrict(variant.area, variant.priorities).strong.slice(0, 2).map(key => labels[key]);
  const estimate = variant.estimate;
  return `
    <article class="mj-result mj-plan-variant mj-shared-variant" data-mj-shared-variant>
      <header class="mj-district-heading">
        ${districtThumbnail(district.photo)}
        <div class="mj-district-name"><h4>${district.name}</h4><p>${hotel ? `${copy.hotelLabel} · ${hotel.name}` : copy.hotelPending}</p></div>
      </header>
      ${hotelMediaMarkup(hotel)}
      <p>${district.reason}</p>
      ${matched.length ? `<p><strong>${copy.planWhy}</strong> ${matched.join(' · ')}</p>` : ''}
      <p class="mj-result-note">${savedVariantCheck(variant, hotel)}</p>
      <div class="mj-result-actions">
        ${hotelPartnerMarkup(hotel?.id)}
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

export async function mountSharedPlan(root, code) {
  root.classList.add('mj-shared-open');
  root.innerHTML = `
    <section class="mj-panel" aria-labelledby="${root.id}-shared-title">
      <header class="mj-stage-bar">
        <div class="mj-stage-heading">
          <h3 id="${root.id}-shared-title">${copy.start}</h3>
          <p class="mj-stage-context">${words.title}</p>
        </div>
        <a class="mj-button" href="#my-journey">${words.openOwn}</a>
      </header>
      <div class="mj-workspace">
        <p class="mj-shared-status" role="status">${words.loading}</p>
        <div data-mj-shared-content hidden></div>
      </div>
    </section>`;
  const status = root.querySelector('.mj-shared-status');
  const content = root.querySelector('[data-mj-shared-content]');
  requestAnimationFrame(() => root.scrollIntoView({ block: 'start', behavior: 'instant' }));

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
    const familyExample = variants.some(variant => variant.estimate?.metadata?.referenceChildAge === 7);
    const tripMarkup = trip ? `<p class="mj-shared-trip"><strong>${dateFormat.formatRange(new Date(trip.checkIn), new Date(trip.checkOut))}</strong> · ${copy.budget.group(trip.guests, trip.children, trip.rooms)}${familyExample ? ` · ${copy.budget.familyExample}` : ''}</p>` : '';
    content.innerHTML = `${tripMarkup}<div class="mj-shared-variants">${variants.map(variant => variantMarkup(variant, trip)).join('')}</div>`;
    content.hidden = false;
    status.hidden = true;
  } catch {
    status.textContent = words.unavailable;
  }
}
