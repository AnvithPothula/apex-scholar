import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, num } from './plot';
import { money } from './PricingLab';

// 2026 federal figures for one single filer (IRS IR-2025-103). Update once a year. Original to Apex.
export const STANDARD_DEDUCTION = 16100;
export const BRACKETS = [[0, 0.1], [12400, 0.12], [50400, 0.22], [105700, 0.24], [201775, 0.32]];
const PAYROLL = 0.0765; // Social Security 6.2% + Medicare 1.45%, the employee's half

/** One year of pay. Retirement savings (% of pay) skip income tax; health premiums ($ a month) skip payroll tax too. */
export function paycheck({ salary, retire, health, state }) {
  const saved = (salary * retire) / 100;
  const premium = Math.min(health * 12, salary);
  const taxable = Math.max(0, salary - saved - premium - STANDARD_DEDUCTION);
  const layers = BRACKETS.map(([from, rate], i) => {
    const to = BRACKETS[i + 1]?.[0] ?? Infinity;
    const inside = Math.max(0, Math.min(taxable, to) - from);
    return { from, to, rate, inside, tax: inside * rate };
  });
  const federal = layers.reduce((a, l) => a + l.tax, 0);
  const payroll = (salary - premium) * PAYROLL;
  const stateTax = (taxable * state) / 100;
  return { saved, premium, taxable, layers, federal, payroll, stateTax, net: salary - saved - premium - federal - payroll - stateTax };
}

export default function PaycheckLab() {
  const [v, setV] = useState({ salary: 60000, retire: 5, health: 100, state: 4 });
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const r = paycheck(v);
  const without = paycheck({ ...v, retire: 0 });
  const top = [...r.layers].reverse().find((l) => l.inside > 0);
  const parts = [
    ['take-home pay', 'bg-success-400', r.net], ['federal income tax', 'bg-error-400', r.federal], ['Social Security and Medicare', 'bg-warning-400', r.payroll],
    ['state income tax', 'bg-info-400', r.stateTax], ['retirement and health', 'bg-content-muted', r.saved + r.premium],
  ];
  return (
    <SimCard title="Where does the paycheck go?">
      <div role="img" aria-label={`Of ${money(v.salary)} a year, take-home pay is ${money(r.net)}.`} className="mb-2 flex h-7 overflow-hidden rounded">
        {parts.map(([name, cls, x]) => <span key={name} className={`${cls} transition-[width] duration-300`} style={{ width: `${(x / v.salary) * 100}%` }} />)}
      </div>
      <Legend items={parts.map(([name, cls]) => [cls, name])} />
      <p className="mb-1 mt-3 text-body-sm font-medium text-content-primary">Federal income tax fills one layer at a time</p>
      {r.layers.slice(0, 4).map((l) => (
        <div key={l.rate} className="mb-1.5 grid grid-cols-[2.75rem_1fr_4rem] items-center gap-2 text-caption text-content-secondary">
          <span>{num(l.rate * 100, 0)}%</span>
          <span className="block h-3 overflow-hidden rounded-sm bg-base-750">
            <span className="block h-full bg-error-400 transition-[width] duration-300" style={{ width: `${(l.inside / (l.to - l.from)) * 100}%` }} />
          </span>
          <span className="text-right text-content-primary">{money(l.tax)}</span>
        </div>
      ))}
      <Slider label="Yearly pay" value={v.salary} text={money(v.salary)} min={20000} max={150000} step={1000} onChange={set('salary')} />
      <Slider label="Saved for retirement" value={v.retire} text={`${v.retire}%`} min={0} max={15} step={1} onChange={set('retire')} />
      <Slider label="Health insurance a month" value={v.health} text={money(v.health)} min={0} max={400} step={20} onChange={set('health')} />
      <Slider label="State income tax" value={v.state} text={`${v.state}%`} min={0} max={9} step={1} onChange={set('state')} />
      <Readout rows={[
        ['Gross pay a month', money(v.salary / 12)],
        ['Net pay a month', money(r.net / 12)],
        ['Taxable income (year)', money(r.taxable)],
        ['Highest layer reached', top ? `${num(top.rate * 100, 0)}%` : 'none'],
        ['Federal tax ÷ gross pay', `${num((r.federal / v.salary) * 100, 1)}%`],
      ]}>
        <p>{top ? 'Only the money inside a layer is taxed at that layer’s rate. That’s why the share of the whole paycheck is lower than the highest rate.' : 'The standard deduction and pretax savings cover all of this pay, so no federal income tax is due.'}</p>
        {v.retire > 0 && without.taxable > 0 && <p>Saving {money(r.saved / 12)} a month lowers take-home pay by only {money((without.net - r.net) / 12)}, because the savings are pretax.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">2026 federal rates for one single person with the $16,100 standard deduction. State tax is simplified to one rate.</p>
    </SimCard>
  );
}
