import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard } from './plot';

// Who could vote in one made-up Northern town of 100 adults, APUSH 4.7.
// Original to Apex. Real laws varied by state.

export const GROUPS = [
  { id: 'wmo', label: 'White men with property', n: 27 },
  { id: 'wmn', label: 'White men without property', n: 20 },
  { id: 'bmo', label: 'Free Black men with property', n: 1 },
  { id: 'bmn', label: 'Free Black men without property', n: 2 },
  { id: 'ww', label: 'White women', n: 47 },
  { id: 'bw', label: 'Free Black women', n: 3 },
];

export const RULES = [
  { id: 'property', label: 'Property owners', can: ['wmo', 'bmo'], when: 'Common around 1800',
    note: 'Voters had to own property, on the theory that only independent people could judge the public good. In some Northern states this let a few free Black men vote.' },
  { id: 'white-men', label: 'All white men', can: ['wmo', 'wmn'], when: 'Most states by 1840',
    note: 'Property rules fell, so far more white men could vote. But race and sex replaced property as the test: several states took the vote from free Black men in the same years.' },
  { id: 'all-men', label: 'All men', can: ['wmo', 'wmn', 'bmo', 'bmn'], when: 'Fifteenth Amendment, 1870',
    note: 'After this unit. The Constitution barred racial limits on voting only after the Civil War, and many states then found ways around it.' },
  { id: 'all', label: 'All adults', can: GROUPS.map((g) => g.id), when: 'Nineteenth Amendment, 1920',
    note: 'After this unit. The Seneca Falls Convention asked for women’s suffrage in 1848. The Constitution guaranteed it 72 years later.' },
];

/** How many of the 100 adults can vote under a rule. Exported for tests. */
export const voters = (rule) => GROUPS.filter((g) => rule.can.includes(g.id)).reduce((s, g) => s + g.n, 0);

export default function SuffrageLab() {
  const [id, setId] = useState('property');
  const rule = RULES.find((r) => r.id === id);
  const people = GROUPS.flatMap((g) => Array.from({ length: g.n }, () => rule.can.includes(g.id)));
  return (
    <SimCard title="who can vote?">
      <Picker label="Voting rule" list={RULES} id={id} onPick={setId} />
      <svg viewBox="0 0 320 84" className="w-full max-w-lg mx-auto block my-3" role="img" aria-label={`${voters(rule)} of 100 adults can vote`}>
        {people.map((on, i) => (
          <circle key={i} cx={12 + (i % 20) * 15.6} cy={10 + Math.floor(i / 20) * 16} r="5.5" strokeWidth="1.5"
            className={`transition-colors duration-300 ${on ? 'fill-primary-400 stroke-primary-400' : 'fill-transparent stroke-content-muted'}`} />
        ))}
      </svg>
      <Legend items={[['bg-primary-400', 'can vote'], ['bg-content-muted', 'can’t vote']]} />
      <ul className="mt-3 divide-y divide-border text-body-sm">
        {GROUPS.map((g) => (
          <li key={g.id} className="flex justify-between gap-3 py-1.5">
            <span className="text-content-secondary">{g.label} ({g.n})</span>
            <span className={rule.can.includes(g.id) ? 'text-primary-400 font-semibold' : 'text-content-muted'}>{rule.can.includes(g.id) ? 'Yes' : 'No'}</span>
          </li>
        ))}
      </ul>
      <Readout rows={[['Adults who can vote', `${voters(rule)} of 100`], ['When', rule.when]]}>
        <p>{rule.note}</p>
      </Readout>
      <p className="text-caption text-content-muted mt-2">A made-up Northern town. Real rules differed from state to state.</p>
    </SimCard>
  );
}
