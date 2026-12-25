import React, { useState } from 'react';
import { Legend, makePlot, num, Plot, Readout, SimCard, Slider } from './plot';
import { money, shortMoney } from './PricingLab';

const MONTHS = 12;
const FIRST = 20000; // sales in month 1

/**
 * A new business's first year. Costs are paid in the month of the sale;
 * customers pay `wait` months later. Profit counts a sale when it is made.
 */
export function cashFlow({ cash, wait, growth, cost }) {
  const sales = Array.from({ length: MONTHS }, (_, i) => FIRST * (1 + growth / 100) ** i);
  let balance = cash;
  let profit = 0;
  return sales.map((s, i) => {
    const inflow = i >= wait ? sales[i - wait] : 0;
    const outflow = (s * cost) / 100;
    balance += inflow - outflow;
    profit += s - outflow;
    return { inflow, outflow, balance, profit };
  });
}

/** A profitable business can still run out of cash while it waits for customers to pay. */
export default function CashFlowLab() {
  const [v, setV] = useState({ cash: 20000, wait: 2, growth: 5, cost: 80 });
  const set = (key) => (x) => setV({ ...v, [key]: x });
  const year = cashFlow(v);
  const end = year[MONTHS - 1];
  const dry = year.findIndex((m) => m.balance < 0);
  const lowest = Math.min(v.cash, ...year.map((m) => m.balance));
  const all = [0, v.cash, ...year.flatMap((m) => [m.balance, m.profit])];
  const lo = Math.min(...all);
  const hi = Math.max(...all, 1000);
  const p = makePlot([0, MONTHS], [lo < 0 ? lo * 1.15 : 0, hi * 1.15]);
  const line = (key, from) => [from, ...year.map((m) => m[key])].map((y, i) => `${i ? 'L' : 'M'}${p.X(i).toFixed(1)},${p.Y(y).toFixed(1)}`).join('');
  return (
    <SimCard title="Profit or cash?">
      <p className="text-body-sm text-content-secondary mb-3">A new business sells {money(FIRST)} of furniture in its first month. It pays its costs right away, but customers can take months to pay.</p>
      <Plot p={p} label={`Cash and total profit over 12 months. Cash ${dry >= 0 ? `falls below zero in month ${dry + 1}` : 'never falls below zero'}.`}
        xName="month" yName="dollars" yFmt={shortMoney}>
        <path d={line('profit', 0)} fill="none" strokeWidth="2.5" strokeDasharray="6 4" className="stroke-info-400" />
        <path d={line('balance', v.cash)} fill="none" strokeWidth="2.5" className="stroke-success-400" />
        {year.map((m, i) => <circle key={i} cx={p.X(i + 1)} cy={p.Y(m.balance)} r="3.5" className={m.balance < 0 ? 'fill-error-400' : 'fill-success-400'} />)}
      </Plot>
      <Legend items={[['bg-success-400', 'cash in the bank'], ['bg-info-400', 'total profit so far']]} />
      <Slider label="Starting cash" value={v.cash} text={money(v.cash)} min={0} max={100000} step={5000} onChange={set('cash')} />
      <Slider label="Months until customers pay" value={v.wait} text={String(v.wait)} min={0} max={4} step={1} onChange={set('wait')} />
      <Slider label="Sales growth a month" value={v.growth} text={`${num(v.growth)}%`} min={0} max={20} step={1} onChange={set('growth')} />
      <Slider label="Costs for each $100 of sales" value={v.cost} text={money(v.cost)} min={50} max={110} step={5} onChange={set('cost')} />
      <Readout rows={[['Profit for the year', money(end.profit)], ['Cash at the end', money(end.balance)], ['Lowest cash', money(lowest)], ['Out of cash', dry >= 0 ? `Month ${dry + 1}` : 'No']]}>
        <p>{dry >= 0 && end.profit > 0 ? 'The business is profitable but can\'t pay its bills. It could collect from customers sooner, pay suppliers later, or raise more cash.'
          : dry >= 0 ? 'Costs are at least as high as sales, so more cash only delays the problem.'
            : end.profit <= 0 ? 'Cash lasts for now, but the business isn\'t making a profit.'
              : v.wait === 0 ? 'Customers pay right away, so cash rises along with profit.'
                : 'Cash covers the wait for customers to pay.'}</p>
      </Readout>
    </SimCard>
  );
}
