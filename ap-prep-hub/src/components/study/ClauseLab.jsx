import React, { useState } from 'react';
import { Picker, Readout, SimCard, useSmooth } from './plot';

// Join the same two facts in different ways and watch which one the sentence leans toward. AP English
// Language Unit 7 (STL-1.G–L, skill 7.B). Original to Apex.
// Each idea: [name on the balance, the clause with its noun, the clause with a pronoun].
export const TOPICS = [
  { id: 'factory', label: 'A factory', a: ['jobs', 'the factory brought 300 jobs', 'it brought 300 jobs'], b: ['pollution', 'the factory polluted the river', 'it polluted the river'] },
  { id: 'ban', label: 'A phone ban', a: ['scores', 'the ban raised test scores', 'it raised test scores'], b: ['anger', 'the ban angered many students', 'it angered many students'] },
];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

/** The sentence, and its lean: below 0 toward idea a, above 0 toward b. `join`: but, semicolon, subA or subB. */
export function build(topic, join, first) {
  const second = first === 'a' ? 'b' : 'a';
  const [one, two] = [topic[first][1], topic[second][2]];
  const sub = { subA: 'a', subB: 'b' }[join];
  let text = join === 'but' ? `${cap(one)}, but ${two}.` : `${cap(one)}; ${two}.`;
  if (sub) text = sub === first ? `Although ${one}, ${two}.` : `${cap(one)}, although ${two}.`;
  // ponytail: a rough guide. A main clause counts 2, a subordinate clause 1, and the last place adds half.
  const weight = (k) => (sub === k ? 1 : 2) + (k === second ? 0.5 : 0);
  return { text, lean: weight('b') - weight('a'), equal: !sub, main: sub ? (sub === 'a' ? 'b' : 'a') : null, last: second };
}

export default function ClauseLab() {
  const [id, setId] = useState('factory');
  const [join, setJoin] = useState('but');
  const [first, setFirst] = useState('a');
  const topic = TOPICS.find((t) => t.id === id);
  const s = build(topic, join, first);
  const name = (k) => topic[k][0];
  const tilt = (useSmooth(s.lean) * 9 * Math.PI) / 180;
  const end = (side) => [170 + side * 105 * Math.cos(tilt), 62 + side * 105 * Math.sin(tilt)];
  const joins = [{ id: 'but', label: 'but' }, { id: 'semicolon', label: 'semicolon' }, { id: 'subA', label: `although + ${name('a')}` }, { id: 'subB', label: `although + ${name('b')}` }];
  return (
    <SimCard title="Which idea carries more weight?">
      <Picker label="Topic" list={TOPICS} id={id} onPick={setId} />
      <Picker label="Join the ideas with" list={joins} id={join} onPick={setJoin} />
      <Picker label="Which idea comes first" list={['a', 'b'].map((k) => ({ id: k, label: `${name(k)} first` }))} id={first} onPick={setFirst} />
      <p className="rounded border border-border bg-base-900 px-3 py-4 text-center text-body text-content-primary" aria-live="polite">{s.text}</p>
      <svg viewBox="0 0 340 150" className="mx-auto mt-3 w-full max-w-md" role="img" aria-label={`A balance that tips toward ${name(s.lean < 0 ? 'a' : 'b')}, ${Math.abs(s.lean) > 1 ? 'strongly' : 'slightly'}.`}>
        <path d="M170 62 L158 138 H182 Z" className="fill-base-750 stroke-border-strong" />
        <line x1={end(-1)[0]} y1={end(-1)[1]} x2={end(1)[0]} y2={end(1)[1]} strokeWidth="4" strokeLinecap="round" className="stroke-content-muted" />
        <circle cx="170" cy="62" r="5" className="fill-content-muted" />
        {['a', 'b'].map((k, i) => {
          const [x, y] = end(i ? 1 : -1);
          const heavy = (s.lean > 0) === (k === 'b');
          return (
            <g key={k}>
              <rect x={x - 44} y={y + 6} width="88" height="32" rx="6" className={heavy ? 'fill-primary-500' : 'fill-base-750 stroke-border-strong'} />
              <text x={x} y={y + 27} textAnchor="middle" className={`text-[14px] font-semibold ${heavy ? 'fill-base-950' : 'fill-content-secondary'}`}>{name(k)}</text>
            </g>
          );
        })}
      </svg>
      <Readout rows={[['Grammar', s.equal ? 'two equal clauses' : `“${name(s.main)}” is the main clause`], ['In the last place', name(s.last)]]}>
        <p>{s.equal
          ? `The grammar treats the ideas as equals. “${cap(name(s.last))}” gets a little more attention because it comes last.`
          : s.main === s.last
            ? `“${cap(name(s.main))}” wins twice: it is the main clause, and it comes last. The other idea is admitted and then passed over.`
            : `“${cap(name(s.main))}” is still the main point. But the other idea has the last word, so the sentence sounds less settled.`}</p>
        <p className="mt-2 text-content-muted">The tilt is a rough guide. Context can change how a sentence sounds.</p>
      </Readout>
    </SimCard>
  );
}
