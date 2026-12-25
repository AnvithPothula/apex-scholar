import { TASKS, check, half, motion, name, solutions } from './PartWritingLab';
import { CADENCES, phrase, pickCadence } from './CadenceLab';

const task = (id) => TASKS.find((t) => t.id === id);
const texts = (id, w) => { const t = task(id); return check(t.v, t.a, w, t.b).map((o) => o.text).join(' '); };

test('every task starts with a mistake and has a correct answer', () => {
  TASKS.forEach((t) => {
    expect([t.id, check(t.v, t.a, t.w, t.b).length > 0]).toEqual([t.id, true]);
    expect([t.id, solutions(t.v, t.a, t.w[3], t.b).length > 0]).toEqual([t.id, true]);
  });
});

test('pitches', () => {
  expect(half(0, {})).toBe(60);
  expect(half(-7, {})).toBe(48);
  expect(half(-10, { sharp: true })).toBe(44);
  expect(name(-3, { sharp: true })).toBe('G♯');
});

test('names the classic errors', () => {
  // IV to V with everything moving up a step.
  expect(texts('IV-V', [8, 4, -1, -3])).toMatch(/Parallel fifths between bass and soprano/);
  expect(texts('IV-V', [6, 1, -3, -3])).toBe(''); // upper voices down against the bass
  // V7 to I: the F must fall, the B in the soprano must rise.
  expect(texts('V7-I', [7, 2, 0, -7])).toBe(''); // three roots and a third is allowed after V7
  expect(texts('V7-I', [7, 4, 2, -7])).toMatch(/seventh in the alto must step down/);
  expect(texts('V7-I', [4, 2, 0, -7])).toMatch(/leading tone in the soprano must rise/);
  // iv to V in A minor: F to G♯ is an augmented second.
  expect(texts('iv-V', [8, 4, -1, -5])).toMatch(/Alto moves by an augmented or diminished interval/);
  // Spacing, crossing, doubled leading tone, missing third.
  expect(texts('I-V', [8, -1, -3, -3])).toMatch(/Soprano and alto are more than an octave apart/);
  expect(texts('I-V', [6, 1, -1, -3])).toMatch(/leading tone is doubled/);
  expect(texts('I-V', [8, 4, 1, -3])).toMatch(/no third/);
});

test('kinds of motion', () => {
  expect([motion(1, 1), motion(1, 3), motion(0, 2), motion(-1, 2), motion(0, 0)]).toEqual(['parallel', 'similar', 'oblique', 'contrary', 'no motion']);
});

test('every cadence can be written by the rules and ends as its name says', () => {
  CADENCES.forEach((c) => {
    const voices = phrase(c);
    expect(voices).toHaveLength(4);
    voices.slice(1).forEach((w, i) => expect(check(voices[i], c.chords[i], w, c.chords[i + 1])).toEqual([]));
  });
  const top = (id) => ((phrase(CADENCES.find((c) => c.id === id))[3][0] % 7) + 7) % 7;
  expect([top('PAC'), top('IAC')]).toEqual([0, 2]);
  expect(pickCadence('PAC', () => 0).id).not.toBe('PAC');
});
