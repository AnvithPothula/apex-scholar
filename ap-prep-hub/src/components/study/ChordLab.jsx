import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, btn } from './plot';
import { midi } from './IntervalLab';
import { pcOf, spell } from './ScaleBuilder';
import { PLAY, useTones } from './tones';

// Triads, seventh chords, inversions, Roman numerals and figured bass, AP Music Theory 3.1 to 3.5. Original to Apex.
const LETTERS = 'CDEFGAB';
const SEMI = [0, 2, 4, 5, 7, 9, 11];
const SIGN = { '-2': '♭♭', '-1': '♭', 0: '', 1: '♯', 2: '×' };
/** Half steps above the root, and the letter-name (lead sheet) label. */
export const QUALITIES = [
  { id: 'M', label: 'Major', semis: [0, 4, 7], sheet: '' },
  { id: 'm', label: 'Minor', semis: [0, 3, 7], sheet: 'm' },
  { id: 'd', label: 'Diminished', semis: [0, 3, 6], sheet: '°' },
  { id: 'A', label: 'Augmented', semis: [0, 4, 8], sheet: '+' },
  { id: 'MM', label: 'Major 7th', semis: [0, 4, 7, 11], sheet: 'M7' },
  { id: 'Mm', label: 'Dominant 7th', semis: [0, 4, 7, 10], sheet: '7' },
  { id: 'mm', label: 'Minor 7th', semis: [0, 3, 7, 10], sheet: 'm7' },
  { id: 'dm', label: 'Half-diminished 7th', semis: [0, 3, 6, 10], sheet: 'ø7' },
  { id: 'dd', label: 'Fully diminished 7th', semis: [0, 3, 6, 9], sheet: '°7' },
];
// Two more that raising the leading tone can make. The course doesn't list them.
const RARE = [
  { id: 'mM', label: 'Minor-major 7th (rare)', semis: [0, 3, 7, 11] },
  { id: 'AM', label: 'Augmented-major 7th (rare)', semis: [0, 4, 8, 11] },
];
export const ROOTS = ['C', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A', 'B♭', 'B'];
const KEYS = { major: ['C', 'G', 'D', 'A', 'F', 'B♭', 'E♭'], minor: ['A', 'E', 'B', 'D', 'G', 'C', 'F'] };
const DEGREES = ['tonic', 'supertonic', 'mediant', 'subdominant', 'dominant', 'submediant', 'leading tone'];
const FIGURES = { 3: [[], ['6'], ['6', '4']], 4: [['7'], ['6', '5'], ['4', '3'], ['4', '2']] };
const INVERSIONS = ['Root position', '1st inversion', '2nd inversion', '3rd inversion'];
const letter = (name) => LETTERS.indexOf(name[0]);
const accOf = (name) => Number(Object.keys(SIGN).find((k) => SIGN[k] === name.slice(1)));
const pitch = (name) => pcOf(name[0]) + accOf(name);

/** Chord notes from the root up, spelled in thirds. */
export const chord = (root, semis) => semis.map((s, i) => {
  const l = (letter(root) + 2 * i) % 7;
  return LETTERS[l] + SIGN[((pitch(root) + s - SEMI[l] + 30) % 12) - 6];
});

/** The quality of a chord spelled in thirds from its root. */
export function qualityOf(notes) {
  const semis = notes.map((n) => (pitch(n) - pitch(notes[0]) + 24) % 12).join();
  return [...QUALITIES, ...RARE].find((q) => q.semis.join() === semis);
}

/** The seven notes of a key, with the 7th raised in minor when asked. */
export const keyNotes = (tonic, mode, raise) => spell(tonic, (mode === 'major' ? SEMI : [0, 2, 3, 5, 7, 8, raise ? 11 : 10]).map((s, i) => [i, s]));

/** The diatonic chord on a scale degree (0 to 6). In minor, chords on 5 and 7 use the leading tone. */
export function diatonic(tonic, mode, degree, size) {
  const key = keyNotes(tonic, mode, degree === 4 || degree === 6);
  return Array.from({ length: size }, (_, i) => key[(degree + 2 * i) % 7]);
}

/** Roman numeral without its figures. */
export function roman(notes, degree) {
  const { id } = qualityOf(notes);
  const n = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][degree];
  return (/^[md]/.test(id) ? n.toLowerCase() : n) + (id === 'dm' ? 'ø' : id[0] === 'd' ? '°' : id[0] === 'A' ? '+' : '');
}

/** Figured bass read the other way: the root's scale degree and the chord, from a bass degree and a figure. */
export function realize(tonic, mode, bass, size, inv, raise) {
  const degree = (bass + 7 - 2 * inv + 7) % 7;
  const key = keyNotes(tonic, mode, raise);
  const notes = Array.from({ length: size }, (_, i) => key[(degree + 2 * i) % 7]);
  let figures = FIGURES[size][inv];
  const up = (6 - bass + 7) % 7; // letter names from the bass up to scale degree 7
  const at = notes.indexOf(key[6]);
  if (mode === 'minor' && raise && at >= 0 && up > 0) {
    const n = String(up + 1);
    if (figures.includes(n)) figures = figures.map((f) => (f === n ? `${n}+` : f));
    else if (n === '3') figures = [...figures, accOf(key[6]) ? '♯' : key[6].length === 1 && accOf(keyNotes(tonic, mode, false)[6]) ? '♮' : '♯'];
    else figures = [`${n}+`, ...figures];
  }
  return { degree, notes, figures };
}

/** Staff places for a chord in close position above its bass note. */
const place = (notes, inv) => {
  const base = letter(notes[inv]);
  return notes.map((n, member) => ({ n, member, p: base + ((letter(n) - base + 7) % 7), acc: accOf(n) })).sort((a, b) => a.p - b.p);
};
export const sound = (notes, inv) => place(notes, inv).map(midi);

const FILL = ['fill-primary-400', 'fill-warning-400', 'fill-info-400', 'fill-error-400'];
const DOT = [['bg-primary-400', 'root'], ['bg-warning-400', 'third'], ['bg-info-400', 'fifth'], ['bg-error-400', 'seventh']];
const y = (p) => 118 - p * 6;

function Stack({ x, notes, inv, title }) {
  const placed = place(notes, inv);
  let shifted = false;
  return (
    <g>
      <text x={x} y="36" textAnchor="middle" className="fill-content-secondary text-[12px]">{title}</text>
      {placed.map(({ n, member, p, acc }, i) => {
        shifted = i > 0 && p - placed[i - 1].p === 1 && !shifted; // a second: put the upper note on the other side
        const cx = x + (shifted ? 17 : 0);
        return (
          <g key={member} className={FILL[member]}>
            {[0, 12].filter((l) => (l === 0 ? p === 0 : p >= l)).map((l) => <line key={l} x1={cx - 14} x2={cx + 14} y1={y(l)} y2={y(l)} strokeWidth="1.5" className="stroke-content-muted" />)}
            <ellipse cx={cx} cy={y(p)} rx="8.5" ry="6" transform={`rotate(-18 ${cx} ${y(p)})`} />
            <text x={x - (i % 2 ? 31 : 13)} y={y(p) + 6} textAnchor="end" fontSize="18">{SIGN[acc]}</text>
            <text x={x + (i - (placed.length - 1) / 2) * 30} y="148" textAnchor="middle" fontSize="14" fontWeight="600">{n}</text>
          </g>
        );
      })}
    </g>
  );
}

const show = (figures) => (figures.length ? figures.join(' over ') : 'none (5 over 3)');

export default function ChordLab({ preset = 'quality' }) {
  const build = preset === 'quality' || preset === 'sevenths';
  const [root, setRoot] = useState(0);
  const [q, setQ] = useState(preset === 'sevenths' ? 'Mm' : 'M');
  const [mode, setMode] = useState('major');
  const [key, setKey] = useState(0);
  const [degree, setDegree] = useState(preset === 'bass' ? 0 : 4);
  const [size, setSize] = useState(3);
  const [inv, setInv] = useState(0);
  const [raise, setRaise] = useState(false);
  const { play, stop } = useTones();
  const set = (fn) => (v) => { stop(); fn(v); };

  const tonic = KEYS[mode][key];
  let notes; let deg = degree; let figures;
  if (build) {
    notes = chord(ROOTS[root], QUALITIES.find((x) => x.id === q).semis);
    figures = FIGURES[notes.length][inv];
  } else if (preset === 'key') {
    notes = diatonic(tonic, mode, degree, size);
    figures = FIGURES[size][inv];
  } else {
    ({ notes, degree: deg, figures } = realize(tonic, mode, degree, size, inv, raise));
  }
  const quality = qualityOf(notes);
  const numeral = build ? '' : roman(notes, deg);
  const raised = !build && mode === 'minor' && notes.includes(keyNotes(tonic, mode, true)[6]);
  const degName = deg === 6 && mode === 'minor' && !raised ? 'subtonic' : DEGREES[deg];
  const bassName = keyNotes(tonic, mode, raise)[degree];
  const tones = sound(notes, inv);
  const pickQuality = (id) => { stop(); setQ(id); if (id.length === 1 && inv === 3) setInv(0); };
  const pickSize = (n) => { stop(); setSize(n); if (n === 3 && inv === 3) setInv(0); };
  const list = INVERSIONS.slice(0, notes.length).map((label, i) => ({ id: i, label }));

  return (
    <SimCard title={build ? 'Build a chord and hear it' : preset === 'key' ? 'Name the chords in a key' : 'Read a figured bass'}>
      <svg viewBox={`0 24 320 ${build ? 130 : 164}`} className="mx-auto block w-full max-w-md" role="img" aria-label={`${quality.label} chord: ${notes.join(', ')}. Bass note ${notes[inv]}.`}>
        {[2, 4, 6, 8, 10].map((l) => <line key={l} x1="14" x2="306" y1={y(l)} y2={y(l)} strokeWidth="1.5" className="stroke-content-muted" />)}
        <Stack x={92} notes={notes} inv={0} title="Stacked in thirds" />
        <Stack x={232} notes={notes} inv={inv} title={`${notes[inv]} in the bass`} />
        {!build && (
          <g className="fill-content-primary">
            {preset === 'bass' && <text x="92" y="173" textAnchor="middle" className="text-[12px]" style={{ fill: 'currentColor' }}>{`Bass ${notes[inv]}${figures.length ? ', figures:' : ', no figures'}`}</text>}
            {preset === 'bass' && figures.map((f, i) => <text key={f} x="150" y={164 + i * 12} fontSize="13" fontWeight="600">{f}</text>)}
            <text x="232" y="176" textAnchor="end" fontSize="20" fontWeight="600">{numeral}</text>
            {FIGURES[notes.length][inv].map((f, i) => <text key={f} x="235" y={168 + i * 12} fontSize="13" fontWeight="600">{f}</text>)}
          </g>
        )}
      </svg>
      <Legend items={DOT.slice(0, notes.length)} />
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={() => play(tones.map((m, i) => ({ m, t: i * 0.4, d: 0.6, id: i })))}>▶ One by one</button>
        <button type="button" className={PLAY} onClick={() => play(tones.map((m) => ({ m, t: 0, d: 1.8, g: 0.14, id: 'all' })))}>▶ Together</button>
      </div>
      {build ? (
        <>
          <Slider label="Root" value={root} text={ROOTS[root]} min={0} max={ROOTS.length - 1} step={1} onChange={set(setRoot)} />
          <Picker label="Quality" list={QUALITIES} id={q} onPick={pickQuality} />
        </>
      ) : (
        <>
          <Picker label="Mode" list={[{ id: 'major', label: 'Major key' }, { id: 'minor', label: 'Minor key' }]} id={mode} onPick={set(setMode)} />
          <Slider label="Key" value={key} text={`${tonic} ${mode}`} min={0} max={6} step={1} onChange={set(setKey)} />
          <Slider label={preset === 'key' ? 'Scale degree of the root' : 'Bass note'} value={degree} text={preset === 'key' ? String(degree + 1) : bassName} min={0} max={6} step={1} onChange={set(setDegree)} />
        </>
      )}
      {preset === 'key' && <Picker label="Chord size" list={[{ id: 3, label: 'Triad' }, { id: 4, label: 'Seventh chord' }]} id={size} onPick={pickSize} />}
      {preset === 'bass'
        ? <Picker label="Figures" list={[3, 4].flatMap((n) => FIGURES[n].map((f, i) => ({ id: `${n}${i}`, label: f.join('/') || 'No figures' })))} id={`${size}${inv}`} onPick={(id) => { stop(); setSize(Number(id[0])); setInv(Number(id[1])); }} />
        : <Picker label="Inversion" list={list} id={inv} onPick={set(setInv)} />}
      {preset === 'bass' && mode === 'minor' && <button type="button" aria-pressed={raise} onClick={() => { stop(); setRaise((v) => !v); }} className={`${btn(raise)} mb-3`}>Raise the leading tone</button>}
      <Readout rows={build ? [
        ['Quality', quality.label],
        ['Half steps above the root', quality.semis.slice(1).join(', ')],
        ['Letter label', ROOTS[root] + quality.sheet + (inv ? `/${notes[inv]}` : '')],
        ['Figures', show(figures)],
      ] : [
        ['Root', `${notes[0]} (${degName})`],
        ['Quality', quality.label],
        ['Figures', show(figures)],
        ['Position', INVERSIONS[inv]],
      ]}>
        <p>{build
          ? {
            M: 'Major third on the bottom, minor third on top.', m: 'Minor third on the bottom, major third on top.', d: 'Two minor thirds. The outer notes make a tritone.', A: 'Two major thirds. It is rare, and it sounds unsettled.',
            MM: 'A major triad with a major 7th. The root and 7th clash gently.', Mm: 'A major triad with a minor 7th. This is the one that pulls toward the tonic.', mm: 'A minor triad with a minor 7th.', dm: 'A diminished triad with a minor 7th.', dd: 'Minor thirds all the way up, 3 half steps each.',
          }[q]
          : preset === 'key'
            ? raised && deg !== 2 ? `In a minor key, this chord uses the raised 7th scale degree, ${keyNotes(tonic, mode, true)[6]}.` : `Uppercase means a major third above the root, and lowercase means a minor third.`
            : `${inv === 0 ? 'The bass note is the root.' : `The bass note is the ${['', 'third', 'fifth', 'seventh'][inv]}, so the root is ${notes[0]}.`}${raise && raised && mode === 'minor' ? (figures.some((f) => /[♯♮]/.test(f)) ? ' The accidental alone changes the third above the bass.' : figures.some((f) => f.includes('+')) ? ' The plus sign raises that note a half step. A slash through the number means the same.' : ' The raised note is already in the bass, so no figure changes.') : ''}`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Treble clef.{build ? ' × is a double sharp and ♭♭ is a double flat.' : ' Accidentals are next to the notes here, not in a key signature.'}</p>
    </SimCard>
  );
}
