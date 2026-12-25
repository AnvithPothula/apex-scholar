import { TEXTS, WORDS, left } from './ContextLab';

test('the right meaning always survives, all clues leave only it, and no single clue is enough', () => {
  WORDS.forEach(({ answer, clues }, w) => {
    const ids = Object.keys(clues);
    expect(left(w, [])).toHaveLength(4);
    expect(left(w, ids)).toEqual([answer]);
    ids.forEach((c) => { expect(left(w, [c])).toContain(answer); expect(left(w, [c]).length).toBeGreaterThan(1); });
  });
  expect(left(0, ['fridge', 'calm'])).toEqual([1]);
  expect(left(1, ['ear', 'table'])).toEqual([3]);
});

test('every language has both texts with every clue once', () => {
  expect(Object.keys(TEXTS)).toEqual(['es', 'fr', 'de', 'it', 'zh', 'ja']);
  Object.values(TEXTS).forEach(({ texts, parts }) => {
    expect(parts).toHaveLength(2);
    texts.forEach((t, w) => {
      expect(t.map(([, c]) => c).filter(Boolean).sort()).toEqual(Object.keys(WORDS[w].clues).sort());
      expect(new Set(t.map(([x]) => x)).size).toBe(t.length);
    });
  });
});
