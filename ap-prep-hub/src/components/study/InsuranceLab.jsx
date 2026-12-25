import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot } from './plot';
import { money, shortMoney } from './PricingLab';

// Coverage for damage to your own car, AP Business with Personal Finance 5.2.C. Made-up prices. Original to Apex.
export const YEARS = 5;
export const COVERS = [
  { id: 'low', label: '$250 deductible', premium: 900, deductible: 250, stroke: 'stroke-info-400', bg: 'bg-info-400' },
  { id: 'high', label: '$1,000 deductible', premium: 600, deductible: 1000, stroke: 'stroke-warning-400', bg: 'bg-warning-400' },
  { id: 'none', label: 'No coverage', premium: 0, deductible: Infinity, stroke: 'stroke-error-400', bg: 'bg-error-400' },
];
/** What you pay after one accident, and in total over five years. */
export const share = (cover, damage) => Math.min(cover.deductible, damage);
export const total = (cover, damage, crashes) => cover.premium * YEARS + share(cover, damage) * crashes;

export default function InsuranceLab() {
  const [id, setId] = useState('low');
  const [damage, setDamage] = useState(6000);
  const [crashes, setCrashes] = useState(1);
  const [cash, setCash] = useState(800);
  const cover = COVERS.find((c) => c.id === id);
  const bill = share(cover, damage);
  const costs = COVERS.map((c) => total(c, damage, crashes));
  const least = Math.min(...costs);
  const cheapest = COVERS.filter((c, i) => costs[i] === least).map((c) => c.label.replace('No', 'no')).join(' / ');
  const top = Math.max(8000, damage * 3);
  const p = makePlot([-0.55, 3.5], [-top * 0.13, top * 1.12], 320, 200);
  return (
    <SimCard title="Which coverage would you buy?">
      <Picker label="Coverage" list={COVERS} id={id} onPick={setId} />
      <p className="mb-2 text-body-sm text-content-secondary">
        {cover.premium ? <>You pay <strong className="text-content-primary">{money(cover.premium)} a year</strong>. After an accident you pay the first {money(cover.deductible)}.</>
          : <>You pay <strong className="text-content-primary">nothing each year</strong>. After an accident you pay the whole repair.</>}
      </p>
      <Plot p={p} xName="accidents in 5 years" yName="total cost ($)" yFmt={shortMoney} xFmt={(x) => (Number.isInteger(x) ? String(x) : '')} label={`Five-year cost with each choice. Yours is ${money(total(cover, damage, crashes))}.`}>
        {COVERS.map((c) => (
          <line key={c.id} x1={p.X(0)} y1={p.Y(total(c, damage, 0))} x2={p.X(3)} y2={p.Y(total(c, damage, 3))} strokeWidth={c.id === id ? 4 : 1.5} strokeOpacity={c.id === id ? 1 : 0.6} className={c.stroke} />
        ))}
        <circle cx={p.X(crashes)} cy={p.Y(total(cover, damage, crashes))} r="5" className="fill-content-primary" />
      </Plot>
      <Legend items={COVERS.map((c) => [c.bg, c.label.toLowerCase()])} />
      <Slider label="Repair cost of one accident" value={damage} text={money(damage)} min={500} max={15000} step={500} onChange={setDamage} />
      <Slider label="Accidents in 5 years" value={crashes} text={String(crashes)} min={0} max={3} step={1} onChange={setCrashes} />
      <Slider label="Emergency savings" value={cash} text={money(cash)} min={0} max={5000} step={100} onChange={setCash} />
      <Readout rows={[
        ['Premiums for 5 years', money(cover.premium * YEARS)],
        ['You pay per accident', money(bill)],
        ['Total for 5 years', money(total(cover, damage, crashes))],
        ['Cheapest this time', cheapest],
      ]}>
        <p>{bill > cash ? `One accident would cost you ${money(bill)}, which is more than your ${money(cash)} of savings. You’d have to borrow.` : `Your savings could pay the ${money(bill)} for one accident.`}</p>
        <p>You choose before you know how many accidents you’ll have. Insurance trades a small, certain cost for protection from a large, uncertain one.</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Made-up prices for damage to your own car. Most states also require liability insurance, which pays for damage you cause to others.</p>
    </SimCard>
  );
}
