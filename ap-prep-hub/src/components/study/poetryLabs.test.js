import { LEG, STAGES, compass } from './ConceitLab';
import { LINES, PROSE } from './PunctuationLab';

test('compass: both legs keep their length and the lean grows with distance', () => {
  [0, 0.5, 1].forEach((s) => [0, 130, 360].forEach((t) => [true, false].forEach((firm) => {
    const c = compass(s, t, firm);
    const half = Math.hypot(c.foot[0] - c.fixed[0], c.foot[1] - c.fixed[1]) / 2;
    expect(Math.hypot(half, c.height)).toBeCloseTo(LEG, 6);
    expect(STAGES[c.stage]).toBeTruthy();
  })));
  expect(compass(0, 0, true).lean).toBe(0);
  expect(compass(1, 0, true).lean).toBeCloseTo(26.7, 1);
});

test('compass: the circle closes only when the fixed foot holds', () => {
  expect(compass(1, 360, true).gap).toBeCloseTo(0, 6);
  expect(compass(1, 360, true).stage).toBe('just');
  expect(compass(1, 360, false).gap).toBeCloseTo(0.8, 6);
  expect(compass(1, 360, false).stage).toBe('broken');
  expect(compass(0, 360, true).stage).toBe('home');
});

test('punctuation: each version changes the mark, and only Frost’s third drops a word', () => {
  const words = (o) => o[1].join(' ').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  [...LINES, ...PROSE].forEach((l) => {
    expect(new Set(l.options.map((o) => o[1].join('|'))).size).toBe(3);
    l.options.forEach((o, i) => expect(words(o)).toBe(l.id === 'frost' && i === 2 ? words(l.options[0]).replace('i i', 'i') : words(l.options[0])));
  });
});
