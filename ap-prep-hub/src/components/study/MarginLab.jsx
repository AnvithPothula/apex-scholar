import React, { useState } from 'react';
import { Readout, SimCard, Slider, btn, num, useSmooth } from './plot';

// Buying stock with borrowed money. AP U.S. History 7.9. Original. The $1,000 purchase is invented, and interest is left out.
// The real price changes are of the Dow Jones average, from its high of 381.17 on 3 September 1929:
// 230.07 on 29 October 1929 and 41.22 on 8 July 1932.
export const REAL = [
  { id: 'black', label: 'Black Tuesday, 1929', change: Math.round((230.07 / 381.17 - 1) * 100) },
  { id: 'low', label: 'The low, 1932', change: Math.round((41.22 / 381.17 - 1) * 100) },
];
const COST = 1000;
/** You pay `own` percent of $1,000 of stock and borrow the rest; then its price changes by `change` percent. */
export function margin(own, change) {
  const paid = (COST * own) / 100;
  const loan = COST - paid;
  const value = COST * (1 + change / 100);
  return { paid, loan, value, left: value - loan, gain: ((value - loan - paid) / paid) * 100 };
}
const usd = (v) => `${v < 0 ? '−' : ''}$${num(Math.abs(v), 0)}`;

export default function MarginLab() {
  const [own, setOwn] = useState(10);
  const [change, setChange] = useState(10);
  const m = margin(own, change);
  const s = useSmooth({ value: m.value, loan: m.loan });
  const y = (v) => 150 - (v / 1600) * 138;
  const owes = m.left < 0;
  return (
    <SimCard title="Buy stock with borrowed money">
      <svg viewBox="0 0 320 172" className="w-full max-w-lg mx-auto block" role="img" aria-label={`The stock is worth ${usd(m.value)}. You owe the broker ${usd(m.loan)}. ${owes ? `You are ${usd(-m.left)} in debt` : `${usd(m.left)} is yours`}.`}>
        <line x1="10" x2="310" y1="150" y2="150" className="stroke-border-strong" />
        <rect x="44" y={y(s.value)} width="80" height={150 - y(s.value)} className="fill-info-500" />
        <rect x="196" y={y(s.loan)} width="80" height={150 - y(s.loan)} className="fill-warning-500" />
        {!owes && s.value > s.loan && <rect x="196" y={y(s.value)} width="80" height={y(s.loan) - y(s.value)} className="fill-success-500" />}
        <g fontSize="12" textAnchor="middle" className="fill-content-primary">
          <text x="84" y={y(s.value) - 6} fontWeight="600">{usd(m.value)}</text>
          <text x="84" y="167">stock is worth</text>
          <text x="236" y="167">{owes ? 'you owe' : m.loan ? 'you owe, and you keep' : 'you keep'}</text>
          <text x="236" y={y(Math.max(s.value, s.loan)) - 6} fontWeight="600">{owes ? `loan ${usd(m.loan)}` : `yours ${usd(m.left)}`}</text>
        </g>
        <line x1="128" x2="192" y1={y(COST)} y2={y(COST)} strokeDasharray="4 4" className="stroke-content-muted" />
        <text x="160" y={y(COST) - 5} textAnchor="middle" fontSize="12" className="fill-content-secondary">you paid</text>
      </svg>
      <Slider label="Your own money" value={own} text={`${own}%, or ${usd(m.paid)}`} min={10} max={100} step={10} onChange={setOwn} />
      <Slider label="Change in the stock’s price" value={change} text={`${change > 0 ? '+' : ''}${num(change, 0)}%`} min={-90} max={50} step={1} onChange={setChange} />
      <p className="mt-3 mb-2 text-body-sm text-content-secondary">Real changes from the high of September 1929:</p>
      <div className="flex flex-wrap gap-2">
        {REAL.map((r) => <button key={r.id} type="button" aria-pressed={change === r.change} onClick={() => setChange(r.change)} className={btn(change === r.change)}>{r.label}</button>)}
      </div>
      <Readout rows={[['You put in', usd(m.paid)], ['You borrowed', usd(m.loan)], [owes ? 'You still owe' : 'You have now', usd(Math.abs(m.left))], ['Your gain or loss', `${m.gain > 0 ? '+' : ''}${num(m.gain, 0)}%`]]}>
        <p>{owes ? 'The stock is worth less than the loan. All your money is gone, and you still owe the broker. Many loans came from banks, so banks lost money too.'
          : own === 100 ? 'You borrowed nothing, so you gain or lose the same percent as the stock.'
            : m.left < 0.5 ? 'All your money is gone. The broker sells the stock to get the loan back, which pushes prices down more.'
              : change > 0 ? 'The profit is all yours, so borrowing makes a small rise feel huge. This is why so many people did it.'
                : change === 0 ? 'Nothing has changed yet. Move the price.' : 'The loan doesn’t shrink, so the whole loss comes out of your part.'}</p>
      </Readout>
    </SimCard>
  );
}
