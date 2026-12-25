import React, { useState } from 'react';
import { Readout, SimCard, Slider } from './plot';
import { money } from './PricingLab';

const FROM_ADS = 200;

/** `refer`: friends each 10 customers bring in. Lifetime value counts what a customer spends, as the CED does. */
export function customerValue({ spend, refer, order, perYear, years }) {
  const customers = FROM_ADS * (1 + refer / 10);
  return { customers, cac: spend / customers, ltv: order * perYear * years };
}

/** Customer acquisition cost against customer lifetime value for a small coffee shop. */
export default function CustomerValueLab() {
  const [v, setV] = useState({ spend: 6000, refer: 2, order: 6, perYear: 4, years: 1 });
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const { customers, cac, ltv } = customerValue(v);
  const top = Math.max(cac, ltv);
  const bars = [['Cost to win one customer', cac, 'bg-warning-500'], ['Lifetime value of one customer', ltv, 'bg-success-500']];
  return (
    <SimCard title="What is a customer worth?">
      <p className="text-body-sm text-content-secondary mb-3">A coffee shop&apos;s ads bring in {FROM_ADS} new customers. Good service makes them return and tell friends.</p>
      <div className="space-y-3">
        {bars.map(([label, amount, fill]) => (
          <div key={label}>
            <p className="flex justify-between gap-2 text-body-sm text-content-secondary"><span>{label}</span><span className="font-semibold text-content-primary">{money(amount, 2)}</span></p>
            <div className="h-4 rounded bg-base-800"><div className={`h-4 rounded transition-[width] duration-300 ${fill}`} style={{ width: `${Math.max(1, (amount / top) * 100)}%` }} /></div>
          </div>
        ))}
      </div>
      <Slider label="Marketing, advertising and sales costs" value={v.spend} text={money(v.spend)} min={1000} max={12000} step={500} onChange={set('spend')} />
      <Slider label="Friends every 10 customers refer" value={v.refer} text={String(v.refer)} min={0} max={20} step={1} onChange={set('refer')} />
      <Slider label="Spent per visit" value={v.order} text={money(v.order)} min={2} max={20} step={1} onChange={set('order')} />
      <Slider label="Visits a year" value={v.perYear} text={String(v.perYear)} min={1} max={100} step={1} onChange={set('perYear')} />
      <Slider label="Years they stay" value={v.years} text={String(v.years)} min={1} max={10} step={1} onChange={set('years')} />
      <Readout rows={[['New customers', customers.toLocaleString('en-US')], ['Acquisition cost', `${money(v.spend)} ÷ ${customers.toLocaleString('en-US')} = ${money(cac, 2)}`], ['Lifetime value', `${money(v.order)} × ${v.perYear} × ${v.years} = ${money(ltv)}`]]}>
        <p>{ltv <= cac
          ? 'Winning a customer costs at least as much as that customer ever spends. Try more referrals, more visits or more years.'
          : `Each customer spends ${money(ltv - cac, 2)} more than it cost to win them. The coffee costs money to make too, so not all of that is profit.`}</p>
      </Readout>
    </SimCard>
  );
}
