import { toPracticeMcq, bankShare } from './questionBank';
import { stableItemId } from './responseLog';

jest.mock('../config/firestore', () => ({ db: {} }));
jest.mock('firebase/firestore', () => ({ doc: jest.fn(() => ({})), getDoc: jest.fn() }));

const q = { id: 'ap-biology__general__2#7', question: 'Which organelle makes ATP?', choices: ['Ribosome', 'Mitochondrion', 'Golgi', 'Lysosome'], correctAnswer: 1, explanations: ['no', 'Yes: oxidative phosphorylation', 'no', 'no'], concept: 'Cell respiration' };

test('a banked question becomes a practice-test MCQ with the right answer still marked', () => {
  for (let k = 0; k < 20; k += 1) {
    const m = toPracticeMcq(q, 5);
    expect(m).toMatchObject({ id: 5, type: 'mcq', bankId: q.id, concept: 'Cell respiration', explanation: 'Yes: oxidative phosphorylation' });
    expect(m.options).toHaveLength(4);
    expect(m.options.filter((o) => o.correct)).toHaveLength(1);
    expect(m.options[m.correctAnswer].text).toBe('Mitochondrion');
  }
  expect(stableItemId(toPracticeMcq(q, 1))).toBe(q.id);
});

test('stimulus-based subjects take a smaller share from the bank', () => {
  expect(bankShare('AP Calculus AB', 40)).toBe(20);
  expect(bankShare('AP U.S. History', 40)).toBe(12);
});

test('generated questions get the same id for the same text, whatever their test position', () => {
  const a = stableItemId({ id: 3, question: 'What is 2+2?', options: [{ text: '3' }, { text: '4' }] });
  const b = stableItemId({ id: 9, question: 'What is  2+2?', options: [{ text: '3' }, { text: '4' }] });
  expect(a).toMatch(/^gen_/);
  expect(a).toBe(b);
  expect(stableItemId({ question: 'Other' })).not.toBe(a);
});

describe('a network that never reaches Firestore', () => {
  const { getBankQuestions, bankKnownUnreachable, _clearIndexCache } = jest.requireActual('./questionBank');
  afterEach(() => { window.localStorage.clear(); _clearIndexCache(); });

  test('after a Firestore "unavailable", skips the bank on this device for a day', async () => {
    const fs = jest.requireMock('firebase/firestore');
    fs.getDoc.mockRejectedValue(Object.assign(new Error('blocked'), { code: 'unavailable' }));
    await expect(getBankQuestions('AP Biology')).resolves.toEqual([]);
    expect(bankKnownUnreachable()).toBe(true);
    fs.getDoc.mockClear();
    await expect(getBankQuestions('AP Biology')).resolves.toEqual([]);
    expect(fs.getDoc).not.toHaveBeenCalled();
    expect(bankKnownUnreachable(Date.now() + 25 * 60 * 60 * 1000)).toBe(false);
  });
});
