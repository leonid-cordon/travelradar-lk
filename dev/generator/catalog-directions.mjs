export const DIRECTIONS = ['mexico', 'egypt', 'turkey', 'dominican-republic', 'caribbean', 'generic'];
export function catalogDirections(record) {
  const values = record.catalog_directions === undefined ? [record.country] : record.catalog_directions;
  if (!Array.isArray(values) || !values.length || values.some(v => !DIRECTIONS.includes(v)) ||
      new Set(values).size !== values.length || !values.includes(record.country) ||
      (values.includes('generic') && values.length !== 1)) {
    throw new Error('catalog_directions must be unique known directions including country; generic is separate');
  }
  return values;
}
