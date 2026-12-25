import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn } from './plot';

// Guess, then see, the results of three classic studies, AP Psychology 4.3.
// Percentages are the published ones (Asch 1951–56; Milgram 1974, as reported by
// Simply Psychology; Darley and Latané 1968), rounded to whole numbers.
export const STUDIES = [
  {
    id: 'conformity',
    label: 'Conformity',
    setup: 'Asch: people say out loud which line matches. Everyone else in the room is an actor who gives the same wrong answer.',
    measure: 'How many of the answers follow the wrong group?',
    conditions: [
      { id: '1', label: '1 actor', actual: 3 },
      { id: '2', label: '2 actors', actual: 13 },
      { id: '3', label: '3 actors', actual: 32 },
      { id: 'ally', label: 'One actor answers correctly', actual: 5 },
    ],
    pattern: 'A group of three has most of the effect. One ally who breaks the agreement removes most of it.',
  },
  {
    id: 'obedience',
    label: 'Obedience',
    setup: 'Milgram: an experimenter tells people to give stronger and stronger electric shocks to a “learner”. The shocks are fake, but people don’t know that.',
    measure: 'How many people go all the way to 450 volts?',
    conditions: [
      { id: 'base', label: 'Learner in the next room', actual: 65 },
      { id: 'touch', label: 'They must hold the learner’s hand down', actual: 30 },
      { id: 'phone', label: 'Orders come by phone', actual: 21 },
      { id: 'peers', label: 'Two other teachers refuse', actual: 10 },
      { id: 'office', label: 'Run-down office, not Yale', actual: 48 },
    ],
    pattern: 'Obedience is highest when the authority is close and respected, the victim is far away and nobody else refuses.',
  },
  {
    id: 'helping',
    label: 'Helping',
    setup: 'Darley and Latané: over an intercom, people hear another student have a seizure. It’s really a recording.',
    measure: 'How many people get help before the seizure ends?',
    conditions: [
      { id: '0', label: 'They think only they can hear', actual: 85 },
      { id: '1', label: 'They think 1 other person hears', actual: 62 },
      { id: '4', label: 'They think 4 other people hear', actual: 31 },
    ],
    pattern: 'The more bystanders there are, the less responsible each person feels. This is diffusion of responsibility.',
  },
];

/** What to say about a guess. Exported for tests. */
export function feedback(guess, actual) {
  const off = guess - actual;
  if (Math.abs(off) <= 5) return 'Very close.';
  return `Your guess was ${Math.abs(off)} points too ${off > 0 ? 'high' : 'low'}.`;
}

export default function ClassicStudiesLab() {
  const [study, setStudy] = useState('conformity');
  const [cond, setCond] = useState('1');
  const [guess, setGuess] = useState(50);
  const [seen, setSeen] = useState({}); // 'study:condition' -> the guess
  const s = STUDIES.find((x) => x.id === study);
  const c = s.conditions.find((x) => x.id === cond);
  const key = (x) => `${study}:${x.id}`;
  const done = seen[key(c)];
  const all = s.conditions.every((x) => seen[key(x)] !== undefined);
  return (
    <SimCard title="guess the result">
      <Picker label="Study" list={STUDIES} id={study} onPick={(id) => { setStudy(id); setCond(STUDIES.find((x) => x.id === id).conditions[0].id); setGuess(50); }} />
      <p className="mb-2 text-sm text-content-secondary">{s.setup}</p>
      <p className="mb-3 text-sm font-semibold text-content-primary">{s.measure}</p>
      <ul className="mb-3 space-y-1.5">
        {s.conditions.map((x) => {
          const g = seen[key(x)];
          return (
            <li key={x.id}>
              <button type="button" aria-pressed={x.id === cond} onClick={() => { setCond(x.id); setGuess(seen[key(x)] ?? 50); }}
                className={`w-full rounded-lg border px-3 py-2 text-left ${x.id === cond ? 'border-primary-400 bg-base-800' : 'border-border hover:bg-base-800'}`}>
                <span className="flex justify-between gap-3 text-sm">
                  <span className="text-content-primary">{x.label}</span>
                  <span className="shrink-0 font-semibold tabular-nums text-content-primary">{g === undefined ? '?' : `${x.actual}%`}</span>
                </span>
                <span className="relative mt-1.5 block h-2 rounded-full bg-base-750" aria-hidden="true">
                  {g !== undefined && <span className="absolute inset-y-0 left-0 rounded-full bg-primary-400" style={{ width: `${x.actual}%` }} />}
                  {g !== undefined && <span className="absolute -inset-y-1 w-0.5 bg-warning-400" style={{ left: `${g}%` }} />}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {done === undefined && (
        <>
          <Slider label="Your guess" value={guess} text={`${guess}%`} min={0} max={100} step={1} onChange={setGuess} />
          <button type="button" className={btn(true)} onClick={() => setSeen({ ...seen, [key(c)]: guess })}>Show the result</button>
        </>
      )}
      {done !== undefined && (
        <Readout rows={[['Your guess (the line)', `${done}%`], ['Real result', `${c.actual}%`]]}>
          <p>{feedback(done, c.actual)} {all ? s.pattern : 'Pick the next condition. Will the number go up or down?'}</p>
        </Readout>
      )}
    </SimCard>
  );
}
