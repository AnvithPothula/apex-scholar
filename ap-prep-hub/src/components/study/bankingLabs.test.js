import { expand } from './BankLab';
import { MARKETS, interest } from './InterestLab';
import { isAmple, policyRate } from './ReserveLab';
import { EVENTS, adas } from './AdAsLab';

test('bank lending: cash is already money, a central bank purchase is not', () => {
  const cash = expand({ source: 'cash', rr: 10, extra: 0 });
  expect(cash.list[1].deposit).toBeCloseTo(900, 9);
  expect([cash.multiplier, cash.deposits, cash.change].map(Math.round)).toEqual([10, 10000, 9000]);
  expect(expand({ source: 'fed', rr: 10, extra: 0 }).change).toBeCloseTo(10000, 6);
  const shy = expand({ source: 'fed', rr: 10, extra: 15 });
  expect(shy.change).toBeCloseTo(4000, 6);
  shy.list.forEach((b) => expect(b.required + b.extra + b.loan).toBeCloseTo(b.deposit, 9));
  // Adding up very many banks reaches the formula.
  expect(expand({ source: 'fed', rr: 20, extra: 0, banks: 200 }).list.reduce((a, b) => a + b.deposit, 0)).toBeCloseTo(5000, 6);
});

test('interest rates move the way each explanation says', () => {
  for (const [market, m] of Object.entries(MARKETS)) {
    for (const e of m.events) {
      for (const size of [50, 250]) {
        const r = interest({ market, event: e.id, size });
        expect(r.q).toBeCloseTo(m.q0 + r.s + m.ks * (r.rate - 5), 9); // on the supply curve too
        expect(/rate rises/.test(e.why)).toBe(r.rate > 5);
        expect(/rate falls/.test(e.why)).toBe(r.rate < 5);
        expect(r.gap > 0).toBe(r.rate > 5);
      }
    }
  }
  expect(interest({ market: 'money', event: 'buy', size: 200 })).toMatchObject({ rate: 3, q: 1200, gap: -200 });
  expect(interest({ market: 'funds', event: 'deficit', size: 200 })).toMatchObject({ rate: 7, q: 1100, gap: 200 });
});

test('the policy rate has a floor and a ceiling, and ignores purchases once reserves are ample', () => {
  expect(policyRate(200, 4)).toBe(6);
  expect(policyRate(600, 4)).toBe(5);
  expect(policyRate(1000, 4)).toBe(4);
  expect(policyRate(2000, 4)).toBe(4);
  expect(policyRate(1600, 4.25)).toBe(4.25);
  expect([isAmple(900), isAmple(1000)]).toEqual([false, true]);
});

test('monetary policy closes the output gap as fiscal policy does', () => {
  EVENTS.forEach((e) => expect(adas({ event: e.id, size: 80, next: 'monetary' })).toEqual(adas({ event: e.id, size: 80, next: 'fiscal' })));
});
