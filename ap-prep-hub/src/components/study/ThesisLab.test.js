import { SOURCES, THESES, check } from './ThesisLab';

const states = (n) => Object.fromEntries(THESES.map((t) => [t.id, check(t, n).state]));

test('each position judges every source', () => {
  THESES.filter((t) => t.fit).forEach((t) => expect(t.fit).toMatch(/^[saxu]{5}$/));
  expect(SOURCES).toHaveLength(5);
});

test('the bold thesis fits the first two sources and fails at the third', () => {
  expect(states(2)).toEqual({ every: 'fits', never: 'conflict', both: 'none', saturday: 'fits', limits: 'early' });
  expect(check(THESES[0], 3)).toEqual({ state: 'conflict', ids: ['C'] });
});

test('only the qualified thesis accounts for all five', () => {
  expect(states(5)).toEqual({ every: 'conflict', never: 'conflict', both: 'none', saturday: 'gap', limits: 'fits' });
  expect(check(THESES[3], 5).ids).toEqual(['C', 'D']);
});
