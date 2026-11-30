import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { catalogDirections } from '../catalog-directions.mjs';
import { normalize, searchTerms, scoreRecord, readState, stateHash } from '../../../assets/js/pages/content-hub-search.mjs';

const root = new URL('../../../', import.meta.url);
const registry = JSON.parse(fs.readFileSync(new URL('dev/docs/metadata-registry.v1.json', root))).records;
const indexes = ['en', 'ru', 'uk'].map(lang => JSON.parse(fs.readFileSync(new URL(`assets/data/content-index.${lang}.json`, root))).records);

test('optional directions retain country, reject invalid coverage', () => {
  assert.deepEqual(catalogDirections({ country: 'mexico' }), ['mexico']);
  for (const values of [[], ['caribbean'], ['mexico', 'mexico'], ['mexico', 'generic'], ['mexico', 'unknown'], null, 'mexico']) {
    assert.throws(() => catalogDirections({ country: 'mexico', catalog_directions: values }));
  }
});
test('all languages reproduce registry identities and effective directions', () => {
  for (const rows of indexes) {
    assert.deepEqual(rows.map(r => r.slug).sort(), Object.keys(registry).sort());
    for (const row of rows) {
      assert.equal(row.primary_section, registry[row.slug].primary_section);
      assert.deepEqual(row.catalog_directions, catalogDirections(registry[row.slug]));
    }
  }
});
test('traveler queries find relevant guides in every language', () => {
  for (const rows of indexes) {
    const found = q => rows.filter(r => scoreRecord(r, q) >= 0).map(r => r.slug);
    for (const q of ['PUJ', 'eTicket', 'e-ticket']) assert.ok(found(q).includes('punta-cana-airport-arrival-guide'), q);
    for (const q of ['family', 'с детьми', 'з дітьми']) {
      assert.ok(found(q).includes('best-family-resorts-cancun'));
      assert.ok(found(q).includes('cancun-family-vacation-guide'));
      assert.ok(!found(q).includes('mexico-esim-for-us-travelers'));
    }
    for (const q of ['Tulum seaweed', 'Тулум водоросли', 'Тулум водорості', 'Тулуму и водорослям']) assert.ok(found(q).includes('best-time-to-visit-tulum'), q);
    for (const q of ['Bahamas', 'Багамы', 'Багами']) {
      assert.ok(found(q).includes('bahamas-travel-guide'));
      assert.ok(found(q).includes('cancun-vs-bahamas'));
      assert.ok(!found(q).includes('best-family-resorts-cancun'));
    }
    assert.ok(found('hotel checklist').includes('hotel-check-before-booking'));
    assert.equal(found('cancun nonexistentword').length, 0);
  }
});
test('comparisons have both directions and general advice stays separate', () => {
  for (const rows of indexes) {
    const at = slug => rows.find(r => r.slug === slug);
    assert.ok(at('punta-cana-vs-cancun').catalog_directions.includes('dominican-republic'));
    for (const slug of ['cancun-vs-jamaica', 'cancun-vs-bahamas']) {
      assert.ok(at(slug).catalog_directions.includes('mexico'));
      assert.ok(at(slug).catalog_directions.includes('caribbean'));
    }
    for (const slug of ['hotel-check-before-booking', 'hotel-rating-9-trap', 'visa-free-travel-destinations']) assert.deepEqual(at(slug).catalog_directions, ['generic']);
  }
});
test('title outweighs description, all query terms matter', () => {
  const title = { title: 'Cancun family', description: 'A guide' };
  const description = { title: 'A guide', description: 'Cancun family' };
  assert.ok(scoreRecord(title, 'cancun family') > scoreRecord(description, 'cancun family'));
  assert.equal(scoreRecord(title, 'cancun bahamas'), -1);
  assert.equal(normalize('  Cancún — Ёлка ’ '), 'cancun елка');
  assert.deepEqual(searchTerms('Всё-включено'), searchTerms('all inclusive'));
});
test('fragment roundtrip, foreign anchors and unknown directions', () => {
  const state = { q: 'Канкун & дети', direction: 'mexico' };
  assert.deepEqual(readState(stateHash(state), ['mexico']), state);
  assert.deepEqual(readState('#other-anchor', ['mexico']), { q: '', direction: '' });
  assert.deepEqual(readState('#hub-q=PUJ&hub-direction=unknown', ['mexico']), { q: 'PUJ', direction: '' });
  assert.equal(stateHash({ q: '', direction: '' }, '#other-anchor'), '#other-anchor');
  assert.ok(stateHash(state, '#external=1&hub-q=old').includes('external=1'));
});
