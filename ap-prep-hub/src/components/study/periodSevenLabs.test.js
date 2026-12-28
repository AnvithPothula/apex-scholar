import { VOTES, tally } from './LeagueVoteLab';
import { COUNTRIES, LAWS, drop } from './QuotaLab';
import { REAL, margin } from './MarginLab';
import { FIRST, OUT, WORKING } from './JobsLab';

it('league-vote-lab: the three real votes fail, and seven more Democrats would have passed it in 1920', () => {
  expect(VOTES.map((v) => { const t = tally(v); return [t.y, t.n, t.passes]; })).toEqual([[39, 55, false], [38, 53, false], [49, 35, false]]);
  const march = VOTES[2];
  expect(tally(march).need).toBe(56);
  expect([6, 7].map((n) => tally(march, n).passes)).toEqual([false, true]);
  expect(tally(march, 23)).toMatchObject({ y: 72, n: 12 });
});

it('quota-lab: the 1890 census cut Italy far more than Germany', () => {
  const [italy, , , , uk, germany] = COUNTRIES;
  expect(Math.round(drop(italy, 1))).toBe(91);
  expect(Math.round(drop(germany, 1))).toBe(24);
  expect(drop(uk, 2)).toBeLessThan(0); // Britain and Ireland gained in the end
  LAWS.forEach((l, i) => expect(COUNTRIES.reduce((s, c) => s + c.q[i], 0)).toBeLessThan(l.total));
  COUNTRIES.forEach((c) => c.q.forEach((q) => expect(q).toBeLessThan(84000))); // fits the bars
});

it('margin-lab: with 10% down, a 10% rise doubles your money and a 10% fall wipes it out', () => {
  expect(margin(10, 10).gain).toBeCloseTo(100);
  expect(margin(10, -10).left).toBeCloseTo(0);
  expect(margin(100, -40).gain).toBeCloseTo(-40);
  expect(REAL.map((r) => r.change)).toEqual([-40, -89]);
  expect(margin(10, -89).left).toBeCloseTo(-790);
});

it('jobs-lab: one number for each year, highest in 1933, and the two counts agree during the war', () => {
  expect([OUT.length, WORKING.length]).toEqual([17, 17]);
  expect(FIRST + OUT.indexOf(Math.max(...OUT))).toBe(1933);
  expect(OUT[1938 - FIRST]).toBeGreaterThan(OUT[1937 - FIRST]);
  OUT.forEach((v, i) => expect(WORKING[i]).toBeLessThanOrEqual(v));
  expect(WORKING.slice(-4)).toEqual(OUT.slice(-4));
});
