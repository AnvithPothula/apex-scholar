import { choiceOrder, shuffleChoices, randomUnit } from './choiceOrder';
import { choiceOrderFor } from '../services/classAssignments';

jest.mock('../services/ai/mcqGenerator', () => ({ generateMcqs: jest.fn() }));

test('every position gets the key about equally often', () => {
  const hits = [0, 0, 0, 0];
  for (let k = 0; k < 8000; k += 1) hits[shuffleChoices({ choices: ['w', 'x', 'y', 'z'], answer: 0 }).answer] += 1;
  hits.forEach((h) => expect(h).toBeGreaterThan(1700)); // 2000 expected each
});

test('choices, explanations and the key move together', () => {
  for (let k = 0; k < 50; k += 1) {
    const s = shuffleChoices({ choices: ['a', 'b', 'c', 'd'], explanations: ['A!', 'B!', 'C!', 'D!'], answer: 2 });
    expect(s.choices[s.answer]).toBe('c');
    s.choices.forEach((c, i) => expect(s.explanations[i]).toBe(`${c.toUpperCase()}!`));
  }
});

test('text that names a choice by position keeps the authored order', () => {
  const rand = () => 0;
  expect(choiceOrder(4, ['1', '2', '3', 'None of the above'], rand)).toEqual([0, 1, 2, 3]);
  expect(choiceOrder(4, ['Option B is a trap'], rand)).toEqual([0, 1, 2, 3]);
  // ...but statistics' events A and B are not choice letters.
  expect(choiceOrder(4, ['P(A and B) = 0.2', 'answer is 4'], rand)).not.toEqual([0, 1, 2, 3]);
});

test('randomUnit stays in [0, 1)', () => {
  for (let k = 0; k < 1000; k += 1) { const r = randomUnit(); expect(r).toBeGreaterThanOrEqual(0); expect(r).toBeLessThan(1); }
});

describe('class assignments: choiceOrderFor', () => {
  const item = { id: 'q1', choices: ['w', 'x', 'y', 'z'] };

  test("the teacher's order unless shuffling is on", () => {
    expect(choiceOrderFor({ id: 'a1' }, 'u1', item)).toEqual([0, 1, 2, 3]);
  });

  test('a fixed order per student, different between students', () => {
    const a = { id: 'a1', shuffleChoices: true };
    expect(choiceOrderFor(a, 'u1', item)).toEqual(choiceOrderFor(a, 'u1', item));
    const orders = new Set(Array.from({ length: 30 }, (_, k) => choiceOrderFor(a, `u${k}`, item).join()));
    expect(orders.size).toBeGreaterThan(5);
    [...orders].forEach((o) => expect(o.split(',').map(Number).sort()).toEqual([0, 1, 2, 3]));
  });
});
