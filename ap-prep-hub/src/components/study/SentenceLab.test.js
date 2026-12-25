import { SENTENCES, english, toggle } from './SentenceLab';

test('every sentence uses each piece in both languages, starting from a main clause', () => {
  SENTENCES.forEach((s) => {
    const ids = Object.keys(s.pieces).sort();
    expect([...new Set(s.la.map(([, p]) => p))].sort()).toEqual(ids);
    expect([...new Set(s.en.map(([, p]) => p))].sort()).toEqual(ids);
    expect(ids).toContain('main');
    expect(english(s, ids)).toMatch(/^[A-Z].*[^,]\.$/);
    expect(english(s, ['main'])).toMatch(/^[A-Z].*[^,]\.$/);
  });
});

test('a piece brings what it depends on, and takes its dependents away', () => {
  const { pieces } = SENTENCES.find((s) => s.id === 'helm');
  expect(toggle(pieces, ['main'], 'as')).toEqual(['main', 'free', 'result', 'as']);
  expect(toggle(pieces, ['main', 'free', 'result', 'as'], 'result')).toEqual(['main', 'free']);
  expect(toggle(pieces, ['main'], 'main')).toEqual(['main']);
  const cloud = SENTENCES[0];
  expect(english(cloud, ['main', 'said'])).toBe('My mother points out to him that a cloud is appearing.');
});
