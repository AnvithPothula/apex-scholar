import { interval } from './IntervalLab';
import { DEVICES } from './RhythmLab';
import { FORMS, TONICS, pattern, scale } from './ScaleFormsLab';
import { TEXTURES } from './TextureLab';
import { majorScale } from './ScaleBuilder';

test('minor, pentatonic and whole-tone scales are spelled and stepped as the CED says', () => {
  expect(scale('natural', 'A').up.join(' ')).toBe('A B C D E F G A');
  expect(scale('harmonic', 'G').up.join(' ')).toBe('G A B♭ C D E♭ F♯ G');
  expect(scale('melodic', 'C').up.join(' ')).toBe('C D E♭ F G A B C');
  expect(scale('melodic', 'C').down.join(' ')).toBe('C B♭ A♭ G F E♭ D C');
  expect(pattern(scale('harmonic', 'A').semis)).toBe('W H W W H W+H H');
  expect(scale('majpent', 'C').up.join(' ')).toBe('C D E G A C');
  expect(scale('minpent', 'A').up.join(' ')).toBe('A C D E G A');
  expect(scale('whole', 'E♭').up.join(' ')).toBe('E♭ F G A B C♯ E♭');
  expect(scale('chromatic', 'C').up).toHaveLength(13);
  expect(majorScale('E♭').join(' ')).toBe('E♭ F G A♭ B♭ C D');
  // No tonic on offer needs a double sharp or double flat, which many phones can’t draw.
  expect(FORMS.flatMap((f) => TONICS.flatMap((t) => [...scale(f.id, t).up, ...(scale(f.id, t).down || [])])).filter((n) => /[^A-G♯♭]|undefined/.test(n))).toEqual([]);
});

test('intervals are named by letters first, then half steps, and invert to nine', () => {
  const n = (p, acc = 0) => ({ p, acc });
  expect(interval(n(1), n(4, 1))).toMatchObject({ name: 'augmented fourth', half: 6, inversion: 'diminished fifth' }); // D up to G♯
  expect(interval(n(1), n(5, -1))).toMatchObject({ name: 'diminished fifth', half: 6 }); // D up to A♭
  expect(interval(n(0), n(2))).toMatchObject({ name: 'major third', stable: true, inversion: 'minor sixth' });
  expect(interval(n(3), n(6))).toMatchObject({ name: 'augmented fourth' });
  expect(interval(n(6, 1), n(12, -1)).name).toBe('doubly diminished seventh');
  expect(interval(n(0), n(9))).toMatchObject({ name: 'major tenth', simple: 'major third' });
  expect(interval(n(0), n(7))).toMatchObject({ name: 'perfect octave', inversion: 'perfect unison' });
  for (let p = 0; p < 7; p++) for (let s = 0; s < 10; s++) for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) expect(interval(n(p, a), n(p + s, b)).quality).toBeTruthy();
});

test('textures and rhythms fit their grids', () => {
  expect(TEXTURES.map((t) => t.voices.length)).toEqual([1, 2, 2, 2, 2]);
  DEVICES.forEach((d) => d.rows.forEach((r) => {
    expect(Math.max(...r.hits)).toBeLessThan(d.len);
    expect(r.strong.filter((t) => !r.hits.includes(t))).toEqual([]);
  }));
});
