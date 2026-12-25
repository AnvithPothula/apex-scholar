import { N, isB, mixture } from './EquilibriumLab';
import { REACTIONS, quotient, shift } from './LeChatelierLab';
import { mix, sci, solubility } from './KspLab';

test('A ⇌ B settles at K with equal rates, and the drawn particles match the count', () => {
  [[0.25, 8], [1, 20], [3, 30], [9, 36]].forEach(([K, B]) => {
    [0, 20, 40].forEach((b0) => {
      const m = mixture(K, b0, 20);
      expect(m.B).toBe(B);
      expect(m.forward).toBeCloseTo(m.reverse, 1);
    });
  });
  [0, 0.7, 3, 11.3, 20].forEach((t) => {
    const m = mixture(3, 10, t);
    expect(Array.from({ length: N }, (_, i) => isB(i, m)).filter(Boolean)).toHaveLength(m.B);
  });
  expect(mixture(3, 0, 20).back).toBeGreaterThan(mixture(3, 0, 15).back); // still reacting at equilibrium
  expect(mixture(3, 40, 1).reverse).toBeGreaterThan(mixture(3, 40, 1).forward);
});

test('each stress shifts the way Le Châtelier says, and ends at Q = K', () => {
  const ways = { ammonia: [1, 1, 1, -1, 0, 0], dioxide: [1, -1, 1, -1], thiocyanate: [1, -1, -1, -1] };
  Object.entries(REACTIONS).forEach(([id, r]) => {
    const all = r.stresses.map((s) => shift(r, s));
    expect(all.map((s) => s.way)).toEqual(ways[id]);
    all.forEach((s) => {
      expect(quotient(r, s.end) / s.K).toBeCloseTo(1, 6);
      s.end.forEach((c) => expect(c).toBeGreaterThan(0));
      [...s.after, ...s.end].forEach((c) => expect(c).toBeLessThan(r.top));
    });
  });
  expect(quotient(REACTIONS.ammonia, REACTIONS.ammonia.start)).toBeCloseTo(0.5, 6);
  expect(quotient(REACTIONS.thiocyanate, REACTIONS.thiocyanate.start)).toBeCloseTo(200, 6);
});

test('solubility and mixing', () => {
  expect(solubility('AgCl', 0)).toBeCloseTo(1.34e-5, 7);
  expect(solubility('AgCl', 0.1)).toBeCloseTo(1.8e-9, 11);
  expect(solubility('PbI2', 0)).toBeCloseTo(1.21e-3, 5);
  const m = mix('PbI2', 0.01, 100, 1e-4, 100);
  expect(m.a).toBeCloseTo(0.005, 9);
  expect(m.Q).toBeCloseTo(1.25e-11, 15);
  expect(m.forms).toBe(false);
  expect(mix('PbI2', 0.01, 100, 0.01, 100).forms).toBe(true);
  expect(sci(1.34e-5)).toBe('1.3 × 10⁻⁵');
});
