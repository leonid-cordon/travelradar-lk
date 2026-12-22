import { copy } from './locale.js';

export function hotelPhotoCredit(hotel) {
  const credit = hotel?.photoCredit;
  if (!credit) return '';
  return `<a href="${credit.source}" target="_blank" rel="noopener noreferrer">${credit.author}</a> · ${credit.year} ·
    <a href="${credit.licenseUrl}" target="_blank" rel="noopener noreferrer">${credit.license}</a>`;
}

export function hotelSiteLink(hotel) {
  const url = hotel?.galleryUrl || hotel?.officialBookingUrl;
  if (!url) return '';
  const title = hotel.galleryUrl ? copy.gallery : copy.officialSite;
  return `<a class="mj-guide" href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>`;
}

export function hotelMediaMarkup(hotel) {
  if (!hotel?.photo) return hotelSiteLink(hotel);
  return `<figure class="mj-hotel-photo">
    <img src="${hotel.photo}" alt="" loading="lazy" decoding="async">
    <figcaption class="mj-photo-credit">${hotelPhotoCredit(hotel)}</figcaption>
  </figure>`;
}
