import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider } from './plot';
import { money } from './PricingLab';

// Quantitative and qualitative risk, and whether a control is worth its cost (AP Cybersecurity
// 2.1.D–E). The likelihood-and-impact idea follows Dan McCreary's "Risk Heat Map" MicroSim
// (Cybersecurity, CC BY-NC-SA 4.0), rebuilt with money so the cost of a control can be compared.
export const RISKS = {
  server: { label: 'Unlocked server room', chance: 10, loss: 150000, cost: 3000, cut: 90 },
  laptop: { label: 'Stolen laptop', chance: 30, loss: 2000, cost: 1200, cut: 50 },
  flood: { label: 'Flood', chance: 2, loss: 200000, cost: 25000, cut: 60 },
};

/** Exported for tests. chance and cut are percents, loss and cost are dollars. */
export function risk({ chance, loss, cost, cut }) {
  const before = (chance / 100) * loss;
  const after = before * (1 - cut / 100);
  const likely = chance >= 20;
  const high = loss >= 50000;
  const worth = before - after > cost;
  return { before, after, worth, rating: `${likely ? 'Likely' : 'Unlikely'}, ${high ? 'high' : 'low'} impact`, plan: worth ? 'Mitigate' : high ? 'Transfer' : 'Accept' };
}

const WHY = {
  Mitigate: 'The control saves more than it costs, so it is cost effective. Some risk is left over: that is the residual risk.',
  Transfer: 'This control costs more than it saves, but one loss would be huge. Insurance can take over the cost.',
  Accept: 'This control costs more than it saves, and the loss is small. The organization can accept the risk.',
};

export default function RiskLab({ preset = 'server' }) {
  const first = RISKS[preset] ? preset : 'server';
  const [id, setId] = useState(first);
  const [v, setV] = useState(RISKS[first]);
  const set = (k) => (n) => setV({ ...v, [k]: n });
  const r = risk(v);
  const top = Math.max(r.before, r.after + v.cost, 1);
  const Bar = ({ name, parts, total }) => (
    <div>
      <p className="flex justify-between text-body-sm text-content-secondary"><span>{name}</span><span className="text-content-primary">{money(total)}</span></p>
      <div className="flex h-5 rounded bg-base-900 overflow-hidden">{parts.map(([c, n]) => <div key={c} className={c} style={{ width: `${(100 * n) / top}%` }} />)}</div>
    </div>
  );
  return (
    <SimCard title="Is the control worth its cost?">
      <Picker label="Risk" list={Object.entries(RISKS).map(([k, x]) => ({ id: k, label: x.label }))} id={id} onPick={(k) => { setId(k); setV(RISKS[k]); }} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Chance each year" value={v.chance} text={`${v.chance}%`} onChange={set('chance')} min={1} max={60} step={1} />
        <Slider label="Loss if it happens" value={v.loss} text={money(v.loss)} onChange={set('loss')} min={1000} max={200000} step={1000} />
        <Slider label="Control cost each year" value={v.cost} text={money(v.cost)} onChange={set('cost')} min={200} max={30000} step={200} />
        <Slider label="Control cuts the chance by" value={v.cut} text={`${v.cut}%`} onChange={set('cut')} min={0} max={95} step={5} />
      </div>
      <div className="space-y-3 my-3">
        <Bar name="Yearly risk without the control" parts={[['bg-error-500', r.before]]} total={r.before} />
        <Bar name="Yearly risk and cost with it" parts={[['bg-error-500', r.after], ['bg-accent-500', v.cost]]} total={r.after + v.cost} />
      </div>
      <Legend items={[['bg-error-500', 'Risk'], ['bg-accent-500', 'Cost of the control']]} />
      <Readout rows={[['Rating in words', r.rating], ['The control saves', money(r.before - r.after)], ['Residual risk', money(r.after)], ['Sensible choice', r.plan]]}><p>{WHY[r.plan]}</p></Readout>
    </SimCard>
  );
}
