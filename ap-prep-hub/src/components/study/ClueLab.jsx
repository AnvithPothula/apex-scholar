import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

// Combining harmless-looking data to identify one person, AP CSP 5.6 (IOC-2.A.7, 2.A.15).
// Original to Apex. The town and the shares are made up, and the clues are treated as independent.
export const TOWN = 40000;
export const CLUES = [
  { id: 'area', label: 'Neighborhood', from: 'a photo’s location tag', oneIn: 10 },
  { id: 'team', label: 'School', from: 'a jersey in a photo', oneIn: 20 },
  { id: 'age', label: 'Age', from: 'an app profile', oneIn: 80 },
  { id: 'hobby', label: 'Plays the cello', from: 'search history', oneIn: 250 },
  { id: 'birthday', label: 'Birthday', from: 'a party post', oneIn: 365 },
];
/** How many people in the town fit every clue that is on. Exported for tests. */
export const matches = (on) => CLUES.reduce((n, c) => (on.includes(c.id) ? n / c.oneIn : n), TOWN);

export default function ClueLab() {
  const [on, setOn] = useState([]);
  const n = matches(on);
  const people = Math.max(1, Math.round(n));
  const each = people > 400 ? 100 : 1;
  const dots = Math.max(1, Math.round(people / each));
  return (
    <SimCard title="How few clues identify you?">
      <p className="text-body-sm text-content-secondary mb-3">Someone wants to find one person in a town of 40,000. Turn on what they can see online.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Clues">
        {CLUES.map((c) => (
          <button key={c.id} type="button" aria-pressed={on.includes(c.id)} className={`${btn(on.includes(c.id))} text-left`}
            onClick={() => setOn(on.includes(c.id) ? on.filter((x) => x !== c.id) : [...on, c.id])}>
            {c.label}<span className="block text-caption text-content-muted">from {c.from}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 min-h-[9.5rem]" role="img" aria-label={`${people.toLocaleString('en-US')} people match`}>
        <div className="flex flex-wrap gap-[3px]">
          {Array.from({ length: dots }, (_, i) => <span key={i} className={`rounded-full ${dots === 1 ? 'w-4 h-4 bg-error-400' : 'w-[7px] h-[7px] bg-primary-400'}`} />)}
        </div>
      </div>
      <p className="mt-2 text-caption text-content-muted">Each dot is {each === 1 ? '1 person' : '100 people'}.</p>
      <Readout rows={[['Clues used', on.length], ['People who match', n < 1.5 ? 'probably 1' : `about ${people.toLocaleString('en-US')}`]]}>
        <p>{!on.length
          ? 'With no clues, it could be anyone in town.'
          : n < 1.5
            ? 'No single clue here names anyone. Together, they point to one person.'
            : on.length === 1 ? 'One clue still leaves many people. Add another.' : 'Each clue divides the group again. That’s why combined data is a bigger risk than any one piece.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">This is a made-up town. For example, 1 in 10 people live in each neighborhood, and the clues are treated as unrelated.</p>
    </SimCard>
  );
}
