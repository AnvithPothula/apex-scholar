import { EXAMPLES, KINDS, POOL, classify } from './NonchordLab';
import { MOTIVES, beats, transform } from './MotiveLab';
import { numerals, sequence } from './HarmonicSequenceLab';

test('each nonchord example is the kind it says, and the quiz has several of each', () => {
  KINDS.forEach(({ id }) => {
    expect([id, classify(EXAMPLES[id][0], EXAMPLES[id][1])]).toEqual([id, id]);
    expect([id, POOL[id].length >= 3]).toEqual([id, true]);
  });
  expect(classify([2, 4, 7], [0, 0, 0])).toBe('chord');
  expect(classify([4, 8, 11], [0, 0, 0])).toBe('none'); // leaps on both sides
  expect(classify([4, 5, 7], [0, 0, 0])).toBe('none'); // steps, then leaps the same way
});

test('motive transformations', () => {
  const m = MOTIVES.bach.notes;
  expect(transform(m, 'inversion').map(([p]) => p)).toEqual([0, -1, -2, -3, -1, -2, 0]);
  expect(transform(m, 'retrograde')[0]).toEqual([0, 1]);
  expect(transform(transform(m, 'retrograde'), 'retrograde')).toEqual(m);
  expect(transform(transform(m, 'inversion'), 'inversion')).toEqual(m);
  expect([beats(m), beats(transform(m, 'augmentation')), beats(transform(m, 'diminution'))]).toEqual([4, 8, 2]);
  expect(transform(m, 'sequence', -1).map(([p]) => p).slice(7, 14)).toEqual([-1, 0, 1, 2, 0, 1, -1]);
  Object.values(MOTIVES).forEach(({ notes }) => expect(beats(notes)).toBe(4));
});

test('harmonic sequences', () => {
  expect(numerals(sequence(3, -1)).flat().join(' ')).toBe('I IV vii° iii vi ii V I');
  expect(numerals(sequence(4, -2)).flat().slice(0, 6).join(' ')).toBe('I V vi iii IV I');
  expect(numerals(sequence(-2, 1)).flat().slice(0, 4).join(' ')).toBe('I vi ii vii°');
});
