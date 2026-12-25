import { LINES, read } from './WordSwapLab';

test('every slot fills, and the poet’s words rebuild the real line', () => {
  LINES.forEach((l) => {
    const n = l.slots.length;
    expect((l.text.match(/\[\d\]/g) || []).length).toBe(n);
    l.slots.forEach((s) => expect(new Set(s.map(([w]) => w)).size).toBe(3));
    expect(read(l, Array(n).fill(0)).original).toBe(true);
  });
  const text = (id, picks) => read(LINES.find((l) => l.id === id), picks).parts.map((p) => p.text).join('');
  expect(text('dunbar', [0, 0])).toBe('We wear the mask that grins and lies');
  expect(text('donne', [0, 0])).toBe('Busy old fool, unruly Sun');
});
test('the attitude follows the words', () => {
  const by = (id, picks) => read(LINES.find((l) => l.id === id), picks).attitude;
  expect(by('donne', [0, 0])).toBe('Hostile');
  expect(by('donne', [1, 1])).toBe('Admiring');
  expect(by('dickinson', [0])).toBe('Admiring');
  expect(by('dunbar', [0, 0])).toBe('Critical');
  expect(by('whitman', [1, 1])).toBe('Neutral');
});
