import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, usePlay, useSmooth } from './plot';

// How bank lending expands the money supply, AP Macro 4.4: each bank keeps
// reserves and lends the rest, and the loan is deposited at the next bank.
// Based on the Fractional Reserve Money Multiplier MicroSim in Dan McCreary's
// "Economics" (CC BY-NC-SA 4.0), rebuilt with excess reserves and with a cash
// deposit compared with a central bank purchase.

export const SOURCES = [
  { id: 'cash', label: 'Someone deposits cash' },
  { id: 'fed', label: 'Central bank buys a bond' },
];
const FIRST = 1000;
const BANKS = 8;

/** Deposits, reserves and loans at each bank, and the totals. `rr` and `extra` are percents of deposits. Exported for tests. */
export function expand({ source, rr, extra, banks = BANKS }) {
  const keep = (rr + extra) / 100;
  const list = Array.from({ length: banks }, (_, i) => {
    const deposit = FIRST * (1 - keep) ** i;
    return { deposit, required: (deposit * rr) / 100, extra: (deposit * extra) / 100, loan: deposit * (1 - keep) };
  });
  const deposits = FIRST / keep;
  // Cash was already part of the money supply; a central bank purchase is new money.
  return { list, multiplier: 100 / rr, actual: 1 / keep, deposits, loans: deposits - FIRST, change: source === 'cash' ? deposits - FIRST : deposits };
}

const money = (v) => `$${Math.round(v).toLocaleString('en-US')}`;

export default function BankLab({ source: source0 = 'cash' }) {
  const [source, setSource] = useState(source0 === 'fed' ? 'fed' : 'cash');
  const [rr, setRr] = useState(10);
  const [extra, setExtra] = useState(0);
  const [at, setAt] = useState(1);
  const play = usePlay(at, setAt, { min: 1, max: BANKS, seconds: 7 });
  const n = Math.min(BANKS, Math.floor(at + 1e-9));
  const m = expand({ source, rr, extra });
  const shown = useSmooth(Object.fromEntries(m.list.map((b, i) => [i, i < n ? b.deposit : 0])), 10);
  const [L, W, ROW] = [48, 210, 25];
  const w = (v) => (v / FIRST) * W;
  const soFar = m.list.slice(0, n).reduce((a, b) => a + b.deposit, 0);
  return (
    <SimCard title="Follow $1,000 through the banks">
      <Picker label="Where does the $1,000 come from?" list={SOURCES} id={source} onPick={setSource} />
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Required reserve ratio" value={rr} text={`${rr}%`} onChange={setRr} min={5} max={50} step={5} />
        <Slider label="Extra reserves banks keep" value={extra} text={`${extra}%`} onChange={setExtra} min={0} max={30} step={5} />
      </div>
      <Slider label="Banks reached" value={n} text={`${n} of ${BANKS} shown`} play={play} onChange={setAt} min={1} max={BANKS} step={1} />
      <svg viewBox={`0 0 320 ${BANKS * ROW + 4}`} className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`Deposits at the first ${n} banks: ${m.list.slice(0, n).map((b) => money(b.deposit)).join(', ')}`}>
        {m.list.map((b, i) => {
          const f = shown[i] / b.deposit;
          const y = i * ROW + 4;
          return (
            <g key={y}>
              <text x="0" y={y + 13} className={`${i < n ? 'fill-content-secondary' : 'fill-content-muted'} text-[11px]`}>{`Bank ${i + 1}`}</text>
              <rect x={L} y={y} width={w(b.required) * f} height="18" className="fill-warning-500" />
              <rect x={L + w(b.required) * f} y={y} width={w(b.extra) * f} height="18" className="fill-accent-500" />
              <rect x={L + w(b.required + b.extra) * f} y={y} width={w(b.loan) * f} height="18" className="fill-primary-500" />
              {i < n && <text x={L + w(b.deposit) * f + 5} y={y + 13} className="fill-content-primary text-[11px]">{money(b.deposit)}</text>}
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-warning-500', 'Required reserves'], ...(extra ? [['bg-accent-500', 'Excess reserves kept']] : []), ['bg-primary-500', 'Lent to the next borrower']]} />
      <Readout playing={play.playing} rows={[
        [`Deposits at ${n} ${n === 1 ? 'bank' : 'banks'}`, money(soFar)],
        ['Deposits after every round', money(m.deposits)],
        ['Change in the money supply', `+${money(m.change)}`],
        ['Simple multiplier, 1 ÷ required ratio', num(m.multiplier, 1)],
        ...(extra ? [['Multiplier with extra reserves', num(m.actual, 1)]] : []),
      ]}>
        <p>{source === 'cash'
          ? 'The cash was already money, so the deposit alone adds nothing. Only the loans are new money.'
          : 'The central bank pays with new money, and the seller deposits it. The first deposit and all the loans add to the money supply.'}</p>
        {extra > 0 && <p>Banks lend less when they keep extra reserves, so the simple multiplier overstates the result.</p>}
      </Readout>
    </SimCard>
  );
}
