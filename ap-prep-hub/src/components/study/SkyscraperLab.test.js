import { tower, wallAt } from './SkyscraperLab';

test('walls match the Monadnock Building; a frame keeps the ground floor open at any height', () => {
  expect(wallAt('walls', 0)).toBe(1.5);
  expect(tower({ kind: 'walls', floors: 16 }).wall).toBeCloseTo(6, 9);
  expect(tower({ kind: 'walls', floors: 16 }).open).toBeCloseTo(0.64, 9);
  expect(tower({ kind: 'walls', floors: 40 }).open).toBeLessThan(0.35);
  expect(tower({ kind: 'frame', floors: 40 })).toEqual(tower({ kind: 'frame', floors: 2 }));
});
