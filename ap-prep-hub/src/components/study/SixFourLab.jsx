import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';
import { phrase } from './CadenceLab';
import { Staff, half } from './PartWritingLab';
import { PLAY, useTones } from './tones';

// The four uses of a 6/4 chord, AP Music Theory 5.6 and 5.7 (PIT-2.K and L). Original to Apex. The first four examples
// all use C E G over G, so only the bass line and the beat tell them apart. Voices are found by the part-writing rules.
const ch = (label, root, bass, from) => ({ label, root, bass, size: 3, pulls: root === 4, from });
const WEAK = ['strong', 'weak', 'strong'];
export const KINDS = [
  { id: 'cadential', label: 'Cadential', bass: 'stays on 5 and becomes the root of V', beat: 'stronger than the V after it', job: 'It decorates V. Its 6th and 4th fall by step.' },
  { id: 'pedal', label: 'Neighboring (pedal)', bass: 'stays on the root of the chord around it', beat: 'usually weak', job: 'Two upper voices step up and come back.' },
  { id: 'passing', label: 'Passing', bass: 'walks by step in one direction', beat: 'usually weak', job: 'It harmonizes the middle note of three steps in the bass.' },
  { id: 'arpeggiated', label: 'Arpeggiated', bass: 'leaps between notes of one chord', beat: 'usually weak', job: 'The upper voices keep the same chord, as in a waltz or a march.' },
];
export const EXAMPLES = [
  { kind: 'cadential', at: 1, beats: ['weak', 'strong', 'weak', 'strong'], chords: [ch('ii6', 1, -11, [8, 5, 1, -11]), ch('I6/4', 0, -10), ch('V', 4, -10), ch('I', 0, -7)] },
  { kind: 'pedal', at: 1, beats: WEAK, chords: [ch('V', 4, -10, [8, 6, 4, -10]), ch('I6/4', 0, -10), ch('V', 4, -10)] },
  { kind: 'passing', at: 1, beats: WEAK, chords: [ch('IV', 3, -11, [7, 3, -2, -11]), ch('I6/4', 0, -10), ch('IV6', 3, -9)] },
  { kind: 'arpeggiated', at: 1, beats: WEAK, chords: [ch('I', 0, -7, [7, 4, 2, -7]), ch('I6/4', 0, -10), ch('I', 0, -7)] },
  { kind: 'cadential', at: 1, beats: ['weak', 'strong', 'weak', 'strong'], chords: [ch('IV', 3, -11, [7, 5, 0, -11]), ch('I6/4', 0, -10), ch('V', 4, -10), ch('I', 0, -7)] },
  { kind: 'pedal', at: 1, beats: WEAK, chords: [ch('I', 0, -7, [7, 4, 2, -7]), ch('IV6/4', 3, -7), ch('I', 0, -7)] },
  { kind: 'passing', at: 1, beats: WEAK, chords: [ch('I', 0, -7, [9, 7, 4, -7]), ch('V6/4', 4, -6), ch('I6', 0, -5)] },
  { kind: 'arpeggiated', at: 1, beats: WEAK, chords: [ch('V', 4, -10, [8, 6, 4, -10]), ch('V6/4', 4, -6), ch('V', 4, -10)] },
].map((e) => ({ ...e, voices: phrase(e) }));

/** What the bass does around the 6/4 chord decides its kind, together with where the bass note goes next. Exported for tests. */
export function classify({ chords, at }) {
  const [before, here, after] = [chords[at - 1], chords[at], chords[at + 1]];
  if (before.bass === here.bass && here.bass === after.bass) return 'pedal';
  if (before.root === here.root && here.root === after.root) return 'arpeggiated';
  if (here.bass - before.bass === after.bass - here.bass && Math.abs(here.bass - before.bass) === 1) return 'passing';
  return here.bass === after.bass && after.root === 4 ? 'cadential' : null;
}

export default function SixFourLab() {
  const [n, setN] = useState(0);
  const [quiz, setQuiz] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const { play, stop } = useTones();
  const e = EXAMPLES[n];
  const kind = KINDS.find((k) => k.id === e.kind);
  const open = !quiz || answer;
  const next = () => { stop(); setAnswer(null); setN((old) => (old + 1 + Math.floor(Math.random() * (EXAMPLES.length - 1))) % EXAMPLES.length); };
  const choose = (id) => { if (answer) return; setAnswer(id); setScore(([a, b]) => [a + (id === e.kind ? 1 : 0), b + 1]); };
  const hear = () => play(e.voices.flatMap((v, k) => v.map((p, i) => ({ m: half(p, e.chords[k]), t: k * 0.9, d: k === e.voices.length - 1 ? 1.8 : 1, g: (i === 3 ? 0.2 : 0.1) * (e.beats[k] === 'strong' ? 1.2 : 0.8), id: k }))));
  return (
    <SimCard title="Four jobs for a 6/4 chord">
      <Picker label="Mode" list={[{ id: 'look', label: 'Explore' }, { id: 'quiz', label: 'Quiz' }]} id={quiz ? 'quiz' : 'look'} onPick={(id) => { stop(); setQuiz(id === 'quiz'); if (id === 'quiz') next(); else setN(0); }} />
      <Staff list={e.voices.map((v, k) => [v, e.chords[k]])} sub={e.beats} />
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={hear}>▶ Hear it</button>
        {quiz && answer && <button type="button" className={btn(false)} onClick={next}>Next example</button>}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">{quiz ? `What kind of 6/4 chord is the ${e.chords[e.at].label}? Follow the bass, the lowest line.` : 'The same three notes, C E G over G, can do four jobs.'}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {KINDS.map((k, i) => (
          <button key={k.id} type="button" aria-pressed={quiz ? answer === k.id : e.kind === k.id} disabled={quiz && Boolean(answer)} onClick={() => { if (quiz) choose(k.id); else { stop(); setN(i); } }}
            className={`${btn(quiz ? answer === k.id : e.kind === k.id)} disabled:cursor-default ${quiz && answer && k.id === e.kind ? '!border-success-500 !text-success-400' : quiz && answer === k.id ? '!border-error-500 !text-error-400' : ''}`}>{k.label}</button>
        ))}
      </div>
      <Readout rows={[...(quiz ? [['Score', `${score[0]} of ${score[1]}`]] : []), ['Bass', open ? kind.bass : 'you decide'], ['Beat', open ? kind.beat : 'see under the chords']]}>
        <p aria-live="polite">{open ? `${quiz ? (answer === e.kind ? 'Yes. ' : `Not this time. It is ${kind.label.toLowerCase()}. `) : ''}${kind.job}` : 'Does the bass stay, step or leap? What chord comes next?'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">C major. The words under the chords show strong and weak beats.</p>
    </SimCard>
  );
}
