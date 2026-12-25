import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

// KPIs against benchmarks, AP Business with Personal Finance 4.2. Original to Apex.
const SOLD = 500; // shirts a month
const OTHER = 3000; // operating expenses besides marketing
export const BENCH = [
  { id: 'last', label: 'Last year', about: 'the shop’s own numbers from last year', gross: 50, operating: 6, cac: 18 },
  { id: 'industry', label: 'Industry average', about: 'the average for similar shops', gross: 58, operating: 12, cac: 30 },
];

/** Monthly KPIs for a T-shirt shop. Exported for tests. */
export function kpis({ price, cost, marketing, customers }) {
  const revenue = price * SOLD;
  const grossProfit = revenue - cost * SOLD;
  const profit = grossProfit - OTHER - marketing;
  return { revenue, grossProfit, profit, gross: (grossProfit / revenue) * 100, operating: (profit / revenue) * 100, cac: marketing / customers };
}
const ROWS = [
  { key: 'gross', name: 'Gross profit margin', show: (v) => `${num(v, 0)}%`, max: 80, up: true },
  { key: 'operating', name: 'Operating profit margin', show: (v) => `${num(v, 0)}%`, max: 60, up: true },
  { key: 'cac', name: 'Customer acquisition cost', show: (v) => `$${num(v, 0)}`, max: 100, up: false },
];
/** 'better', 'worse' or 'same', compared as shown (whole numbers). For acquisition cost, lower is better. Exported for tests. */
export function judge(key, value, bench) {
  const gap = (Math.round(value) - bench) * (ROWS.find((r) => r.key === key).up ? 1 : -1);
  return gap > 0 ? 'better' : gap < 0 ? 'worse' : 'same';
}
const TONE = { better: ['bg-success-400', 'text-success-400'], worse: ['bg-error-400', 'text-error-400'], same: ['bg-info-400', 'text-info-400'] };

export default function KpiLab() {
  const [bench, setBench] = useState('last');
  const [price, setPrice] = useState(20);
  const [cost, setCost] = useState(9);
  const [marketing, setMarketing] = useState(1500);
  const [customers, setCustomers] = useState(60);
  const k = kpis({ price, cost, marketing, customers });
  const b = BENCH.find((x) => x.id === bench);
  const worse = ROWS.filter((r) => judge(r.key, k[r.key], b[r.key]) === 'worse');
  return (
    <SimCard title="Read the dashboard">
      <Picker label="Compare with" list={BENCH} id={bench} onPick={setBench} />
      <ul className="my-3 space-y-3">
        {ROWS.map((r) => {
          const v = k[r.key];
          const j = judge(r.key, v, b[r.key]);
          return (
            <li key={r.key} className="text-body-sm">
              <div className="flex justify-between gap-3">
                <span className="text-content-secondary">{r.name}</span>
                <span className="font-semibold text-content-primary whitespace-nowrap">{r.show(v)} <span className={TONE[j][1]}>{j}</span></span>
              </div>
              <div className="relative mt-1 h-3 rounded bg-base-900 border border-border overflow-hidden">
                <span className={`absolute inset-y-0 left-0 ${TONE[j][0]}`} style={{ width: `${Math.min(100, Math.max(0, (v / r.max) * 100))}%` }} />
                <span className="absolute inset-y-0 w-0.5 bg-content-primary" style={{ left: `${(b[r.key] / r.max) * 100}%` }} />
              </div>
              <p className="text-caption text-content-muted">Benchmark: {r.show(b[r.key])}. {r.up ? 'Higher' : 'Lower'} is better.</p>
            </li>
          );
        })}
      </ul>
      <Slider label="Price of a shirt" value={price} text={`$${price}`} min={12} max={30} step={1} onChange={setPrice} />
      <Slider label="Cost to make a shirt" value={cost} text={`$${cost}`} min={5} max={12} step={1} onChange={setCost} />
      <Slider label="Marketing this month" value={marketing} text={`$${num(marketing, 0)}`} min={500} max={3000} step={100} onChange={setMarketing} />
      <Slider label="New customers" value={customers} text={String(customers)} min={30} max={150} step={5} onChange={setCustomers} />
      <Readout rows={[
        ['Revenue', `$${num(k.revenue, 0)}`],
        ['Gross profit', `$${num(k.grossProfit, 0)}`],
        ['Operating profit', `${k.profit < 0 ? '−' : ''}$${num(Math.abs(k.profit), 0)}`],
      ]}>
        <p>The line on each bar is the benchmark: {b.about}.</p>
        <p>{worse.length ? `Look into: ${worse.map((r) => r.name.toLowerCase()).join(', ')}.` : 'Every KPI meets this benchmark. Now try the other one.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A made-up shop that sells {SOLD} shirts a month and has ${num(OTHER, 0)} of other operating expenses. In real life, a higher price would usually lower sales.</p>
    </SimCard>
  );
}
