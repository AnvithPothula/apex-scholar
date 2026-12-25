import { VERSES, gaps, joins, metric } from './ScansionLab';

test('every verse reaches its meter with its real sinalefas and ending', () => {
  VERSES.forEach((v) => expect([v.id, metric(v.words, gaps(v.words), v.end)]).toEqual([v.id, v.meter]));
  expect(gaps(VERSES.find((v) => v.id === 'viento').words)).toHaveLength(2);
});
test('a sinalefa needs vowels on both sides, with a silent h', () => {
  expect(joins(['vien', 'to'], ['he', 'la', 'do'])).toBe(true);
  expect(joins(['par', 'ce'], ['y'])).toBe(true);
  expect(joins(['rey'], ['mo', 'ro'])).toBe(false);
  expect(joins(['co', 'ged'], ['a'])).toBe(false);
  expect(joins(['la'], ['ya'])).toBe(false);
});
