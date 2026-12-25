import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// Compensation plans, AP Business with Personal Finance 4.1.D. Original to Apex.
export const PLANS = [
  { id: 'hourly', label: 'Hourly wage', rule: '$18 an hour', pay: (h) => 18 * h },
  { id: 'salary', label: 'Salary', rule: '$800 a week', pay: () => 800 },
  { id: 'commission', label: 'Commission', rule: '10% of sales', pay: (h, s) => 0.1 * h * s },
  { id: 'mix', label: 'Wage + commission', rule: '$10 an hour + 4% of sales', pay: (h, s) => 10 * h + 0.04 * h * s },
];
export const MIN_WAGE = 7.25; // U.S. federal minimum

/** One week at a store: pay, sales, and pay as a share of sales. Exported for tests. */
export function week(plan, hours, rate) {
  const pay = PLANS.find((p) => p.id === plan).pay(hours, rate);
  const sales = hours * rate;
  return { pay, sales, share: sales ? (pay / sales) * 100 : null, low: pay / hours < MIN_WAGE - 1e-9 };
}
const COLOR = { hourly: ['stroke-info-400', 'bg-info-400'], salary: ['stroke-success-400', 'bg-success-400'], commission: ['stroke-warning-400', 'bg-warning-400'], mix: ['stroke-error-400', 'bg-error-400'] };
const p = makePlot([-22, 430], [-170, 1850], 320, 200);
const WHY = {
  hourly: 'Pay depends on hours, not on sales. It’s easy to predict, but it gives no extra reward for selling more.',
  salary: 'Pay is the same every week, even when hours or sales change. The business carries the risk of a slow week.',
  commission: 'Pay rises and falls with sales. It motivates people to sell, but the worker carries the risk of a slow week.',
  mix: 'The wage gives a steady base, and the commission rewards selling. Many stores use a mix like this.',
};

export default function PayLab() {
  const [plan, setPlan] = useState('hourly');
  const [hours, setHours] = useState(40);
  const [rate, setRate] = useState(150);
  const r = week(plan, hours, rate);
  const order = [...PLANS].sort((a, b) => b.pay(hours, rate) - a.pay(hours, rate));
  return (
    <SimCard title="How should the store pay?">
      <Picker label="Pay plan" list={PLANS} id={plan} onPick={setPlan} />
      <p className="mb-2 text-body-sm text-content-secondary">This plan pays <strong className="text-content-primary">{PLANS.find((x) => x.id === plan).rule}</strong>.</p>
      <Plot p={p} xName="sales per hour ($)" yName="weekly pay ($)" label={`Weekly pay under four plans. This plan pays $${num(r.pay, 0)}.`}>
        {PLANS.map((x) => (
          <line key={x.id} x1={p.X(0)} y1={p.Y(x.pay(hours, 0))} x2={p.X(400)} y2={p.Y(x.pay(hours, 400))} strokeWidth={x.id === plan ? 4 : 1.5} strokeOpacity={x.id === plan ? 1 : 0.55} className={COLOR[x.id][0]} />
        ))}
        <circle cx={p.X(rate)} cy={p.Y(r.pay)} r="5" className="fill-content-primary" />
      </Plot>
      <Legend items={PLANS.map((x) => [COLOR[x.id][1], x.label.toLowerCase()])} />
      <Slider label="Hours worked this week" value={hours} text={String(hours)} min={10} max={40} step={5} onChange={setHours} />
      <Slider label="Sales per hour" value={rate} text={`$${rate}`} min={0} max={400} step={10} onChange={setRate} />
      <Readout rows={[
        ['Weekly pay', `$${num(r.pay, 0)}`],
        ['Weekly sales', `$${num(r.sales, 0)}`],
        ['Pay per hour', `$${(r.pay / hours).toFixed(2)}`],
        ['Pays most right now', order[0].label.toLowerCase()],
      ]}>
        <p>{WHY[plan]}</p>
        {r.low && <p>This is less than the federal minimum wage of $7.25 an hour, so the store would have to pay more.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">One salesperson at a made-up phone store. Benefits and taxes aren’t included.</p>
    </SimCard>
  );
}
