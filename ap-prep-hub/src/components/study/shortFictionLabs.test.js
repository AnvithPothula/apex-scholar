import { TALES, height, pace, total } from './PacingLab';
import { QUESTIONS, conclude } from './TestimonyLab';

test('pacing: word counts add up and the title event gets few words', () => {
  expect(Object.values(TALES).map(total)).toEqual([2345, 5399, 3768]);
  const party = TALES.garden.parts.find((p) => p.name === 'The party itself');
  const walk = TALES.garden.parts.find((p) => p.name === 'Down to the cottages');
  expect(party.words / total(TALES.garden)).toBeLessThan(0.04);
  expect(walk.words / party.words).toBeCloseTo(3.88, 1);
});

test('pacing: every bar fits the drawing, and only Owl Creek has a stopped clock', () => {
  Object.entries(TALES).forEach(([id, { parts }]) => parts.forEach((p) => {
    expect(height(pace(p))).toBeGreaterThan(0);
    expect(height(pace(p))).toBeLessThan(1);
    expect(pace(p, true) === Infinity).toBe(id === 'owl' && p.bridge === 0);
  }));
  const a = TALES.araby.parts.map((p) => pace(p));
  expect(a[6]).toBeGreaterThan(a[5]);
  expect(a[5]).toBeGreaterThan(a[4]);
  expect(a[4]).toBeGreaterThan(a[3]);
});

test('testimony: every set of statements has a conclusion, and one witness is never enough', () => {
  Object.keys(QUESTIONS).forEach((q) => {
    [['1'], ['2'], ['3']].forEach((h) => expect(conclude(q, h)[0]).toBe(0));
    [['2', '1'], ['3', '1'], ['3', '2'], ['3', '1', '2']].forEach((h) => expect(conclude(q, h)[1]).toBeTruthy());
    expect(conclude(q, [])).toBeNull();
  });
  expect(conclude('figure', ['1', '2'])[0]).toBe(0); // the son only repeats his father
});
