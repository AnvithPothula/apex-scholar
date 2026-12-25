import { week } from './PayLab';
import { BENCH, judge, kpis } from './KpiLab';
import { FORCES, MARKETS, verdict } from './ForcesLab';
import { CRITERIA, totals } from './DecisionLab';

test('pay plans', () => {
  expect(week('hourly', 40, 0)).toMatchObject({ pay: 720, share: null, low: false });
  expect(week('salary', 10, 100).pay).toBe(800);
  expect(week('commission', 40, 180).pay).toBeCloseTo(week('hourly', 40, 180).pay, 8);
  expect(week('commission', 40, 70).low).toBe(true);
  expect(week('mix', 40, 150)).toMatchObject({ pay: 640, sales: 6000 });
});

test('KPIs and benchmarks, where a lower acquisition cost is better', () => {
  const k = kpis({ price: 20, cost: 9, marketing: 1500, customers: 60 });
  expect(k).toMatchObject({ revenue: 10000, grossProfit: 5500, profit: 1000, cac: 25 });
  const [last, industry] = BENCH.map((b) => ['gross', 'operating', 'cac'].map((key) => judge(key, k[key], b[key])));
  expect(last).toEqual(['better', 'better', 'worse']);
  expect(industry).toEqual(['worse', 'worse', 'better']);
});

test('each market gets the verdict its facts support', () => {
  const words = MARKETS.map((m) => verdict(Object.fromEntries(FORCES.map(([k]) => [k, m.facts[k][0]]))).word);
  expect(words).toEqual(['unattractive', 'attractive', 'mixed']);
});

test('any of the three options can win when the priorities change', () => {
  const win = (change) => totals({ ...Object.fromEntries(CRITERIA.map(([k]) => [k, 3])), ...change }).filter((o) => o.best).map((o) => o.id);
  expect(win({})).toEqual(['cafes']);
  expect(win({ profit: 5 })).toEqual(['shop']);
  expect(win({ cost: 5 })).toEqual(['online']);
});
