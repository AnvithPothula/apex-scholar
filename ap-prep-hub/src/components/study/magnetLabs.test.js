import { at, compare, orbit } from './MagnetForceLab';
import { field, pull } from './WireFieldLab';
import { L, W, induction } from './InductionLab';

test('a proton circles with r = mv/qB, and its speed never changes', () => {
  const s = { q: 1, m: 1, v: 3, B: -0.1 };
  const { r, T } = orbit(s);
  expect(r).toBeCloseTo((1.673e-27 * 3e5) / (1.602e-19 * 0.1) * 100, 1);
  const half = at(s, T / 2);
  expect(half[0]).toBeCloseTo(0, 1);
  expect(half[1]).toBeCloseTo(2 * r, 1); // into the page: a positive charge moving right is pushed up
  expect(at(s, T / 3)[2]).toBeCloseTo(3, 6);
  expect(at({ ...s, q: -1 }, T / 2)[1]).toBeCloseTo(-2 * r, 1);
});
test('crossed fields: straight only at v = E/B, for any charge and mass', () => {
  [[1, 1], [-1, 4]].forEach(([q, m]) => expect(at({ q, m, v: 3, B: -0.1, E: -30 }, 0.5)[1]).toBeCloseTo(0, 6));
  expect(at({ q: 1, m: 1, v: 3, B: -0.1, E: -10 }, 0.1)[1]).toBeGreaterThan(0.1);
  expect(compare({ v: 3, B: -0.1, E: -30 })).toBe('cancel');
  expect(compare({ v: 3, B: -0.1, E: -10 })).toBe('oppose');
  expect(compare({ v: 3, B: -0.1, E: 10 })).toBe('same');
  // The electric field alone speeds the charge up.
  expect(at({ q: 1, m: 1, v: 1, B: 0, E: 60 }, 0.1)[2]).toBeCloseTo(Math.hypot(1, 5.748), 2);
  // With almost no B, the circle-plus-drift answer meets the parabola.
  expect(at({ q: 1, m: 2, v: 2, B: 1e-5, E: 20 }, 0.3)[1]).toBeCloseTo(at({ q: 1, m: 2, v: 2, B: 0, E: 20 }, 0.3)[1], 1);
});
test('a wire makes B = μ₀I/2πr, counterclockwise when the current is out of the page', () => {
  expect(field(5, 0, 2, 0)).toEqual([-0, 50]); // 5 A at 2 cm is 50 µT, upward on the right side
  expect(field(5, 0, 0, 2)[0]).toBe(-50);
  expect(pull(10, 10)).toBe(250); // 2×10⁻⁷ · 100 / 0.08 N/m
  expect(pull(10, -10)).toBe(-250);
});
test('emf is the rate of change of flux, and Lenz’s law sets its sign', () => {
  const dx = 0.001;
  ['loop', 'rod'].forEach((mode) => [4, 10, 17, 22].forEach((x) => {
    const s = { B: 0.4, v: 0.5 };
    const [a, b] = [induction(mode, { x: x + 3, ...s }), induction(mode, { x: x + 3 + dx, ...s })];
    expect(a.emf).toBeCloseTo(-(b.flux - a.flux) / (dx / 50), 3);
    expect(a.F * 0.5).toBeCloseTo(a.I * a.emf, 6); // the pulling power becomes heat
  }));
  expect(induction('loop', { x: 10, B: 0.5, v: 1 })).toMatchObject({ grows: 0, flux: (0.5 * L * W) / 10 });
  expect(induction('loop', { x: 5, B: 0.5, v: 1 }).I).toBeCloseTo(-0.4);
  expect(induction('loop', { x: 16, B: 0.5, v: 1 }).I).toBeCloseTo(0.4);
});
