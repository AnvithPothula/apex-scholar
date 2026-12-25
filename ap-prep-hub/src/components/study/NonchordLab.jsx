import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';
import { half } from './PartWritingLab';
import { PLAY, useTones } from './tones';

// Name a nonchord tone by how it arrives, how it leaves and where the chord changes, AP Music Theory 6.1, 6.3 and 6.4
// (PIT-2.M). Original to Apex. C major; a pitch is the number of letter names above middle C, a chord is the root's.
const LETTERS = 'CDEFGAB';
const ROMAN = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
const pc = (p) => ((p % 7) + 7) % 7;
const inside = (p, root) => [0, 2, 4].includes(pc(p - root));
export const KINDS = [
  { id: 'passing', label: 'Passing tone', say: 'It fills the gap between two chord tones, moving one way.' },
  { id: 'neighbor', label: 'Neighbor tone', say: 'It steps away and comes straight back.' },
  { id: 'anticipation', label: 'Anticipation', say: 'It arrives early: the note belongs to the next chord.' },
  { id: 'escape', label: 'Escape tone', say: 'It steps one way, then leaps the other way.' },
  { id: 'appoggiatura', label: 'Appoggiatura', say: 'It leaps in and resolves by step. It is usually on the beat.' },
  { id: 'suspension', label: 'Suspension', say: 'The old note is held over the new chord, then steps down.' },
  { id: 'retardation', label: 'Retardation', say: 'It is held like a suspension, but it steps up.' },
  { id: 'pedal', label: 'Pedal point', say: 'One note stays while the chord changes and changes back. It is usually in the bass.' },
];
/** [the three notes, the chords under them, is the middle note on the beat?] */
export const EXAMPLES = {
  passing: [[2, 3, 4], [0, 0, 0], false],
  neighbor: [[4, 5, 4], [0, 0, 0], false],
  anticipation: [[6, 7, 7], [4, 4, 0], false],
  escape: [[9, 10, 8], [0, 0, 4], false],
  appoggiatura: [[4, 8, 7], [4, 0, 0], true],
  suspension: [[7, 7, 6], [0, 4, 4], true],
  retardation: [[6, 6, 7], [4, 0, 0], true],
  pedal: [[7, 7, 7], [0, 4, 0], true],
};

/** The kind of the middle note, 'chord' if it isn't a nonchord tone, or 'none' for a move with no standard name. Exported for tests. */
export function classify([a, x, b], [c1, c2, c3]) {
  if (inside(x, c2)) return 'chord';
  if (!inside(a, c1) || !inside(b, c3)) return 'none';
  const [into, out] = [x - a, b - x];
  if (!into) return { 0: 'pedal', '-1': 'suspension', 1: 'retardation' }[out] || 'none';
  if (!out) return 'anticipation';
  if (Math.abs(into) === 1 && Math.abs(out) === 1) return into === out ? 'passing' : 'neighbor';
  if (Math.abs(into) === 1) return into * out < 0 ? 'escape' : 'none';
  return Math.abs(out) === 1 ? 'appoggiatura' : 'none';
}

const LOW = 2;
const HIGH = 10;
const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
const CHORDS = [[0, 0, 0], [4, 4, 4], [3, 3, 3], [0, 0, 4], [4, 4, 0], [3, 3, 4], [0, 4, 4], [4, 0, 0], [3, 4, 4], [3, 0, 0], [0, 4, 0], [0, 3, 0]];
/** Every quiz example of each kind, with leaps no larger than a fifth. Exported for tests. */
export const POOL = Object.fromEntries(KINDS.map((k) => [k.id, []]));
CHORDS.forEach((chords) => range(LOW, HIGH).forEach((a) => range(-4, 4).forEach((i) => range(-3, 3).forEach((o) => {
  const notes = [a, a + i, a + i + o];
  const kind = classify(notes, chords);
  // the middle note is on the beat when a new chord comes with it, and an appoggiatura is always there
  const strong = kind === 'appoggiatura' || chords[0] !== chords[1];
  if (POOL[kind] && notes.every((p) => p >= LOW && p <= HIGH) && !(strong && ['anticipation', 'escape'].includes(kind))) POOL[kind].push([notes, chords, strong]);
}))));
const any = (list) => list[Math.floor(Math.random() * list.length)];

const move = (d) => (d === 0 ? 'same note' : `${Math.abs(d) === 1 ? 'step' : 'leap'} ${d > 0 ? 'up' : 'down'}`);
/** Size of the interval above the chord's root, as a suspension figure such as 4–3. */
const figure = (x, root) => { const n = pc(x - root) + 1; return n === 2 ? '9–8' : `${n}–${n - 1}`; };
const X = [86, 176, 266];
const y = (p) => 112 - p * 6;

export default function NonchordLab({ preset = 'all' }) {
  const kinds = preset === 'basic' ? KINDS.slice(0, 2) : KINDS;
  const [quiz, setQuiz] = useState(false);
  const [[notes, chords, strong], setEx] = useState(EXAMPLES.passing);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const { play, stop } = useTones();
  const kind = classify(notes, chords);
  const found = KINDS.find((k) => k.id === kind);
  const open = !quiz || answer;
  const next = () => { stop(); setAnswer(null); setEx(any(POOL[any(kinds).id])); };
  const choose = (id) => {
    if (!quiz) { stop(); setEx(EXAMPLES[id]); return; }
    setAnswer(id);
    setScore(([r, n]) => [r + (id === kind ? 1 : 0), n + 1]);
  };
  const shift = (d) => { stop(); setEx(([n, c, s]) => [n.map((p, k) => (k === 1 ? Math.min(HIGH + 1, Math.max(LOW - 1, p + d)) : p)), c, s]); };
  const hear = () => {
    const T = strong ? [0, 0.9, 1.8] : [0, 0.6, 1.2];
    const end = 3.2;
    const starts = [0, 1, 2].filter((k) => !k || chords[k] !== chords[k - 1]);
    const tied = notes[0] === notes[1]; // a held note sounds once
    const tune = tied ? [[0, notes[0], notes[1] === notes[2] ? end : T[2]], ...(notes[1] === notes[2] ? [] : [[T[2], notes[2], end - T[2]]])] : notes.map((p, k) => [T[k], p, (T[k + 1] || end) - T[k]]);
    play([
      ...starts.flatMap((k, i) => [0, 2, 4].map((m, j) => ({ m: half(pc(chords[k] + m) - 7, {}) - (j ? 0 : 12), t: T[k], d: (starts[i + 1] ? T[starts[i + 1]] : end) - T[k] + 0.1, g: 0.08, id: k }))),
      ...tune.map(([t, p, d]) => ({ m: half(p, {}), t, d: d + 0.05, g: 0.24, id: `n${t}` })),
    ]);
  };
  const beat = strong ? 'on the beat' : 'between beats';
  return (
    <SimCard title="Name the nonchord tone">
      <Picker label="Mode" list={[{ id: 'look', label: 'Explore' }, { id: 'quiz', label: 'Quiz' }]} id={quiz ? 'quiz' : 'look'} onPick={(id) => { setQuiz(id === 'quiz'); if (id === 'quiz') next(); else { stop(); setAnswer(null); setEx(EXAMPLES.passing); } }} />
      <svg viewBox="0 0 320 186" className="mx-auto mt-3 block w-full max-w-md" role="img" aria-label={`Treble staff: ${notes.map((p, k) => `${LETTERS[pc(p)]} over ${ROMAN[chords[k]]}`).join(', then ')}. The middle note is ${beat}.`}>
        {[2, 4, 6, 8, 10].map((l) => <line key={l} x1="30" x2="312" y1={y(l)} y2={y(l)} strokeWidth="1.3" className="stroke-content-muted" />)}
        <text x="30" y="24" className="fill-content-muted text-[11px]">treble clef</text>
        {notes.slice(1).map((p, k) => <line key={k} x1={X[k] + 13} x2={X[k + 1] - 13} y1={y(notes[k])} y2={y(p)} strokeWidth="1.5" strokeDasharray="3 3" className="stroke-content-muted" />)}
        {notes.map((p, k) => (
          <g key={k} className={k === 1 ? 'fill-warning-400' : 'fill-content-primary'}>
            {p <= 0 && <line x1={X[k] - 14} x2={X[k] + 14} y1={y(0)} y2={y(0)} strokeWidth="1.3" className="stroke-content-muted" />}
            <ellipse cx={X[k]} cy={y(p)} rx="8" ry="5.6" transform={`rotate(-18 ${X[k]} ${y(p)})`} />
            <text x={X[k]} y="134" textAnchor="middle" className="text-[15px] font-semibold">{LETTERS[pc(p)]}</text>
            <text x={X[k]} y="157" textAnchor="middle" className="fill-content-primary text-[15px] font-semibold">{ROMAN[chords[k]]}</text>
            <text x={X[k]} y="175" textAnchor="middle" className="fill-content-muted text-[12px]">{[0, 2, 4].map((m) => LETTERS[pc(chords[k] + m)]).join(' ')}</text>
          </g>
        ))}
      </svg>
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={hear}>▶ Hear it</button>
        {!quiz && <button type="button" className={btn(false)} onClick={() => shift(1)}>Move it up</button>}
        {!quiz && <button type="button" className={btn(false)} onClick={() => shift(-1)}>Move it down</button>}
        {quiz && answer && <button type="button" className={btn(false)} onClick={next}>Next example</button>}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">{quiz ? 'What is the highlighted note?' : 'Pick a type, then move the highlighted note and see what it becomes.'}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {kinds.map((k) => {
          const on = quiz ? answer === k.id : kind === k.id;
          return (
            <button key={k.id} type="button" aria-pressed={on} disabled={quiz && Boolean(answer)} onClick={() => choose(k.id)}
              className={`${btn(on)} disabled:cursor-default ${quiz && answer && k.id === kind ? '!border-success-500 !text-success-400' : quiz && answer === k.id ? '!border-error-500 !text-error-400' : ''}`}>{k.label}</button>
          );
        })}
      </div>
      <Readout rows={[
        ...(quiz ? [['Score', `${score[0]} of ${score[1]}`]] : []),
        ['Arrives by', open ? move(notes[1] - notes[0]) : 'you decide'],
        ['Leaves by', open ? move(notes[2] - notes[1]) : 'you decide'],
        ['Beat', beat],
        ...(open && kind === 'suspension' ? [['Figure', figure(notes[1], chords[1])]] : []),
      ]}>
        <p>{!open ? 'How does it arrive, and how does it leave?'
          : `${quiz ? (answer === kind ? 'Yes. ' : `Not this time. It is ${/^[aeiou]/i.test(found.label) ? 'an' : 'a'} ${found.label.toLowerCase()}. `) : ''}${kind === 'chord' ? `${LETTERS[pc(notes[1])]} belongs to ${ROMAN[chords[1]]}, so this is a chord tone.` : kind === 'none' ? 'This move has no standard name. Nonchord tones need a step or a held note on at least one side.' : `${quiz ? '' : `${found.label}. `}${found.say}`}`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">C major. The letters under each numeral are the notes of that chord.</p>
    </SimCard>
  );
}
