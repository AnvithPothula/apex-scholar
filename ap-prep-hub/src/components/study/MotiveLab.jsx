import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num } from './plot';
import { half } from './PartWritingLab';
import { PLAY, useTones } from './tones';

// Transform a motive and hear it, AP Music Theory 6.5 and 6.6 (FOR-1.B, PIT-3.E, RHY-3.B). Original to Apex; the first
// motive is the public-domain subject of Bach's Invention No. 1. A note is [letter names above middle C, beats].
export const MOTIVES = {
  bach: { label: 'Bach, Invention No. 1', notes: [[0, 0.5], [1, 0.5], [2, 0.5], [3, 0.5], [1, 0.5], [2, 0.5], [0, 1]] },
  own: { label: 'A made-up motive', notes: [[4, 1.5], [5, 0.5], [2, 1], [0, 1]] },
};
export const WAYS = [
  { id: 'repeat', label: 'Literal repetition', say: 'The same notes in the same rhythm, right away.', keeps: 'pitch and rhythm' },
  { id: 'sequence', label: 'Sequence', say: 'The motive is repeated right away, starting on another note.', keeps: 'shape and rhythm' },
  { id: 'inversion', label: 'Inversion', say: 'Upside down: every step up becomes a step down, and the other way round.', keeps: 'rhythm' },
  { id: 'retrograde', label: 'Retrograde', say: 'Backward: the last note comes first.', keeps: 'the set of notes' },
  { id: 'augmentation', label: 'Augmentation', say: 'Every note is twice as long.', keeps: 'pitch' },
  { id: 'diminution', label: 'Diminution', say: 'Every note is half as long.', keeps: 'pitch' },
  { id: 'fragment', label: 'Fragmentation', say: 'Only a piece of the motive is used. Here the first three notes come twice.', keeps: 'one piece' },
];

/** The new version of a motive. `by` is the size of a sequence's shift in letter names. Exported for tests. */
export function transform(notes, way, by = -1) {
  const up = (list, d) => list.map(([p, b]) => [p + d, b]);
  return {
    repeat: () => [...notes, ...notes],
    sequence: () => [...notes, ...up(notes, by), ...up(notes, 2 * by)],
    inversion: () => notes.map(([p, b]) => [2 * notes[0][0] - p, b]),
    retrograde: () => [...notes].reverse(),
    augmentation: () => notes.map(([p, b]) => [p, b * 2]),
    diminution: () => notes.map(([p, b]) => [p, b / 2]),
    fragment: () => [...notes.slice(0, 3), ...notes.slice(0, 3)],
  }[way]();
}
export const beats = (notes) => notes.reduce((sum, [, b]) => sum + b, 0);

const BEATS = 12; // the longest version is three copies of four beats
/** Notes as bars on a pitch ladder: length is duration. */
function Roll({ notes, label, now, tone, cut }) {
  let t = 0;
  const y = (p) => 62 - p * 5;
  return (
    <svg viewBox="0 0 320 112" className="mx-auto block w-full max-w-md" role="img" aria-label={`${label}: ${notes.map(([p, b]) => `${'CDEFGAB'[((p % 7) + 7) % 7]} for ${num(b, 2)} ${b === 1 ? 'beat' : 'beats'}`).join(', ')}.`}>
      {Array.from({ length: BEATS + 1 }, (_, i) => <line key={i} x1={16 + i * 24} x2={16 + i * 24} y1="18" y2="106" className={i % 4 ? 'stroke-border' : 'stroke-border-strong'} />)}
      <text x="16" y="12" className="fill-content-muted text-[11px]">{label}</text>
      {notes.map(([p, b], i) => {
        const x = 16 + t * 24;
        t += b;
        return <rect key={i} x={x + 1} y={y(p) - 4} width={b * 24 - 2} height="8" rx="2.5" className={now === `${tone}${i}` ? 'fill-warning-400' : tone === 'a' || (cut && Math.floor(i / cut) % 2) ? 'fill-content-muted' : 'fill-primary-400'} />;
      })}
    </svg>
  );
}

export default function MotiveLab({ preset = 'sequence' }) {
  const [id, setId] = useState('bach');
  const [way, setWay] = useState(preset);
  const [by, setBy] = useState(-1);
  const [quiz, setQuiz] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const { now, play, stop } = useTones();
  const { notes } = MOTIVES[id];
  const made = transform(notes, way, by);
  const kind = WAYS.find((w) => w.id === way);
  const open = !quiz || answer;
  const hear = (list, tone) => {
    let t = 0;
    play(list.map(([p, b], i) => { const at = t; t += b * 0.42; return { m: half(p, {}) + 12 * (id === 'bach'), t: at, d: b * 0.42 + 0.05, id: `${tone}${i}` }; }));
  };
  const next = () => {
    stop();
    setAnswer(null);
    setBy([-2, -1, 1, 2][Math.floor(Math.random() * 4)]);
    setWay((old) => { const rest = WAYS.filter((w) => w.id !== old); return rest[Math.floor(Math.random() * rest.length)].id; });
  };
  const choose = (w) => {
    stop();
    if (!quiz) { setWay(w); return; }
    setAnswer(w);
    setScore(([r, n]) => [r + (w === way ? 1 : 0), n + 1]);
  };
  return (
    <SimCard title="Transform a motive">
      <Picker label="Mode" list={[{ id: 'look', label: 'Explore' }, { id: 'quiz', label: 'Quiz' }]} id={quiz ? 'quiz' : 'look'} onPick={(m) => { stop(); setQuiz(m === 'quiz'); setAnswer(null); if (m === 'quiz') next(); else { setWay(preset); setBy(-1); } }} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Motive</p>
      <Picker label="Motive" list={Object.entries(MOTIVES).map(([k, m]) => ({ id: k, label: m.label }))} id={id} onPick={(k) => { stop(); setId(k); }} />
      <div className="mt-3"><Roll notes={notes} label="The motive" now={now} tone="a" /></div>
      <Roll notes={made} label="The new version" now={now} tone="b" cut={{ repeat: notes.length, sequence: notes.length, fragment: 3 }[way]} />
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={() => hear(notes, 'a')}>▶ The motive</button>
        <button type="button" className={PLAY} onClick={() => hear(made, 'b')}>▶ The new version</button>
        {quiz && answer && <button type="button" className={btn(false)} onClick={next}>Next example</button>}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">{quiz ? 'What happened to the motive?' : 'Change it. Longer bars are longer notes, and higher bars are higher notes.'}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {WAYS.map((w) => {
          const on = quiz ? answer === w.id : way === w.id;
          return (
            <button key={w.id} type="button" aria-pressed={on} disabled={quiz && Boolean(answer)} onClick={() => choose(w.id)}
              className={`${btn(on)} disabled:cursor-default ${quiz && answer && w.id === way ? '!border-success-500 !text-success-400' : quiz && answer === w.id ? '!border-error-500 !text-error-400' : ''}`}>{w.label}</button>
          );
        })}
      </div>
      {!quiz && way === 'sequence' && <Slider label="Each copy moves" value={by} text={by ? `${{ 1: 'a step', 2: 'a third', 3: 'a fourth' }[Math.abs(by)]} ${by > 0 ? 'up' : 'down'}` : 'nowhere'} min={-3} max={3} step={1} onChange={(v) => { stop(); setBy(v); }} />}
      <Readout rows={[...(quiz ? [['Score', `${score[0]} of ${score[1]}`]] : []), ['Length', `${num(beats(notes), 2)} beats → ${num(beats(made), 2)} beats`], ['What stays', open ? kind.keeps : 'you decide']]}>
        <p>{!open ? 'Look at the pitches first, then at the rhythm.'
          : `${quiz ? (answer === way ? 'Yes. ' : `Not this time. It is ${kind.label.toLowerCase()}. `) : ''}${way === 'sequence' && !by ? 'With no shift, this is literal repetition and not a sequence.' : kind.say}`}</p>
      </Readout>
    </SimCard>
  );
}
