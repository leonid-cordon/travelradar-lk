import { getDistrict, mexicoDistricts } from './mexico-districts.js';
import { language } from './locale.js';

const labelsEn = {
  beach: 'Beach right by the hotel', quiet: 'Quiet evenings', walk: 'Restaurants within walking distance',
  budget: 'Keeping costs down', arrival: 'Easy ride from Cancún Airport', resort: 'A resort with a pool',
  explore: 'Easy day trips', nightlife: 'Bars and nightlife', ferry: 'Easy access to the islands',
  food: 'Local restaurants and markets',
};

// The score columns follow the order of preferences. 3 is a strong fit,
// 2 needs checking for the specific trip, and 1 is a compromise for the area.
export const preferences = [
  ['beach', 'Пляж прямо у отеля'],
  ['quiet', 'Тишина по вечерам'],
  ['walk', 'Рестораны и прогулки пешком'],
  ['budget', 'Умеренный бюджет'],
  ['arrival', 'Удобный путь из аэропорта Канкуна'],
  ['resort', 'Курортный отель с бассейном'],
  ['explore', 'Удобно ездить на экскурсии'],
  ['nightlife', 'Бары и вечерняя жизнь'],
  ['ferry', 'Удобно добраться до островов'],
  ['food', 'Местные кафе и рынки'],
].map(([id, label]) => [id, language === 'en' ? labelsEn[id] : label]);

export const preferenceWeights = [12, 9, 7, 5, 4, 3, 2, 2, 1, 1];
export const minimumPreferences = 3;

export function validPreferences(input) {
  if (!Array.isArray(input)) return [];
  return [...new Set(input)].filter(id => preferences.some(([key]) => key === id));
}

function matchDistrict(district, ranked) {
  const matches = ranked.map(id => district.scores[preferences.findIndex(([key]) => key === id)]);
  return {
    ...district,
    score: matches.reduce((total, fit, rank) => total + fit * preferenceWeights[rank], 0),
    matches,
    strong: ranked.filter((_, rank) => matches[rank] === 3),
    conditional: ranked.filter((_, rank) => matches[rank] === 2),
    weak: ranked.filter((_, rank) => matches[rank] === 1),
  };
}

export function describeDistrict(id, input) {
  const district = getDistrict(id);
  return district && matchDistrict(district, validPreferences(input));
}

export function recommendDistricts(input) {
  const ranked = validPreferences(input);
  if (ranked.length < minimumPreferences) return [];

  return mexicoDistricts.map(district => matchDistrict(district, ranked)).sort((left, right) => {
    if (left.score !== right.score) return right.score - left.score;
    const firstMismatch = left.matches.findIndex((fit, rank) => fit !== right.matches[rank]);
    return firstMismatch < 0 ? 0 : right.matches[firstMismatch] - left.matches[firstMismatch];
  }).slice(0, 2);
}
