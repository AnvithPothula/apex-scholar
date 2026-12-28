import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, num, useSmooth } from './plot';

// Immigration quotas of the 1920s. AP U.S. History 7.6 and 7.8. Original.
// Real yearly quotas under the Emergency Quota Act (1922), the Act of 1924 (1925) and its national origins formula (1930).
// The United Kingdom includes Ireland in every year, because the 1921 quota did.
export const LAWS = [
  { id: 'a', label: '1921 law', rule: '3% of the people from each country who lived here in 1910', total: 357803, say: 'Many southern and eastern Europeans had arrived by 1910, so their countries still got large quotas.' },
  { id: 'b', label: '1924 law', rule: '2% of the people from each country who lived here in 1890', total: 164667, say: 'Few Italians, Poles and Russians had arrived by 1890. Congress chose the old census on purpose, to keep them out.' },
  { id: 'c', label: 'From 1929', rule: 'a share based on the ancestry of all white Americans', total: 153714, say: 'Many Americans had British ancestors, so Britain and Ireland got more than half of the places.' },
];
export const COUNTRIES = [
  { id: 'it', label: 'Italy', east: true, q: [42057, 3854, 5802] },
  { id: 'pl', label: 'Poland', east: true, q: [31146, 5982, 6524] },
  { id: 'ru', label: 'Russia', east: true, q: [24405, 2248, 2784] },
  { id: 'gr', label: 'Greece', east: true, q: [3294, 100, 307] },
  { id: 'uk', label: 'Britain and Ireland', q: [77342, 34007 + 28567, 65721 + 17853] },
  { id: 'de', label: 'Germany', q: [67607, 51227, 25957] },
  { id: 'se', label: 'Sweden', q: [20042, 9561, 3314] },
];
export const drop = (country, law) => (1 - country.q[law] / country.q[0]) * 100;

export default function QuotaLab() {
  const [id, setId] = useState('a');
  const [who, setWho] = useState('it');
  const i = LAWS.findIndex((l) => l.id === id);
  const law = LAWS[i];
  const c = COUNTRIES.find((x) => x.id === who);
  const shown = useSmooth(Object.fromEntries(COUNTRIES.map((x) => [x.id, x.q[i]])), 8);
  const change = drop(c, i);
  return (
    <SimCard title="Choose the census">
      <Picker label="Quota law" list={LAWS} id={id} onPick={setId} />
      <p className="mb-3 text-body-sm text-content-secondary">The quota is {law.rule}.</p>
      <div role="radiogroup" aria-label="Country" className="space-y-1">
        {COUNTRIES.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={who === x.id} onClick={() => setWho(x.id)}
            className={`w-full grid grid-cols-[6.5rem_1fr_3.6rem] items-center gap-2 px-2 py-1.5 rounded-md border text-left text-body-sm ${who === x.id ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-transparent text-content-secondary hover:bg-base-800'}`}>
            <span>{x.label}</span>
            <span className="h-4 rounded-sm bg-base-750"><span className={`block h-4 rounded-sm ${x.east ? 'bg-warning-500' : 'bg-info-500'}`} style={{ width: `${Math.max(0.6, (shown[x.id] / 84000) * 100)}%` }} /></span>
            <span className="text-right font-semibold tabular-nums text-content-primary">{num(x.q[i], 0)}</span>
          </button>
        ))}
      </div>
      <Legend items={[['bg-warning-500', 'southern and eastern Europe'], ['bg-info-500', 'northern and western Europe']]} />
      <Readout rows={[['Places for all countries', `${num(law.total, 0)} a year`], [c.label, `${num(c.q[i], 0)} a year`], ['Compared with 1921', i === 0 ? 'the start' : `${change >= 0 ? 'down' : 'up'} ${num(Math.abs(change), 0)}%`]]}>
        <p>{law.say}</p>
        {i > 0 && <p>Asia was almost completely shut out. The Western Hemisphere had no quota, so immigration from Mexico went on.</p>}
      </Readout>
    </SimCard>
  );
}
