import React, { useState } from 'react';
import { btn, Readout, SimCard } from './plot';
import { money } from './PricingLab';

export const START = { cash: 10, receivable: 8, inventory: 12, equipment: 40, payable: 15, loan: 25, equity: 30 };
const ACCOUNTS = {
  assets: [['cash', 'Cash', 'bg-success-500'], ['receivable', 'Accounts receivable', 'bg-info-500'], ['inventory', 'Inventory', 'bg-accent-500'], ['equipment', 'Equipment', 'bg-warning-500']],
  claims: [['payable', 'Accounts payable', 'bg-error-500'], ['loan', 'Long-term loan', 'bg-warning-500'], ['equity', 'Owners\' equity', 'bg-success-500']],
};

/** What each transaction does to the accounts, in thousands. Every one moves at least two and keeps the sheet balanced. */
export const EVENTS = {
  loan: { label: 'Borrow $20k from a bank', change: { cash: 20, loan: 20 }, why: 'Cash and the loan both rise. The bank\'s money isn\'t profit, so owners\' equity doesn\'t change.' },
  oven: { label: 'Buy a $10k oven with cash', change: { cash: -10, equipment: 10 }, why: 'One asset became another. Total assets stay the same, but working capital falls because an oven isn\'t a current asset.' },
  stock: { label: 'Get $5k of flour on credit', change: { inventory: 5, payable: 5 }, why: 'Inventory rises, and so does the money owed to suppliers.' },
  sell: { label: 'Sell $4k of goods for $9k', change: { cash: 9, inventory: -4, equity: 5 }, why: 'Cash rises by more than inventory falls. The $5k difference is profit, which adds to owners\' equity.' },
  collect: { label: 'Collect $4k customers owe', change: { cash: 4, receivable: -4 }, why: 'Money customers owed is now cash. Total assets don\'t change, but the business is more liquid.' },
  pay: { label: 'Pay suppliers $5k', change: { cash: -5, payable: -5 }, why: 'Cash and accounts payable fall together, so owners\' equity doesn\'t change.' },
  dividend: { label: 'Pay owners $5k', change: { cash: -5, equity: -5 }, why: 'Profit paid out as dividends leaves the business, so cash and owners\' equity both fall.' },
};

export const post = (s, id) => Object.entries(EVENTS[id].change).reduce((o, [k, d]) => ({ ...o, [k]: o[k] + d }), s);
/** A transaction can't take any account below zero. */
export const allowed = (s, id) => Object.values(post(s, id)).every((v) => v >= 0);
export function totals(s) {
  const current = s.cash + s.receivable + s.inventory;
  return { assets: current + s.equipment, liabilities: s.payable + s.loan, claims: s.payable + s.loan + s.equity, working: current - s.payable };
}

const k = (v) => `${money(v)}k`;

/** Post a bakery's transactions and see that assets always equal liabilities plus owners' equity. */
export default function BalanceSheetLab() {
  const [s, setS] = useState(START);
  const [last, setLast] = useState(null);
  const t = totals(s);
  const column = (title, total, list) => (
    <div className="min-w-0">
      <p className="flex justify-between gap-2 text-body-sm font-semibold text-content-primary mb-2"><span>{title}</span><span>{k(total)}</span></p>
      <div className="flex h-5 rounded overflow-hidden bg-base-800" aria-hidden="true">
        {list.map(([id, , fill]) => <span key={id} className={`transition-all duration-300 border-r border-base-850 ${fill}`} style={{ width: `${(s[id] / total) * 100}%` }} />)}
      </div>
      <dl className="mt-2 grid grid-cols-[1fr_auto] gap-x-2 gap-y-1 text-body-sm">
        {list.map(([id, name, fill]) => (
          <React.Fragment key={id}>
            <dt className="text-content-secondary"><span className={`inline-block w-2.5 h-2.5 rounded-sm mr-2 ${fill}`} />{name}</dt>
            <dd className={`text-right ${last && EVENTS[last].change[id] ? 'font-semibold text-primary-400' : 'text-content-primary'}`}>
              {last && EVENTS[last].change[id] ? `(${EVENTS[last].change[id] > 0 ? '+' : ''}${k(EVENTS[last].change[id])}) ` : ''}{k(s[id])}
            </dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  );
  return (
    <SimCard title="Keep the balance sheet balanced">
      <div className="grid gap-5 wide:grid-cols-2">
        {column('Assets', t.assets, ACCOUNTS.assets)}
        {column('Liabilities + owners\' equity', t.claims, ACCOUNTS.claims)}
      </div>
      <p className="text-body-sm text-content-secondary mt-4 mb-2">Choose what the bakery does next:</p>
      <div className="flex flex-wrap gap-2">
        {Object.entries(EVENTS).map(([id, e]) => (
          <button key={id} type="button" disabled={!allowed(s, id)} className={`${btn(last === id)} disabled:opacity-40`}
            onClick={() => { setS(post(s, id)); setLast(id); }}>{e.label}</button>
        ))}
      </div>
      <Readout rows={[['Assets', k(t.assets)], ['Liabilities + equity', `${k(t.liabilities)} + ${k(s.equity)} = ${k(t.claims)}`], ['Working capital', k(t.working)]]}>
        <p>{last ? EVENTS[last].why : 'Before you press a button, predict which two or three numbers will change.'}</p>
        {t.working < 0 && <p>Current assets no longer cover accounts payable, so the bakery may struggle to pay its bills.</p>}
      </Readout>
    </SimCard>
  );
}
