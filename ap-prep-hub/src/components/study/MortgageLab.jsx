import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';
import { money, shortMoney } from './PricingLab';
import { roundUp } from './SavingsLab';

/** Fixed-rate mortgage: monthly payment, total interest, and each year's split. Original to Apex. */
export function mortgage({ price, down, rate, years }) {
  const loan = price * (1 - down / 100);
  const r = rate / 1200;
  const n = years * 12;
  const payment = (loan * r) / (1 - (1 + r) ** -n);
  let left = loan;
  const split = Array.from({ length: years }, () => {
    let interest = 0;
    for (let m = 0; m < 12; m++) { interest += left * r; left -= payment - left * r; }
    return { interest, principal: payment * 12 - interest };
  });
  return { loan, payment, interest: payment * n - loan, split };
}
const TERMS = [{ id: 15, label: '15 years' }, { id: 30, label: '30 years' }];

export default function MortgageLab() {
  const [years, setYears] = useState(30);
  const [v, setV] = useState({ price: 300000, down: 20, rate: 6 });
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const m = mortgage({ ...v, years });
  const other = mortgage({ ...v, years: 45 - years });
  const top = roundUp(m.payment * 12);
  const p = makePlot([-years * 0.15, years * 1.12], [-top * 0.13, top * 1.12], 320, 200);
  const w = p.X(1) - p.X(0);
  return (
    <SimCard title="What does a mortgage cost?">
      <Picker label="Repayment period" list={TERMS} id={years} onPick={setYears} />
      <Plot p={p} xName="year" yName="paid in a year ($)" yFmt={shortMoney} label={`Each year’s payments split into interest and principal for ${years} years. The monthly payment is ${money(m.payment)}.`}>
        {m.split.map((s, i) => (
          <g key={i}>
            <rect x={p.X(i) + w * 0.12} width={w * 0.76} y={p.Y(s.principal)} height={p.Y(0) - p.Y(s.principal)} className="fill-success-400" />
            <rect x={p.X(i) + w * 0.12} width={w * 0.76} y={p.Y(s.principal + s.interest)} height={p.Y(0) - p.Y(s.interest)} className="fill-error-400" />
          </g>
        ))}
      </Plot>
      <Legend items={[['bg-error-400', 'interest'], ['bg-success-400', 'pays down the loan']]} />
      <Slider label="Home price" value={v.price} text={money(v.price)} min={100000} max={600000} step={10000} onChange={set('price')} />
      <Slider label="Down payment" value={v.down} text={`${v.down}%`} min={0} max={50} step={5} onChange={set('down')} />
      <Slider label="Interest rate" value={v.rate} text={`${num(v.rate)}%`} min={2} max={10} step={0.5} onChange={set('rate')} />
      <Readout rows={[
        ['Down payment', money(v.price - m.loan)],
        ['Loan', money(m.loan)],
        ['Monthly payment', money(m.payment)],
        ['Total interest', money(m.interest)],
      ]}>
        <p>{years === 30
          ? `Over 15 years, you’d pay ${money(other.payment)} a month but save ${money(m.interest - other.interest)} of interest.`
          : `Over 30 years, you’d pay only ${money(other.payment)} a month but ${money(other.interest - m.interest)} more interest.`}</p>
        <p>{m.split[0].interest > m.split[0].principal ? 'Early payments are mostly interest because the loan is still large.' : 'The interest part gets smaller every year as the loan shrinks.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Fixed rate, and both periods use the same rate. Lenders often charge less for 15 years. Property tax and insurance are extra.</p>
    </SimCard>
  );
}
