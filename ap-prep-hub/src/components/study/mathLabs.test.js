import { curve, makePlot, num } from './plot';
import { LIMITS, classify } from './LimitLab';
import { slopesAt } from './DerivativeLab';
import { AREAS, checkArea, verdict } from './RiemannLab';
import { euler, solution, EQUATIONS } from './SlopeFieldLab';
import { analyze, windowFor } from './RationalLab';
import { DATA, fitLine, fitQuadratic, fitExponential, bends } from './RegressionLab';
import { binomial, normalBetween } from './DistributionLab';
import { powerCalc } from './PowerLab';
import { SCENES } from './RelatedRatesLab';
import { MOTIONS, particleAt } from './ParticleLab';
import { LINEAR_FUNCS, estimate } from './LinearizationLab';
import { mvt } from './MvtLab';
import { candidates } from './CandidatesLab';
import { TRIOS, readAt } from './ThreeGraphsLab';
import { GOALS, optimum } from './OptimizeLab';
import { riemannPieces } from '../../utils/widgetSpec';

test('plot: scales, tidy numbers, and a pen that lifts at a pole', () => {
  const p = makePlot([-2, 2], [-5, 5], 100, 100);
  expect([p.X(0), p.Y(5), p.Y(-5)]).toEqual([50, 0, 100]);
  expect([num(2.5), num(-0.001), num(-3)]).toEqual(['2.5', '0', '−3']);
  expect(curve(p, (x) => 1 / x).match(/M/g)).toHaveLength(2);
});

test('limits: the stated one-sided limits are what the function really does', () => {
  LIMITS.filter((k) => Number.isFinite(k.L) && k.L !== null).forEach((k) => {
    expect(k.f(k.c - 1e-7)).toBeCloseTo(k.L, 4);
    expect(k.f(k.c + 1e-7)).toBeCloseTo(k.R, 4);
  });
  expect(LIMITS.map((k) => classify(k).kind)).toEqual(['removable', 'removable', 'jump', 'infinite', 'oscillating', 'continuous']);
});

test('derivative: secants close in on the tangent, except at a corner or vertical tangent', () => {
  expect(slopesAt('cubic', 2, 1e-4).secant).toBeCloseTo(3, 3);
  expect(slopesAt('cubic', 2, 1).secant).toBeCloseTo(16 / 3, 6);
  expect([slopesAt('abs', 0, 0.1).secant, slopesAt('abs', 0, -0.1).secant, slopesAt('abs', 0, 0.1).tangent]).toEqual([1, -1, null]);
  expect(slopesAt('root', 0, 1e-6).secant).toBeGreaterThan(1000);
});

test('riemann: antiderivatives are right, and every over/under claim holds', () => {
  AREAS.forEach((k) => expect(checkArea(k)).toBeCloseTo(0, 3));
  const wrong = AREAS.filter((k) => k.rise).flatMap((k) => ['left', 'right', 'midpoint', 'trapezoid'].flatMap((m) => [1, 4, 25].filter((n) => {
    const err = riemannPieces(k.f, 0, k.b, n, m).sum - k.g(k.b);
    const real = Math.abs(err) < 1e-8 ? 'exact' : err > 0 ? 'over' : 'under';
    return real !== verdict(k, m).size;
  }).map((n) => `${k.id} ${m} ${n}`)));
  expect(wrong).toEqual([]);
});

test('slope fields: Euler by hand, solutions against closed forms', () => {
  // dy/dx = x − y from (0, 1), Δx = 0.5: slopes −1, 0, so 1 → 0.5 → 0.5.
  expect(euler((x, y) => x - y, 0, 1, 0.5, 2)).toEqual([[0, 1], [0.5, 0.5], [1, 0.5]]);
  const end = (id, x0, y0, to) => { const s = solution(EQUATIONS.find((q) => q.id === id).f, x0, y0, to); return s[s.length - 1]; };
  expect(end('y', 0, 1, 1)[1]).toBeCloseTo(Math.E, 6);
  expect(end('diff', 0, 1, 2)[1]).toBeCloseTo(2 - 1 + 2 * Math.exp(-2), 6);
  expect(end('logistic', 0, 0.5, 4)[1]).toBeCloseTo(3 / (1 + 5 * Math.exp(-4)), 5);
  // A circle through (0, 2) ends at x = 2 instead of jumping below the axis.
  const c = end('circle', 0, 2, 4);
  expect(c[0]).toBeLessThan(2.03);
  // From any start, both ways: never off the circle, and it reaches the axis.
  const { f } = EQUATIONS.find((q) => q.id === 'circle');
  for (const [x0, y0] of [[-2, 1], [-3.5, 0.5], [1, -2.5], [3, 3], [0, -4]]) for (const to of [-4, 4]) {
    const s = solution(f, x0, y0, to);
    expect(Math.max(...s.map(([x, y]) => Math.abs(x * x + y * y - x0 * x0 - y0 * y0)))).toBeLessThan(0.02);
    expect(Math.hypot(x0, y0) > 4 || Math.abs(s[s.length - 1][1]) < 0.12).toBe(true);
  }
});

test('rational: zeros, holes, asymptotes and end behavior', () => {
  // (x − 2)(x + 2)/[(x − 2)(x + 1)]: the pack's worked example.
  const r = analyze(1, [2, -2], [2, -1]);
  expect(r.holes).toEqual([{ x: 2, y: 4 / 3 }]);
  expect(r.poles).toEqual([{ x: -1, mult: 1 }]);
  expect(r.zeros).toEqual([{ x: -2, mult: 1 }]);
  expect(r.end).toEqual({ type: 'horizontal', y: 1 });
  // (x + 2)(x − 1)/(x − 2) = x + 3 + 4/(x − 2).
  expect(analyze(1, [-2, 1], [2]).end).toEqual({ type: 'slant', m: 1, b: 3 });
  expect(analyze(2, [1, 1], [1]).holes).toEqual([{ x: 1, y: 0 }]);
  expect(analyze(4, [], [1, 1]).end.type).toBe('zero');
  // The branch between the asymptotes of −4/[x(x − 1)²] peaks at −27, so ±10 would hide it.
  expect(windowFor(analyze(-4, [], [0, 1, 1]), [], [-6, 0, 1, 6])).toBe(50);
  expect(windowFor(r, [2, -2], [-6, -1, 6])).toBe(10);
  expect(analyze(0.5, [-2, 1, 1], []).end).toEqual({ type: 'power', a: 0.5, n: 3 });
});

test('regression: exact data come back exactly, and the best model wins on each data set', () => {
  const xs = [1, 2, 3, 4, 6];
  const l = fitLine(xs.map((x) => [x, 3 - 2 * x]));
  expect([l.a, l.b, l.r].map((v) => +v.toFixed(8))).toEqual([3, -2, -1]);
  const q = fitQuadratic(xs.map((x) => [x, 2 * x * x - 5 * x + 1]));
  expect([q.a, q.b, q.c].map((v) => +v.toFixed(6))).toEqual([2, -5, 1]);
  const e = fitExponential(xs.map((x) => [x, 5 * 1.3 ** x]));
  expect([e.a, e.b].map((v) => +v.toFixed(8))).toEqual([5, 1.3]);
  const sse = (f, pts) => pts.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0);
  const grow = DATA.find((d) => d.id === 'growth').pts;
  expect(sse(fitExponential(grow).f, grow)).toBeLessThan(sse(fitLine(grow).f, grow) / 20);
});

test('regression: residuals are called curved only when they are', () => {
  const fits = { linear: fitLine, quadratic: fitQuadratic, exponential: fitExponential };
  const curved = DATA.flatMap((d) => Object.entries(fits).filter(([, make]) => bends(d.pts.map((p) => p[0]), d.pts.map(([x, y]) => y - make(d.pts).f(x)))).map(([m]) => `${d.id} ${m}`));
  expect(curved).toEqual(['growth linear', 'arc linear', 'arc exponential']);
});

test('distributions: textbook values', () => {
  expect(binomial(10, 0.7)[8]).toBeCloseTo(0.2335, 4);
  expect(binomial(60, 0.05).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10);
  expect(normalBetween(64.5, 2.5, 62, 67)).toBeCloseTo(0.6827, 4);
});

test('power: left mirrors right; two-sided at H0 rejects with probability alpha', () => {
  const at = (o) => powerCalc({ p0: 0.5, n: 100, alpha: 0.05, ...o }).power;
  expect(at({ pa: 0.4, tail: 'left' })).toBeCloseTo(at({ pa: 0.6 }), 6);
  expect(at({ pa: 0.5, tail: 'two' })).toBeCloseTo(0.05, 3);
  expect(at({ pa: 0.6, tail: 'two' })).toBeLessThan(at({ pa: 0.6 }));
});

test('related rates: each stated rate is what the length really does as the driver runs at the given rate', () => {
  // u is V/π for the cone and r³ = 3V/(4π) for the balloon.
  const du = { ladder: (g) => g, cone: (g) => g / Math.PI, balloon: (g) => (3 * g) / (4 * Math.PI) };
  const len = { ladder: 'y', cone: 'h', balloon: 'r' };
  Object.entries(SCENES).forEach(([id, k]) => {
    [k.u.min, k.u.value, k.u.max * 0.9].forEach((u) => {
      const dt = 1e-6; const g = k.given.value;
      const moved = (k.solve(u + du[id](g) * dt, g)[len[id]] - k.solve(u - du[id](g) * dt, g)[len[id]]) / (2 * dt);
      expect(moved).toBeCloseTo(k.solve(u, g).rate, 3);
    });
  });
  expect(SCENES.ladder.solve(5, 2)).toMatchObject({ y: 12, rate: -10 / 12 });
  expect(SCENES.cone.solve(8, 6).rate).toBeCloseTo(3 / (2 * Math.PI), 9);
});

test('particle: v and a are the derivatives, and speeding up means the same sign', () => {
  MOTIONS.forEach((m) => [0.3, 1.4, 2.7, 4.1].forEach((t) => {
    expect((m.x(t + 1e-5) - m.x(t - 1e-5)) / 2e-5).toBeCloseTo(m.v(t), 4);
    expect((m.v(t + 1e-5) - m.v(t - 1e-5)) / 2e-5).toBeCloseTo(m.a(t), 4);
  }));
  MOTIONS.forEach((m) => m.zeros.forEach((z) => expect(Math.min(Math.abs(m.v(z)), Math.abs(m.a(z)))).toBeLessThan(1e-9)));
  expect([0, 1, 1.5, 2, 2.5, 4].map((t) => particleAt('cubic', t).change)).toEqual(['down', 'rest', 'up', 'steady', 'down', 'up']);
});

test('tangent line estimates: the bend predicts over or under', () => {
  LINEAR_FUNCS.forEach((k) => {
    expect((k.f(k.a + 1e-5) - k.f(k.a - 1e-5)) / 2e-5).toBeCloseTo(k.fp(k.a), 4);
    expect((k.fp(k.a + 1e-5) - k.fp(k.a - 1e-5)) / 2e-5).toBeCloseTo(k.fpp(k.a), 4);
    const wrong = [];
    for (let a = k.dom[0]; a <= k.dom[1]; a += 0.25) {
      for (let x = k.dom[0]; x <= k.dom[1]; x += 0.25) {
        const e = estimate(k.id, a, x);
        if (a !== x && e.bend && e.kind !== (e.bend === 'up' ? 'under' : 'over')) wrong.push([a, x, e.kind]);
      }
    }
    expect(wrong).toEqual([]);
  });
  expect(estimate('root', 4, 5)).toMatchObject({ line: 2.25, kind: 'over' });
});

test('mean value theorem: every c, and the cases where the hypotheses fail', () => {
  expect(mvt('cubic', -2, 2).cs.map((c) => c.toFixed(4))).toEqual(['-1.1547', '1.1547']);
  expect(mvt('square', 1, 3)).toMatchObject({ slope: 4, applies: true });
  expect(mvt('square', 1, 3).cs[0]).toBeCloseTo(2, 6);
  expect(mvt('root', 0, 9).cs[0]).toBeCloseTo(2.25, 6);
  expect(mvt('abs', -1, 2)).toMatchObject({ applies: false, cs: [] });
  expect(mvt('abs', 0, 2)).toMatchObject({ applies: true, every: true });
  expect(mvt('cbrt', -1, 1).cs.map((c) => c.toFixed(3))).toEqual(['-0.192', '0.192']);
  expect(mvt('cbrt', -1, 1).applies).toBe(false);
});

test('candidates test: ties, endpoints, and open intervals with nothing to find', () => {
  expect(candidates('cubic', -1, 4)).toMatchObject({ max: [4], min: [-1, 2] });
  expect(candidates('cubic', -1, 3).max).toEqual([0, 3]);
  expect(candidates('cubic', -1, 4, false)).toMatchObject({ max: [], min: [2] });
  expect(candidates('cubic', -0.5, 2.5, false)).toMatchObject({ max: [0], min: [2] });
  expect(candidates('cusp', -1, 3).min).toEqual([0]);
});

test('three graphs: derivatives are right, and each special point is what it claims', () => {
  TRIOS.forEach((k) => [0.7, 1.3, 2.2].forEach((x) => {
    expect((k.f(x + 1e-5) - k.f(x - 1e-5)) / 2e-5).toBeCloseTo(k.fp(x), 4);
    expect((k.fp(x + 1e-5) - k.fp(x - 1e-5)) / 2e-5).toBeCloseTo(k.fpp(x), 4);
  }));
  expect([readAt('cubic', -1).extremum, readAt('cubic', 1).extremum]).toEqual(['max', 'min']);
  expect(readAt('quartic', 0)).toMatchObject({ extremum: 'neither', inflection: true });
  expect(readAt('quartic', 3).extremum).toBe('min');
  expect(readAt('cusp', 0)).toMatchObject({ extremum: 'min', exists: false, inflection: false });
  expect(readAt('sine', Math.PI)).toMatchObject({ extremum: null, inflection: true, rise: -1 });
});

test('optimization: the stated best is the best on the whole domain', () => {
  GOALS.forEach((k) => {
    expect(k.fp(k.best)).toBeCloseTo(0, 6);
    const all = Array.from({ length: 1001 }, (_, i) => k.f(k.dom[0] + ((k.dom[1] - k.dom[0]) * i) / 1000));
    const sign = k.goal === 'max' ? 1 : -1;
    expect(Math.max(...all.map((v) => sign * v))).toBeLessThanOrEqual(sign * k.f(k.best) + 1e-9);
  });
  expect([optimum('fence', 100).value, optimum('box', 2).value]).toEqual([20000, 128]);
  expect(optimum('can', 5.4)).toMatchObject({ done: true, slope: 0 });
});
