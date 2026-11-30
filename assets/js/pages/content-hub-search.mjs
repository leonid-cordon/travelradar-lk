// Shared by the generator and browser. Concepts, never a second article registry.
export function normalize(value = '') {
  return String(value).toLowerCase().replace(/ё/g, 'е').normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[’'`ʼ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/\s+/g, ' ');
}

const concepts = {
  cancun: ['cancun', 'канкун', 'канкуна', 'канкуне', 'канкуні'],
  tulum: ['tulum', 'тулум', 'тулума', 'тулуме', 'тулумі', 'тулуму'],
  puntacana: ['punta cana', 'пунта кана', 'пунта кане', 'пунта кани', 'пунта кана'],
  bahamas: ['bahamas', 'bahamian', 'багамы', 'багамах', 'багамские', 'багами', 'багамські'],
  jamaica: ['jamaica', 'jamaican', 'ямайка', 'ямайки', 'ямайке', 'ямайці'],
  mexico: ['mexico', 'mexican', 'мексика', 'мексики', 'мексике', 'мексиці'],
  dominican: ['dominican republic', 'dominican', 'доминикана', 'доминикане', 'доминиканы', 'доминиканская республика', 'домінікана', 'домінікани', 'домінікані', 'домініканська республіка'],
  caribbean: ['caribbean', 'карибские острова', 'карибські острови', 'карибы', 'кариби'],
  rivieramaya: ['riviera maya', 'ривьера майя', 'ривьере майя', 'ривєра мая', 'ривєрі мая'],
  playadelcarmen: ['playa del carmen', 'плая дель кармен', 'плайя дель кармен'],
  cozumel: ['cozumel', 'косумель', 'косумеле', 'косумелі'],
  islamujeres: ['isla mujeres', 'исла мухерес', 'ісла мухерес'],
  sargassum: ['sargassum', 'seaweed', 'саргассум', 'саргасум', 'водоросли', 'водорослей', 'водорослям', 'водорослями', 'водорості', 'водоростей', 'водоростями'],
  allinclusive: ['all inclusive', 'все включено', 'усе включено', 'усе включено'],
  family: ['family resort', 'family', 'families', 'with kids', 'with children', 'с детьми', 'з дітьми', 'семейный', 'семейные', 'семейных', 'сімейний', 'сімейні', 'сімейних'],
  eticket: ['e ticket', 'eticket', 'puj'],
  hotel: ['hotels', 'hotel', 'отель', 'отели', 'отеля', 'отелей', 'готель', 'готелі', 'готелю', 'готелів'],
  checklist: ['booking checklist', 'checklist', 'чек лист', 'проверка', 'проверить', 'перевірка', 'перевірити'],
  adultsonly: ['adults only', 'только для взрослых', 'лише для дорослих', 'тільки для дорослих'],
  budget: ['budget', 'бюджет', 'бюджетный', 'бюджетний'],
  beach: ['beaches', 'beach', 'пляж', 'пляжи', 'пляжі'],
};
const aliases = Object.entries(concepts).flatMap(([key, values]) => values.map(v => [normalize(v), key]))
  .sort((a, b) => b[0].length - a[0].length);
export function searchTerms(value) {
  let text = ` ${normalize(value)} `;
  for (const [alias, key] of aliases) text = text.replaceAll(` ${alias} `, ` ${key} `);
  return [...new Set(text.trim().split(/\s+/).filter(word => word && !['and', 'и', 'та'].includes(word)))];
}
export function searchFields(record, geo = {}) {
  const directions = record.catalog_directions || [record.country];
  const metadata = [record.slug, record.primary_section, record.section_label,
    ...directions, record.destination, record.region, ...(record.related_destinations || []),
    ...(record.tags || []), ...(record.audience || [])];
  return {
    title: searchTerms(record.title), description: searchTerms(record.description),
    metadata: searchTerms([...metadata, ...metadata.map(v => geo[v] || '')].filter(Boolean).join(' ')),
  };
}
export function scoreRecord(record, query) {
  const terms = searchTerms(query);
  if (!terms.length) return 0;
  const fields = record.search_fields || searchFields(record);
  let score = 0;
  for (const term of terms) {
    let best = 0;
    for (const [key, weight] of [['title', 8], ['metadata', 4], ['description', 2]]) {
      if (fields[key].some(word => word === term)) best = Math.max(best, weight);
      else if (term.length >= 4 && fields[key].some(word => word.startsWith(term))) best = Math.max(best, weight / 2);
    }
    if (!best) return -1; // Every part of the query must match.
    score += best;
  }
  return score;
}
export function readState(hash, directions) {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const direction = params.get('hub-direction') || '';
  return { q: (params.get('hub-q') || '').trim().slice(0, 200), direction: directions.includes(direction) ? direction : '' };
}
export function stateHash(state, hash = '') {
  const raw = hash.replace(/^#/, '');
  const params = new URLSearchParams(raw);
  // Ordinary page anchors belong to the page, not the search state.
  if (!params.has('hub-q') && !params.has('hub-direction') && !state.q && !state.direction) return hash;
  if (!params.has('hub-q') && !params.has('hub-direction')) {
    for (const key of [...params.keys()]) params.delete(key);
  }
  params.delete('hub-q'); params.delete('hub-direction');
  if (state.q) params.set('hub-q', state.q);
  if (state.direction) params.set('hub-direction', state.direction);
  return params.size ? `#${params}` : '';
}
