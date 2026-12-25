import { margin, poll } from './PollLab';
import { economy } from './EconomyLab';

describe('poll-lab', () => {
  it('uses the 1/√n margin and calls a tie when the ranges overlap', () => {
    expect(margin(100)).toBe(10);
    expect(margin(2500)).toBe(2);
    expect(poll({ truth: 52, n: 1000 })).toMatchObject({ yes: 52, no: 48, verdict: 'tie', hit: true });
    expect(poll({ truth: 55, n: 1000 }).verdict).toBe('yes');
    expect(poll({ truth: 45, n: 1000 }).verdict).toBe('no');
  });
  it('keeps the bias however many people are polled', () => {
    expect(poll({ truth: 48, n: 5000, sample: 'optin' })).toMatchObject({ yes: 56, verdict: 'yes', hit: false });
    expect(poll({ truth: 48, n: 5000, wording: 'loaded' }).hit).toBe(false);
    expect(poll({ truth: 48, n: 100, sample: 'optin' }).hit).toBe(true);
  });
});

describe('economy-lab', () => {
  it('returns to both goals when the policy matches the problem', () => {
    expect(economy({ start: 'recession' })).toMatchObject({ unemployment: 8, inflation: 1, deficit: 0 });
    expect(economy({ start: 'recession', spending: 'raise', rates: 'lower' })).toMatchObject({ gap: 0, unemployment: 4.5, inflation: 2, deficit: 1 });
    expect(economy({ start: 'inflation', taxes: 'raise', rates: 'raise' })).toMatchObject({ gap: 0, deficit: -1 });
  });
  it('makes things worse when the policy points the wrong way', () => {
    expect(economy({ start: 'inflation', taxes: 'cut' }).inflation).toBeGreaterThan(economy({ start: 'inflation' }).inflation);
    expect(economy({ start: 'recession', rates: 'raise' }).unemployment).toBeGreaterThan(8);
  });
});
