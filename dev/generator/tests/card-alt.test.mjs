import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCardAltApprovals, approvedCardAlt, cardImageAlt } from '../card-alt.mjs';

const image = '/assets/images/content/example-guide/card_1200x600.jpg';
const fixture = () => ({ version: 1, records: {
  'example-guide': { image, alt: { en: 'Sand & "water"', ru: 'Песок и вода', uk: 'Пісок і вода' } },
} });

test('явное согласование передаётся дословно на каждом языке', () => {
  const data = validateCardAltApprovals(fixture(), ['example-guide']);
  for (const lang of ['en', 'ru', 'uk']) {
    const alt = approvedCardAlt(data, 'example-guide', lang, `https://travelradarlk.com${image}`);
    assert.equal(alt, data.records['example-guide'].alt[lang]);
    assert.equal(cardImageAlt({ title: 'Заголовок', image_alt: alt }), alt);
  }
});

test('без явного согласования сохраняется прежний заголовок', () => {
  assert.equal(approvedCardAlt(fixture(), 'other-guide', 'en', '/other.jpg'), undefined);
  assert.equal(cardImageAlt({ title: 'Нынешний ALT', og_image_alt: 'Не согласовано' }), 'Нынешний ALT');
  assert.deepEqual(validateCardAltApprovals({ version: 1, records: {} }, []), { version: 1, records: {} });
});

test('неизвестная статья и неполные языковые согласования отвергаются', () => {
  assert.throws(() => validateCardAltApprovals(fixture(), []));
  for (const change of [d => delete d.records['example-guide'].alt.uk,
    d => d.records['example-guide'].alt.ru = ' ',
    d => d.records['example-guide'].alt.ua = 'Неверный код',
    d => d.records['example-guide'].image = '/other.jpg',
    d => d.version = 2]) {
    const data = fixture(); change(data);
    assert.throws(() => validateCardAltApprovals(data, ['example-guide']));
  }
});

test('замена фотографии или неверный язык требуют нового согласования', () => {
  for (const value of ['/other.jpg', 'https://example.com' + image, image + '?v=2']) {
    assert.throws(() => approvedCardAlt(fixture(), 'example-guide', 'en', value));
  }
  assert.throws(() => approvedCardAlt(fixture(), 'example-guide', 'ua', image));
  assert.throws(() => cardImageAlt({ title: 'Заголовок', image_alt: '' }));
  assert.throws(() => cardImageAlt({ title: 'Заголовок', image_alt: null }));
});
