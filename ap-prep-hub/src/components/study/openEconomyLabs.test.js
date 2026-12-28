import { EVENTS, forex } from './ForexLab';
import { currency } from './CurrencyLab';
import { payments } from './PaymentsLab';
import { interest } from './InterestLab';

test('the euro market is the dollar market seen from the other end', () => {
  Object.keys(EVENTS).forEach((event) => {
    const r = forex({ event, size: 150 });
    // Each euro shift is the matching dollar trade, and both markets clear at one rate.
    expect(Math.sign(r.euro.d)).toBe(Math.sign(r.s));
    expect(Math.sign(r.euro.s)).toBe(Math.sign(r.d));
    expect(1 + (r.euro.d - r.euro.s) / 1000).toBeCloseTo(1 / r.rate, 10);
  });
});

test.each([['exports', 1], ['imports', -1], ['tariff', 1], ['assets', -1], ['inflation', -1], ['rateUp', 1], ['bonds', -1], ['deficit', 1]])('%s moves the dollar the right way', (event, way) => {
  expect(Math.sign(forex({ event, size: 100 }).rate - 1)).toBe(way);
});

test('a stronger dollar raises export prices abroad and lowers net exports', () => {
  expect(currency(1.25)).toMatchObject({ inverse: 0.8, bike: 750, car: 24000, net: -150 });
  expect(currency(0.8).net).toBeGreaterThan(0);
});

test('the balance of payments sums to zero', () => {
  expect(payments({ exports: 300, imports: 420, income: 40, transfers: -30 })).toEqual({ trade: -120, ca: -110, cfa: 110 });
  expect(payments({ exports: 300, imports: 300, income: 0, transfers: 0 })).toEqual({ trade: 0, ca: 0, cfa: 0 });
});

test('financial capital flowing in lowers the real interest rate', () => {
  expect(interest({ market: 'funds', event: 'inflow', size: 200 }).rate).toBe(3);
});
