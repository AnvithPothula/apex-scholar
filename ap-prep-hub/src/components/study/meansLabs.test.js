import { tCdf, tPdf, tStar, tTest } from './TLab';
import { pairs } from './PairsLab';

describe('t-lab', () => {
  it('matches the t table', () => {
    [[95, 2, 4.303], [95, 4, 2.776], [90, 9, 1.833], [99, 15, 2.947], [95, 24, 2.064], [99, 60, 2.66], [95, 1, 12.706]]
      .forEach(([c, df, want]) => expect(tStar(c, df)).toBeCloseTo(want, 3));
    expect(tCdf(0, 7)).toBe(0.5);
    expect(tCdf(-2.131, 15)).toBeCloseTo(0.025, 4);
    expect(tCdf(1, 1)).toBeCloseTo(0.75, 6);
    expect(tPdf(0, 1)).toBeCloseTo(1 / Math.PI, 8);
  });
  it('runs a one-sample test', () => {
    const base = { mean: 7.5, mu0: 8, s: 1.2, n: 16 };
    const less = tTest({ ...base, tail: 'less' });
    expect(less.t).toBeCloseTo(-1.6667, 3);
    expect(less.p).toBeCloseTo(0.0581, 3);
    expect(tTest({ ...base, tail: 'greater' }).p).toBeCloseTo(1 - less.p, 8);
    expect(tTest({ ...base, tail: 'two' }).p).toBeCloseTo(2 * less.p, 8);
    expect(tTest({ mean: 9.5, mu0: 8, s: 0.5, n: 100, tail: 'greater' }).p).toBeLessThan(1e-6);
  });
});

describe('pairs-lab', () => {
  it('keeps the paired result whatever the spread between students', () => {
    const [a, b] = [pairs({ spread: 1, gain: 3 }), pairs({ spread: 15, gain: 3 })];
    expect(a.gain).toBeCloseTo(3, 10);
    expect(a.paired.se).toBeCloseTo(b.paired.se, 10);
    expect(b.two.se).toBeGreaterThan(3 * a.two.se);
    expect(b.paired.p).toBeLessThan(0.05);
    expect(b.two.p).toBeGreaterThan(0.05);
  });
  it('has df between n − 1 and 2n − 2 for two samples', () => {
    [1, 8, 15].forEach((spread) => {
      const { df } = pairs({ spread, gain: 2 }).two;
      expect(df).toBeGreaterThanOrEqual(9);
      expect(df).toBeLessThanOrEqual(18);
    });
  });
});
