import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// Housing density, sprawl and a growth boundary, AP Human Geography 6.6, 6.8 and 6.11. Original to Apex.
// The map has squares of a quarter square mile (160 acres). About a third of the land goes to streets and parks.
export const [COLS, ROWS] = [24, 18];
export const HOMES = [
  { id: 'houses', label: 'Houses', perAcre: 4, name: 'low density' },
  { id: 'rows', label: 'Townhouses', perAcre: 12, name: 'medium density' },
  { id: 'flats', label: 'Apartments', perAcre: 40, name: 'high density' },
];
const PLANS = [{ id: 'open', label: 'No plan' }, { id: 'edge', label: 'Growth boundary' }];
export const EDGE = 6.2; // radius of the boundary, in squares
const TOWN = 3.2; // radius of the old city
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const [x, y] = [i % COLS, Math.floor(i / COLS)];
  const far = Math.hypot(x - (COLS - 1) / 2, y - (ROWS - 1) / 2);
  // Without a plan, builders skip over land: a fixed pattern of jumps makes the new squares scatter.
  return { i, far, jump: far + (Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) * 7 };
});

/** Where `thousands` of new homes go. */
export function grow({ kind, plan, thousands }) {
  const perCell = HOMES.find((h) => h.id === kind).perAcre * 160 * 0.65;
  const need = Math.ceil((thousands * 1000) / perCell);
  const free = CELLS.filter((c) => c.far > TOWN && (plan === 'open' || c.far <= EDGE)).sort((a, b) => (plan === 'open' ? a.jump - b.jump : a.far - b.far));
  const used = free.slice(0, need);
  const built = Math.min(thousands * 1000, used.length * perCell);
  return {
    used: new Set(used.map((c) => c.i)),
    land: used.length / 4,
    out: thousands * 1000 - built,
    trip: used.length ? used.reduce((sum, c) => sum + c.far / 2, 0) / used.length : 0,
  };
}

export default function CityGrowthLab() {
  const [kind, setKind] = useState('houses');
  const [plan, setPlan] = useState('open');
  const [thousands, setThousands] = useState(30);
  const g = grow({ kind, plan, thousands });
  const h = HOMES.find((x) => x.id === kind);
  const Z = 13;
  return (
    <SimCard title="Where do the new homes go?">
      <p className="mb-1 text-body-sm text-content-secondary">Type of home</p>
      <Picker label="Type of home" list={HOMES} id={kind} onPick={setKind} />
      <p className="mb-1 mt-3 text-body-sm text-content-secondary">Plan</p>
      <Picker label="Plan" list={PLANS} id={plan} onPick={setPlan} />
      <svg viewBox={`0 0 ${COLS * Z} ${ROWS * Z}`} className="mx-auto mt-3 block w-full max-w-lg rounded" role="img" aria-label={`${num(g.land)} square miles of farmland are built over`}>
        {CELLS.map((c) => (
          <rect key={c.i} x={(c.i % COLS) * Z + 0.5} y={Math.floor(c.i / COLS) * Z + 0.5} width={Z - 1} height={Z - 1} rx="1"
            className={c.far <= TOWN ? 'fill-content-secondary' : g.used.has(c.i) ? 'fill-warning-500' : 'fill-success-900'} />
        ))}
        {plan === 'edge' && <circle cx={(COLS * Z) / 2} cy={(ROWS * Z) / 2} r={(EDGE + 0.6) * Z} fill="none" strokeWidth="2.5" strokeDasharray="7 4" className="stroke-content-primary" />}
      </svg>
      <Legend items={[['bg-content-secondary', 'old city'], ['bg-warning-500', 'new homes'], ['bg-success-900 border border-border-strong', 'farmland']]} />
      <Slider label="New homes" value={thousands} text={`${thousands},000`.replace(/^0,000$/, '0')} min={0} max={100} step={5} onChange={setThousands} />
      <Readout rows={[
        ['Homes per acre', `${h.perAcre} (${h.name})`],
        ['Farmland built over', `${num(g.land)} square miles`],
        ['Average trip downtown', g.trip ? `${num(g.trip, 1)} miles` : 'no new homes'],
        ['Homes that don’t fit', Math.round(g.out).toLocaleString('en-US')],
      ]}>
        <p>{!thousands ? 'Add new homes and see which land they take.'
          : g.out > 0 ? 'The land inside the boundary is full. Either homes get more expensive, or the city allows denser building, or it moves the boundary.'
            : plan === 'open' ? 'Builders jump over some land to find cheaper fields. This leapfrog growth makes long roads and pipes, and homes that you can only reach by car.'
              : 'The new homes stay next to the old city, and the farmland outside the boundary is safe.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The city is made up. Each square is a quarter of a square mile, and about a third of it is streets and parks.</p>
    </SimCard>
  );
}
