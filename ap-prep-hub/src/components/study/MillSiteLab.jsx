import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// Where to build a cotton mill, AP World 5.3. Original; the places and costs are made up.
export const SITES = [
  { id: 'river', name: 'Fast river in the hills', port: 40, coal: 30, workers: 40, water: true },
  { id: 'coal', name: 'Town on a coalfield', port: 30, coal: 2, workers: 40 },
  { id: 'port', name: 'Port city', port: 0, coal: 30, workers: 25 },
];
const POWER = [{ id: 'water', label: 'Water wheel' }, { id: 'steam', label: 'Steam engine' }];
const MOVE = [{ id: 'road', label: 'Road', rate: 1 }, { id: 'canal', label: 'Canal', rate: 0.3 }, { id: 'rail', label: 'Railroad', rate: 0.1 }];
const MACHINE = 20;

/** Cost to spin one ton of cotton at a site, or null if the power can't run there. Exported for tests. */
export function cost(site, power, move, coal) {
  if (power === 'water' && !site.water) return null;
  const { rate } = MOVE.find((m) => m.id === move);
  const cotton = 2 * site.port * rate; // in from the port and back
  const fuel = power === 'steam' ? coal * site.coal * rate : 0;
  return { cotton, fuel, workers: site.workers, machine: MACHINE, total: cotton + fuel + site.workers + MACHINE };
}

const PARTS = [['cotton', 'bg-primary-500', 'moving cotton'], ['fuel', 'bg-warning-500', 'moving coal'], ['workers', 'bg-accent-500', 'workers'], ['machine', 'bg-content-muted', 'machine']];
const WHY = {
  river: 'A water wheel only works beside a fast river, so the mill must go where the river is, even if that is far from the port and from workers.',
  coal: 'The engine burns so much coal that it pays to build on the coalfield and bring the cotton to the coal.',
  port: 'Moving coal is cheap enough now that the mill can sit in the city, near the port and plenty of workers. This is how industry made cities grow.',
};

export default function MillSiteLab() {
  const [power, setPower] = useState('water');
  const [move, setMove] = useState('road');
  const [coal, setCoal] = useState(10);
  const costs = SITES.map((s) => ({ ...s, c: cost(s, power, move, coal) }));
  const best = costs.filter((s) => s.c).reduce((a, b) => (b.c.total < a.c.total ? b : a));
  const top = Math.max(...costs.map((s) => s.c?.total ?? 0));
  return (
    <SimCard title="Where should the mill go?">
      <p className="mb-2 text-body-sm text-content-secondary">You spin cotton that arrives by ship. Find the cheapest place to build.</p>
      <Picker label="Power" list={POWER} id={power} onPick={setPower} />
      <Picker label="Transport" list={MOVE} id={move} onPick={setMove} />
      <div className="space-y-3">
        {costs.map((s) => (
          <div key={s.id}>
            <p className="flex justify-between gap-2 text-body-sm">
              <span className={s.id === best.id ? 'font-semibold text-content-primary' : 'text-content-secondary'}>{s.name}{s.id === best.id ? ' (cheapest)' : ''}</span>
              <span className="font-semibold text-content-primary">{s.c ? num(s.c.total, 0) : 'no river'}</span>
            </p>
            <div className="mt-1 flex h-4 overflow-hidden rounded-sm bg-base-800">
              {s.c && PARTS.map(([k, color]) => <span key={k} className={`${color} transition-all duration-300`} style={{ width: `${(s.c[k] / top) * 100}%` }} />)}
            </div>
          </div>
        ))}
      </div>
      <Legend items={PARTS.map(([, color, name]) => [color, name])} />
      {power === 'steam' && <Slider label="Coal the engine burns" value={coal} text={`${coal} tons`} onChange={setCoal} min={2} max={20} step={1} />}
      <Readout rows={[['Best place', best.name], ['Cost to spin a ton', `${num(best.c.total, 0)} coins`]]}>
        <p>{WHY[best.id]}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A made-up region. Early steam engines wasted most of their coal, and later ones needed far less.</p>
    </SimCard>
  );
}
