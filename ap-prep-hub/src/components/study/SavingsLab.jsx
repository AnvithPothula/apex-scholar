import React, { useState } from 'react';
import { curve, Legend, makePlot, num, Plot, Readout, SimCard, Slider } from './plot';
import { money, shortMoney } from './PricingLab';

/** Savings after `years`: interest added monthly, one deposit at the end of each month. `real` is in today's dollars. */
export function savings({ start, monthly, rate, inflation }, years) {
  const r = rate / 1200;
  const n = years * 12;
  const growth = (1 + r) ** n;
  const balance = start * growth + (r ? (monthly * (growth - 1)) / r : monthly * n);
  const put = start + monthly * n;
  return { balance, put, interest: balance - put, real: balance / (1 + inflation / 100) ** years };
}

/** The next round number (1, 2 or 5 and zeros) at or above v, for an axis that doesn't jump on every change. */
export const roundUp = (v) => {
  const ten = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 5, 10].map((k) => k * ten).find((k) => k >= v);
};

/** Saving a little each month: the balance, what was put in, and what it will buy after inflation. */
export default function SavingsLab() {
  const [v, setV] = useState({ start: 500, monthly: 50, rate: 4, inflation: 3 });
  const [years, setYears] = useState(10);
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const end = savings(v, years);
  const p = makePlot([0, years], [0, roundUp(Math.max(end.balance, 100) * 1.02)]);
  return (
    <SimCard title="Grow your savings">
      <Plot p={p} label={`Savings over ${years} years. The balance ends at ${money(end.balance)}, which buys what ${money(end.real)} buys today.`}
        xName="years" yName="dollars" yFmt={shortMoney}>
        <path d={curve(p, (t) => savings(v, t).put)} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-content-muted" />
        <path d={curve(p, (t) => savings(v, t).real)} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
        <path d={curve(p, (t) => savings(v, t).balance)} fill="none" strokeWidth="2.5" className="stroke-success-400" />
      </Plot>
      <Legend items={[['bg-success-400', 'balance'], ['bg-warning-400', 'balance in today\'s dollars'], ['bg-content-muted', 'what you put in']]} />
      <Slider label="Starting savings" value={v.start} text={money(v.start)} min={0} max={5000} step={100} onChange={set('start')} />
      <Slider label="Added each month" value={v.monthly} text={money(v.monthly)} min={0} max={300} step={10} onChange={set('monthly')} />
      <Slider label="Interest rate" value={v.rate} text={`${num(v.rate)}%`} min={0} max={8} step={0.5} onChange={set('rate')} />
      <Slider label="Inflation" value={v.inflation} text={`${num(v.inflation)}%`} min={0} max={8} step={0.5} onChange={set('inflation')} />
      <Slider label="Years" value={years} text={String(years)} min={1} max={40} step={1} onChange={setYears} />
      <Readout rows={[['You put in', money(end.put)], ['Interest earned', money(end.interest)], ['Balance', money(end.balance)], ['In today\'s dollars', money(end.real)]]}>
        <p>{end.put === 0 ? 'Nothing saved yet. Add a starting amount or a monthly deposit.'
          : v.inflation === 0 ? 'With no inflation, every dollar keeps its purchasing power.'
            : v.rate > v.inflation ? 'Interest is above inflation, so a dollar you save buys more later than it would today.'
              : v.rate === v.inflation ? 'Interest about keeps up with inflation, so a dollar you save buys about as much later as it would today.'
                : 'Interest is below inflation. The balance rises, but a dollar you save buys less later than it would today.'}</p>
        {v.rate > v.inflation && end.real < end.put && <p>The total in today&apos;s dollars is still below what you put in, because later deposits are made with dollars that already buy less.</p>}
      </Readout>
    </SimCard>
  );
}
