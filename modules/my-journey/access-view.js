import { getDistrict } from './mexico-districts.js';
import { copy, language } from './locale.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function accessRoute(area, hotel, airport) {
  const district = getDistrict(area);
  if (!district) return '';
  const words = copy.access;
  const pier = area === 'holbox' ? words.chiquila : area.startsWith('isla-mujeres-') ? words.puertoJuarez
    : area.startsWith('cozumel-') ? words.playaPier : '';
  const start = ['CUN', 'TQO'].includes(airport) ? `${words.airport} ${airport}` : words.airport;
  return [start, ...(pier ? [pier, words.ferry] : []), district.name, ...(hotel ? [hotel.name] : [])].join(' → ');
}

export function accessMarkup(area, hotel, airport) {
  const district = getDistrict(area);
  if (!district) return '';
  const words = copy.access;
  const pier = area === 'holbox' ? words.chiquila : area.startsWith('isla-mujeres-') ? words.puertoJuarez
    : area.startsWith('cozumel-') ? words.playaPier : '';
  const guide = area === 'holbox' ? `/${language}/content/holbox-island-guide` : district.guide;
  return `<div class="mj-access-note"><h5>${escape(words.title)}</h5>
    <p class="mj-access-route">${escape(accessRoute(area, hotel, airport))}</p>
    ${area === 'holbox' && airport !== 'TQO' ? `<p>${escape(words.holboxTime)}</p>` : ''}
    <p>${escape(pier ? words.island : words.mainland)}</p>
    <a class="mj-guide" href="${escape(guide)}">${escape(words.guide)}</a></div>`;
}

export function sharedMapMarkup(id) {
  return `<aside class="mj-map" data-map-state="loading" aria-labelledby="${id}-map-title">
    <div class="mj-map-header"><h4 id="${id}-map-title">${copy.mapTitle}</h4>
      <div class="mj-map-controls"><button type="button" class="mj-map-overview" data-mj-map-overview hidden>${copy.mapAll}</button>
      <button type="button" class="mj-map-overview" data-mj-map-world aria-pressed="false" hidden>${copy.worldMap}</button></div></div>
    <div class="mj-map-frame"><div class="mj-map-viewport" data-mj-map-viewport></div>
      <div class="mj-map-feedback"><p class="mj-map-loading" role="status">${copy.mapLoading}</p>
      <div class="mj-map-fallback"><p>${copy.mapUnavailable}</p><a data-mj-map-link target="_blank" rel="noopener noreferrer">${copy.mapLink}</a></div></div></div>
    <p class="mj-map-caption" data-mj-shared-map-caption></p><div data-mj-access></div></aside>`;
}
