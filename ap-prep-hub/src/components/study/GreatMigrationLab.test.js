import { REGIONS, STATES, US, YEARS, gap, share } from './GreatMigrationLab';

test('the four regions add up to the national count in every census', () => {
  YEARS.forEach((_, i) => expect(Object.values(REGIONS).reduce((sum, r) => sum + r[i], 0)).toBe(US[i]));
  Object.values(STATES).forEach((s) => expect(s).toHaveLength(YEARS.length));
});
test('the South’s share falls from 89% to 53%, about 8 million people below its 1910 share', () => {
  expect([share('South', 1), share('South', 7)].map(Math.round)).toEqual([89, 53]);
  expect(gap(1)).toBeCloseTo(0, 3);
  expect(gap(7) / 1e6).toBeCloseTo(8.13, 2);
});
