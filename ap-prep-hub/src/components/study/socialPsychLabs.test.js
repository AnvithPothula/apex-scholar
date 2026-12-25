import { STUDIES, feedback } from './ClassicStudiesLab';
import { performance } from './ArousalLab';

describe('classic-studies-lab', () => {
  it('keeps the published results', () => {
    const table = Object.fromEntries(STUDIES.map((s) => [s.id, s.conditions.map((c) => c.actual)]));
    expect(table).toEqual({ conformity: [3, 13, 32, 5], obedience: [65, 30, 21, 10, 48], helping: [85, 62, 31] });
  });
  it('describes a guess', () => {
    expect(feedback(60, 65)).toBe('Very close.');
    expect(feedback(50, 3)).toBe('Your guess was 47 points too high.');
    expect(feedback(20, 85)).toBe('Your guess was 65 points too low.');
  });
});

describe('arousal-lab', () => {
  it('peaks lower for harder tasks', () => {
    expect(performance('easy', 70)).toBe(100);
    expect(performance('medium', 50)).toBe(100);
    expect(performance('hard', 30)).toBe(100);
  });
  it('makes an audience help on easy tasks and hurt on hard ones', () => {
    expect(performance('easy', 65)).toBeGreaterThan(performance('easy', 40));
    expect(performance('hard', 65)).toBeLessThan(performance('hard', 40));
  });
});
