import { coil, flux } from './FluxLab';
import { lr } from './LRLab';
import { lc } from './LCLab';

const slope = (f, t, h = 1e-6) => (f(t + h) - f(t - h)) / (2 * h);

test('flux depends on the angle to the area vector', () => {
  expect(flux({ B: 0.4, A: 0.05, deg: 60 })).toBeCloseTo(10);
  expect(flux({ B: 0.4, A: 0.05, deg: 90 })).toBeCloseTo(0);
  expect(flux({ B: 0.4, A: 0.05, deg: 180 })).toBeCloseTo(-20);
});

test('the emf of a turning coil is −N times the slope of its flux', () => {
  const c = { B: 0.4, N: 40, f: 2 };
  [0.03, 0.11, 0.4].forEach((t) => expect(coil({ ...c, t }).emf).toBeCloseTo(-40 * slope((x) => coil({ ...c, t: x }).flux / 1000, t), 4));
  expect(coil({ ...c, t: 0 }).peak).toBeCloseTo(4.02, 2);
});

test('an LR circuit obeys the loop rule', () => {
  const s = { R: 4, L: 2 };
  expect(lr({ mode: 'on', ...s, t: 0 })).toMatchObject({ tau: 0.5, I: 0, V: 12 });
  expect(lr({ mode: 'on', ...s, t: 0.5 }).I).toBeCloseTo(3 * 0.632, 2);
  expect(lr({ mode: 'off', ...s, t: 0.5 }).I).toBeCloseTo(3 * 0.368, 2);
  ['on', 'off'].forEach((mode) => [0.1, 0.7, 2].forEach((t) => {
    const n = lr({ mode, ...s, t });
    expect(n.VR + n.V).toBeCloseTo(mode === 'on' ? 12 : 0);
    expect(n.V).toBeCloseTo(2 * slope((x) => lr({ mode, ...s, t: x }).I, t), 4);
  }));
});

test('an LC circuit keeps its energy and oscillates at 1/√(LC)', () => {
  const s = { C: 100, L: 10 };
  expect(lc({ ...s, t: 0 })).toMatchObject({ Q: 1000, q: 1000, I: 0 });
  expect(lc({ ...s, t: 0 }).w).toBeCloseTo(1000);
  expect(lc({ ...s, t: 0 }).peak).toBeCloseTo(1);
  [0, 0.8, 2, 5].forEach((t) => {
    const n = lc({ ...s, t });
    expect(n.UC + n.UL).toBeCloseTo(n.U);
    expect(n.I).toBeCloseTo(-slope((x) => lc({ ...s, t: x }).q / 1000, t, 1e-4), 4); // mC per ms is A
  });
});
