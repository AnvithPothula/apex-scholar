import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';
import { half } from './PartWritingLab';
import { PLAY, useTones } from './tones';

// Build a harmonic sequence from one pair of chords, AP Music Theory 6.7 (PIT-2.P). Original to Apex. C major, roots in letter names.
const ROMAN = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
const pc = (p) => ((p % 7) + 7) % 7;
const INSIDE = [{ id: 3, label: 'Down a fifth' }, { id: 4, label: 'Down a fourth' }, { id: -2, label: 'Down a third' }];
const SHIFT = [{ id: -1, label: 'A step down' }, { id: -2, label: 'A third down' }, { id: 1, label: 'A step up' }, { id: 0, label: 'The same place' }];
const NAMES = {
  '3,-1': ['Descending fifths', 'Every root falls a fifth (or rises a fourth). This is the most common sequence of all.'],
  '4,-2': ['Descending thirds', 'This is the start of Pachelbel’s Canon: I, V, vi, iii, IV, I.'],
  '-2,1': ['Ascending 5–6', 'The second chord of each pair is usually in first inversion, so the bass can stay while a 5th becomes a 6th.'],
  '4,1': ['Ascending fifths', 'Every root rises a fifth. It is less common, because it moves away from home.'],
};
export const COPIES = 4;

/** Roots of every chord: a pair, then its copies, each `shift` letter names away from the last. Exported for tests. */
export const sequence = (inside, shift, copies = COPIES) => Array.from({ length: copies }, (_, k) => [k * shift, k * shift + inside]);
export const numerals = (pairs) => pairs.map((pair) => pair.map((r) => ROMAN[pc(r)]));

export default function HarmonicSequenceLab() {
  const [inside, setInside] = useState(3);
  const [shift, setShift] = useState(-1);
  const { now, play, stop } = useTones();
  const pairs = sequence(inside, shift);
  const names = numerals(pairs);
  const [title, say] = NAMES[`${inside},${shift}`] || (shift ? ['no special name', 'It is still a sequence: the same pair of chords moves by the same interval each time.'] : ['repetition', 'The pair comes back at the same pitch. A sequence has to move.']);
  const hear = () => play(pairs.flatMap((pair, k) => pair.flatMap((root, j) => {
    // both chords of the first pair sit close together, and every copy is an exact shift of that pair
    const upper = [0, 2, 4].map((m) => (j ? pc(inside + m) : m) + k * shift);
    const bass = root - 7 - (root > 2 ? 7 : 0);
    const last = k === COPIES - 1 && j === 1;
    return [bass, ...upper].map((p, i) => ({ m: half(p, {}), t: (2 * k + j) * 0.7, d: last ? 1.8 : 0.8, g: i ? 0.11 : 0.2, id: 2 * k + j }));
  })));
  return (
    <SimCard title="Build a harmonic sequence">
      <p className="mb-1 text-body-sm text-content-secondary">Inside the pair, the root moves:</p>
      <Picker label="Root motion inside the pair" list={INSIDE} id={inside} onPick={(v) => { stop(); setInside(v); }} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Each copy of the pair starts:</p>
      <Picker label="Where each copy starts" list={SHIFT} id={shift} onPick={(v) => { stop(); setShift(v); }} />
      <div className="my-4 grid grid-cols-2 gap-2 wide:grid-cols-4" role="list" aria-label="The progression">
        {names.map((pair, k) => (
          <div key={k} role="listitem" className="flex justify-center gap-1.5 rounded-md bg-base-800 p-2">
            {pair.map((n, j) => <span key={j} className={`min-w-[2.75rem] rounded px-1.5 py-1 text-center text-body font-semibold text-content-primary ${now === 2 * k + j ? 'bg-primary-900' : 'bg-base-750'}`}>{n}</span>)}
          </div>
        ))}
      </div>
      <button type="button" className={PLAY} onClick={hear}>▶ Hear it</button>
      <Readout rows={[['Model', names[0].join(' – ')], ['Copies', names.slice(1).map((p) => p.join(' – ')).join(', ')], ['Name', title]]}>
        <p>{say}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">C major. The chords change quality (major, minor, diminished) to stay in the key. The course asks you to recognize a sequence, not to memorize these names.</p>
    </SimCard>
  );
}
