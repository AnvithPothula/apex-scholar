import { onAxis, straight } from './BiotSavartLab';
import { SHAPES, ampere } from './AmpereLab';

test('Biot–Savart: pieces add up to the integral, and a long wire to μ₀I/2πd', () => {
  const s = straight({ I: 5, L: 3, d: 4, n: 40 });
  expect(s.exact).toBeCloseTo(15, 6); // 1.5 × 10⁻⁵ T
  expect(s.sum).toBeCloseTo(s.exact, 1);
  expect(s.long).toBeCloseTo(25, 6);
  expect(straight({ I: 5, L: 4000, d: 4, n: 1 }).exact).toBeCloseTo(25, 3);
  expect(onAxis({ I: 3, R: 5, z: 0 })).toBeCloseTo(37.7, 1); // μ₀I/2R
  expect(onAxis({ I: 3, R: 5, z: 12 })).toBeCloseTo(2.145, 3);
});

test('Ampère: current enclosed and field', () => {
  expect(ampere({ shape: 'solid', I: 20, r: 2 })).toEqual({ inside: 5, B: 50 });
  expect(ampere({ shape: 'solid', I: 20, r: 8 })).toEqual({ inside: 20, B: 50 });
  expect(ampere({ shape: 'pipe', I: 20, r: 2 }).B).toBe(0);
  expect(ampere({ shape: 'pipe', I: 20, r: 3 }).inside).toBeCloseTo((20 * 5) / 12);
  expect(ampere({ shape: 'coax', I: 20, r: 3 }).inside).toBe(20);
  expect(ampere({ shape: 'coax', I: 20, r: 8 }).inside).toBeCloseTo(0);
  Object.keys(SHAPES).forEach((shape) => { // no jumps in B
    for (let r = 0.5; r < 9; r += 0.01) expect(Math.abs(ampere({ shape, I: 20, r }).B - ampere({ shape, I: 20, r: r + 0.01 }).B)).toBeLessThan(6);
  });
});
