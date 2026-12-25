import { START, TOWNS, WEEKS, isBanned, spread } from './PamphletLab';

const reached = (at, w = WEEKS) => at.filter((t) => t <= w).length;

test('presses beat hand copying, and bans slow the spread', () => {
  const byHand = spread(0, 0, false);
  const some = spread(30, 0);
  const many = spread(60, 0);
  expect(byHand[START]).toBe(0);
  expect(reached(byHand)).toBeLessThan(reached(some) / 2);
  expect(reached(many, 10)).toBeGreaterThanOrEqual(reached(some, 10));
  expect(reached(spread(30, 80))).toBeLessThan(reached(some));
  expect(TOWNS.filter((_, i) => isBanned(i, 0))).toHaveLength(0);
});
