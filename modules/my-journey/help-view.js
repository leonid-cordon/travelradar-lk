import { recommendHotels } from './mexico-hotels.js';
import { preferences, recommendDistricts } from './mexico-recommendations.js';
import { copy } from './locale.js';
import { districtThumbnail } from './saved-plan-view.js';

const labels = Object.fromEntries(preferences);
const exampleOrder = ['beach', 'walk', 'food', 'resort', 'arrival'];

function comparisonMarkup(primary, alternative, order) {
  if (!alternative) return '';

  let gain = 0;
  let cost = 0;
  let better;
  let weaker;
  for (const [rank, key] of order.entries()) {
    const difference = alternative.matches[rank] - primary.matches[rank];
    if (difference > gain) {
      gain = difference;
      better = key;
    }
    if (difference < cost) {
      cost = difference;
      weaker = key;
    }
  }

  return `
    <div class="mj-help-alternative">
      <h6><span>${copy.alternative}</span> ${alternative.name}</h6>
      ${better ? `<p><strong>${copy.helpGain}</strong> ${labels[better]}</p>` : ''}
      ${weaker ? `<p><strong>${copy.helpCost}</strong> ${labels[weaker]}</p>` : ''}
      ${!better && !weaker ? `<p>${alternative.reason}</p>` : ''}
    </div>`;
}

export function helpContentMarkup(mode, results, resultOrder) {
  const [title, ...steps] = copy.helpByStage[mode];
  const live = mode === 'results' && results.length > 0;
  const order = live ? resultOrder : exampleOrder;
  const [primary, alternative] = live ? results : recommendDistricts(order);
  const hotel = recommendHotels(primary.id, order)?.hotels[0];
  const strongest = primary.strong.slice(0, 2).map(key => labels[key]).join(' · ');
  const otherPriorities = order.slice(3).map(key => labels[key]).join(' · ');
  const check = primary.conditional[0];
  const compromise = primary.weak[0];

  return {
    title,
    body: `
      <div class="mj-help-example">
        <h5>${live ? copy.helpYourResults : copy.helpExample}</h5>
        <div class="mj-help-priorities">
          <p><strong>${copy.helpPriorities}</strong> ${order.slice(0, 3).map((key, rank) => `${rank + 1}. ${labels[key]}`).join(' · ')}</p>
          ${otherPriorities ? `<p><strong>${copy.helpOtherPriorities}</strong> ${otherPriorities}</p>` : ''}
        </div>
        <div class="mj-help-place">
          ${districtThumbnail(primary.photo)}
          <h6>${primary.name}</h6>
        </div>
        <p>${primary.reason}</p>
        <dl class="mj-help-details">
          ${strongest ? `<div><dt>${copy.helpFit}</dt><dd>${strongest}</dd></div>` : ''}
          ${check ? `<div><dt>${copy.helpCheck}</dt><dd>${labels[check]}</dd></div>` : ''}
          <div class="mj-help-tradeoff">
            <dt>${copy.helpTradeoff}</dt>
            <dd>${compromise ? `<strong>${labels[compromise]}.</strong> ` : ''}${primary.compromise}</dd>
          </div>
        </dl>
        ${comparisonMarkup(primary, alternative, order)}
      </div>
      <div class="mj-help-actions">
        <h5>${copy.helpNext}</h5>
        <ol>${steps.map(([heading, description]) => `<li><strong>${heading}</strong><p>${description}</p></li>`).join('')}</ol>
        ${hotel ? `<p class="mj-help-hotel"><strong>${copy.helpHotel}</strong> ${copy.helpHotelExample(primary.name, hotel.name)} ${hotel.check}</p>` : ''}
      </div>`,
  };
}
