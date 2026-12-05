// Только явное согласование меняет ALT карточки; og:image:alt сам по себе не разрешение.
import { readFileSync } from 'node:fs';

// Только статьи, уже выходившие с заголовком в ALT до перехода на согласования.
const legacyTitleSlugs = new Set(JSON.parse(readFileSync(
  new URL('./legacy-card-title-slugs.v1.json', import.meta.url), 'utf8',
)));

function requireLegacyTitle(slug) {
  if (!legacyTitleSlugs.has(slug)) {
    throw new Error(`Для статьи ${slug} нет согласованного ALT карточки. Добавьте EN/RU/UA в dev/generator/card-alt-approvals.v1.json`);
  }
}

const LANGUAGES = ['en', 'ru', 'uk'];
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const exactKeys = (value, keys) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));

export function validateCardAltApprovals(data, knownSlugs) {
  if (!exactKeys(data, ['version', 'records']) || data.version !== 1 ||
      !data.records || typeof data.records !== 'object' || Array.isArray(data.records)) {
    throw new Error('Неверный формат списка согласованных ALT карточек');
  }
  for (const [slug, record] of Object.entries(data.records)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !knownSlugs.includes(slug) ||
        !exactKeys(record, ['image', 'alt']) ||
        record.image !== `/assets/images/content/${slug}/card_1200x600.jpg` ||
        !exactKeys(record.alt, LANGUAGES) || !LANGUAGES.every(lang => nonempty(record.alt[lang]))) {
      throw new Error(`Неполное или неверное согласование ALT карточки: ${slug}`);
    }
  }
  for (const slug of knownSlugs) {
    if (!Object.hasOwn(data.records, slug)) requireLegacyTitle(slug);
  }
  return data;
}

export function approvedCardAlt(approvals, slug, lang, image) {
  if (!Object.hasOwn(approvals.records, slug)) {
    requireLegacyTitle(slug);
    return undefined;
  }
  const record = approvals.records[slug];
  // Согласование относится к конкретной фотографии, а не к любому будущему og:image.
  if (!LANGUAGES.includes(lang) ||
      (image !== record.image && image !== `https://travelradarlk.com${record.image}`)) {
    throw new Error(`Язык или фотография не соответствуют согласованному ALT: ${slug}`);
  }
  return record.alt[lang];
}

export function cardImageAlt(record) {
  if (record.image_alt === undefined) {
    requireLegacyTitle(record.slug);
    return record.title;
  }
  if (!nonempty(record.image_alt)) throw new Error(`Пустой согласованный ALT: ${record.slug}`);
  return record.image_alt;
}
