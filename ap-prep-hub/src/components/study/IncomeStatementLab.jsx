import React, { useState } from 'react';
import { num, Readout, SimCard, Slider } from './plot';
import { money } from './PricingLab';

/** An income statement from the top line down. Taxes are due only on positive pretax income. */
export function incomeStatement({ revenue, cogs, operating, interest, taxRate }) {
  const gross = revenue - cogs;
  const operatingProfit = gross - operating;
  const pretax = operatingProfit - interest;
  const tax = Math.max(0, (pretax * taxRate) / 100);
  return { gross, operatingProfit, pretax, tax, net: pretax - tax };
}

const dollars = (v) => money(v, Number.isInteger(v) ? 0 : 2);

/** Which part of the business to look at first. */
export function diagnose(v) {
  const s = incomeStatement(v);
  if (s.gross <= 0) return 'Direct costs use up all the revenue. The price is too low or the product costs too much to make.';
  if (s.operatingProfit < 0) return 'Each sale earns a gross profit, but not enough to cover operating expenses. Look at rent, salaries and marketing.';
  if (s.pretax < 0) return 'The business covers its own costs, but interest on its loans pushes it into a loss.';
  if (s.net === 0) return 'The business breaks even: nothing is left for the owners.';
  return `Out of every $100 of revenue, about ${money((s.net / v.revenue) * 100)} ends up as net profit for the owners.`;
}

/** Change a bakery's revenue and costs and watch gross, operating and net profit. All values in thousands. */
export default function IncomeStatementLab() {
  const [v, setV] = useState({ revenue: 400, cogs: 160, operating: 150, interest: 10, taxRate: 25 });
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const s = incomeStatement(v);
  // [name, amount, where its bar starts, color]; totals start at zero and costs hang from the total above.
  const lines = [
    ['Revenue', v.revenue, 0, 'bg-info-500', true],
    ['Cost of goods sold', -v.cogs, s.gross, 'bg-error-500'],
    ['Gross profit', s.gross, 0, 'bg-success-500', true],
    ['Operating expenses', -v.operating, s.operatingProfit, 'bg-error-500'],
    ['Operating profit', s.operatingProfit, 0, 'bg-success-500', true],
    ['Interest', -v.interest, s.pretax, 'bg-error-500'],
    ['Pretax income', s.pretax, 0, 'bg-success-500', true],
    ['Taxes', -s.tax, s.net, 'bg-error-500'],
    ['Net profit', s.net, 0, 'bg-success-500', true],
  ];
  const low = Math.min(0, s.gross, s.operatingProfit, s.pretax);
  const at = (x) => ((x - low) / (v.revenue - low)) * 100;
  const margin = (x) => `${num((x / v.revenue) * 100, 1)}%`;
  return (
    <SimCard title="Read down an income statement">
      <p className="text-body-sm text-content-secondary mb-3">A bakery&apos;s year, in thousands of dollars.</p>
      <div className="space-y-1.5">
        {lines.map(([name, amount, from, fill, total]) => {
          const a = total ? Math.min(0, amount) : from;
          const b = total ? Math.max(0, amount) : from - amount;
          return (
            <div key={name} className="grid grid-cols-[8.5rem_1fr_3.75rem] wide:grid-cols-[11rem_1fr_4.5rem] items-center gap-2 text-body-sm">
              <span className={total ? 'font-semibold text-content-primary' : 'text-content-secondary pl-3'}>{name}</span>
              <span className="relative h-4 rounded bg-base-800" aria-hidden="true">
                <span className={`absolute inset-y-0 rounded-sm transition-all duration-300 ${total && amount < 0 ? 'bg-warning-500' : fill}`} style={{ left: `${at(a)}%`, width: amount ? `${Math.max(0.5, at(b) - at(a))}%` : 0 }} />
              </span>
              <span className={`text-right ${total ? 'font-semibold text-content-primary' : 'text-content-secondary'}`}>{dollars(amount)}</span>
            </div>
          );
        })}
      </div>
      <Slider label="Revenue" value={v.revenue} text={money(v.revenue)} min={100} max={600} step={10} onChange={set('revenue')} />
      <Slider label="Cost of goods sold" value={v.cogs} text={money(v.cogs)} min={20} max={400} step={10} onChange={set('cogs')} />
      <Slider label="Operating expenses" value={v.operating} text={money(v.operating)} min={20} max={400} step={10} onChange={set('operating')} />
      <Slider label="Interest" value={v.interest} text={money(v.interest)} min={0} max={80} step={5} onChange={set('interest')} />
      <Slider label="Tax rate" value={v.taxRate} text={`${v.taxRate}%`} min={0} max={40} step={5} onChange={set('taxRate')} />
      <Readout rows={[['Gross profit margin', margin(s.gross)], ['Operating profit margin', margin(s.operatingProfit)], ['Net profit margin', margin(s.net)]]}>
        <p>{diagnose(v)}</p>
      </Readout>
    </SimCard>
  );
}
