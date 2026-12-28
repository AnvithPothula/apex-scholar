import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, num, useSmooth } from './plot';

// Voter registration before and after the Voting Rights Act of 1965. AP U.S. History 8.10. Original.
// Percent of the voting-age population registered: U.S. Commission on Civil Rights, Political Participation (1968),
// pages 12–13 and Appendix VII. "After" is September 1967. The report counts "nonwhite" people, who were nearly all Black in
// these states. Texas is left out because it has no earlier white figure. Each entry: [Black before, after], [white before, after].
export const STATES = [
  { id: 'MS', label: 'Mississippi', covered: 'yes', black: [6.7, 59.8], white: [69.9, 91.5] },
  { id: 'AL', label: 'Alabama', covered: 'yes', black: [19.3, 51.6], white: [69.2, 89.6] },
  { id: 'GA', label: 'Georgia', covered: 'yes', black: [27.4, 52.6], white: [62.6, 80.3] },
  { id: 'LA', label: 'Louisiana', covered: 'yes', black: [31.6, 58.9], white: [80.5, 93.1] },
  { id: 'SC', label: 'South Carolina', covered: 'yes', black: [37.3, 51.2], white: [75.7, 81.7] },
  { id: 'VA', label: 'Virginia', covered: 'yes', black: [38.3, 55.6], white: [61.1, 63.4] },
  { id: 'NC', label: 'North Carolina', covered: 'in part', black: [46.8, 51.3], white: [96.8, 83.0] },
  { id: 'AR', label: 'Arkansas', covered: 'no', black: [40.4, 62.8], white: [65.5, 72.4] },
  { id: 'FL', label: 'Florida', covered: 'no', black: [51.2, 63.6], white: [74.8, 81.4] },
  { id: 'TN', label: 'Tennessee', covered: 'no', black: [69.5, 71.7], white: [72.9, 80.6] },
];
/** The average rise in Black registration, in points, for states with this kind of coverage. */
export function averageRise(covered) {
  const list = STATES.filter((s) => s.covered === covered);
  return list.reduce((sum, s) => sum + s.black[1] - s.black[0], 0) / list.length;
}

export default function VoterRollLab() {
  const [when, setWhen] = useState('before');
  const [id, setId] = useState('MS');
  const i = when === 'before' ? 0 : 1;
  const s = STATES.find((x) => x.id === id);
  const shown = useSmooth(Object.fromEntries(STATES.flatMap((x) => [[`${x.id}b`, x.black[i]], [`${x.id}w`, x.white[i]]])), 8);
  return (
    <SimCard title="Who could vote in the South?">
      <Picker label="Time" id={when} onPick={setWhen} list={[{ id: 'before', label: 'Before the act' }, { id: 'after', label: 'September 1967' }]} />
      <p className="mb-2 text-body-sm text-content-secondary">Percent of adults registered to vote. Choose a state.</p>
      <div role="radiogroup" aria-label="State">
        {STATES.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={id === x.id} onClick={() => setId(x.id)}
            aria-label={`${x.label}: ${x.black[i]}% of Black adults and ${x.white[i]}% of white adults`}
            className={`w-full grid grid-cols-[7rem_1fr] items-center gap-2 px-2 py-1 rounded-md border text-left text-body-sm ${id === x.id ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-transparent text-content-secondary hover:bg-base-800'}`}>
            <span>{x.label}</span>
            <span className="space-y-0.5">
              {[['b', 'bg-warning-500'], ['w', 'bg-info-500']].map(([k, color]) => (
                <span key={k} className="block h-2.5 rounded-sm bg-base-750"><span className={`block h-2.5 rounded-sm ${color}`} style={{ width: `${shown[x.id + k]}%` }} /></span>
              ))}
            </span>
          </button>
        ))}
      </div>
      <Legend items={[['bg-warning-500', 'Black adults'], ['bg-info-500', 'white adults']]} />
      <Readout rows={[[`${s.label}, Black adults`, `${num(s.black[i], 1)}%`], [`${s.label}, white adults`, `${num(s.white[i], 1)}%`], ['Gap', `${num(s.white[i] - s.black[i], 1)} points`], ['Covered by the act', s.covered]]}>
        <p>{i === 0 ? 'Literacy tests, threats and hostile officials kept Black southerners from registering. The 15th Amendment had banned this in 1870, but nobody enforced it.'
          : `Black registration rose by ${num(s.black[1] - s.black[0], 1)} points here. In the states that were fully covered, which had to drop literacy tests, the average rise was ${num(averageRise('yes'), 0)} points. In the ones that weren’t covered, it was ${num(averageRise('no'), 0)}.`}</p>
      </Readout>
    </SimCard>
  );
}
