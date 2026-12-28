import { spring } from './SpringLab';
import { BODIES, body, periods, swing } from './PendulumLab';
import { DAMP, driven } from './ResonanceLab';

test('spring: energy is kept, a = −ω²x, and the amplitude does not change the period', () => {
  [0, 0.3, 1.1, 3.7].forEach((t) => {
    const s = spring({ m: 0.5, k: 32, A: 0.25, t });
    expect(s.U + s.K).toBeCloseTo(s.E);
    expect(s.a).toBeCloseTo(-(32 / 0.5) * s.x);
    const h = 1e-5;
    expect((spring({ m: 0.5, k: 32, A: 0.25, t: t + h }).x - spring({ m: 0.5, k: 32, A: 0.25, t: t - h }).x) / (2 * h)).toBeCloseTo(s.v, 4);
  });
  const s = spring({ m: 1, k: 16, A: 0.3, t: 0 });
  expect([s.w, s.vmax, s.amax].map((v) => Number(v.toFixed(6)))).toEqual([4, 1.2, 4.8]);
  expect(spring({ m: 1, k: 16, A: 0.5, t: 0 }).T).toBe(s.T);
});

test('pendulums: known periods, and the swing agrees with the exact period', () => {
  const T = (id, L, d) => periods(body(id, L, d), 5).T;
  expect(T('bob', 1)).toBeCloseTo(2 * Math.PI * Math.sqrt(0.1));
  expect(T('rod', 1.2, 0.6)).toBeCloseTo(2 * Math.PI * Math.sqrt((2 * 1.2) / 30));
  expect(T('hoop', 0.9)).toBeCloseTo(2 * Math.PI * Math.sqrt(0.9 / 10)); // 2R/g
  expect(T('disk', 1)).toBeCloseTo(2 * Math.PI * Math.sqrt(0.75 / 10)); // 3R/2g
  const best = 1.2 / Math.sqrt(12);
  expect(T('rod', 1.2, best)).toBeLessThan(T('rod', 1.2, best + 0.05));
  expect(T('rod', 1.2, best)).toBeLessThan(T('rod', 1.2, best - 0.05));
  BODIES.forEach(({ id }) => [10, 45, 90].forEach((deg) => {
    const b = body(id, 1, 0.5);
    const { T: small, real } = periods(b, deg);
    expect(real).toBeGreaterThan(small);
    expect(swing(b, deg)[Math.round(real / 0.01)]).toBeCloseTo((deg * Math.PI) / 180, 2); // back where it began
  }));
  const { T: small, real } = periods(body('bob', 1), 90);
  expect(real / small).toBeCloseTo(1.18, 2);
});

test('resonance: the peak is at the natural frequency, and drag lowers it', () => {
  const { f0 } = driven({ m: 1, f: 1, z: 0.05 });
  expect(f0).toBeCloseTo(1.007, 2);
  expect(DAMP.map(({ z }) => Number(driven({ m: 1, f: f0, z }).A.toFixed(3)))).toEqual([10, 5, 2]);
  expect(driven({ m: 1, f: 0.01, z: 0.05 }).A).toBeCloseTo(1, 2);
  expect(driven({ m: 1, f: 3, z: 0.05 }).A).toBeLessThan(0.2);
  expect(driven({ m: 1, f: f0, z: 0.05 }).lag).toBeCloseTo(Math.PI / 2);
});
