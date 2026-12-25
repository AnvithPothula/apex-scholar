import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// Overuse of an open-access resource, AP Micro 6.3. Built from the "Tragedy of
// the Commons" MicroSim in Dan McCreary's "Economics Course" (CC BY-NC-SA 4.0).
// The fish numbers are made up.

export const YEARS = 20;
export const LIMIT = 14; // thousand fish a year, for all boats together
const WANT = 3; // thousand fish a year for each boat
export const RULES = [{ id: 'open', label: 'Open access' }, { id: 'limit', label: 'Shared catch limit' }];

/** Fish left each year and the total caught. Exported for tests. */
export function fishery({ boats, rule = 'open' }) {
  let stock = 100;
  let caught = 0;
  const rows = [{ year: 0, stock, catch: 0 }];
  for (let year = 1; year <= YEARS; year += 1) {
    const take = Math.min(stock, rule === 'limit' ? Math.min(LIMIT, boats * WANT) : boats * WANT);
    stock -= take;
    stock = Math.min(100, stock + 0.6 * stock * (1 - stock / 100));
    if (stock < 1) stock = 0;
    caught += take;
    rows.push({ year, stock, catch: take });
  }
  return { rows, caught, gone: rows.find((r) => r.stock === 0)?.year ?? null };
}

const p = makePlot([-1, 21], [-12, 112], 320, 200);
const path = (rows) => rows.map((r, i) => `${i ? 'L' : 'M'}${p.X(r.year).toFixed(1)},${p.Y(r.stock).toFixed(1)}`).join('');

export default function CommonsLab() {
  const [boats, setBoats] = useState(8);
  const [rule, setRule] = useState('open');
  const now = fishery({ boats, rule });
  const other = fishery({ boats, rule: rule === 'open' ? 'limit' : 'open' });
  const end = now.rows[YEARS].stock;
  return (
    <SimCard title="the shared fishery">
      <Picker label="Rule" list={RULES} id={rule} onPick={setRule} />
      <Plot p={p} size="max-w-lg" xName="year" yName="fish (1,000s)" label={`${num(end, 0)} thousand fish left after ${YEARS} years with ${boats} boats`}>
        <path d={path(other.rows)} fill="none" strokeWidth="2" strokeDasharray="3 4" className="stroke-content-muted" />
        <path d={path(now.rows)} fill="none" strokeWidth="3" className="stroke-primary-400" />
        {now.rows.map((r) => <circle key={r.year} cx={p.X(r.year)} cy={p.Y(r.stock)} r="2.5" className="fill-primary-400" />)}
      </Plot>
      <Legend items={[['bg-primary-400', RULES.find((r) => r.id === rule).label.toLowerCase()], ['bg-content-muted', rule === 'open' ? 'with a shared limit' : 'with open access']]} />
      <Slider label="Boats" value={boats} text={String(boats)} min={1} max={12} step={1} onChange={setBoats} />
      <Readout rows={[
        ['Fish left after 20 years', `${num(end, 0)} thousand`],
        ['Total caught in 20 years', `${num(now.caught, 0)} thousand`],
        ['Caught per boat', `${num(now.caught / boats, 1)} thousand`],
      ]}>
        <p>{now.gone ? `The fish are gone in year ${now.gone}. Each boat gained the full value of every fish it caught, but the cost, fewer fish later, fell on all ${boats} boats.`
          : rule === 'limit' ? 'The limit keeps the catch near what the fish can replace, so there are still fish to catch every year.'
            : boats * WANT <= LIMIT ? 'With this few boats, the fish can replace what is caught. Add more boats.'
              : 'The stock is under pressure. Add another boat and watch.'}</p>
      </Readout>
      <p className="text-caption text-content-muted mt-2">Each boat catches 3,000 fish a year if it can. The limit is 14,000 a year for all boats together. Made-up numbers.</p>
    </SimCard>
  );
}
