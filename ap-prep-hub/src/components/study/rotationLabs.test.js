import { balance, torque } from './TorqueLab';
import { spin } from './SpinLab';

it('torque-lab: only the perpendicular part turns the bar', () => {
  expect(torque(40, 0.25, 30).tau).toBeCloseTo(5);
  expect(torque(40, 0.25, 150).tau).toBeCloseTo(5);
  expect(torque(40, 0.25, 90).arm).toBeCloseTo(0.25);
  expect(torque(40, 0.25, 180).tau).toBeCloseTo(0);
});

it('torque-lab: a beam balances when mass times distance matches', () => {
  expect(balance({ mL: 3, xL: 1, mR: 2, xR: 1.5 })).toEqual({ left: 30, right: 30, net: 0, support: 70 });
  expect(balance({ mL: 3, xL: 1, mR: 2, xR: 1 }).net).toBe(10);
});

it('spin-lab: angular acceleration is torque over rotational inertia', () => {
  const s = spin({ F: 6, m: 1, r: 0.3, t: 4 });
  expect(s.I).toBeCloseTo(0.23);
  expect(s.alpha).toBeCloseTo(0.3 / 0.23);
  expect(s.omega ** 2).toBeCloseTo(2 * s.alpha * s.theta);
  expect(s.v).toBeCloseTo(0.3 * s.omega);
});
