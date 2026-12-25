import { REGIONS, output, shares } from './WorldShareLab';
import { SITES, cost } from './MillSiteLab';

it('world-share-lab: matches the table and always adds to 100', () => {
  expect(shares(1750).rest).toBeCloseTo(73, 0);
  expect(shares(1860).europe).toBeCloseTo(53.2, 0);
  expect(shares(1900).us).toBeCloseTo(23.8, 1); // 23.6 of a column that adds to 99.0
  [1750, 1777, 1800, 1830, 1900].forEach((y) => expect(REGIONS.reduce((s, r) => s + shares(y)[r.id], 0)).toBeCloseTo(100));
  expect(output('rest', 1900, 1)).toBeLessThan(0.2);
  expect(output('rest', 1900, 8)).toBeGreaterThan(1);
});

it('mill-site-lab: the best site moves from river to coalfield to port', () => {
  const best = (...a) => SITES.filter((s) => cost(s, ...a)).sort((m, n) => cost(m, ...a).total - cost(n, ...a).total)[0].id;
  expect(best('water', 'road', 10)).toBe('river');
  expect(best('steam', 'road', 10)).toBe('coal');
  expect(best('steam', 'canal', 10)).toBe('coal');
  expect(best('steam', 'rail', 3)).toBe('port');
  expect(cost(SITES[1], 'steam', 'road', 10).total).toBe(60 + 20 + 40 + 20);
  expect(cost(SITES[2], 'water', 'road', 10)).toBeNull();
});
