import { POSTS, clues, inEnglish, post } from './ToneLab';

test('every audience and attitude gives a full, different post with clue words, in all six languages', () => {
  expect(Object.keys(POSTS)).toEqual(['es', 'fr', 'de', 'it', 'zh', 'ja']);
  Object.keys(POSTS).forEach((id) => {
    const seen = [];
    [0, 1].forEach((who) => [0, 1, 2].forEach((how) => {
      const lines = post(id, who, how);
      expect(lines).toHaveLength(4);
      lines.forEach((l) => { expect(typeof l).toBe('string'); expect(clues([l]).length).toBeGreaterThan(0); });
      inEnglish(id, who, how).forEach((l) => expect(l).toMatch(/[.!?)]$/));
      seen.push(lines.join(' '));
    }));
    expect(new Set(seen).size).toBe(6);
  });
});

test('changing the attitude leaves the audience lines alone', () => {
  const [a, b] = [post('es', 0, 0), post('es', 0, 2)];
  expect([a[0], a[3]]).toEqual([b[0], b[3]]);
  expect(a[1]).not.toBe(b[1]);
  expect(clues(['[Por desgracia,] muchos [abusan de] eso.'])).toEqual(['Por desgracia', 'abusan de']);
});
