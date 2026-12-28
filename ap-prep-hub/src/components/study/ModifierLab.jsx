import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';

// Choose the modifiers in one claim and see whether twelve results can carry it. AP English Language
// Unit 7 (CLE-1.V–X, skill 4.C). Original to Apex; the county and its results are invented.
export const SCHOOLS = [
  ...[1, 1, 1, 0, 1, 1, 1, 1].map((g) => ({ ride: 'short', gained: !!g })),
  ...[0, 1, 0, 0].map((g) => ({ ride: 'long', gained: !!g })),
];
const HOW = [{ id: 'prove', label: 'prove' }, { id: 'suggest', label: 'suggest' }];
const MANY = [{ id: 'all', label: 'all' }, { id: 'most', label: 'most' }, { id: 'some', label: 'some' }];
const WHICH = [{ id: 'any', label: 'schools' }, { id: 'short', label: 'schools with short bus rides' }];

/** What the twelve results do to the claim: supports it, limits it or breaks it. */
export function judge(how, many, which) {
  const covered = SCHOOLS.filter((s) => which === 'any' || s.ride === which);
  const misses = covered.filter((s) => !s.gained).length;
  const base = { covered: covered.length, misses, breaks: many === 'all' ? misses : 0 };
  if (many === 'all') return { ...base, verdict: 'Too absolute', why: `“All” leaves no room for exceptions, so one school is enough to break the claim. Here ${misses === 1 ? 'there is one' : `there are ${misses}`}.` };
  if (how === 'prove') return { ...base, verdict: 'Too certain', why: 'These results can point to a pattern. They can’t prove that the later start was the cause, or that schools nobody studied would gain too.' };
  if (many === 'some') return { ...base, verdict: 'Too cautious', why: 'This is safe, because almost nobody would disagree. That is also why it does so little for an argument.' };
  if (which === 'any') return { ...base, verdict: 'True, but it hides something', why: 'Eight of the twelve did gain. But only one of the four schools with long bus rides did, and a reader from one of those would object.' };
  return { ...base, verdict: 'It fits the evidence', why: 'It still takes a clear position. Its limits match the results, and the one exception doesn’t break it.' };
}

export default function ModifierLab() {
  const [how, setHow] = useState('prove');
  const [many, setMany] = useState('all');
  const [which, setWhich] = useState('any');
  const r = judge(how, many, which);
  return (
    <SimCard title="Fit the claim to the evidence">
      <p className="mb-3 text-body-sm text-content-secondary">Twelve schools in one county moved to a later start (an invented example). A filled circle means that attendance improved.</p>
      <Picker label="How sure" list={HOW} id={how} onPick={setHow} />
      <Picker label="How many" list={MANY} id={many} onPick={setMany} />
      <Picker label="Which schools" list={WHICH} id={which} onPick={setWhich} />
      <p className="rounded border border-border bg-base-900 px-3 py-4 text-center text-body text-content-primary" aria-live="polite">
        The county’s results <b>{how}</b> that <b>{many}</b> {which === 'any' ? 'schools' : <>schools <b>with short bus rides</b></>} benefit from a later start.
      </p>
      <svg viewBox="0 0 340 100" className="mx-auto mt-3 w-full max-w-md" role="img" aria-label={`Attendance improved at 7 of 8 schools with short bus rides and 1 of 4 with long bus rides. The claim covers ${r.covered} schools, and ${r.breaks} of them ${r.breaks === 1 ? 'breaks' : 'break'} it.`}>
        {['short', 'long'].map((ride, row) => (
          <g key={ride} opacity={which === 'any' || which === ride ? 1 : 0.3}>
            <text x="4" y={row * 46 + 30} className="fill-content-muted text-[12px]">{ride === 'short' ? 'Short rides' : 'Long rides'}</text>
            {SCHOOLS.filter((s) => s.ride === ride).map((s, i) => (
              <g key={i}>
                <circle cx={96 + i * 31} cy={row * 46 + 26} r="9" strokeWidth="2" className={s.gained ? 'fill-primary-500 stroke-primary-500' : 'fill-none stroke-content-muted'} />
                {many === 'all' && !s.gained && (which === 'any' || which === ride) && <circle cx={96 + i * 31} cy={row * 46 + 26} r="14" strokeWidth="2" className="fill-none stroke-error-400" />}
              </g>
            ))}
          </g>
        ))}
      </svg>
      <Readout rows={[['Schools it covers', r.covered], ['Schools without a gain', r.misses], ['Verdict', r.verdict]]}>
        <p>{r.why}</p>
      </Readout>
    </SimCard>
  );
}
