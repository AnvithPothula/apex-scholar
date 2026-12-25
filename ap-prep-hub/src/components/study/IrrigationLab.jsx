import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num, usePlay } from './plot';

// Irrigation methods and aquifer depletion, AP Environmental Science 5.5. Original to Apex.
// Losses are the CED's: furrow about 1/3, flood about 20%, spray 1/4 or less (15% here), drip about 5%.
export const METHODS = [
  { id: 'furrow', label: 'Furrow', lost: 1 / 3, cost: 'low', risk: 'a lot of evaporation and runoff' },
  { id: 'flood', label: 'Flood', lost: 0.2, cost: 'low', risk: 'waterlogged soil' },
  { id: 'spray', label: 'Spray', lost: 0.15, cost: 'high, and it needs energy', risk: 'some water blows away' },
  { id: 'drip', label: 'Drip', lost: 0.05, cost: 'highest', risk: 'too expensive for many farms' },
];
const FULL = 40; // m of water in the aquifer at the start
const RECHARGE = 20; // units of rain that soak down each year
const PER_UNIT = 0.01; // m of aquifer for each unit pumped
const YEARS = 60;

/** Units pumped each year so that `need` units reach the roots, and the aquifer after some years. Exported for tests. */
export function irrigate(method, need, years) {
  const { lost } = METHODS.find((m) => m.id === method);
  const pumped = need / (1 - lost);
  const drop = Math.max(0, pumped - RECHARGE) * PER_UNIT;
  return { pumped, wasted: pumped - need, drop, left: Math.max(0, FULL - drop * years), lasts: drop ? FULL / drop : Infinity };
}

export default function IrrigationLab() {
  const [id, setId] = useState('furrow');
  const [need, setNeed] = useState(100);
  const [year, setYear] = useState(0);
  const play = usePlay(year, setYear, { min: 0, max: YEARS, seconds: 6 });
  const m = METHODS.find((x) => x.id === id);
  const r = irrigate(id, need, year);
  const water = (r.left / FULL) * 78;
  const dry = r.left === 0;
  const thick = 2 + (r.pumped / 150) * 8;
  return (
    <SimCard title="Water from underground">
      <Picker label="Irrigation method" list={METHODS} id={id} onPick={setId} />
      <svg viewBox="0 0 320 190" className="mx-auto w-full max-w-md" role="img" aria-label={`${m.label} irrigation in year ${num(year, 0)}. The aquifer has ${num(r.left, 0)} of ${FULL} meters of water left.`}>
        <rect x="0" y="58" width="320" height="42" className="fill-warning-900" />
        <rect x="0" y="100" width="320" height="82" className="fill-base-750" />
        <rect x="0" y={180 - water} width="320" height={water} className="fill-info-500/70" />
        <rect x="0" y="180" width="320" height="10" className="fill-content-muted" />
        <text x="8" y="82" fontSize="12" className="fill-content-primary">soil</text>
        <text x="8" y="116" fontSize="12" className="fill-content-primary">aquifer</text>
        <line x1="286" x2="286" y1="44" y2="178" strokeWidth="6" className="stroke-content-secondary" />
        {!dry && <line x1="286" x2="286" y1="44" y2="178" strokeWidth={thick / 2.5} className="stroke-info-400" />}
        <rect x="274" y="34" width="24" height="16" rx="2" className="fill-content-secondary" />
        <text x="286" y="26" textAnchor="middle" fontSize="12" className="fill-content-primary">well</text>
        {Array.from({ length: 8 }, (_, i) => 28 + i * 30).map((x) => (
          <g key={x}>
            <path d={`M${x} 58 V38 M${x} 50 Q${x - 9} 48 ${x - 10} 38 M${x} 46 Q${x + 9} 44 ${x + 10} 34`} fill="none" strokeWidth="2.5" className={dry ? 'stroke-content-muted' : 'stroke-success-400'} />
            {!dry && id === 'furrow' && <path d={`M${x + 9} 58 q6 9 12 0 Z`} className="fill-info-400" />}
            {!dry && id === 'spray' && [0, 1, 2].map((k) => <circle key={k} cx={x - 8 + k * 8} cy={20 + (k % 2) * 7} r="2" className="fill-info-400" />)}
            {!dry && id === 'drip' && <circle cx={x} cy="64" r="3" className="fill-info-400" />}
          </g>
        ))}
        {!dry && id === 'flood' && <rect x="10" y="53" width="250" height="6" className="fill-info-400" />}
        {!dry && id === 'spray' && <line x1="14" x2="286" y1="12" y2="12" strokeWidth="3" className="stroke-content-secondary" />}
        {!dry && id === 'drip' && <line x1="14" x2="286" y1="60" y2="60" strokeWidth="2" className="stroke-content-secondary" />}
      </svg>
      <Slider label="Water the crop needs each year" value={need} text={`${need} units`} min={40} max={100} step={10} onChange={setNeed} />
      <Slider label="Years of pumping" value={year} text={num(year, 0)} play={play} min={0} max={YEARS} step={1} onChange={setYear} />
      <Readout playing={play.playing} rows={[
        ['Pumped each year', `${num(r.pumped, 0)} units`],
        ['Lost before it’s used', `${num(r.wasted, 0)} units (${num(m.lost * 100, 0)}%)`],
        ['Aquifer left', `${num(r.left, 0)} of ${FULL} m`],
        ['Cost', m.cost],
        ['Main problem', m.risk],
      ]}>
        <p>{dry
          ? 'The aquifer is empty, so the wells are dry. It would take a very long time to refill.'
          : `At this rate the aquifer lasts about ${num(r.lasts, 0)} years. Rain puts back only ${RECHARGE} units a year.`}</p>
        <p>{id === 'drip' ? 'Drip saves the most water, but the farm still pumps more than rain replaces. Growing a crop that needs less water helps too.' : 'Try drip, and then try a crop that needs less water.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The aquifer is made up. The losses are the ones to know for the exam. Spray loses 1/4 or less, so 15% is used here.</p>
    </SimCard>
  );
}
