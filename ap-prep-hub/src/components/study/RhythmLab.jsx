import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';
import { PLAY, useTones } from './tones';

// Rhythmic devices heard against a steady beat, AP Music Theory 2.13. Original to Apex.
const every = (n, from, to) => Array.from({ length: (to - from) / n }, (_, i) => from + i * n);
/** `len` grid units; each row is hits, and the ones in `strong` are accented. Exported for tests. */
export const DEVICES = [
  { id: 'sync', label: 'Syncopation', len: 16, bars: [0, 8], unit: 0.25,
    rows: [{ name: 'beat', hits: every(2, 0, 16), strong: [0, 8] }, { name: 'melody', hits: [0, 2, 4, 6, 9, 11, 13, 15], strong: [9, 11, 13, 15] }],
    note: 'In the first measure the melody lands on the beats. In the second it lands between them. Accents on weak beats or divisions are syncopation.' },
  { id: 'hemiola', label: 'Hemiola', len: 24, bars: [0, 6, 12, 18], unit: 0.2,
    rows: [{ name: '3/4 meter', hits: every(2, 0, 24), strong: [0, 6, 12, 18] }, { name: 'accents', hits: [0, 6, 12, 16, 20], strong: [0, 6, 12, 16, 20] }],
    note: 'Two measures of 3/4 are first felt as 3 + 3 beats, and then as 2 + 2 + 2. Three groups take the time of two.' },
  { id: 'cross', label: 'Two against three', len: 24, bars: [0, 6, 12, 18], unit: 0.17,
    rows: [{ name: 'two', hits: every(3, 0, 24), strong: every(6, 0, 24) }, { name: 'three', hits: every(2, 0, 24), strong: every(6, 0, 24) }],
    note: 'Both rows start each measure together. One divides it in two and the other in three, at the same time. This is a cross-rhythm, also called a polyrhythm.' },
  { id: 'borrow', label: 'Triplets', len: 24, bars: [0, 12], unit: 0.13,
    rows: [{ name: 'beat', hits: every(6, 0, 24), strong: [0, 12] }, { name: 'divisions', hits: [...every(3, 0, 12), ...every(2, 12, 24)], strong: [] }],
    note: 'The beat stays the same. Its division changes from two parts to three. In a simple meter, this borrowed division is a triplet.' },
  { id: 'five', label: '5/8 meter', len: 20, bars: [0, 5, 10, 15], unit: 0.2,
    rows: [{ name: 'beat', hits: [0, 3, 5, 8, 10, 13, 15, 18], strong: [0, 5, 10, 15] }, { name: 'eighths', hits: every(1, 0, 20), strong: [] }],
    note: 'Each measure has a long beat of three eighths and a short beat of two. The beats are unequal, so this is an asymmetrical meter.' },
];

export default function RhythmLab() {
  const [id, setId] = useState('sync');
  const [speed, setSpeed] = useState(100);
  const { now, play, stop, playing } = useTones();
  const x = DEVICES.find((d) => d.id === id);
  const u = (x.unit * 100) / speed;
  const X = (t) => 16 + (t / x.len) * 296;
  const go = () => play([
    ...x.rows.flatMap((r, i) => r.hits.map((t) => ({ m: i ? 84 : 72, t: t * u, d: 0.09, g: r.strong.includes(t) ? 0.4 : 0.14, type: i ? 'triangle' : 'square' }))),
    ...Array.from({ length: x.len }, (_, t) => ({ m: 60, t: t * u, d: 0.02, g: 0.0011, id: t })),
  ]);
  return (
    <SimCard title="How do composers play with the beat?">
      <Picker label="Rhythmic device" list={DEVICES} id={id} onPick={(v) => { stop(); setId(v); }} />
      <svg viewBox="0 0 320 128" className="mx-auto block w-full max-w-lg rounded bg-base-900" role="img" aria-label={`${x.label}: ${x.rows.map((r) => r.name).join(' and ')} on a time line.`}>
        {x.bars.map((b) => <line key={b} x1={X(b) - 7} x2={X(b) - 7} y1="8" y2="120" strokeWidth="1.5" className="stroke-content-muted" />)}
        {x.rows.map((r, i) => (
          <g key={r.name}>
            <text x="16" y={22 + i * 58} fontSize="13" className="fill-content-secondary">{r.name}</text>
            {r.hits.map((t) => (
              <circle key={t} cx={X(t)} cy={42 + i * 58} r={(r.strong.includes(t) ? 6.5 : 3.5) + (now === t ? 1.5 : 0)} className={now === t ? 'fill-content-primary' : i ? 'fill-warning-400' : 'fill-info-400'} />
            ))}
          </g>
        ))}
      </svg>
      <p className="mt-2 text-center text-caption text-content-muted">Large dots are accented. Vertical lines start each measure.</p>
      <button type="button" onClick={playing ? stop : go} className={`${PLAY} mt-3`}>{playing ? '■ Stop' : '▶ Play'}</button>
      <Slider label="Speed" value={speed} text={`${speed}%`} min={50} max={150} step={10} onChange={(v) => { stop(); setSpeed(v); }} />
      <Readout playing={playing} rows={[['Device', x.label]]}><p>{x.note}</p></Readout>
    </SimCard>
  );
}
