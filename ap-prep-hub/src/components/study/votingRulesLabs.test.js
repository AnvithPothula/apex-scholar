import { VOTES, proportional } from './VotesSeatsLab';
import { outcomes } from './PresidentRulesLab';

test('real seats and votes add up', () => {
  Object.values(VOTES).forEach(({ rows, seats }) => {
    expect(rows.reduce((s, r) => s + r[2], 0)).toBe(seats);
    expect(rows.reduce((s, r) => s + r[1], 0)).toBeCloseTo(100, 0);
  });
});

test('proportional seats', () => {
  [0, 3, 5, 10].forEach((t) => Object.keys(VOTES).forEach((id) => expect(proportional(id, t).seats.reduce((a, b) => a + b, 0)).toBe(VOTES[id].seats)));
  expect(proportional('uk', 0).seats[0]).toBe(219); // 33.7% of 650
  expect(proportional('uk', 3).seats[5]).toBe(0); // SNP under 3%
  expect(Math.max(...proportional('uk', 10).seats)).toBeLessThan(326);
  expect(proportional('russia', 5).seats[0]).toBeGreaterThan(225);
  expect(proportional('russia', 5).seats[0]).toBeLessThan(349);
});

test('one race, three rules', () => {
  const o = outcomes({ a: 40, b: 34, spread: 20, move: 70 });
  expect([o.mexico, o.runoff.winner, o.runoff.round, o.nigeria.winner]).toEqual(['A', 'B', 2, null]);
  expect(o.b2).toBeCloseTo(52.2);
  expect(outcomes({ a: 55, b: 33, spread: 24, move: 100 })).toMatchObject({ mexico: 'A', runoff: { winner: 'A', round: 1 }, nigeria: { winner: 'A' } });
  expect(outcomes({ a: 34, b: 40, spread: 30, move: 0 })).toMatchObject({ mexico: 'B', runoff: { winner: 'A' }, nigeria: { winner: 'B' } });
  for (let a = 34; a <= 60; a += 1) for (let b = 33; b <= 40; b += 1) if (outcomes({ a, b, spread: 24, move: 0 }).c > Math.min(a, b)) throw new Error('C is not third');
});
