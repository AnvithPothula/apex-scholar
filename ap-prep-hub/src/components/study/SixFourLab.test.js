import { EXAMPLES, KINDS, classify } from './SixFourLab';
import { MINOR, phrase } from './CadenceLab';
import { check, half } from './PartWritingLab';

test('every 6/4 example follows the part-writing rules and is the kind it says', () => {
  EXAMPLES.forEach((e, n) => {
    expect([n, classify(e)]).toEqual([n, e.kind]);
    expect(e.voices).toHaveLength(e.chords.length);
    e.voices.slice(1).forEach((w, i) => expect([n, check(e.voices[i], e.chords[i], w, e.chords[i + 1])]).toEqual([n, []]));
  });
  expect(EXAMPLES.slice(0, 4).map((e) => e.kind)).toEqual(KINDS.map((k) => k.id));
  expect(EXAMPLES.slice(0, 4).every((e) => e.chords[e.at].label === 'I6/4')).toBe(true);
});

test('the cadential 6/4 is on a stronger beat than its V, and the others are on weak beats', () => {
  EXAMPLES.forEach((e) => expect(e.beats[e.at]).toBe(e.kind === 'cadential' ? 'strong' : 'weak'));
});

test('minor cadences follow the rules, and only the Phrygian one has a bass that falls a half step to V', () => {
  const bass = {};
  MINOR.forEach((c) => {
    const v = phrase(c);
    expect([c.id, v?.length]).toEqual([c.id, 4]);
    v.slice(1).forEach((w, i) => expect([c.id, check(v[i], c.chords[i], w, c.chords[i + 1])]).toEqual([c.id, []]));
    bass[c.id] = half(v[3][3], c.chords[3]) - half(v[2][3], c.chords[2]);
  });
  expect(bass).toEqual({ PAC: -7, HC: 2, PHC: -1, DC: 1, PC: -5 });
});
