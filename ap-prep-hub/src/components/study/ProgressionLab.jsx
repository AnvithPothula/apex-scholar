import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, btn } from './plot';
import { half } from './PartWritingLab';
import { PLAY, useTones } from './tones';

// Build a chord progression and hear it, AP Music Theory 5.1 to 5.5 (PIT-2.H to J). Original to Apex.
// `next` lists the chords that normally follow in 18th-century style, by scale degree of the root (0 is the tonic).
const CHORDS = [
  { major: 'I', minor: 'i', fn: 'T', next: [1, 2, 3, 4, 5, 6] },
  { major: 'ii', minor: 'ii°', fn: 'PD', next: [4, 6] },
  { major: 'iii', minor: 'III', fn: 'rare', next: [3, 5] },
  { major: 'IV', minor: 'iv', fn: 'PD', next: [0, 1, 4, 6] },
  { major: 'V', minor: 'V', fn: 'D', next: [0, 5] },
  { major: 'vi', minor: 'VI', fn: 'T or PD', next: [1, 3, 4] },
  { major: 'vii°', minor: 'vii°', fn: 'D', next: [0] },
];
const MAX = 8;

/** Unusual moves and the cadence at the end of a list of scale degrees. Exported for tests. */
export function judge(list, mode = 'major') {
  const name = (d) => CHORDS[d][mode];
  const problems = list.slice(1).flatMap((d, i) => {
    const a = list[i];
    if (CHORDS[a].next.includes(d)) return [];
    if (CHORDS[a].fn === 'D' && [1, 3].includes(d)) return [`${name(a)} to ${name(d)} goes backward, from dominant to predominant.`];
    if (a === 1 && d === 0) return [`${name(a)} skips the dominant. Put ${name(4)} before ${name(0)}.`];
    if (a === 1 && d === 3) return [`${name(d)} can go to ${name(a)}, but not the other way.`];
    return [`${name(a)} to ${name(d)} is unusual in this style.`];
  });
  const [a, b] = list.slice(-2);
  const ending = list.length < 2 ? 'none yet'
    : b === 4 ? 'half cadence'
      : a === 4 && b === 0 ? 'authentic cadence'
        : a === 4 && b === 5 ? 'deceptive cadence'
          : a === 3 && b === 0 ? 'plagal cadence' : 'no cadence yet';
  return { problems, ending };
}

const EXAMPLES = [['Full phrase', [0, 1, 4, 0]], ['With vi', [0, 5, 3, 1, 4, 0]], ['Surprise', [0, 3, 4, 5]], ['Rock order', [0, 4, 3, 0]]];
const DOT = { T: 'bg-primary-400', PD: 'bg-warning-400', D: 'bg-info-400', rare: 'bg-content-muted', 'T or PD': 'bg-primary-400' };

export default function ProgressionLab({ preset = 'major' }) {
  const [mode, setMode] = useState(preset);
  const [list, setList] = useState([0]);
  const { now, play, stop } = useTones();
  const { problems, ending } = judge(list, mode);
  const add = (d) => { stop(); setList((l) => (l.length < MAX ? [...l, d] : l)); };
  const hear = () => play(list.flatMap((d, k) => {
    const root = mode === 'minor' ? (d + 5) % 7 : d; // letter names above C, in C major or A minor
    const c = { sharp: mode === 'minor' && [4, 6].includes(d) };
    const bass = d === 6 ? root + 2 : root; // vii° in first inversion
    const upper = [0, 2, 4].map((m) => (root + m) % 7); // one octave from middle C, so that voices move little
    return [(bass % 7) - 7, ...upper].map((p, i) => ({ m: half(p, c), t: k * 0.8, d: k === list.length - 1 ? 1.8 : 0.95, g: i ? 0.12 : 0.2, id: k }));
  }));
  return (
    <SimCard title="Build a chord progression">
      <Picker label="Mode" list={[{ id: 'major', label: 'C major' }, { id: 'minor', label: 'A minor' }]} id={mode} onPick={(m) => { stop(); setMode(m); }} />
      <div className="mb-3 flex min-h-[3.5rem] flex-wrap items-center gap-2 rounded-md bg-base-800 p-2" aria-label="Your progression" role="list">
        {list.map((d, k) => (
          <span key={k} role="listitem" className={`rounded-md px-3 py-1.5 text-body font-semibold text-content-primary ${now === k ? 'bg-primary-900' : 'bg-base-750'}`}>
            <span aria-hidden="true" className={`mr-1.5 inline-block h-2.5 w-2.5 rounded-full ${DOT[CHORDS[d].fn]}`} />{CHORDS[d][mode]}
          </span>
        ))}
      </div>
      <Legend items={[['bg-primary-400', 'Tonic'], ['bg-warning-400', 'Predominant'], ['bg-info-400', 'Dominant'], ['bg-content-muted', 'Rare']]} />
      <p className="mb-2 mt-3 text-body-sm text-content-secondary">Add the next chord:</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {CHORDS.map((c, d) => <button key={d} type="button" disabled={list.length >= MAX || d === list[list.length - 1]} onClick={() => add(d)} className={`${btn(false)} disabled:opacity-40`}>{c[mode]}</button>)}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={hear}>▶ Hear it</button>
        <button type="button" disabled={list.length < 2} className={`${btn(false)} disabled:opacity-40`} onClick={() => { stop(); setList((l) => l.slice(0, -1)); }}>Undo</button>
        <button type="button" disabled={list.length < 2} className={`${btn(false)} disabled:opacity-40`} onClick={() => { stop(); setList([0]); }}>Start again</button>
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        {EXAMPLES.map(([label, l]) => <button key={label} type="button" className={btn(l.join() === list.join())} onClick={() => { stop(); setList(l); }}>{label}</button>)}
      </div>
      <Readout rows={[['Functions', list.map((d) => CHORDS[d].fn).join(' → ')], ['Ending', ending]]}>
        <div aria-live="polite">
          {problems.length ? <ul className="list-disc space-y-1 pl-5">{problems.map((t, i) => <li key={i}>{t}</li>)}</ul> : <p>{list.length < 2 ? 'Go from tonic to predominant to dominant, and come home.' : 'Every move is normal for the 18th century.'}</p>}
        </div>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">T is tonic, PD is predominant and D is dominant. Rock and pop often break these rules on purpose.</p>
    </SimCard>
  );
}
