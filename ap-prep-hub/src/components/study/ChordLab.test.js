import { chord, diatonic, QUALITIES, qualityOf, realize, roman, sound } from './ChordLab';
import { pick } from './ChordEarLab';

const of = (root, id) => chord(root, QUALITIES.find((q) => q.id === id).semis).join(' ');
const row = (tonic, mode, size) => [0, 1, 2, 3, 4, 5, 6].map((d) => roman(diatonic(tonic, mode, d, size), d)).join(' ');

test('chords are spelled in thirds', () => {
  expect(of('C', 'M')).toBe('C E G');
  expect(of('B', 'A')).toBe('B D♯ F×');
  expect(of('C', 'dd')).toBe('C E♭ G♭ B♭♭');
  expect(of('F♯', 'dm')).toBe('F♯ A C E');
  expect(qualityOf(['G', 'B', 'D', 'F']).id).toBe('Mm');
});

test('Roman numerals for the diatonic chords of a key', () => {
  expect(row('D', 'major', 3)).toBe('I ii iii IV V vi vii°');
  expect(row('E♭', 'major', 4)).toBe('I ii iii IV V vi viiø');
  expect(row('A', 'minor', 3)).toBe('i ii° III iv V VI vii°');
  expect(row('C', 'minor', 4)).toBe('i iiø III iv V VI vii°');
  expect(diatonic('A', 'minor', 4, 4)).toEqual(['E', 'G♯', 'B', 'D']);
});

test('figured bass gives the root, the notes and the raised figures', () => {
  expect(realize('C', 'major', 2, 3, 1)).toMatchObject({ degree: 0, notes: ['C', 'E', 'G'], figures: ['6'] });
  expect(realize('C', 'major', 3, 4, 3)).toMatchObject({ degree: 4, notes: ['G', 'B', 'D', 'F'], figures: ['4', '2'] });
  expect(realize('A', 'minor', 4, 3, 0, true)).toMatchObject({ notes: ['E', 'G♯', 'B'], figures: ['♯'] });
  expect(realize('C', 'minor', 4, 4, 0, true).figures).toEqual(['7', '♮']);
  expect(realize('A', 'minor', 1, 4, 2, true).figures).toEqual(['6+', '4', '3']);
  expect(realize('A', 'minor', 3, 4, 3, true).figures).toEqual(['4+', '2']);
  expect(realize('A', 'minor', 6, 3, 1, true).figures).toEqual(['6']);
});

test('the bass note sounds lowest in every inversion', () => {
  expect(sound(['C', 'E', 'G'], 0)).toEqual([60, 64, 67]);
  expect(sound(['C', 'E', 'G'], 1)).toEqual([64, 67, 72]);
  expect(sound(['G', 'B', 'D', 'F'], 3)).toEqual([65, 67, 71, 74]);
});

test('the ear lab never repeats a quality', () => {
  expect(['M', 'm', 'd', 'A'].every((last) => [0, 0.5, 0.99].every((r) => pick('triads', last, () => r).q !== last))).toBe(true);
});
