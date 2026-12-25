import { ENSLAVED, FREE, STATES, YEARS, total } from './CensusLab';

const row = (s) => STATES.upper[s] || STATES.lower[s];

test('every row has one number per census and the states never exceed the country', () => {
  const rows = [...Object.values(STATES.upper), ...Object.values(STATES.lower), ENSLAVED, FREE];
  rows.forEach((r) => expect(r).toHaveLength(YEARS.length));
  YEARS.forEach((_, i) => expect(total('upper', i) + total('lower', i)).toBeLessThan(ENSLAVED[i]));
});

test('the claims in the notes match the counts', () => {
  expect(row('Georgia')[1] / row('Georgia')[0]).toBeGreaterThan(2);
  expect(total('lower', 3)).toBeLessThan(total('upper', 3));
  expect(total('lower', 4)).toBeGreaterThan(total('upper', 4));
  expect(Math.round(row('Mississippi')[5] / row('Mississippi')[4])).toBe(3);
  expect(row('Virginia')[5]).toBeLessThan(row('Virginia')[4]);
  expect(row('Alabama')[6] + row('Mississippi')[6]).toBeGreaterThan(1.4 * row('Virginia')[6]);
  expect(total('lower', 7) / total('upper', 7)).toBeCloseTo(1.93, 2);
  expect(total('lower', 7)).toBe(2312352);
});

test('free people were about one in nine Black Americans in 1860', () => {
  expect(FREE[7] / (FREE[7] + ENSLAVED[7])).toBeCloseTo(0.11, 2);
});
