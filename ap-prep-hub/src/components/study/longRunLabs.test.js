import { SHOCKS, phillips } from './PhillipsLab';
import { mix } from './PolicyMixLab';
import { debtPath } from './NationalDebtLab';

const at = (event, next) => phillips({ event, size: 80, next });

test('demand moves along the SRPC, supply shifts it, and the long run is on the LRPC', () => {
  expect(at('demand-up', 'short')).toMatchObject({ u: 3, inflation: 4, natural: 5 });
  expect(at('demand-up', 'short').shift).toBeCloseTo(0);
  expect(at('demand-down', 'short').shift).toBeCloseTo(0);
  expect(at('demand-up', 'wages')).toMatchObject({ u: 5, inflation: 6 });
  expect(at('costs-up', 'short')).toMatchObject({ u: 7, inflation: 4 });
  expect(at('costs-up', 'wages')).toMatchObject({ u: 5, inflation: 2 });
  expect(at('grow', 'short')).toMatchObject({ u: 4, natural: 4 });
  SHOCKS.forEach((s) => { const m = at(s.id, 'wages'); expect(m.u).toBeCloseTo(m.natural); });
});

test('policy mix', () => {
  expect(mix({ start: 'recession', f: 2, m: 2 })).toMatchObject({ gap: 0, rate: 5, adSure: 'up', rateSure: 'can’t tell' });
  expect(mix({ start: 'recession', f: 3, m: 1 }).rate).toBe(6);
  expect(mix({ start: 'inflation', f: -2, m: 1 })).toMatchObject({ adSure: 'can’t tell', rateSure: 'down' });
  expect(mix({ start: 'inflation', f: 0, m: -2 })).toMatchObject({ adSure: 'down', rateSure: 'up' });
  expect(mix({ start: 'recession', f: 0, m: 0 })).toMatchObject({ gap: -40, rateSure: 'no change' });
  expect(mix({ start: 'recession', f: 3, m: 3 }).gap).toBe(20);
});

test('national debt', () => {
  const a = debtPath({ tax: 20, spend: 21, rate: 4, growth: 3 });
  expect(a[0]).toMatchObject({ debt: 600, interest: 24, revenue: 200, deficit: 34 });
  expect(a[1].debt).toBe(634);
  expect(a[30].ratio).toBeGreaterThan(a[0].ratio);
  const b = debtPath({ tax: 20, spend: 20, rate: 2, growth: 5 });
  expect(b[30].debt).toBeGreaterThan(600);
  expect(b[30].ratio).toBeLessThan(60); // more debt, but a smaller share of GDP
  expect(debtPath({ tax: 26, spend: 16, rate: 0, growth: 6 })[30].debt).toBe(0);
});
