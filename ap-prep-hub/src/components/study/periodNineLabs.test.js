import { DEBT, DEFENSE, END, OLDER, SPENT, START, TAXES, budget } from './ReaganBudgetLab';
import { END as W1, FACTORY, OUTPUT, PAY, START as W0, UNION, work } from './ServiceEconomyLab';
import { STATES, regionSeats } from './HouseSeatsLab';

it('reagan-budget-lab: one value a year; tax rate halves but spending does not, and only 1998–2001 have a surplus', () => {
  [SPENT, TAXES, DEFENSE, OLDER, DEBT].forEach((l) => expect(l).toHaveLength(END - START + 1));
  const [a, b] = [budget(1980), budget(1988)];
  expect([a.top, b.top]).toEqual([70, 28]);
  expect(Math.abs(a.spent - b.spent)).toBeLessThan(0.5);
  expect(b.debt).toBeGreaterThan(a.debt * 1.5);
  const surplus = SPENT.map((_, i) => START + i).filter((y) => budget(y).gap > 0);
  expect(surplus).toEqual([1998, 1999, 2000, 2001]);
});

it('service-economy-lab: one value a year; output more than doubles while pay barely moves', () => {
  [OUTPUT, PAY, FACTORY, UNION].forEach((l) => expect(l).toHaveLength(W1 - W0 + 1));
  expect(work(2025)).toEqual({ output: 229, pay: 118, factory: 8, union: 10 });
  expect(work(2000).pay).toBeLessThan(100);
});

it('house-seats-lab: 50 states on separate tiles, 435 seats every time, and the majority moves in 1980', () => {
  expect(new Set(STATES.map((s) => `${s.c},${s.r}`)).size).toBe(50);
  [0, 1, 2, 3, 4, 5].forEach((i) => expect(regionSeats(i, 'South', 'West', 'Midwest', 'Northeast')).toBe(435));
  expect([0, 1, 5].map((i) => regionSeats(i, 'South', 'West'))).toEqual([210, 227, 268]);
  expect([134, 76, 104, 121]).toEqual(['South', 'West', 'Northeast', 'Midwest'].map((r) => regionSeats(0, r)));
});
