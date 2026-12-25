import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, btn, num } from './plot';

// City sizes against the rank-size rule, AP Human Geography 6.4. Original to Apex, with real figures in millions:
// US 2020 census (city limits), Germany end of 2021 (city limits), Mexico 2020 census (metropolitan areas), France 2022
// (Insee "aires d'attraction"), Australia June 2024 (greater capital cities).
export const COUNTRIES = [
  { id: 'us', label: 'United States', cities: [['New York', 8.8], ['Los Angeles', 3.9], ['Chicago', 2.75], ['Houston', 2.3], ['Phoenix', 1.61]], why: 'New York is a little more than twice as big as Los Angeles, and the next cities stay close to the rule too. The country has many big cities, and no single one runs everything.' },
  { id: 'mexico', label: 'Mexico', cities: [['Mexico City', 21.8], ['Monterrey', 5.34], ['Guadalajara', 5.29], ['Puebla', 3.2], ['Toluca', 2.35]], why: 'The rule predicts a second city of almost 11 million, but Monterrey has about 5. Government, business and culture come together in Mexico City.' },
  { id: 'germany', label: 'Germany', cities: [['Berlin', 3.68], ['Hamburg', 1.91], ['Munich', 1.49], ['Cologne', 1.07], ['Frankfurt', 0.76]], why: 'Hamburg has about half as many people as Berlin, and the others are near the rule. The jobs are spread out: Frankfurt has the banks and Hamburg has the port.' },
  { id: 'france', label: 'France', cities: [['Paris', 13.3], ['Lyon', 2.34], ['Marseille', 1.92], ['Lille', 1.53], ['Toulouse', 1.53]], why: 'Paris is more than five times as big as Lyon. For centuries, France put its government, its schools and its railroad lines in Paris.' },
  { id: 'australia', label: 'Australia', cities: [['Sydney', 5.56], ['Melbourne', 5.35], ['Brisbane', 2.78], ['Perth', 2.38], ['Adelaide', 1.47]], why: 'Sydney and Melbourne are almost the same size, so the first city doesn’t dominate, but the second is far bigger than the rule predicts. Real countries don’t have to fit a model.' },
];
const KINDS = [{ id: 'rank', label: 'Rank-size rule' }, { id: 'primate', label: 'Primate city' }, { id: 'neither', label: 'Neither' }];

/** Which pattern a list of city sizes follows. Close to the rule: cities 2 to 5 are on average less than 15% off. */
export function pattern(cities) {
  const sizes = cities.map(([, n]) => n);
  const miss = sizes.slice(1).reduce((sum, n, i) => sum + Math.abs((n * (i + 2)) / sizes[0] - 1), 0) / (sizes.length - 1);
  return { ratio: sizes[0] / sizes[1], miss, kind: miss < 0.15 ? 'rank' : sizes[0] > 2 * sizes[1] ? 'primate' : 'neither' };
}

export default function CitySizeLab() {
  const [id, setId] = useState('us');
  const [guess, setGuess] = useState(null);
  const c = COUNTRIES.find((x) => x.id === id);
  const { ratio, kind } = pattern(c.cities);
  const first = c.cities[0][1];
  const px = (n) => (n / first) * 196;
  const shown = guess !== null;
  return (
    <SimCard title="Rank-size rule or primate city?">
      <Picker label="Country" list={COUNTRIES} id={id} onPick={(x) => { setId(x); setGuess(null); }} />
      <svg viewBox="0 0 320 172" className="mx-auto mt-3 block w-full max-w-lg" role="img" aria-label={`The five biggest cities, in millions of people: ${c.cities.map(([n, v]) => `${n} ${v}`).join(', ')}`}>
        {c.cities.map(([name, n], i) => (
          <g key={name}>
            <text x="76" y={i * 34 + 21} textAnchor="end" fontSize="12" className="fill-content-secondary">{name}</text>
            <rect x="82" y={i * 34 + 6} width={px(n)} height="22" rx="2" className="fill-info-500" />
            <text x="316" y={i * 34 + 21} textAnchor="end" fontSize="12" className="fill-content-primary">{num(n)}</text>
            {shown && <line x1={82 + px(first / (i + 1))} x2={82 + px(first / (i + 1))} y1={i * 34 + 2} y2={i * 34 + 32} strokeWidth="3" className="stroke-warning-400" />}
          </g>
        ))}
      </svg>
      <Legend items={[['bg-info-500', 'millions of people'], ...(shown ? [['bg-warning-400', 'what the rank-size rule predicts']] : [])]} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Which pattern is it?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Your answer">
        {KINDS.map((k) => <button key={k.id} type="button" aria-pressed={guess === k.id} onClick={() => setGuess(k.id)} className={btn(guess === k.id)}>{k.label}</button>)}
      </div>
      <Readout rows={[
        ['First city ÷ second city', num(ratio, 1)],
        ['Rule for the second city', `${num(first / 2)} million`],
        ['Your answer', !shown ? 'none yet' : guess === kind ? 'right' : 'not this time'],
      ]}>
        <p>{shown ? `${KINDS.find((k) => k.id === kind).label}. ${c.why}` : 'Compare the second city with half of the first, and the third with one third. Then choose.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Census and official figures from 2020 to 2024. Countries draw the edge of a city differently, so compare the shape and not the totals.</p>
    </SimCard>
  );
}
