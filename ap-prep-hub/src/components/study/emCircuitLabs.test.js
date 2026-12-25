import { RAD, density } from './CurrentDensityLab';
import { branches } from './RCBranchLab';

test('current inside r is the integral of J over the rings', () => {
  ['even', 'center', 'edge'].forEach((shape) => {
    [0.7, 1.4, RAD].forEach((r) => {
      const n = 4000;
      let sum = 0;
      for (let i = 0; i < n; i += 1) { const x = ((i + 0.5) * r) / n; sum += density({ shape, J0: 3, r: x }).J * 2 * Math.PI * x * (r / n); }
      expect(density({ shape, J0: 3, r }).inside).toBeCloseTo(sum, 4);
    });
  });
  expect(density({ shape: 'center', J0: 3, r: RAD }).inside).toBeCloseTo(4 * Math.PI);
  // "Half of the current is in the outer fifth of the radius."
  expect(density({ shape: 'edge', J0: 3, r: 0.8 * RAD }).inside / density({ shape: 'edge', J0: 3, r: RAD }).inside).toBeCloseTo(0.51, 2);
});

test('a capacitor beside a resistor obeys both of Kirchhoff’s rules and dq/dt = I', () => {
  const s = (mode, t) => branches({ mode, R1: 2, R2: 4, C: 100, t });
  expect(s('close', 0)).toMatchObject({ V: 0, I1: 6, I2: 0, Ic: 6 });
  expect(s('close', 0).tau).toBeCloseTo(133.33, 1);
  expect(s('close', 1e6).V).toBeCloseTo(8);
  expect(s('close', 1e6).Ic).toBeCloseTo(0);
  expect(s('open', 0)).toMatchObject({ V: 8, I1: 0, I2: 2, Ic: -2, tau: 400 });
  ['close', 'open'].forEach((m) => [30, 200].forEach((t) => {
    const slope = (s(m, t + 0.01).V - s(m, t - 0.01).V) / 0.02; // V/ms; C dV/dt in μA·10³ = mA
    expect((100 * slope)).toBeCloseTo(s(m, t).Ic, 4);
  }));
  expect(12 - 2 * s('close', 50).I1 - s('close', 50).V).toBeCloseTo(0);
});
