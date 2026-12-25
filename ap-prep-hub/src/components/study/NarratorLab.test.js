import { NARRATORS, TONES, passage } from './NarratorLab';

test('every passage marks words that carry its tone, and the two tones never share one', () => {
  NARRATORS.forEach(({ id, rows }) => {
    const [warm, cold] = TONES.map((t) => passage(id, t.id).filter((p) => p.tone).map((p) => p.text));
    expect(warm.length).toBeGreaterThan(1);
    expect(cold.length).toBeGreaterThan(1);
    expect(warm.filter((w) => cold.includes(w))).toEqual([]);
    expect(rows).toHaveLength(4);
  });
});

test('no part of a passage repeats, since the parts are used as keys', () => {
  NARRATORS.forEach(({ id }) => TONES.forEach((t) => {
    const parts = passage(id, t.id).map((p) => p.text);
    expect(new Set(parts).size).toBe(parts.length);
  }));
});
