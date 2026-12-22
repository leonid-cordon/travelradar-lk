import { getHotel } from './mexico-hotels.js';
import { validPreferences } from './mexico-recommendations.js';
import { getDistrict } from './mexico-districts.js';

export const variantLimit = 3;

export function sameVariant(left, right) {
  return left.area === right.area && left.hotel === right.hotel;
}

export function tripVariant(area, hotel, preferences) {
  if (!getDistrict(area)) return null;
  const variant = { area, hotel: getHotel(area, hotel)?.id || '' };
  const priorities = validPreferences(preferences);
  if (priorities.length) variant.priorities = priorities;
  return variant;
}

export function restoreVariants(draft) {
  const saved = Array.isArray(draft.variants) ? draft.variants : [draft];
  const variants = [];
  for (const entry of saved) {
    const variant = tripVariant(entry?.area, entry?.hotel, entry?.priorities);
    if (variant && !variants.some(saved => sameVariant(saved, variant))) variants.push(variant);
    if (variants.length === variantLimit) break;
  }
  return variants;
}
