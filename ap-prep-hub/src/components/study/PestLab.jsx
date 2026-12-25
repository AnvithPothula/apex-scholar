import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Pesticide resistance and integrated pest management, AP Environmental Science 5.6 and 5.14. Original to Apex.
export const PLANS = [{ id: 'none', label: 'Do nothing' }, { id: 'spray', label: 'Spray every year' }, { id: 'ipm', label: 'Integrated pest management' }];
export const YEARS = 12;
const GROWTH = 6; // each survivor leaves this many next year, up to a full field of 100
const LIMIT = 20; // IPM sprays only above this many pests

/** Pests on the crop each year (susceptible, resistant) after that year's control. Exported for tests. */
export function season(plan) {
  let [weak, strong] = [99.9, 0.1];
  let sprays = 0;
  return Array.from({ length: YEARS }, () => {
    if (plan === 'ipm') { weak *= 0.25; strong *= 0.25; } // predators, crop rotation, traps
    const spray = plan === 'spray' || (plan === 'ipm' && weak + strong > LIMIT);
    if (spray) { weak *= 0.05; strong *= 0.9; sprays += 1; }
    const now = { weak, strong, total: weak + strong, sprays, spray };
    const scale = Math.min(GROWTH, 100 / (weak + strong));
    weak *= scale;
    strong *= scale;
    return now;
  });
}
const p = makePlot([-0.4, YEARS + 2.4], [-14, 124], 320, 200);

export default function PestLab({ preset = 'spray' }) {
  const [plan, setPlan] = useState(PLANS.some((x) => x.id === preset) ? preset : 'spray');
  const [at, setAt] = useState(1);
  const play = usePlay(at, setAt, { min: 1, max: YEARS, seconds: 6 });
  const year = Math.round(at);
  const list = season(plan);
  const now = list[year - 1];
  const share = (now.strong / now.total) * 100;
  const strong = Math.round(now.strong);
  const all = Math.round(now.total);
  return (
    <SimCard title="Pests that fight back">
      <Picker label="Plan" list={PLANS} id={plan} onPick={(v) => { play.stop(); setPlan(v); setAt(1); }} />
      <svg viewBox="0 0 320 84" className="mx-auto w-full max-w-md rounded bg-base-900 border border-border" role="img" aria-label={`Year ${year}: ${all} pests, ${strong} of them resistant`}>
        {Array.from({ length: all }, (_, i) => {
          const k = (i * 37) % 100; // spreads the dots over the field in a fixed order
          return <circle key={i} cx={14 + (k % 20) * 15.4} cy={10 + Math.floor(k / 20) * 16} r="4.5" className={i < strong ? 'fill-error-400' : 'fill-warning-400'} />;
        })}
      </svg>
      <Legend items={[['bg-warning-400', 'killed by the pesticide'], ['bg-error-400', 'resistant']]} />
      <Plot p={p} xName="year" yName="pests on the crop" label={`Pests on the crop over ${YEARS} years`}>
        {list.slice(0, year).map((v, i) => (
          <g key={i}>
            <rect x={p.X(i + 0.65)} width={p.X(0.7) - p.X(0)} y={p.Y(v.total)} height={p.Y(0) - p.Y(v.total)} className="fill-warning-400" />
            <rect x={p.X(i + 0.65)} width={p.X(0.7) - p.X(0)} y={p.Y(v.strong)} height={p.Y(0) - p.Y(v.strong)} className="fill-error-400" />
          </g>
        ))}
      </Plot>
      <Slider label="Year" value={at} text={`${year}`} play={play} min={1} max={YEARS} step={1} onChange={setAt} />
      <Readout playing={play.playing} rows={[
        ['Pests on the crop', all < 1 ? 'fewer than 1' : `${all} of 100`],
        ['Resistant', share < 1 ? 'fewer than 1%' : `${num(share, 0)}%`],
        ['Times sprayed so far', now.sprays],
      ]}>
        <p>{{
          none: 'With no control, pests fill the field every year. Resistant ones stay rare, because resistance doesn’t help them here.',
          spray: share < 50
            ? 'Spraying kills almost all of the ordinary pests. The few resistant ones survive and have offspring.'
            : 'Most pests are now resistant, so the same spray hardly works. Farmers often use more, or a stronger one. This is the pesticide treadmill.',
          ipm: now.spray
            ? 'Predators and crop rotation weren’t enough this year, so the farm sprayed once.'
            : 'Predators and crop rotation keep the numbers low, so no spray was needed this year.',
        }[plan]}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A simple model. At the start, 1 pest in 1,000 is resistant. The integrated plan sprays only when there are more than {LIMIT} pests.</p>
    </SimCard>
  );
}
