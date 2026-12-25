import { glance } from './GlancingLab';

test('momentum is conserved in x and y for every setting, and kinetic energy never rises', () => {
  [1, 2, 6].forEach((m2) => [0, 0.5, 0.9].forEach((aim) => [0, 0.5, 1].forEach((bounce) => {
    const r = glance({ m2, aim, bounce });
    expect(r.p1[0] + r.p2[0]).toBeCloseTo(8);
    expect(r.p1[1] + r.p2[1]).toBeCloseTo(0);
    expect(r.K).toBeLessThanOrEqual(r.K0 + 1e-9);
  })));
});

test('elastic collisions keep kinetic energy; equal masses separate at 90 degrees', () => {
  [1, 2, 6].forEach((m2) => expect(glance({ m2, aim: 0.3, bounce: 1 }).K).toBeCloseTo(16));
  const { v1, v2 } = glance({ m2: 2, aim: 0.5, bounce: 1 });
  expect(v1[0] * v2[0] + v1[1] * v2[1]).toBeCloseTo(0);
  expect(Math.hypot(...v2)).toBeCloseTo(3.464, 3);
});

test('head-on cases match the one-dimensional formulas', () => {
  expect(glance({ m2: 6, aim: 0, bounce: 1 }).v1[0]).toBeCloseTo(-2); // (2 − 6)/8 · 4
  expect(glance({ m2: 6, aim: 0, bounce: 1 }).v2[0]).toBeCloseTo(2); // 2·2/8 · 4
  const stuck = glance({ m2: 6, aim: 0, bounce: 0 });
  expect(stuck.v1[0]).toBeCloseTo(1);
  expect(stuck.v2[0]).toBeCloseTo(1);
});

test('both pucks stay inside the picture (4 by 2.4 m each way) for the half second shown', () => {
  [1, 2, 3, 4, 5, 6].forEach((m2) => [0, 0.3, 0.5, 0.7, 0.9].forEach((aim) => [0, 1].forEach((bounce) => {
    const { n, v1, v2 } = glance({ m2, aim, bounce });
    const y1 = -0.7 * n[1] + v1[1] * 0.5;
    expect(Math.max(Math.abs(y1), Math.abs(v2[1] * 0.5)) + 0.35).toBeLessThanOrEqual(2.4);
    expect(Math.max(Math.abs(-0.7 * n[0] + v1[0] * 0.5), Math.abs(v2[0] * 0.5)) + 0.35).toBeLessThanOrEqual(4);
  })));
});
