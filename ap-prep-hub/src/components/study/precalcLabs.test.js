import { plain } from './plot';
import { traceAt } from './TraceLab';
import { conic } from './ConicLab';
import { vectors } from './VectorLab';
import { MATRICES, apply, det, inverse } from './TransformLab';
import { transitions } from './MarkovLab';

describe('trace-lab', () => {
  it('finds position, direction and slope', () => {
    expect(traceAt('parabola', 2)).toMatchObject({ x: 4, y: -1, dir: 'up', rx: 2, ry: 1, slope: 0.5 });
    expect(traceAt('parabola', 4)).toMatchObject({ x: 0, y: 1, dir: 'left and up', slope: null });
    expect(traceAt('segment', 4)).toMatchObject({ x: 5, y: 0, dir: 'right and down', slope: -0.5 });
    expect(traceAt('circle', Math.PI / 4).dir).toBe('left and up');
    expect(traceAt('clockwise', Math.PI / 4).dir).toBe('left and down');
    expect(traceAt('hyperbola', Math.PI / 2).x).toBeNull();
    expect(traceAt('hyperbola', Math.PI).x).toBeCloseTo(-2);
  });
});

describe('conic-lab', () => {
  it('writes the equation and features', () => {
    expect(plain(conic({ kind: 'ellipse', h: 1, k: -1, a: 4, b: 2 }).eq)).toBe('(x − 1)²/16 + (y + 1)²/4 = 1');
    const hx = conic({ kind: 'hyperbola-x', h: 1, k: 2, a: 2, b: 3 });
    expect(plain(hx.eq)).toBe('(x − 1)²/4 − (y − 2)²/9 = 1');
    expect(hx.rows.map((r) => r.map(plain))).toEqual([['Center', '(1, 2)'], ['Vertices', '(−1, 2) and (3, 2)'], ['Asymptotes', 'y − 2 = ±1.5(x − 1)']]);
    expect(plain(conic({ kind: 'hyperbola-y', h: 0, k: 0, a: 1, b: 2 }).eq)).toBe('y²/4 − x² = 1');
    expect(plain(conic({ kind: 'parabola-x', h: -2, k: 3, a: -1 }).eq)).toBe('x + 2 = −(y − 3)²');
  });
});

describe('vector-lab', () => {
  it('adds, dots and measures the angle', () => {
    expect(vectors([3, 4], [4, -3])).toMatchObject({ sum: [7, 1], mu: 5, mv: 5, dot: 0 });
    expect(vectors([3, 4], [4, -3]).angle).toBeCloseTo(90);
    expect(vectors([1, 0], [-2, 0]).angle).toBeCloseTo(180);
    expect(vectors([0, 0], [1, 1]).angle).toBeNull();
  });
});

describe('transform-lab', () => {
  it('inverts every preset but the flat one', () => {
    expect(MATRICES.filter(({ m }) => !inverse(m)).map(({ id }) => id)).toEqual(['flatten']);
    MATRICES.filter(({ id }) => id !== 'flatten').forEach(({ m }) => {
      const [x, y] = apply(inverse(m), apply(m, [3, -2]));
      expect(x).toBeCloseTo(3);
      expect(y).toBeCloseTo(-2);
    });
    expect(det([2, 0, 0, 1.5])).toBe(3);
    expect(apply([0, -1, 1, 0], [1, 0])).toEqual([0, 1]);
  });
});

describe('markov-lab', () => {
  it('steps toward the steady state', () => {
    const r = transitions({ stayBuy: 0.8, stayBring: 0.7, start: 0.2 });
    expect(r.shares[1]).toBeCloseTo(0.4);
    expect(r.shares[2]).toBeCloseTo(0.5);
    expect(r.steady).toBeCloseTo(0.6);
    expect(r.shares[12]).toBeCloseTo(0.6, 2);
    expect(transitions({ stayBuy: 1, stayBring: 1, start: 0.3 }).steady).toBeNull();
  });
});
