import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';
import { keySignature, pcOf, spell } from './ScaleBuilder';
import { PLAY, useTones } from './tones';

// Minor, pentatonic, whole-tone and chromatic scales, AP Music Theory 2.1, 2.2 and 2.4. Original to Apex.
const NATURAL = [[0, 0], [1, 2], [2, 3], [3, 5], [4, 7], [5, 8], [6, 10]];
const HARMONIC = NATURAL.map((d) => (d[0] === 6 ? [6, 11] : d));
const MELODIC = NATURAL.map((d) => (d[0] === 6 ? [6, 11] : d[0] === 5 ? [5, 9] : d));
const MAJOR = [[0, 0], [1, 2], [2, 4], [3, 5], [4, 7], [5, 9], [6, 11]];
export const FORMS = [
  { id: 'major', label: 'Major', set: 'minor', up: MAJOR, note: 'Major, for comparison. Its third note is a half step higher than in minor.' },
  { id: 'natural', label: 'Natural minor', set: 'minor', up: NATURAL, note: 'It uses the key signature as it is. The 7th note is a whole step below the tonic, so the pull home is weak.' },
  { id: 'harmonic', label: 'Harmonic minor', set: 'minor', up: HARMONIC, hot: [6], note: 'The 7th is raised to make a leading tone. That leaves a wide gap of three half steps between 6 and 7.' },
  { id: 'melodic', label: 'Melodic minor', set: 'minor', up: MELODIC, down: NATURAL, hot: [5, 6], note: 'Going up, 6 and 7 are both raised, which closes the gap. Coming down, it is the same as natural minor.' },
  { id: 'majpent', label: 'Major pentatonic', set: 'other', up: [0, 1, 2, 4, 5].map((i) => MAJOR[i]), note: 'Five notes: 1, 2, 3, 5 and 6 of the major scale. It has no half steps, so nothing clashes.' },
  { id: 'minpent', label: 'Minor pentatonic', set: 'other', up: [0, 2, 3, 4, 6].map((i) => NATURAL[i]), note: 'Five notes: 1, 3, 4, 5 and 7 of the natural minor scale. It is common in blues and rock.' },
  { id: 'whole', label: 'Whole-tone', set: 'other', note: 'Six notes, all a whole step apart. No note feels like home, so it sounds like floating.' },
  { id: 'chromatic', label: 'Chromatic', set: 'other', note: 'All twelve pitches, each a half step apart.' },
];
export const TONICS = ['A', 'E', 'B', 'F♯', 'C♯', 'D', 'G', 'C', 'F', 'B♭', 'E♭'];
const SHARPS = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];

/** { up, down, semis }: the note names each way, with the tonic at both ends. Exported for tests. */
export function scale(form, tonic) {
  const f = FORMS.find((x) => x.id === form);
  const flat = tonic === 'F' || tonic.includes('♭');
  const degrees = form === 'whole' ? [0, 2, 4, 6, 8, 10].map((s, i) => [flat || i < 3 ? i : i + 1, s]) : f.up;
  if (form === 'chromatic') {
    const semis = [...Array(13).keys()];
    return { semis, up: semis.map((s) => (s % 12 ? SHARPS[(pcOf(tonic) + s) % 12] : tonic)) };
  }
  return {
    semis: [...degrees.map((d) => d[1]), 12],
    up: [...spell(tonic, degrees), tonic],
    ...(f.down ? { down: [tonic, ...spell(tonic, f.down).reverse()], downSemis: [12, ...f.down.map((d) => d[1]).reverse()] } : {}),
  };
}
/** Step pattern such as W H W W H W+H H. Exported for tests. */
export const pattern = (semis) => semis.slice(1).map((s, i) => ({ 1: 'H', 2: 'W', 3: 'W+H' }[s - semis[i]])).join(' ');

export default function ScaleFormsLab({ preset = 'minor' }) {
  const set = preset === 'other' ? 'other' : 'minor';
  const [form, setForm] = useState(set === 'other' ? 'majpent' : 'natural');
  const [tonic, setTonic] = useState(set === 'other' ? 'C' : 'A');
  const { now, play, stop } = useTones();
  const f = FORMS.find((x) => x.id === form);
  const s = scale(form, tonic);
  const pick = (fn) => (v) => { stop(); fn(v); };
  const base = 57 + ((pcOf(tonic) - 9 + 12) % 12); // from A3 up
  const go = () => {
    const back = s.downSemis || [...s.semis].reverse();
    play([...s.semis, ...back.slice(1)].map((n, i) => ({ m: base + n, t: i * 0.34, d: 0.36, id: i })));
  };
  const n = s.semis.length;
  const row = (names, start, dir) => (
    <ol className={`grid gap-1 max-w-lg ${names.length > 8 ? 'grid-cols-7' : 'grid-cols-8'}`} aria-label={`${tonic} ${f.label}, ${dir}`}>
      {names.map((x, i) => {
        const at = now !== null && (s.down ? now === start + i : now === i || now === 2 * n - 2 - i);
        const hot = dir === 'going up' && f.hot?.includes(i);
        return (
          <li key={i} className={`rounded-md border py-1.5 text-center text-body font-semibold ${at ? 'border-primary-500 bg-primary-900/50' : hot ? 'border-warning-500 bg-warning-900/40' : 'border-border-strong'} text-content-primary`}>{x}</li>
        );
      })}
    </ol>
  );
  const rel = set === 'minor' && form !== 'major' ? s.up[2] : null;
  const sig = rel && keySignature(rel);
  return (
    <SimCard title={set === 'other' ? 'What makes a scale sound different?' : 'Why are there three minor scales?'}>
      <Picker label="Scale" list={FORMS.filter((x) => x.set === set)} id={form} onPick={pick(setForm)} />
      <div className="mb-4 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Tonic">
        {TONICS.map((t) => <button key={t} type="button" role="radio" aria-checked={t === tonic} onClick={() => pick(setTonic)(t)} className={`${btn(t === tonic)} !px-2.5`}>{t}</button>)}
      </div>
      {s.down && <p className="mb-1 text-caption text-content-muted">Going up</p>}
      {row(s.up, 0, 'going up')}
      {s.down && <><p className="mb-1 mt-3 text-caption text-content-muted">Coming down</p>{row(s.down, n - 1, 'coming down')}</>}
      <button type="button" onClick={go} className={`${PLAY} mt-4`}>▶ Play up and down</button>
      <Readout rows={[
        [s.down ? 'Steps going up' : 'Steps', form === 'chromatic' ? 'all H' : pattern(s.semis)],
        ...(rel ? [['Relative major', `${rel} major`], ['Shared key signature', sig.count ? `${sig.count} ${sig.count === 1 ? sig.type.slice(0, -1) : sig.type}` : 'no sharps or flats']] : []),
      ]}>
        <p>{f.note}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">W is a whole step and H is a half step.{f.hot ? ' Outlined notes are raised with an accidental.' : ''}</p>
    </SimCard>
  );
}
