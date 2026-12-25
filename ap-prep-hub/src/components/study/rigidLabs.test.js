import { LENGTH, MASS, RODS, rod } from './RodLab';
import { R, pulley } from './PulleyLab';

test('the slices add up to the textbook integrals', () => {
  expect(rod('even', 0, 2000).sum).toBeCloseTo((MASS * LENGTH ** 2) / 3, 5); // 1.44
  expect(rod('even', 0, 2000).exact).toBeCloseTo(1.44, 9);
  expect(rod('heavy', 0, 2000).sum).toBeCloseTo((MASS * LENGTH ** 2) / 2, 5); // 2.16
  expect(rod('heavy', 0, 5).slices.reduce((s, k) => s + k.m, 0)).toBeCloseTo(MASS, 9);
  Object.keys(RODS).forEach((k) => [0, 0.35, 0.8, 1.2].forEach((at) => expect(rod(k, at, 4000).sum).toBeCloseTo(rod(k, at, 4000).exact, 5)));
});

test('I is smallest at the center of mass', () => {
  Object.entries(RODS).forEach(([k, { cm }]) => [0, 0.3, 0.7, 1.2].forEach((at) => expect(rod(k, at, 9).exact).toBeGreaterThan(rod(k, cm, 9).exact)));
});

test('a pulley with mass splits the tension and slows the blocks', () => {
  const s = pulley({ m1: 2, m2: 3, M: 2 });
  expect(s.a).toBeCloseTo(10 / 6, 9);
  expect((s.T2 - s.T1) * R).toBeCloseTo(s.I * s.alpha, 9);
  const light = pulley({ m1: 2, m2: 3, M: 0 });
  expect([light.a, light.T1, light.T2]).toEqual([2, 24, 24]);
  expect(pulley({ m1: 0, m2: 3, M: 6 })).toMatchObject({ a: 5, T1: 0, T2: 15 });
  expect(pulley({ m1: 0, m2: 3, M: 0 }).a).toBe(10);
});
