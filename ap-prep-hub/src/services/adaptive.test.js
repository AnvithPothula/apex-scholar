const { applyResponse, outcomeOf, predict } = require('../../netlify/lib/adaptive');

test('right answers raise ability and lower difficulty; wrong answers do the reverse', () => {
  const items = {};
  const mastery = {};
  const p0 = applyResponse({ userId: 'u', itemId: 'q1', subject: 'AP Biology', unit: 'Unit 2: Cells', correct: true }, items, mastery);
  expect(p0).toBeCloseTo(0.5);
  expect(mastery.u.subjects['AP Biology'].theta).toBeGreaterThan(0);
  expect(mastery.u.subjects['AP Biology'].units['Unit 2: Cells'].theta).toBeGreaterThan(0);
  expect(items.q1.b).toBeLessThan(0);
  applyResponse({ userId: 'v', itemId: 'q1', subject: 'AP Biology', correct: false, chosen: 2 }, items, mastery);
  expect(mastery.v.subjects['AP Biology'].theta).toBeLessThan(0);
  expect(items.q1).toMatchObject({ attempts: 2, correct: 1, choiceCounts: { 2: 1 } });
});

test('a hard item ends up harder than an easy one, and estimates settle', () => {
  const items = {};
  const mastery = {};
  for (let i = 0; i < 40; i += 1) {
    applyResponse({ userId: `s${i}`, itemId: 'easy', subject: 'S', correct: i % 10 !== 0 }, items, mastery);
    applyResponse({ userId: `s${i}`, itemId: 'hard', subject: 'S', correct: i % 10 === 0 }, items, mastery);
  }
  expect(items.hard.b).toBeGreaterThan(items.easy.b + 1);
  expect(predict(0, items.easy.b)).toBeGreaterThan(0.7);
  expect(predict(0, items.hard.b)).toBeLessThan(0.3);
});

test('skips are counted but never move estimates; partial credit is a fraction', () => {
  const items = {};
  const mastery = {};
  expect(applyResponse({ userId: 'u', itemId: 'q', subject: 'S', skipped: true, correct: false }, items, mastery)).toBeNull();
  expect(items.q).toMatchObject({ attempts: 1, skips: 1, n: 0, b: 0 });
  expect(mastery.u).toBeUndefined();
  expect(outcomeOf({ points: 3, maxPoints: 4, correct: false })).toBe(0.75);
  expect(outcomeOf({ correct: true })).toBe(1);
});
