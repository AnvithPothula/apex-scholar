import { STATES, change } from './VotingRightsLab';
import { VALUES, equity, paid, value } from './HomeWealthLab';

test('Mississippi changed the most, and no gap closed', () => {
  const gains = STATES.map((s) => change(s).gain);
  expect(STATES[gains.indexOf(Math.max(...gains))][0]).toBe('Mississippi');
  expect(change(STATES[0]).gain).toBeCloseTo(53.1);
  STATES.forEach((s) => expect(change(s).after).toBeGreaterThan(0));
});

test('home wealth is value minus the loan that is left', () => {
  VALUES.forEach(([y, v]) => expect(value(y)).toBeCloseTo(v));
  expect(equity(1950, 1950)).toBeCloseTo(0);
  expect(equity(1950, 1980)).toBeCloseTo(47200); // the loan is paid off
  expect(equity(1970, 1969)).toBe(0);
  expect(equity(1970, 1970)).toBeCloseTo(0);
  expect(equity(null, 2000)).toBe(0);
  expect(equity(1980, 2000)).toBeLessThan(equity(1970, 2000));
  expect(equity(1950, 2000)).toBeCloseTo(119600);
  expect(equity(1970, 2000)).toBeCloseTo(119600); // paid off as well, but at more than twice the cost
  expect(paid(1970) / paid(1950)).toBeCloseTo(17000 / 7354);
});
