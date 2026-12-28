import { VOTE, rows } from './RightsVoteLab';
import { STATES, averageRise } from './VoterRollLab';
import { MISTAKE, START as V0, TROOPS } from './VietnamLab';
import { INFLATION, JOBLESS, START, state } from './StagflationLab';

it('rights-vote-lab: the groups add up to 73–27 and 290–130, and region explains more than party', () => {
  const total = (c, by) => rows(c, by).reduce(([y, n], r) => [y + r.yes, n + r.no], [0, 0]);
  ['party', 'region', 'both'].forEach((by) => { expect(total('senate', by)).toEqual([73, 27]); expect(total('house', by)).toEqual([290, 130]); });
  Object.keys(VOTE).forEach((c) => {
    const gap = (by) => Math.abs(rows(c, by)[0].percent - rows(c, by)[1].percent);
    expect(gap('region')).toBeGreaterThan(80);
    expect(gap('party')).toBeLessThan(20);
    const [d, r] = rows(c, 'party');
    const both = rows(c, 'both');
    expect(r.percent).toBeGreaterThan(d.percent); // Republicans overall…
    expect(both[2].percent).toBeGreaterThan(both[3].percent); // …but Democrats outside the South
    expect(both[0].percent).toBeGreaterThan(both[1].percent); // …and in it
  });
});

it('voter-roll-lab: Black registration rose in every state, most where the act applied', () => {
  STATES.forEach((s) => expect(s.black[1]).toBeGreaterThan(s.black[0]));
  expect(averageRise('yes')).toBeCloseTo(28.2, 1);
  expect(averageRise('no')).toBeCloseTo(12.3, 1);
});

it('vietnam-lab: fourteen years, a peak in 1968, and opinion only sours', () => {
  expect(TROOPS).toHaveLength(14);
  expect(V0 + TROOPS.indexOf(Math.max(...TROOPS))).toBe(1968);
  const polls = Object.values(MISTAKE);
  expect([...polls].sort((a, b) => a - b)).toEqual(polls);
});

it('stagflation-lab: one value a year, and stagflation is a problem of the 1970s, not the 1960s', () => {
  expect([INFLATION.length, JOBLESS.length]).toEqual([24, 24]);
  const years = INFLATION.map((_, i) => START + i).filter((y) => state(y).stag);
  expect(years).toEqual([1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982]);
});
