import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

// A sharecropper's account book under the crop-lien system, AP US History 5.11. Original; a made-up farm.
const POUNDS = 2500;
const SUPPLIES = 110;
export const YEARS = 5;
const DEALS = [{ id: 'half', label: 'Half to the landowner', share: 1 / 2 }, { id: 'third', label: 'One third', share: 1 / 3 }, { id: 'own', label: 'Owns the land', share: 0 }];

/** Dollars left (or owed, if negative) after each harvest. Savings buy supplies first; the rest is borrowed. Exported for tests. */
export function ledger(cents, rate, share) {
  const kept = (POUNDS * cents * (1 - share)) / 100;
  const out = [];
  let money = 0;
  for (let y = 0; y < YEARS; y += 1) {
    const need = SUPPLIES - money;
    money = need > 0 ? kept - need * (1 + rate / 100) : kept - need;
    out.push(money);
  }
  return { crop: (POUNDS * cents) / 100, kept, first: SUPPLIES * (1 + rate / 100), money: out };
}

const cash = (v) => `${v < -0.5 ? '−' : ''}$${num(Math.abs(Math.round(v)), 0)}`;

export default function SharecropLab() {
  const [cents, setCents] = useState(11);
  const [rate, setRate] = useState(50);
  const [deal, setDeal] = useState('half');
  const { share } = DEALS.find((d) => d.id === deal);
  const r = ledger(cents, rate, share);
  const top = Math.max(200, ...r.money.map(Math.abs));
  const last = r.money[YEARS - 1];
  return (
    <SimCard title="Can this family get out of debt?">
      <p className="mb-2 text-body-sm text-content-secondary">A family grows 2,500 pounds of cotton a year. In spring it buys $110 of food, seed and tools on credit.</p>
      <Picker label="Who gets the crop" list={DEALS} id={deal} onPick={setDeal} />
      <div className="space-y-1.5">
        {r.money.map((m, i) => (
          <div key={i} className="flex items-center gap-2 text-body-sm">
            <span className="w-12 text-content-muted">Year {i + 1}</span>
            <span className="relative h-4 flex-1 rounded-sm bg-base-800">
              <span className={`absolute inset-y-0 rounded-sm transition-all duration-200 ${m < 0 ? 'right-1/2 bg-warning-500' : 'left-1/2 bg-primary-500'}`} style={{ width: `${(Math.abs(m) / top) * 50}%` }} />
              <span className="absolute inset-y-0 left-1/2 w-px bg-content-muted" />
            </span>
            <span className="w-14 text-right font-semibold text-content-primary">{cash(m)}</span>
          </div>
        ))}
      </div>
      <p className="mt-1 text-caption text-content-muted">Left of the line is debt. Right of the line is savings.</p>
      <Slider label="Price of cotton" value={cents} text={`${cents}¢ a pound`} onChange={setCents} min={5} max={20} step={1} />
      <Slider label="Interest on credit" value={rate} text={`${rate}%`} onChange={setRate} min={0} max={70} step={5} />
      <Readout rows={[
        ['Crop sells for', cash(r.crop)],
        ['Family keeps', cash(r.kept)],
        ['Owed to the store, year 1', cash(r.first)],
        [last < -0.5 ? 'Debt after 5 years' : 'Savings after 5 years', cash(Math.abs(last))],
      ]}>
        <p>{last < -0.5
          ? `${share === 0 ? 'Even with the whole crop, the family can’t' : 'The family’s share doesn’t'} cover what it owes, so it starts each year in debt. It has to keep planting cotton for the same store${share === 0 ? ', and it could lose its land.' : ', and it can’t save for land.'}`
          : share === 0
            ? 'With no landowner to pay, the family keeps the whole crop and can save.'
            : 'At this price and interest rate, the family can pay the store and save a little.'}</p>
      </Readout>
    </SimCard>
  );
}
