import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, num } from './plot';
import { PLAY, useTones } from './tones';

// Interval size, quality, inversion and compound intervals on a treble staff, AP Music Theory 2.5 and 2.6. Original to Apex.
const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const SEMI = [0, 2, 4, 5, 7, 9, 11];
const SIGN = { '-1': '♭', 0: '', 1: '♯' };
/** A note is { p, acc }: p counts letter names up from middle C. */
export const midi = ({ p, acc }) => 60 + 12 * Math.floor(p / 7) + SEMI[p % 7] + acc;
export const nameOf = ({ p, acc }) => LETTERS[p % 7] + SIGN[acc];
const ORD = ['unison', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'octave', 'ninth', 'tenth'];
const FLIP = { perfect: 'perfect', major: 'minor', minor: 'major', augmented: 'diminished', diminished: 'augmented', 'doubly augmented': 'doubly diminished', 'doubly diminished': 'doubly augmented', 'triply augmented': 'triply diminished', 'triply diminished': 'triply augmented' };

/** Size, quality and half steps from the lower note to the upper one. Exported for tests. */
export function interval(low, high) {
  const size = high.p - low.p + 1;
  const half = size === 1 ? Math.abs(midi(high) - midi(low)) : midi(high) - midi(low);
  const k = (size - 1) % 7;
  const off = half - SEMI[k] - 12 * Math.floor((size - 1) / 7);
  const perfect = [0, 3, 4].includes(k);
  const quality = perfect
    ? { 0: 'perfect', 1: 'augmented', '-1': 'diminished', 2: 'doubly augmented', '-2': 'doubly diminished', 3: 'triply augmented', '-3': 'triply diminished' }[off]
    : { 0: 'major', '-1': 'minor', 1: 'augmented', '-2': 'diminished', 2: 'doubly augmented', '-3': 'doubly diminished' }[off];
  const simple = size > 8 ? size - 7 : size;
  const stable = (perfect && quality === 'perfect' && k !== 3) || ([2, 5].includes(k) && ['major', 'minor'].includes(quality));
  return {
    size, half, quality, name: `${quality} ${ORD[size - 1]}`,
    simple: `${quality} ${ORD[simple - 1]}`,
    inversion: `${FLIP[quality]} ${ORD[9 - simple - 1]}`,
    fourth: k === 3 && quality === 'perfect', stable,
  };
}

const LINES = [2, 4, 6, 8, 10]; // E4 G4 B4 D5 F5
const y = (p) => 118 - p * 6;

export default function IntervalLab() {
  const [start, setStart] = useState(1);
  const [size, setSize] = useState(4);
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);
  const { now, play, stop } = useTones();
  const low = { p: start, acc: a };
  const high = { p: start + size - 1, acc: b };
  const r = interval(low, high);
  const set = (fn) => (v) => { stop(); fn(v); };
  const flip = () => { stop(); setStart((start + size - 1) % 7); setSize(9 - size); setA(b); setB(a); };
  const note = (n, x, id) => {
    const ledgers = [0, 12, 14].filter((l) => (l === 0 ? n.p === 0 : n.p >= l));
    return (
      <g className={now === id || now === 'both' ? 'fill-primary-400' : 'fill-content-primary'}>
        {ledgers.map((l) => <line key={l} x1={x - 16} x2={x + 16} y1={y(l)} y2={y(l)} strokeWidth="1.5" className="stroke-content-muted" />)}
        <ellipse cx={x} cy={y(n.p)} rx="8.5" ry="6" transform={`rotate(-18 ${x} ${y(n.p)})`} />
        <text x={x - 15} y={y(n.p) + 7} textAnchor="end" fontSize="21">{SIGN[n.acc]}</text>
        <text x={x} y="152" textAnchor="middle" fontSize="15" fontWeight="600">{nameOf(n)}</text>
      </g>
    );
  };
  const accidental = (label, v, fn) => (
    <div className="mt-3 flex items-center justify-between gap-2" role="radiogroup" aria-label={label}>
      <span className="text-body-sm text-content-secondary">{label}</span>
      <span className="flex gap-1.5">{[[-1, '♭', 'flat'], [0, '♮', 'natural'], [1, '♯', 'sharp']].map(([k, t, say]) => (
        <button key={k} type="button" role="radio" aria-checked={v === k} aria-label={say} onClick={() => set(fn)(k)} className={`${btn(v === k)} !px-3 text-body`}>{t}</button>
      ))}</span>
    </div>
  );
  return (
    <SimCard title="What is this interval called?">
      <svg viewBox="0 0 320 160" className="mx-auto block w-full max-w-md" role="img" aria-label={`Treble staff with ${nameOf(low)} and ${nameOf(high)}: ${r.name}.`}>
        {LINES.map((l) => <line key={l} x1="24" x2="296" y1={y(l)} y2={y(l)} strokeWidth="1.5" className="stroke-content-muted" />)}
        <text x="26" y="14" fontSize="12" className="fill-content-muted">treble clef</text>
        {note(low, 130, 0)}
        {note(high, 215, 1)}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={() => play([{ m: midi(low), t: 0, d: 0.7, id: 0 }, { m: midi(high), t: 0.65, d: 1, id: 1 }])}>▶ One, then the other</button>
        <button type="button" className={PLAY} onClick={() => play([{ m: midi(low), t: 0, d: 1.6, id: 'both' }, { m: midi(high), t: 0, d: 1.6 }])}>▶ Together</button>
      </div>
      <Slider label="Lower note" value={start} text={nameOf(low)} min={0} max={6} step={1} onChange={set(setStart)} />
      {accidental('Accidental, lower note', a, setA)}
      <Slider label="Letter names, counting both notes" value={size} text={String(size)} min={1} max={10} step={1} onChange={set(setSize)} />
      {accidental('Accidental, upper note', b, setB)}
      <button type="button" onClick={flip} disabled={size > 8} className={`${btn(false)} mt-3 disabled:text-content-disabled`}>Flip it: move the lower note up an octave</button>
      <Readout rows={[
        ['Size (letter names)', ORD[size - 1]],
        ['Half steps', num(r.half)],
        ['Interval', r.name],
        size > 8 ? ['Same as an octave plus', r.simple] : ['Inversion', r.inversion],
      ]}>
        <p>{r.half <= 0 && size > 1
          ? 'With these accidentals, the second note isn’t higher at all. You won’t see this on the exam.'
          : r.half === 6
          ? 'This is a tritone, half of an octave. It is dissonant and wants to resolve.'
          : r.fourth
            ? 'A perfect fourth can sound stable, but composers treated it as a dissonance above the bass.'
            : r.stable ? 'This is consonant. It sounds stable.'
              : /aug|dim/.test(r.quality) && [0, 3, 4, 7, 8, 9].includes(r.half % 12)
                ? 'Alone, it can sound stable, because it has the same half steps as a consonant interval. The spelling tells you that it’s a dissonance.'
                : 'This is dissonant. It wants to move to a more stable sound.'}</p>
      </Readout>
    </SimCard>
  );
}
