import { election } from './ElectoralLab';
import { countSeats } from './ThirdPartyLab';

it('electoral-lab: a popular vote winner can lose, and extra votes in a safe state change nothing', () => {
  const r = election(0, 24.5, false);
  expect([r.total, r.need, r.teal, r.amber]).toEqual([70, 36, 28, 42]);
  expect(r.popular).toBeCloseTo(6.46, 2);
  expect(election(0, 40.5, false)).toMatchObject({ teal: 28 });
  expect(election(0, 40.5, false).popular).toBeGreaterThan(r.popular);
  expect(election(2, 24.5, false).teal).toBe(40);
  expect(election(0, 24.5, true).teal).toBe(37);
});

it('electoral-lab: electors always add up and no state is ever tied', () => {
  for (let s = -10; s <= 10; s += 1) for (let a = 0.5; a <= 40.5; a += 1) for (const split of [true, false]) {
    const r = election(s, a, split);
    expect(r.teal + r.amber).toBe(70);
    expect(r.states.every((x) => x.lead !== 0)).toBe(true);
  }
});

it('third-party-lab: spread-out votes win nothing, packed votes win, proportional rules follow the votes', () => {
  expect(countSeats(0).won).toEqual({ teal: 6, amber: 4, third: 0 });
  expect(countSeats(18).won.third).toBe(0);
  expect(countSeats(18).fair.third).toBe(2);
  expect(countSeats(18, 'both', 'two').won.third).toBe(2);
  expect(countSeats(18, 'teal').won).toEqual({ teal: 3, amber: 7, third: 0 });
});

it('third-party-lab: votes and seats always add up', () => {
  for (let s = 0; s <= 30; s += 1) for (const f of ['both', 'teal']) for (const w of ['even', 'two']) {
    const r = countSeats(s, f, w);
    expect(r.share.teal + r.share.amber + r.share.third).toBeCloseTo(1);
    expect(r.share.third).toBeCloseTo(s / 100);
    expect(r.fair.teal + r.fair.amber + r.fair.third).toBe(10);
    expect(r.won.teal + r.won.amber + r.won.third).toBe(10);
    expect(r.districts.every((d) => d.teal >= 0 && d.amber >= 0)).toBe(true);
  }
});
