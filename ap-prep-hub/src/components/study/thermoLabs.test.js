import { METALS, SALTS, dissolve, mix } from './CalorimeterLab';
import { SUBSTANCES, at, parts } from './HeatingLab';
import { PUZZLES, addSteps, sameEq, write } from './HessLab';

test('the metal loses the heat that the water gains', () => {
  METALS.forEach(({ c }) => [10, 200].forEach((m) => {
    const r = mix(c, m, 100);
    expect(r.metal + r.water).toBeCloseTo(0, 8);
    expect(r.end).toBeGreaterThan(20);
    expect(r.end).toBeLessThan(100);
  }));
  expect(mix(0.897, 50, 90).end).toBeCloseTo(26.78, 2);
  expect(mix(0.449, 50, 20).end).toBeCloseTo(20, 8);
});

test('dissolving warms the solution when the enthalpy change is negative', () => {
  SALTS.forEach((s) => expect(Math.sign(dissolve(s, 10).dT)).toBe(-Math.sign(s.dH)));
  expect(dissolve(SALTS[0], 10).dT).toBeCloseTo(15.93, 2);
  expect(dissolve(SALTS[3], 20).dT).toBeCloseTo(-12.8, 1);
});

test('the heating curve is flat during phase changes', () => {
  const water = parts(SUBSTANCES[0]);
  expect(water.map((x) => Number(x.heat.toFixed(2)))).toEqual([1.13, 6.01, 7.53, 40.7, 1.08]);
  expect(at(water, 0).T).toBe(-30);
  expect(at(water, 4)).toMatchObject({ name: 'Melting', T: 0 });
  expect(at(water, 30)).toMatchObject({ name: 'Boiling', T: 100 });
  expect(at(water, water[4].end).T).toBeCloseTo(130, 8);
});

test('each Hess puzzle has one right set of changes', () => {
  const totals = PUZZLES.map(({ steps, target, answer }) => {
    const all = steps.reduce((sets) => sets.flatMap((s) => [1, 2, -1, -2].map((n) => [...s, n])), [[]]);
    const right = all.filter((s) => sameEq(addSteps(steps, s).eq, target));
    expect(right).toEqual([answer]);
    return Number(addSteps(steps, answer).dH.toFixed(1));
  });
  expect(totals).toEqual([-110.5, 66.4, -74.8]);
  expect(write(PUZZLES[0].target)).toBe('C(s) + ½ O₂(g) → CO(g)');
});
