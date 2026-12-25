import { REACTIONS, initialRate, rateConstant } from './InitialRatesLab';
import { concentration, halfLife } from './RateGraphLab';
import { fractionAbove, share } from './BoltzmannLab';
import { levels, profile } from './EnergyProfileLab';

it('initial-rates-lab: rates follow the hidden law', () => {
  const [r1, r2, r3, r4] = REACTIONS;
  expect(initialRate(r1, 0.2, 0.3)).toBeCloseTo(12);
  expect(initialRate(r2, 0.2, 0.3)).toBeCloseTo(12);
  expect(initialRate(r3, 0.3, 0.3)).toBeCloseTo(108);
  expect(initialRate(r4, 0.3, 0.1)).toBeCloseTo(5);
  expect([r1, r2, r3, r4].map((r) => +rateConstant(r).toFixed(3))).toEqual([0.2, 0.3, 4, 0.05]);
});

it('rate-graph-lab: half-lives lead to half the concentration', () => {
  [0, 1, 2].forEach((order) => {
    const t = halfLife(order, 0.03, 1.5);
    expect(concentration(order, 0.03, 1.5, t)).toBeCloseTo(0.75);
    expect(concentration(order, 0.03, 1.5, t + halfLife(order, 0.03, 0.75))).toBeCloseTo(0.375);
  });
  expect(concentration(0, 0.05, 0.5, 99)).toBe(0);
});

it('boltzmann-lab: matches the exact fraction and grows with temperature', () => {
  expect(fractionAbove(0, 300)).toBeCloseTo(1, 4);
  // erfc(√x) + (2/√π)√x e^(−x) at x = 1 is 0.5724
  expect(fractionAbove(0.008314 * 400, 400)).toBeCloseTo(0.5724, 3);
  expect(fractionAbove(12, 400)).toBeGreaterThan(fractionAbove(12, 300));
  expect(share(1.25, 300)).toBeGreaterThan(share(12, 300));
});

it('energy-profile-lab: the path passes through its levels and no peak sits below the products', () => {
  const s = { ea: 50, first: 25, second: 20, dE: 20 };
  ['one', 'two', 'catalyst'].forEach((view) => {
    const list = levels(view, s);
    expect(profile(list, 0)).toBeCloseTo(0);
    expect(profile(list, 12 + 76 / (list.length - 1))).toBeCloseTo(list[1]);
    expect(profile(list, 100)).toBeCloseTo(20);
    expect(list[list.length - 2]).toBeGreaterThan(20);
  });
  expect(levels('catalyst', s)[1]).toBeLessThan(s.ea);
});
