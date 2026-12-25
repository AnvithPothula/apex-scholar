import React, { useState } from 'react';
import { makePlot, num, Plot, Readout, SimCard, Slider } from './plot';
import { money, shortMoney } from './PricingLab';
import { roundUp } from './SavingsLab';

const EXTRA = 25;

/** Pay a card off with the same payment every month and no new purchases. `months` is null if the debt never shrinks. */
export function payOff(balance, apr, payment) {
  const r = apr / 1200;
  if (payment <= balance * r + 1e-9) return { months: null, interest: null, path: [balance, balance] };
  const path = [balance];
  let owed = balance;
  let interest = 0;
  while (owed > 0.005) {
    interest += owed * r;
    owed = Math.max(0, owed * (1 + r) - payment);
    path.push(owed);
  }
  return { months: path.length - 1, interest, path };
}

/** 27 → "2 years 3 months" */
export const span = (months) => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} year${y > 1 ? 's' : ''}`, m && `${m} month${m > 1 ? 's' : ''}`].filter(Boolean).join(' ');
};

/** What a credit card balance costs at a chosen rate and monthly payment. */
export default function DebtLab() {
  const [balance, setBalance] = useState(3000);
  const [apr, setApr] = useState(24);
  const [payment, setPayment] = useState(100);
  const now = payOff(balance, apr, payment);
  const more = payOff(balance, apr, payment + EXTRA);
  const years = now.months ? Math.max(1, Math.ceil(now.months / 12)) : 10;
  const p = makePlot([0, years], [0, roundUp(balance * 1.05)]);
  const line = (path) => path.map((v, i) => `${i ? 'L' : 'M'}${p.X(now.months ? i / 12 : i * years).toFixed(1)},${p.Y(v).toFixed(1)}`).join('');
  const first = (balance * apr) / 1200;
  return (
    <SimCard title="Pay off a credit card">
      <Plot p={p} label={now.months ? `The ${money(balance)} balance reaches zero after ${span(now.months)}.` : 'The balance never goes down.'}
        xName="years" yName="owed" yFmt={shortMoney}>
        <path d={line(now.path)} fill="none" strokeWidth="2.5" className={now.months ? 'stroke-info-400' : 'stroke-error-400'} />
      </Plot>
      <Slider label="Amount owed" value={balance} text={money(balance)} min={500} max={10000} step={100} onChange={setBalance} />
      <Slider label="Interest rate (APR)" value={apr} text={`${num(apr)}%`} min={0} max={36} step={1} onChange={setApr} />
      <Slider label="Payment each month" value={payment} text={money(payment)} min={25} max={500} step={5} onChange={setPayment} />
      <Readout rows={[['First month\'s interest', money(first, 2)], ['Time to pay off', now.months ? span(now.months) : 'Never'], ['Total interest', now.months ? money(now.interest) : 'Never stops'], ['Total paid', now.months ? money(balance + now.interest) : 'Never stops']]}>
        <p>{!now.months ? `Interest adds ${money(first, 2)} a month. Your payment is no more than that, so the debt never shrinks.`
          : now.months === more.months ? `Paying ${money(EXTRA)} more a month would save ${money(now.interest - more.interest, 2)} in interest.`
            : `Paying ${money(EXTRA)} more a month would finish ${span(now.months - more.months)} sooner and save ${money(now.interest - more.interest)} in interest.`}</p>
      </Readout>
    </SimCard>
  );
}
