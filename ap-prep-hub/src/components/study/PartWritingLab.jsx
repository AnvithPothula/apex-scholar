import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';
import { PLAY, useTones } from './tones';

// Four-part writing from one chord to the next, checked by the course's rules,
// AP Music Theory 4.1, 4.2, 4.4, 4.5 and 5.1 to 5.6. Original to Apex. A pitch is p, the
// number of letter names above middle C (negative below). The keys are C major
// and A minor, where G is raised to G♯ in dominant and leading-tone chords.
const LETTERS = 'CDEFGAB';
const SEMI = [0, 2, 4, 5, 7, 9, 11];
const pc = (p) => ((p % 7) + 7) % 7;
export const VOICES = ['Soprano', 'Alto', 'Tenor', 'Bass'];
const RANGE = [[0, 11], [-3, 8], [-7, 4], [-12, 0]];

/** A chord is { label, root (0 is C), size, sharp (is G sharp in it?), pulls (does it have a leading tone?) }. */
export const half = (p, c) => 60 + 12 * Math.floor(p / 7) + SEMI[pc(p)] + (c.sharp && pc(p) === 4 ? 1 : 0);
export const name = (p, c) => LETTERS[pc(p)] + (c.sharp && pc(p) === 4 ? '♯' : '');
const members = (c) => Array.from({ length: c.size }, (_, i) => (c.root + 2 * i) % 7);
const isLeading = (p, c) => pc(p) === (c.sharp ? 4 : 6) && c.pulls;
/** A triad with its fifth in the bass. */
const isSixFour = (bass, c) => c.size === 3 && pc(bass) === (c.root + 4) % 7;
const isSeventh = (p, c) => c.size === 4 && pc(p) === (c.root + 6) % 7;

/** Every rule broken by one four-voice chord on its own. */
function chordProblems(v, c, from) {
  const out = [];
  const add = (voices, text) => out.push({ voices, text });
  for (let i = 0; i < 3; i++) {
    if (v[i] < v[i + 1]) add([i, i + 1], `${VOICES[i + 1]} is above ${VOICES[i].toLowerCase()} (voice crossing).`);
    if (i < 2 && v[i] - v[i + 1] > 7) add([i, i + 1], `${VOICES[i]} and ${VOICES[i + 1].toLowerCase()} are more than an octave apart.`);
  }
  const have = members(c).map((m) => v.filter((p) => pc(p) === m).length);
  const rootPosition = pc(v[3]) === c.root;
  have.forEach((n, i) => {
    if (n) return;
    const allowed = i === 2 && rootPosition && have[0] > 1 && (c.size === 4 || (from?.size === 4 && have[0] === 3));
    if (!allowed) add([], `The chord has no ${['root', 'third', 'fifth', 'seventh'][i]}.`);
  });
  if (v.filter((p) => isLeading(p, c)).length > 1) add(v.flatMap((p, i) => (isLeading(p, c) ? [i] : [])), 'The leading tone is doubled.');
  if (isSixFour(v[3], c) && have[2] < 2) add([], 'In a 6/4 chord, double the bass note.');
  if (have[3] > 1) add(v.flatMap((p, i) => (isSeventh(p, c) ? [i] : [])), 'The chord’s seventh is doubled.');
  return out;
}

/** Every rule broken by moving from chord `a` (voices v) to chord `b` (voices w). Exported for tests. */
export function check(v, a, w, b) {
  const out = chordProblems(w, b, a);
  const add = (voices, text) => out.push({ voices, text });
  const [x, y] = [v.map((p) => half(p, a)), w.map((p) => half(p, b))];
  for (let i = 0; i < 4; i++) {
    for (let j = i + 1; j < 4; j++) {
      const [before, after] = [(x[i] - x[j] + 120) % 12, (y[i] - y[j] + 120) % 12];
      const moved = x[i] !== y[i] && x[j] !== y[j];
      const pair = `${VOICES[j].toLowerCase()} and ${VOICES[i].toLowerCase()}`;
      if (moved && before === 7 && after === 7) add([i, j], `Parallel fifths between ${pair}.`);
      if (moved && before === 0 && after === 0) add([i, j], `Parallel octaves or unisons between ${pair}.`);
      if (before === 6 && pc(v[i] - v[j]) === 4 && after === 7 && y[i] > x[i] && y[j] > x[j]) add([i, j], `A diminished fifth rises to a perfect fifth between ${pair}.`);
    }
    if (i < 3 && (y[i] < x[i + 1] || y[i + 1] > x[i])) add([i, i + 1], `${VOICES[i]} and ${VOICES[i + 1].toLowerCase()} overlap: one passes the other’s last note.`);
    const steps = Math.abs(w[i] - v[i]);
    const size = Math.abs(y[i] - x[i]);
    if (i < 3) {
      if (steps > 4) add([i], `${VOICES[i]} leaps more than a fifth.`);
      else if (![[0], [1, 2], [3, 4], [5], [7]][steps].includes(size)) add([i], `${VOICES[i]} moves by an augmented or diminished interval.`);
    }
    const outer = i === 0 || i === 3;
    if (outer && isLeading(v[i], a) && !members(b).includes(pc(v[i])) && y[i] - x[i] !== 1) add([i], `The leading tone in the ${VOICES[i].toLowerCase()} must rise to the tonic.`);
    if (isSeventh(v[i], a) && !(w[i] === v[i] - 1 || w[i] === v[i])) add([i], `The seventh in the ${VOICES[i].toLowerCase()} must step down.`);
    // PIT-4.E.1: over a bass that becomes the root of the next chord, the 6th and 4th step down.
    if (i < 3 && isSixFour(v[3], a) && b.root === pc(v[3]) && pc(v[i]) !== b.root && w[i] !== v[i] - 1) add([i], `The ${pc(v[i]) === a.root ? '4th' : '6th'} above the bass (${VOICES[i].toLowerCase()}) must step down.`);
    if (isSeventh(w[i], b) && w[i] - v[i] < -1) add([i], `The seventh in the ${VOICES[i].toLowerCase()} is reached by a leap down.`);
  }
  if (Math.sign(y[0] - x[0]) * Math.sign(y[3] - x[3]) > 0 && [0, 7].includes((y[0] - y[3] + 120) % 12) && w[0] - v[0] !== 0 && Math.abs(w[0] - v[0]) > 1 && !out.some((o) => /Parallel/.test(o.text) && o.voices.join() === '0,3')) {
    add([0, 3], 'Soprano and bass leap into a perfect interval in the same direction (direct fifths or octaves).');
  }
  return out;
}

/** How two voices move against each other. Exported for tests. */
export function motion(dUpper, dLower) {
  if (!dUpper && !dLower) return 'no motion';
  if (!dUpper || !dLower) return 'oblique';
  if (Math.sign(dUpper) !== Math.sign(dLower)) return 'contrary';
  return dUpper === dLower ? 'parallel' : 'similar';
}

/** Correct ways to fill the upper voices over a bass, smoothest first. `top` can fix the soprano's note name. */
export function solutions(v, a, bass, b, top) {
  const notes = members(b);
  const spots = [0, 1, 2].map((i) => {
    const [lo, hi] = RANGE[i];
    return Array.from({ length: hi - lo + 1 }, (_, k) => lo + k).filter((p) => notes.includes(pc(p)) && (i || top === undefined || pc(p) === top));
  });
  const found = [];
  spots[0].forEach((s) => spots[1].forEach((t) => spots[2].forEach((u) => {
    const w = [s, t, u, bass];
    if (!check(v, a, w, b).length) found.push(w);
  })));
  const cost = (w) => w.reduce((sum, p, i) => sum + (i < 3 ? Math.abs(p - v[i]) : 0), 0);
  return found.sort((m, n) => cost(m) - cost(n));
}

const ch = (label, root, size = 3, more = {}) => ({ label, root, size, pulls: [4, 6].includes(root), ...more });
/** Each task: two chords, the first one written out, and a second one to repair. */
export const TASKS = [
  { id: 'I-V', set: 'triads', a: ch('I', 0), v: [7, 2, -3, -7], b: ch('V', 4), w: [8, 4, 1, -3] },
  { id: 'IV-V', set: 'triads', a: ch('IV', 3), v: [7, 3, -2, -4], b: ch('V', 4), w: [8, 4, -1, -3] },
  { id: 'V-I', set: 'triads', a: ch('V', 4), v: [6, 1, -3, -10], b: ch('I', 0), w: [4, 2, -3, -7] },
  { id: 'iv-V', set: 'triads', label: 'iv to V in A minor', a: ch('iv', 1), v: [8, 3, -2, -6], b: ch('V', 2, 3, { sharp: true, pulls: true }), w: [9, 4, -1, -5] },
  { id: 'V7-I', set: 'sevenths', a: ch('V7', 4, 4), v: [6, 3, 1, -10], b: ch('I', 0), w: [7, 4, 2, -7] },
  { id: 'ii6-V7', set: 'sevenths', a: ch('ii6', 1), v: [8, 3, -2, -4], b: ch('V7', 4, 4), w: [10, 6, 1, -10] },
  { id: 'V65-I', set: 'inversions', a: ch('V6/5', 4, 4), v: [8, 3, -3, -8], b: ch('I', 0), w: [9, 4, 0, -7] },
  { id: 'V42-I6', set: 'inversions', a: ch('V4/2', 4, 4), v: [8, 4, -1, -4], b: ch('I6', 0), w: [9, 4, -3, -5] },
  { id: 'ii65-V', set: 'predominants', a: ch('ii6/5', 1, 4), v: [7, 5, 1, -4], b: ch('V', 4), w: [8, 4, -1, -3] },
  { id: 'V-vi', set: 'predominants', a: ch('V', 4), v: [6, 4, 1, -10], b: ch('vi', 5), w: [7, 5, 2, -9] },
  { id: 'iv6-V', set: 'predominants', label: 'iv6 to V in A minor', a: ch('iv6', 1), v: [8, 5, 1, -4], b: ch('V', 2, 3, { sharp: true, pulls: true }), w: [9, 4, 2, -5] },
  { id: 'I64-V', set: 'sixfour', a: ch('I6/4', 0), v: [7, 4, 2, -10], b: ch('V', 4), w: [8, 4, -1, -10] },
  { id: 'ii7-I64', set: 'sixfour', a: ch('ii7', 1, 4), v: [7, 5, 3, -6], b: ch('I6/4', 0), w: [7, 2, 0, -3] },
  { id: 'vii7-i', set: 'inversions', label: 'vii°7 to i in A minor', a: ch('vii°7', 4, 4, { sharp: true, pulls: true }), v: [8, 3, -1, -10], b: ch('i', 5), w: [9, 2, 0, -9] },
];

const COLOR = ['fill-primary-400 stroke-primary-400', 'fill-warning-400 stroke-warning-400', 'fill-info-400 stroke-info-400', 'fill-content-secondary stroke-content-secondary'];
const yOf = (p, voice) => (voice < 2 ? 92 - p * 5 : 128 - p * 5);

function Note({ x, p, voice, c, bad }) {
  const y = yOf(p, voice);
  const ledgers = voice < 2 ? [0, -2, 12].filter((l) => (l > 5 ? p >= l : p <= l)) : [0, 2, 4, -12].filter((l) => (l >= 0 ? p >= l : p <= l));
  return (
    <g>
      {ledgers.map((l) => <line key={l} x1={x - 12} x2={x + 12} y1={yOf(l, voice)} y2={yOf(l, voice)} className="stroke-content-muted" strokeWidth="1.2" />)}
      {bad && <circle cx={x} cy={y} r="11" fill="none" className="stroke-error-400" strokeWidth="2" />}
      <ellipse cx={x} cy={y} rx="6.5" ry="4.6" transform={`rotate(-18 ${x} ${y})`} className={COLOR[voice]} />
      {name(p, c).length > 1 && <text x={x - 13} y={y + 5} textAnchor="end" className="fill-content-primary text-[15px]">♯</text>}
    </g>
  );
}

/** Chords on a grand staff, with a line for each voice. `list` is [[voices, chord], …]; `bad` marks voices of the last one. */
export function Staff({ list, bad = new Set(), sub }) {
  const X = list.map((_, k) => (list.length === 2 ? [104, 236][k] : 84 + (k * 200) / (list.length - 1)));
  const shift = (v, i) => (i % 2 === 1 && Math.abs(v[i] - v[i - 1]) < 2 ? 15 : 0); // unison or second on one staff
  return (
    <svg viewBox={`0 20 320 ${sub ? 220 : 204}`} className="mx-auto block w-full max-w-md" role="img" aria-label={list.map(([v, c]) => `${c.label}: ${v.map((p) => name(p, c)).join(', ')}`).join('. ')}>
      {[2, 4, 6, 8, 10].map((l) => <line key={l} x1="46" x2="306" y1={yOf(l, 0)} y2={yOf(l, 0)} className="stroke-content-muted" />)}
      {[-2, -4, -6, -8, -10].map((l) => <line key={l} x1="46" x2="306" y1={yOf(l, 3)} y2={yOf(l, 3)} className="stroke-content-muted" />)}
      <text x="4" y={yOf(6, 0) + 4} className="fill-content-muted text-[11px]">Treble</text>
      <text x="4" y={yOf(-6, 3) + 4} className="fill-content-muted text-[11px]">Bass</text>
      {list.slice(1).map(([w, b], k) => {
        const v = list[k][0];
        return v.map((p, i) => <line key={`${k}-${i}`} x1={X[k] + shift(v, i) + 10} x2={X[k + 1] + shift(w, i) - (name(w[i], b).length > 1 ? 26 : 12)} y1={yOf(p, i)} y2={yOf(w[i], i)} className={`${COLOR[i]} opacity-50`} strokeWidth="1.5" strokeDasharray="3 3" />);
      })}
      {list.map(([v, c], k) => v.map((p, i) => <Note key={`${k}-${i}`} x={X[k] + shift(v, i)} p={p} voice={i} c={c} bad={k === list.length - 1 && bad.has(i)} />))}
      {list.map(([, c], k) => <text key={k} x={X[k]} y="219" textAnchor="middle" className="fill-content-primary text-[15px] font-semibold">{c.label}</text>)}
      {sub?.map((t, k) => <text key={k} x={X[k]} y="236" textAnchor="middle" className="fill-content-muted text-[11px]">{t}</text>)}
    </svg>
  );
}

export default function PartWritingLab({ preset = 'triads' }) {
  const list = TASKS.filter((t) => t.set === preset);
  const [id, setId] = useState(list[0].id);
  const [w, setW] = useState(list[0].w);
  const { play, stop } = useTones();
  const task = TASKS.find((t) => t.id === id);
  const { a, b, v } = task;
  const pick = (next) => { stop(); setId(next); setW(TASKS.find((t) => t.id === next).w); };
  const move = (i, d) => {
    stop();
    setW((old) => {
      let p = old[i] + d;
      while (p >= RANGE[i][0] && p <= RANGE[i][1] && !members(b).includes(pc(p))) p += d;
      return p < RANGE[i][0] || p > RANGE[i][1] ? old : old.map((q, k) => (k === i ? p : q));
    });
  };
  const problems = check(v, a, w, b);
  const bad = new Set(problems.flatMap((o) => o.voices));
  const hear = () => play([v.map((p) => half(p, a)), w.map((p) => half(p, b))].flatMap((c, k) => c.map((m) => ({ m, t: k * 1.1, d: k ? 1.8 : 1.2, g: 0.13, id: k }))));
  return (
    <SimCard title="Fix the voice leading">
      <Picker label="Progression" list={list.map((t) => ({ id: t.id, label: t.label || `${t.a.label} to ${t.b.label}` }))} id={id} onPick={pick} />
      <Staff list={[[v, a], [w, b]]} bad={bad} />
      <div className="my-3 grid gap-2 wide:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between gap-2 rounded-md bg-base-800 px-3 py-1.5">
            <span className="text-body-sm text-content-primary"><span aria-hidden="true" className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${['bg-primary-400', 'bg-warning-400', 'bg-info-400'][i]}`} />{VOICES[i]}: {name(w[i], b)}</span>
            <span className="flex gap-1.5">
              <button type="button" className={btn(false)} aria-label={`Move ${VOICES[i].toLowerCase()} down`} onClick={() => move(i, -1)}>↓</button>
              <button type="button" className={btn(false)} aria-label={`Move ${VOICES[i].toLowerCase()} up`} onClick={() => move(i, 1)}>↑</button>
            </span>
          </div>
        ))}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={hear}>▶ Hear it</button>
        <button type="button" className={btn(false)} onClick={() => { stop(); setW(solutions(v, a, w[3], b)[0]); }}>Show one answer</button>
      </div>
      <Readout rows={[['Problems', String(problems.length)], ['Soprano and bass', motion(w[0] - v[0], w[3] - v[3])]]}>
        <div aria-live="polite">
          {problems.length ? <ul className="list-disc space-y-1 pl-5">{problems.map((o) => <li key={o.text}>{o.text}</li>)}</ul> : <p>No problems. Every voice moves smoothly and all the notes are there.</p>}
        </div>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The bass is given. Each arrow moves a voice to the next note of the second chord.</p>
    </SimCard>
  );
}
