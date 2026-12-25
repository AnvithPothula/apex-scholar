import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard } from './plot';
import { PLAY, useTones } from './tones';

// One tune in five textures, AP Music Theory 2.11 and 2.12. The tune is the traditional round "Frère Jacques". Original to Apex.
// A note is [start, length, MIDI pitch], counted in eighth notes.
const TUNE = [
  [0, 2, 60], [2, 2, 62], [4, 2, 64], [6, 2, 60], [8, 2, 60], [10, 2, 62], [12, 2, 64], [14, 2, 60],
  [16, 2, 64], [18, 2, 65], [20, 4, 67], [24, 2, 64], [26, 2, 65], [28, 4, 67],
];
const MORE = [0, 8].flatMap((b) => [[32, 1, 67], [33, 1, 69], [34, 1, 67], [35, 1, 65], [36, 2, 64], [38, 2, 60]].map(([t, d, m]) => [t + b, d, m]));
const CHORD = { 60: [55, 52, 48], 62: [59, 55, 50], 64: [60, 55, 48], 65: [62, 59, 55], 67: [64, 60, 48] };
const up = { 60: 62, 62: 64, 64: 65, 65: 67, 67: 69 };

/** The voices of each texture, the tune first. Exported for tests. */
export const TEXTURES = [
  { id: 'mono', label: 'Monophony', voices: [TUNE], names: ['tune'],
    note: 'One melody and nothing else. Any number of people can sing it in unison, and it is still monophony.' },
  { id: 'chordal', label: 'Chordal homophony', voices: [TUNE, TUNE.flatMap(([t, d, m]) => CHORD[m].map((c) => [t, d, c]))], names: ['tune', 'chords'],
    note: 'All the parts move in the same rhythm, like a hymn. The tune is on top and the others fill in the chord.' },
  { id: 'accomp', label: 'Melody and accompaniment', voices: [TUNE, Array.from({ length: 32 }, (_, i) => [i, 1, [48, 55, 52, 55][i % 4]])], names: ['tune', 'Alberti bass'],
    note: 'One clear tune with a background. This background is an Alberti bass: a broken chord played low, high, middle, high.' },
  { id: 'canon', label: 'Imitative polyphony', voices: [[...TUNE, ...MORE], TUNE.map(([t, d, m]) => [t + 16, d, m - 12])], names: ['first voice', 'second voice'],
    note: 'The second voice copies the first, two measures later. Both are melodies, and neither is the background. This strict copying is a canon.' },
  { id: 'hetero', label: 'Heterophony', voices: [TUNE, TUNE.flatMap(([t, d, m]) => [[t, 1, m + 12], [t + 1, 1, up[m] + 12], ...(d > 2 ? [[t + 2, 2, m + 12]] : [])])], names: ['plain tune', 'decorated tune'],
    note: 'Two versions of the same tune at the same time. One is plain, and the other adds extra notes.' },
];
const EIGHTH = 0.24; // seconds

export default function TextureLab() {
  const [id, setId] = useState('mono');
  const { now, play, stop, playing } = useTones();
  const x = TEXTURES.find((t) => t.id === id);
  const len = Math.max(...x.voices.flat().map(([t, d]) => t + d));
  const X = (t) => 8 + (t / len) * 304;
  const Y = (m) => 150 - (m - 46) * 4;
  const go = () => play([
    ...x.voices.flatMap((v, i) => v.map(([t, d, m]) => ({ m, t: t * EIGHTH, d: d * EIGHTH * 1.05, g: i ? 0.1 : 0.22, type: i ? 'sine' : 'triangle' }))),
    ...Array.from({ length: len }, (_, t) => ({ m: 60, t: t * EIGHTH, d: 0.02, g: 0.0011, id: t })),
  ]);
  return (
    <SimCard title="One tune, five textures">
      <Picker label="Texture" list={TEXTURES} id={id} onPick={(v) => { stop(); setId(v); }} />
      <svg viewBox="0 0 320 160" className="mx-auto block w-full max-w-lg rounded bg-base-900" role="img" aria-label={`${x.label}: higher bars are higher notes, and time runs left to right.`}>
        {Array.from({ length: len / 8 - 1 }, (_, i) => <line key={i} x1={X(8 * (i + 1))} x2={X(8 * (i + 1))} y1="4" y2="156" className="stroke-border-strong" opacity="0.5" />)}
        {x.voices.map((v, i) => v.map(([t, d, m], j) => (
          <rect key={`${i}-${j}`} x={X(t) + 0.5} y={Y(m) - 3} width={(d / len) * 304 - 1.5} height="6" rx="2" opacity={now !== null && now >= t && now < t + d ? 1 : 0.65} className={i ? 'fill-warning-400' : 'fill-info-400'} />
        )))}
        {now !== null && <line x1={X(now)} x2={X(now)} y1="2" y2="158" strokeWidth="2" className="stroke-content-primary" />}
      </svg>
      <Legend items={x.names.map((n, i) => [i ? 'bg-warning-400' : 'bg-info-400', n])} />
      <button type="button" onClick={playing ? stop : go} className={`${PLAY} mt-3`}>{playing ? '■ Stop' : '▶ Play'}</button>
      <Readout playing={playing} rows={[['Texture', x.label], ['Independent melodies', id === 'canon' ? 2 : 1]]}>
        <p>{x.note}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Higher bars are higher notes. The tune is the round “Frère Jacques.”</p>
    </SimCard>
  );
}
