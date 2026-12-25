import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';
import { QUALITIES, ROOTS, chord, sound } from './ChordLab';
import { PLAY, useTones } from './tones';

// Name a chord's quality by ear, AP Music Theory 3.1 and 3.4 (skill 1.A). Original to Apex.
const SETS = { triads: QUALITIES.slice(0, 4), sevenths: QUALITIES.slice(4) };
const LISTEN = {
  M: 'bright and stable', m: 'darker, but still stable', d: 'tight and tense, with a tritone', A: 'stretched and unsettled',
  MM: 'a major triad with a soft clash at the top', Mm: 'a major triad that wants to move on', mm: 'a minor triad that sounds mellow', dm: 'tense, with a wider gap at the top', dd: 'the most tense, with every gap the same',
};
/** A random chord, never the same quality twice in a row. `rand` is for tests. */
export function pick(set, last, rand = Math.random) {
  const list = SETS[set].filter((q) => q.id !== last);
  return { q: list[Math.floor(rand() * list.length)].id, root: ROOTS[Math.floor(rand() * 7)] };
}

export default function ChordEarLab({ preset = 'triads' }) {
  const [set, setSet] = useState(preset);
  const [now, setNow] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const { play } = useTones();
  const tonesOf = (c) => sound(chord(c.root, QUALITIES.find((q) => q.id === c.q).semis), 0);
  const hear = (c) => {
    const t = tonesOf(c);
    play([...t.map((m) => ({ m, t: 0, d: 1.5, g: 0.14, id: 'all' })), ...t.map((m, i) => ({ m, t: 1.6 + i * 0.4, d: 0.6, id: i }))]);
  };
  const next = () => { const c = pick(set, now?.q); setNow(c); setAnswer(null); hear(c); };
  const choose = (id) => { if (answer) return; setAnswer(id); setScore(([a, b]) => [a + (id === now.q ? 1 : 0), b + 1]); };
  const right = now && QUALITIES.find((q) => q.id === now.q);
  return (
    <SimCard title="Name the chord by ear">
      <Picker label="Practice" list={[{ id: 'triads', label: 'Triads' }, { id: 'sevenths', label: 'Seventh chords' }]} id={set} onPick={(id) => { setSet(id); setNow(null); setAnswer(null); setScore([0, 0]); }} />
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={next}>▶ {now ? 'Next chord' : 'Play a chord'}</button>
        {now && <button type="button" className={btn(false)} onClick={() => hear(now)}>Hear it again</button>}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">{now ? 'You hear it together, then one note at a time from the root. What is it?' : 'Play a chord, then choose its quality.'}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {SETS[set].map((q) => (
          <button key={q.id} type="button" disabled={!now || Boolean(answer)} onClick={() => choose(q.id)} className={`${btn(answer === q.id)} disabled:cursor-default ${answer && q.id === now.q ? '!border-success-500 !text-success-400' : answer === q.id ? '!border-error-500 !text-error-400' : !now ? 'opacity-60' : ''}`}>{q.label}</button>
        ))}
      </div>
      <Readout rows={[['Score', `${score[0]} of ${score[1]}`], ['Last chord', answer ? chord(now.root, right.semis).join(' ') : 'hidden']]}>
        <p aria-live="polite">{!answer ? 'Compare the first two notes, then the top one.' : `${answer === now.q ? 'Yes.' : 'Not this time.'} It was ${right.label.toLowerCase()}: ${LISTEN[now.q]}.`}</p>
      </Readout>
    </SimCard>
  );
}
