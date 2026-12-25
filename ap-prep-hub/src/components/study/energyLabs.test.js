import { FORCES, work } from './WorkLab';
import { WELLS, release, turning } from './WellLab';
import { integrate } from '../../utils/widgetSpec';

it('work-lab: the work formula is the integral of the force', () => {
  FORCES.forEach(({ F, W }) => expect(W(4)).toBeCloseTo(integrate(F, 0, 4), 3));
  expect(work('linear', 3, 1)).toMatchObject({ F: 12, W: 18, v: 6, P: 72 });
  expect(work('falling', 5, 5)).toMatchObject({ F: -8, W: 10, v: 2, P: -16 });
});

it('well-lab: force is minus the slope of U', () => {
  WELLS.forEach(({ U, F }) => [-2.3, -1, 0.4, 2.9].forEach((x) => expect(F(x)).toBeCloseTo(-(U(x + 1e-5) - U(x - 1e-5)) / 2e-5, 4)));
});

it('well-lab: the motion stays between the turning points and reaches both', () => {
  [['spring', 2.5], ['double', 2.4], ['double', -2.5], ['double', 0.3], ['double', -1]].forEach(([id, x0]) => {
    const xs = release(id, x0);
    const [lo, hi] = turning(id, x0);
    expect(Math.min(...xs)).toBeCloseTo(lo, 2);
    expect(Math.max(...xs)).toBeCloseTo(hi, 2);
  });
  expect(release('double', 0).every((x) => x === 0)).toBe(true);
});
