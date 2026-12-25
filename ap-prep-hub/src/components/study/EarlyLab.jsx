import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';
import { money, shortMoney } from './PricingLab';
import { roundUp, savings } from './SavingsLab';

// After Dan McCreary's Retirement Savings Calculator (CC BY-NC-SA 4.0), rebuilt to compare two savers and show fees.
export const RETIRE = 65;
/** Saving `monthly` from `age` until 65. The yearly fee comes straight off the return. */
export const nest = (age, { monthly, rate, fee }) => savings({ start: 0, monthly, rate: rate - fee, inflation: 3 }, RETIRE - age);

export default function EarlyLab() {
  const [early, setEarly] = useState(20);
  const [late, setLate] = useState(35);
  const [v, setV] = useState({ monthly: 150, rate: 7, fee: 0 });
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const a = nest(early, v);
  const b = nest(late, v);
  const noFee = nest(early, { ...v, fee: 0 });
  const top = roundUp(Math.max(a.balance, b.balance) * 1.02);
  const p = makePlot([15, 68], [-top * 0.13, top * 1.12], 320, 200);
  const path = (from) => curve(p, (t) => savings({ start: 0, monthly: v.monthly, rate: v.rate - v.fee, inflation: 3 }, t - from).balance, [from, RETIRE]);
  return (
    <SimCard title="Start early or start late?">
      <Plot p={p} xName="age" yName="balance ($)" yFmt={shortMoney} label={`Balance by age. At 65, Ana has ${money(a.balance)} and Ben has ${money(b.balance)}.`}>
        <path d={path(late)} fill="none" strokeWidth="3" className="stroke-warning-400" />
        <path d={path(early)} fill="none" strokeWidth="3" className="stroke-success-400" />
        <circle cx={p.X(RETIRE)} cy={p.Y(b.balance)} r="4" className="fill-warning-400" />
        <circle cx={p.X(RETIRE)} cy={p.Y(a.balance)} r="4" className="fill-success-400" />
      </Plot>
      <Legend items={[['bg-success-400', `Ana, from ${early}`], ['bg-warning-400', `Ben, from ${late}`]]} />
      <Slider label="Ana starts at age" value={early} text={String(early)} min={18} max={40} step={1} onChange={setEarly} />
      <Slider label="Ben starts at age" value={late} text={String(late)} min={18} max={60} step={1} onChange={setLate} />
      <Slider label="Both save each month" value={v.monthly} text={money(v.monthly)} min={50} max={500} step={10} onChange={set('monthly')} />
      <Slider label="Yearly return" value={v.rate} text={`${num(v.rate)}%`} min={2} max={10} step={0.5} onChange={set('rate')} />
      <Slider label="Yearly fee" value={v.fee} text={`${num(v.fee, 2)}%`} min={0} max={2} step={0.25} onChange={set('fee')} />
      <Readout rows={[
        ['Ana put in', money(a.put)],
        ['Ana has at 65', money(a.balance)],
        ['Ben put in', money(b.put)],
        ['Ben has at 65', money(b.balance)],
        ['Ana, in today’s dollars', money(a.real)],
      ]}>
        <p>{early === late ? 'Same start, same result.' : `${early < late ? 'Ana' : 'Ben'} put in ${money(Math.abs(a.put - b.put))} more and ends with ${money(Math.abs(a.balance - b.balance))} more. The rest is growth on earlier growth.`}</p>
        {v.fee > 0 && <p>The {num(v.fee, 2)}% fee costs Ana {money(noFee.balance - a.balance)} by age 65.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The return is the same every year here. Real returns go up and down. Today’s dollars use 3% inflation.</p>
    </SimCard>
  );
}
