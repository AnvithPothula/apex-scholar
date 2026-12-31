import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, num, useSmooth } from './plot';

// Why false harvest reports helped cause China’s famine, 1959–1961. AP World History 8.4. Original.
// The state took 46 of 195 million tons in 1957 and 64 of 170 in 1959 (Lin and Yang, Economic Journal, 2000, table 1). In 1959 officials
// reported 270 (Ashton and others, 1984), so it took about 24% of the REPORTED harvest both times. The model keeps that share fixed.
export const SHARE = 0.24;
export const VILLAGERS = 547; // million, in both 1957 and 1959 (same paper, table 2)
/** What the state takes, what stays in the villages (million tons), the share of the real harvest and grams a day for each villager. */
export function split(real, told) {
  const taken = SHARE * told;
  const left = real - taken;
  return { taken, left, share: Math.round((100 * taken) / real), grams: Math.round((left * 1e6) / VILLAGERS / 365 / 10) * 10 };
}
const YEARS = [{ id: '1957', real: 195, told: 195 }, { id: '1959', real: 170, told: 270 }];
const MAX = 300;
const pct = (v) => `${(v / MAX) * 100}%`;

export default function GrainLab() {
  const [real, setReal] = useState(195);
  const [told, setTold] = useState(195);
  const s = split(real, told);
  const show = useSmooth({ told, taken: s.taken, left: s.left });
  const gap = told - real;
  return (
    <SimCard title="What happens when officials lie about the harvest?">
      <div className="mb-3 flex flex-wrap gap-2">
        {YEARS.map((y) => { const on = y.real === real && y.told === told; return <button key={y.id} type="button" aria-pressed={on} onClick={() => { setReal(y.real); setTold(y.told); }} className={btn(on)}>Like {y.id}</button>; })}
      </div>
      <div role="img" aria-label={`Officials report ${told} million tons. The real harvest is ${real}. The state takes ${num(s.taken, 0)} and ${num(s.left, 0)} stay in the villages.`}>
        <p className="mb-1 text-body-sm text-content-secondary">Harvest that officials report</p>
        <div className="h-8 rounded bg-base-800"><div className="flex h-full items-center justify-center rounded border-2 border-dashed border-content-secondary text-caption font-semibold text-content-primary" style={{ width: pct(show.told) }}>{told}</div></div>
        <p className="mb-1 mt-3 text-body-sm text-content-secondary">Real harvest</p>
        <div className="flex h-8 overflow-hidden rounded bg-base-800 text-caption font-semibold text-base-950">
          <div className="flex items-center justify-center bg-warning-500" style={{ width: pct(show.taken) }}>{num(s.taken, 0)}</div>
          <div className="flex items-center justify-center bg-info-500" style={{ width: pct(show.left) }}>{num(s.left, 0)}</div>
        </div>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-caption text-content-secondary">
          {[['bg-warning-500', 'taken by the state'], ['bg-info-500', 'left in the villages']].map(([c, name]) => <span key={name}><span className={`mr-1.5 inline-block h-2.5 w-2.5 rounded-sm ${c}`} />{name}</span>)}
          <span>(million tons)</span>
        </p>
      </div>
      <Slider label="Real harvest" value={real} text={`${real} million tons`} min={140} max={200} step={5} onChange={setReal} />
      <Slider label="Harvest officials report" value={told} text={`${told} million tons`} min={140} max={300} step={5} onChange={setTold} />
      <Readout rows={[
        ['The state takes', `${s.share}% of the real harvest`],
        ['Grain left for each villager', `${num(s.grams, 0)} grams a day`],
      ]}>
        <p>{gap > 0
          ? `Officials claim ${gap} million tons that don’t exist. The state still takes its share of the claim, and villages pay for the lie.`
          : gap < 0 ? 'Officials report less than the real harvest, so villages keep more. In 1959 the party searched homes for hidden grain.' : 'The report is true, so the state takes the share that it planned to take.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A simple model: the state takes 24% of whatever is reported, close to the real numbers for 1957 and 1959. Villages also needed grain for seed and animals, and some places were left with far less than the average. Sources: Lin and Yang, 2000; Ashton and others, 1984.</p>
    </SimCard>
  );
}
