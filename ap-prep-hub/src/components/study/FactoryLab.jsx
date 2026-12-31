import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, useSmooth } from './plot';

// Where will a company make jeans? AP World History 9.1 and 9.4. Original, and every number is made up:
// it shows how cheaper shipping and lower tariffs each move the cheapest place to make a thing.
const CLOTH = 3;
const HOURS = 0.4;
/** Wage per hour, and what it costs to bring one pair to a shop in the U.S. (Vietnam’s cost is the ship slider). */
const SITES = [
  { id: 'us', label: 'United States', wage: 20, move: () => 0 },
  { id: 'mexico', label: 'Mexico', wage: 4, move: () => 2 },
  { id: 'vietnam', label: 'Vietnam', wage: 1, move: (ship) => ship },
];
/** Cost of one pair from each place, cheapest place included. tariff is a percent; free = no tariff on goods from Mexico. */
export function costs({ ship, tariff, free }) {
  const rows = SITES.map((s) => {
    const make = CLOTH + HOURS * s.wage;
    const tax = s.id === 'us' || (s.id === 'mexico' && free) ? 0 : (make * tariff) / 100;
    return { id: s.id, label: s.label, make, tax, move: s.move(ship), total: make + tax + s.move(ship) };
  });
  return { rows, best: rows.reduce((a, b) => (b.total < a.total ? b : a)) };
}
export const STAGES = [
  { id: '1950', label: 'Loose cargo', ship: 8, tariff: 100, free: false },
  { id: '1970', label: 'Containers', ship: 0.5, tariff: 100, free: false },
  { id: '1994', label: 'NAFTA', ship: 0.5, tariff: 100, free: true },
  { id: 'wto', label: 'Low tariffs everywhere', ship: 0.5, tariff: 10, free: true },
];
const WHY = {
  us: 'Workers abroad earn less, but shipping and tariffs cost more than the company would save.',
  mexico: 'Wages are lower than in the U.S., the trip is short, and the tariff doesn’t cancel the savings.',
  vietnam: 'Wages are lowest here, and shipping and tariffs no longer cancel the savings.',
};
const MAX = 16;
const PARTS = [['make', 'bg-info-500', 'cloth and wages'], ['tax', 'bg-error-500', 'tariff'], ['move', 'bg-warning-500', 'shipping']];

export default function FactoryLab() {
  const [s, setS] = useState(STAGES[0]);
  const { rows, best } = costs(s);
  const show = useSmooth(Object.fromEntries(rows.flatMap((r) => PARTS.map(([k]) => [`${r.id}-${k}`, r[k]]))));
  const set = (key) => (v) => setS({ ...s, [key]: v });
  return (
    <SimCard title="Where will the company make its jeans?">
      <div className="mb-3 flex flex-wrap gap-2">
        {STAGES.map((x) => { const on = ['ship', 'tariff', 'free'].every((k) => x[k] === s[k]); return <button key={x.id} type="button" aria-pressed={on} onClick={() => setS(x)} className={btn(on)}>{x.label}</button>; })}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">Cost of one pair, sold in the United States</p>
      <ul className="space-y-2">
        {rows.map((r) => (
          <li key={r.id}>
            <div className="mb-0.5 flex justify-between gap-3 text-body-sm">
              <span className={r.id === best.id ? 'font-semibold text-content-primary' : 'text-content-secondary'}>{r.label}{r.id === best.id ? ' (cheapest)' : ''}</span>
              <span className="tabular-nums text-content-primary">${r.total.toFixed(2)}</span>
            </div>
            <div className="flex h-5 overflow-hidden rounded bg-base-800" role="img" aria-label={`${r.label}: ${PARTS.map(([k, , name]) => `${name} $${r[k].toFixed(2)}`).join(', ')}`}>
              {PARTS.map(([k, color]) => <div key={k} className={color} style={{ width: `${(100 * show[`${r.id}-${k}`]) / MAX}%` }} />)}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-caption text-content-secondary">
        {PARTS.map(([, color, name]) => <span key={name}><span className={`mr-1.5 inline-block h-2.5 w-2.5 rounded-sm ${color}`} />{name}</span>)}
      </p>
      <Slider label="Shipping one pair across the ocean" value={s.ship} text={`$${s.ship.toFixed(2)}`} min={0.5} max={8} step={0.5} onChange={set('ship')} />
      <Slider label="U.S. tariff on imports" value={s.tariff} text={`${s.tariff}%`} min={0} max={100} step={5} onChange={set('tariff')} />
      <label className="mt-3 flex min-h-[44px] items-center gap-2 text-body-sm text-content-primary">
        <input type="checkbox" checked={s.free} onChange={(e) => set('free')(e.target.checked)} className="h-5 w-5" />
        Free trade with Mexico (no tariff)
      </label>
      <Readout rows={[['The company builds its factory in', best.label]]}>
        <p>{WHY[best.id]}</p>
        {best.id !== 'us' && <p>Shoppers pay less and workers in {best.label} get new jobs. Workers in American clothing factories lose theirs.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">All prices and wages are made up. Real companies also look at skills, safety, roads and politics.</p>
    </SimCard>
  );
}
