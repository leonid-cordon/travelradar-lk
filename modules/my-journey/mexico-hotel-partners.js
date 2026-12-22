import { copy, language } from './locale.js';
import { hotelPartnersEn } from './mexico-hotel-partners-en.js';

// Travelpayouts registry checked 22 December 2026. Official hotel URLs live in mexico-hotels.js.
const hotelPartners = {
  'hyatt-ziva-cancun': ['Expedia', 'https://expedia.tp.st/YTBYICIt'],
  'krystal-cancun': ['Expedia', 'https://expedia.tp.st/5rHbnPeq'],
  'emporio-cancun': ['Expedia', 'https://expedia.tp.st/amitXam6'],
  'ambiance-suites-cancun': ['Expedia', 'https://expedia.tp.st/b4eyYhrf'],
  'ibis-cancun-centro': ['Expedia', 'https://expedia.tp.st/DD4BFVf4'],
  'the-fives-downtown': ['Expedia', 'https://expedia.tp.st/pnNBl6Xl'],
  'aloft-playa': ['Expedia', 'https://expedia.tp.st/FX6bfUY7'],
  'una-vida-tulum': ['Expedia', 'https://expedia.tp.st/RH4t6lpb'],
  'mimosa-tulum': ['Expedia', 'https://expedia.tp.st/lngVsHGj'],
  'la-zebra-tulum': ['Expedia', 'https://expedia.tp.st/cQtiOr5O'],
  'la-valise-tulum': ['Expedia', 'https://expedia.tp.st/id9F69za'],
  'kimpton-aluna-tulum': ['Expedia', 'https://expedia.tp.st/bAKDkjmf'],
  'copal-tulum': ['Expedia', 'https://expedia.tp.st/vkzefdrE'],
  'dreams-playa-mujeres': ['Expedia', 'https://expedia.tp.st/T1EvmWVw'],
  'excellence-playa-mujeres': ['Expedia', 'https://expedia.tp.st/o3uooGId'],
  'majestic-elegance-costa-mujeres': ['Expedia', 'https://expedia.tp.st/9iqgfQ6P'],
  'catalonia-grand-costa-mujeres': ['Expedia', 'https://expedia.tp.st/IhKmbcQK'],
  'iberostar-waves-tucan': ['Expedia', 'https://expedia.tp.st/SXnXYGjz'],
  'viva-maya-playacar': ['Expedia', 'https://expedia.tp.st/KmWvsWk9'],
  'hotel-plaza-playa': ['Expedia', 'https://expedia.tp.st/FPndZLiD'],
  'hotel-12-bees-playa': ['Expedia', 'https://expedia.tp.st/nkTXv4kL'],
  'hacienda-morelos': ['Expedia', 'https://expedia.tp.st/7lWHHrAH'],
  'amar-inn-puerto-morelos': ['Booking.com', 'https://booking.tp.st/vfal8IFq'],
  'fairmont-mayakoba': ['Expedia', 'https://expedia.tp.st/uZYIPdGj'],
  'banyan-tree-mayakoba': ['Expedia', 'https://expedia.tp.st/iNi7xNZk'],
  'hotel-akumal-caribe': ['Booking.com', 'https://booking.tp.st/4cde0v37'],
  'secrets-akumal': ['Expedia', 'https://expedia.tp.st/cQpe252r'],
  'na-balam': ['Expedia', 'https://expedia.tp.st/IMlQjvnI'],
  'ixchel-beach-hotel': ['Expedia', 'https://expedia.tp.st/Qt4sSRho'],
  'posada-del-mar-isla-mujeres': ['Expedia', 'https://expedia.tp.st/APXquFlq'],
  'rocamar-isla-mujeres': ['Expedia', 'https://expedia.tp.st/gpjpvK5i'],
  'casa-las-tortugas-holbox': ['Expedia', 'https://expedia.tp.st/iGiIFasv'],
  'villas-flamingos-holbox': ['Expedia', 'https://expedia.tp.st/XgABwA1r'],
  'casa-mexicana-cozumel': ['Expedia', 'https://expedia.tp.st/81syNs0T'],
  'hotel-caribe-cozumel': ['Expedia', 'https://expedia.tp.st/advip43Q'],
  'zel-cozumel': ['Expedia', 'https://expedia.tp.st/By3TA4mw'],
  'westin-cozumel': ['Expedia', 'https://expedia.tp.st/7VqDREY6'],
  'iberostar-waves-cozumel': ['Expedia', 'https://expedia.tp.st/2dULWg7I'],
  'allegro-cozumel': ['Expedia', 'https://expedia.tp.st/CRpfFaXF'],
};

export function hotelPartnerMarkup(hotelId) {
  const links = language === 'en' ? hotelPartnersEn : hotelPartners;
  const partner = Object.hasOwn(links, hotelId) ? links[hotelId] : null;
  const link = partner ? ` href="${partner[1]}"` : ' hidden';
  const label = partner ? copy.partnerRates(partner[0]) : '';
  return `<a class="mj-button" data-mj-hotel-booking${link} target="_blank" rel="sponsored nofollow noopener">${label}</a>`;
}
