import { PRICES, harvest } from './WheatDebtLab';
import { FRESH, empire } from './TrustLab';

test('the same loan takes more than twice the wheat by 1894', () => {
  expect(Math.round(harvest(1881, 1000).loan)).toBe(839);
  expect(Math.round(harvest(1894, 1000).loan)).toBe(2037);
  expect(harvest(1881, 1000).left).toBeCloseTo(712);
  expect(harvest(1894, 1000).left).toBeCloseTo(11);
  expect(harvest(1894, 600).left).toBeLessThan(0);
  expect(harvest(1894, 1000, true)).toEqual(harvest(1881, 1000));
  expect(Math.min(...Object.values(PRICES))).toBe(PRICES[1894]);
});

test('owning suppliers cuts the cost; owning rivals raises the price', () => {
  const start = empire(FRESH);
  const chain = empire([1, 1, 1, 1]);
  const rivals = empire([0, 0, 4, 0]);
  expect(start).toEqual({ cost: 46, price: 50, profit: 4, share: 25, links: 1 });
  expect([chain.cost, chain.price]).toEqual([40, start.price]);
  expect([rivals.cost, rivals.price]).toEqual([start.cost, 72]);
});
