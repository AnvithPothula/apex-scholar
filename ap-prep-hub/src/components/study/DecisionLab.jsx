import React, { useState } from 'react';
import { Readout, SimCard, Slider } from './plot';

// A weighted decision grid for the PACED model, AP Business with Personal Finance 4.3.B. Original to Apex.
export const CRITERIA = [['cost', 'Low cost'], ['profit', 'Profit'], ['risk', 'Low risk'], ['mission', 'Fits the mission']];
export const OPTIONS = [
  { id: 'shop', label: 'Open a second shop', cost: 1, profit: 5, risk: 1, mission: 5 },
  { id: 'online', label: 'Sell cookies online', cost: 5, profit: 3, risk: 3, mission: 1 },
  { id: 'cafes', label: 'Sell bread to cafés', cost: 3, profit: 2, risk: 5, mission: 3 },
];

/** Total for each option: rating × weight, added over the criteria. Exported for tests. */
export function totals(weights) {
  const list = OPTIONS.map((o) => ({ ...o, total: CRITERIA.reduce((t, [k]) => t + o[k] * weights[k], 0) }));
  const top = Math.max(...list.map((o) => o.total));
  return list.map((o) => ({ ...o, best: o.total === top }));
}

export default function DecisionLab() {
  const [w, setW] = useState({ cost: 3, profit: 3, risk: 3, mission: 3 });
  const list = totals(w);
  const best = list.filter((o) => o.best);
  const max = 5 * CRITERIA.reduce((t, [k]) => t + w[k], 0);
  return (
    <SimCard title="Choose with a decision grid">
      <p className="mb-3 text-body-sm text-content-secondary">A neighborhood bakery wants to grow. It rated each option from 1 (poor) to 5 (great). You decide how much each criterion matters.</p>
      <table className="w-full text-body-sm">
        <thead><tr className="text-content-muted"><th className="py-1 pr-2 text-left font-medium">Option</th>{CRITERIA.map(([k, n]) => <th key={k} className="px-1 py-1 text-center font-medium">{n}</th>)}</tr></thead>
        <tbody>
          {list.map((o) => (
            <tr key={o.id} className="border-t border-border">
              <th scope="row" className={`py-2 pr-2 text-left font-medium ${o.best ? 'text-content-primary' : 'text-content-secondary'}`}>{o.label}</th>
              {CRITERIA.map(([k]) => <td key={k} className="px-1 text-center text-content-primary">{o[k]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="my-3 space-y-2">
        {list.map((o) => (
          <div key={o.id} className="text-body-sm">
            <div className="flex justify-between"><span className="text-content-secondary">{o.label}</span><span className="font-semibold text-content-primary">{o.total}</span></div>
            <div className="h-3 rounded bg-base-900 border border-border overflow-hidden"><span className={`block h-full transition-[width] duration-300 ${o.best ? 'bg-primary-400' : 'bg-content-muted'}`} style={{ width: `${(o.total / max) * 100}%` }} /></div>
          </div>
        ))}
      </div>
      {CRITERIA.map(([k, n]) => <Slider key={k} label={`How much does “${n.toLowerCase()}” matter?`} value={w[k]} text={String(w[k])} min={1} max={5} step={1} onChange={(v) => setW({ ...w, [k]: v })} />)}
      <Readout rows={[[best.length > 1 ? 'Tied for best' : 'Best option', best.map((o) => o.label).join(' / ')]]}>
        <p>Total = each rating × its weight, added up. {CRITERIA.map(([k]) => `${best[0][k]}×${w[k]}`).join(' + ')} = {best[0].total}.</p>
        <p>The ratings never changed. Only the priorities did. That’s why two good managers can choose differently from the same facts.</p>
      </Readout>
    </SimCard>
  );
}
