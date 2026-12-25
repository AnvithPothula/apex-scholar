import { judge } from './ProgressionLab';

const ok = (l, mode) => judge(l, mode).problems.length === 0;

test('normal order is tonic, predominant, dominant, tonic', () => {
  [[0, 1, 4, 0], [0, 3, 4, 0], [0, 5, 3, 1, 4, 0], [0, 6, 0], [0, 3, 0], [0, 2, 5, 1, 4, 5]].forEach((l) => expect([l, ok(l)]).toEqual([l, true]));
});

test('names the unusual moves', () => {
  expect(judge([0, 4, 3, 0]).problems).toEqual(['V to IV goes backward, from dominant to predominant.']);
  expect(judge([0, 1, 0]).problems[0]).toMatch(/ii skips the dominant/);
  expect(judge([0, 1, 3]).problems[0]).toMatch(/IV can go to ii, but not the other way/);
  expect(judge([0, 4, 1], 'minor').problems[0]).toMatch(/V to ii° goes backward/);
});

test('names the ending', () => {
  expect([[0, 1, 4], [0, 4, 0], [0, 3, 4, 5], [0, 3, 0], [0]].map((l) => judge(l).ending)).toEqual(['half cadence', 'authentic cadence', 'deceptive cadence', 'plagal cadence', 'none yet']);
});
