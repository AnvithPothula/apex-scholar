import { ESSAYS, grade } from './EssayLab';

test('each essay has the exam’s rubric: Part A is worth 4 points and Part B is worth 7', () => {
  Object.values(ESSAYS).forEach((essay) => [['A', [1, 1, 1, 1]], ['B', [1, 2, 2, 2]]].forEach(([id, rows]) => {
    const part = essay[id];
    expect(part.rows.map((r) => r.max)).toEqual(rows);
    part.rows.forEach((r) => {
      expect(r.options).toHaveLength(3);
      expect(r.options.filter(([, p]) => p === r.max)).toHaveLength(1); // one best sentence
      r.options.forEach(([sentence, p, why]) => { expect(p).toBeLessThanOrEqual(r.max); expect(sentence && why).toBeTruthy(); });
    });
    const best = Object.fromEntries(part.rows.map((r, i) => [i, r.options.findIndex(([, p]) => p === r.max)]));
    expect(grade(part, best)).toEqual({ points: rows, total: id === 'A' ? 4 : 7, max: id === 'A' ? 4 : 7 });
  }));
});
test('an empty row earns nothing yet', () => {
  expect(grade(ESSAYS.perpetua.B, { 1: 1 })).toEqual({ points: [null, 1, null, null], total: 1, max: 7 });
});
