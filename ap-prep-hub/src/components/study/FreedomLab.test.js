import { MEASURES, SCORES, score } from './FreedomLab';

test('ten editions for each country, inside Freedom House’s scales', () => {
  Object.values(SCORES).forEach((c) => {
    expect([c.pr.length, c.cl.length]).toEqual([10, 10]);
    expect(Math.min(...c.pr)).toBeGreaterThanOrEqual(-4);
    expect(Math.max(...c.pr)).toBeLessThanOrEqual(MEASURES.pr.max);
    expect(Math.min(...c.cl)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...c.cl)).toBeLessThanOrEqual(MEASURES.cl.max);
  });
});

// The totals Freedom House prints next to the two parts.
test('the parts add up to the published totals', () => {
  const totals = {
    china: [15, 14, 11, 10, 9, 9, 9, 9, 9, 9], iran: [17, 18, 18, 17, 16, 14, 12, 11, 11, 10],
    mexico: [65, 62, 63, 62, 61, 60, 60, 60, 59, 58], nigeria: [50, 50, 50, 47, 45, 43, 43, 44, 44, 44],
    russia: [20, 20, 20, 20, 20, 19, 16, 13, 12, 12], uk: [95, 94, 93, 94, 93, 93, 93, 91, 92, 92],
  };
  Object.entries(totals).forEach(([id, t]) => expect(t.map((_, i) => score(id, 'both', 2017 + i))).toEqual(t));
});
