import { f, net } from './NetAreaLab';
import { SUBS, sides } from './UsubLab';
import { area, limit } from './ImproperLab';
import { integrate } from '../../utils/widgetSpec';

describe('integral labs', () => {
  it('finds signed area from geometry', () => {
    expect(net(0, 2)).toEqual({ up: 4, down: 0, value: 4 });
    expect(net(0, 5).value).toBeCloseTo(2, 9);
    expect(net(3, 6)).toMatchObject({ down: 4, value: -4 });
    expect(net(6, 10).value).toBeCloseTo(2 * Math.PI, 9);
    expect(net(10, 0).value).toBeCloseTo(-(1 + 2 * Math.PI), 9);
    expect(net(4, 4).up - net(4, 4).down).toBe(0);
    for (const [a, b] of [[0.5, 3.5], [2.5, 6], [6.5, 9], [1, 8]]) expect(net(a, b).value).toBeCloseTo(integrate(f, a, b), 1);
  });
  it('keeps the area the same under substitution', () => {
    SUBS.forEach((k) => [0.3, 1, k.b].forEach((x) => {
      const { left, right } = sides(k, x);
      expect(left).toBeCloseTo(right, 3);
      expect(right).toBeCloseTo(k.F(k.u(x)) - k.F(k.u(0)), 3);
      expect(k.f(x)).toBeCloseTo(k.g(k.u(x)) * k.du(x), 9);
    }));
  });
  it('knows which improper integrals converge', () => {
    expect(area(2, 10)).toBeCloseTo(0.9, 9);
    expect(area(1, Math.E)).toBeCloseTo(1, 9);
    expect(area(0.5, 0.25)).toBeCloseTo(1, 9);
    expect([limit(2, 'tail'), limit(1, 'tail'), limit(0.5, 'tail')]).toEqual([1, Infinity, Infinity]);
    expect([limit(0.5, 'spike'), limit(1, 'spike'), limit(2, 'spike')]).toEqual([2, Infinity, Infinity]);
  });
});
