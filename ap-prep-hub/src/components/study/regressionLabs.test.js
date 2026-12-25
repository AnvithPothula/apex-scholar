import { SETS, cloud } from './CorrLab';
import { BEST, PTS, ssr } from './SquaresLab';
import { fitLine } from './RegressionLab';

it('corr-lab: the cloud has the correlation on the slider and stays on the graph', () => {
  [-1, -0.8, -0.05, 0, 0.35, 0.9, 1].forEach((r) => {
    const pts = cloud(r);
    expect(fitLine(pts).r).toBeCloseTo(r, 10);
    expect(pts.flat().every((v) => v > 0.2 && v < 9.8)).toBe(true);
  });
});

it('corr-lab: Anscombe’s four sets share r and the line', () => {
  SETS.map((s) => fitLine(s.pts)).forEach((m) => {
    expect(m.r).toBeCloseTo(0.816, 2);
    expect(m.a).toBeCloseTo(3, 1);
    expect(m.b).toBeCloseTo(0.5, 2);
  });
});

it('squares-lab: no nearby line beats the least-squares line, and r² is the share explained', () => {
  const low = ssr(BEST.a, BEST.b);
  [[0.1, 0], [-0.1, 0], [0, 0.05], [0, -0.05]].forEach(([da, db]) => expect(ssr(BEST.a + da, BEST.b + db)).toBeGreaterThan(low));
  expect(BEST.f(4)).toBeCloseTo(6);
  expect(1 - low / ssr(6, 0)).toBeCloseTo(BEST.r ** 2);
  expect(PTS).toHaveLength(7);
});
