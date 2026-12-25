import { BOOKS, reading, states } from './PlotOrderLab';

const books = Object.values(BOOKS);

test('each part has its own place in time and every question points at real parts', () => {
  books.forEach(({ parts, questions }) => {
    expect(parts.map((p) => p.when).sort((a, b) => a - b)).toEqual(parts.map((_, i) => i + 1));
    questions.forEach(({ from, to }) => expect(parts[from] && parts[to] && from < to).toBeTruthy());
  });
});

test('as printed, every question is raised and then answered', () => {
  books.forEach((b) => b.questions.forEach((q) => {
    const s = states(q, reading(b, false));
    expect(s).toContain('open');
    expect(s[s.length - 1]).toBe('answered');
  }));
});

test('in time order some questions never come up', () => {
  const lost = (b) => b.questions.filter((q) => states(q, reading(b, true)).includes('known')).length;
  expect(books.map(lost)).toEqual([2, 3]);
  expect(states(BOOKS.gatsby.questions[1], reading(BOOKS.gatsby, true))).toEqual(['', 'known', 'known', 'known', 'known', 'known', 'known', 'known', 'known']);
});
