import { USES, bestUse, edges, riverFactor } from './RingLab';
import { plan } from './SurveyLab';

test('the rings are where the highest bidder changes', () => {
  [0.8, 1, 2].forEach((cost) => {
    const e = edges(cost);
    USES.forEach((u, i) => {
      expect(bestUse(e[i] - 0.05, cost)).toBe(u);
      expect(bestUse(e[i] + 0.05, cost)).toBe(USES[i + 1] || null);
    });
  });
  expect(edges(1).map((v) => Number(v.toFixed(1)))).toEqual([6, 8.9, 14.3, 31.3]);
  expect(edges(2)[3]).toBeCloseTo(edges(1)[3] / 2, 8);
});

test('the river makes land along it act closer and never farther', () => {
  expect(riverFactor(0)).toBeCloseTo(0.35, 8);
  expect(riverFactor(Math.PI / 2)).toBe(1);
  for (let a = 0; a < 6.3; a += 0.05) {
    // brute force: walk to the river at any point u, then float to the city
    const [x, y] = [Math.cos(a), Math.sin(a)];
    let best = 1;
    for (let u = -1; u <= 1; u += 0.001) best = Math.min(best, Math.hypot(x - u, y) + 0.35 * Math.abs(u));
    expect(riverFactor(a)).toBeCloseTo(best, 2);
  }
});

test('long lots give every farm the river, and a village means longer walks except on long lots', () => {
  expect(['metes', 'grid', 'long'].map((m) => plan(m, 'farm').river)).toEqual([4, 4, 12]);
  expect(['metes', 'grid', 'long'].map((m) => plan(m, 'farm').pattern)).toEqual(['dispersed', 'dispersed', 'linear']);
  ['metes', 'grid', 'long'].forEach((m) => {
    const [own, village] = [plan(m, 'farm'), plan(m, 'village')];
    expect(own.farms).toHaveLength(12);
    expect(village.walk > own.walk).toBe(m !== 'long');
    expect(village.neighbor).toBeLessThan(own.neighbor);
  });
});
