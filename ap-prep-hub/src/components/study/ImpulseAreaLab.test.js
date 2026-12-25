import { impulse } from './ImpulseAreaLab';

test('impulse is the integral of the force and momentum is p0 + J', () => {
  expect(impulse('linear', 3, 0)).toEqual({ F: 12, J: 18, p: 18, v: 9 });
  expect(impulse('square', 3, -6)).toEqual({ F: 9, J: 9, p: -3, v: -1.5 });
  expect(impulse('falling', 3, 1)).toEqual({ F: 0, J: 18, p: 20, v: 10 });
  expect(impulse('falling', 5, 0).J).toBe(10);
});

test('the slope of p(t) is the force', () => {
  ['constant', 'linear', 'square', 'falling'].forEach((id) => {
    const slope = (impulse(id, 2.001, 3).p - impulse(id, 1.999, 3).p) / 0.002;
    expect(slope).toBeCloseTo(impulse(id, 2, 3).F, 3);
  });
});
