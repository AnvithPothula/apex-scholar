import React, { useState } from 'react';
import { Readout, SimCard, Slider, useSmooth } from './plot';

// The balance of payments (AP Macro 6.1): build a current account, and see the
// capital and financial account that must match it. The country is made up.

/** Balance of trade, CA and the CFA that makes them sum to zero, in $ billions. */
export function payments({ exports, imports, income, transfers }) {
  const trade = exports - imports;
  const ca = trade + income + transfers;
  return { trade, ca, cfa: ca === 0 ? 0 : -ca };
}

const money = (v) => `${v < 0 ? '−' : v > 0 ? '+' : ''}$${Math.abs(v)} billion`;
const word = (v) => (v > 0 ? 'surplus' : v < 0 ? 'deficit' : 'balanced');

export default function PaymentsLab() {
  const [v, setV] = useState({ exports: 300, imports: 420, income: 40, transfers: -30 });
  const r = payments(v);
  const g = useSmooth({ ca: r.ca, cfa: r.cfa }, 6);
  const slide = (key, label, min, max) => <Slider label={label} value={v[key]} text={min < 0 ? money(v[key]) : `$${v[key]} billion`} onChange={(n) => setV({ ...v, [key]: n })} min={min} max={max} step={10} />;
  const X = (n) => 160 + n * 0.21;
  const row = (y, label, val, now, cls) => (
    <g>
      <text x="160" y={y - 6} textAnchor="middle" className="fill-content-secondary text-[12px]">{label}: {word(val)}</text>
      <rect x={Math.min(X(0), X(now))} y={y} width={Math.abs(X(now) - X(0))} height="20" rx="3" className={cls} />
      <line x1="160" x2="160" y1={y - 2} y2={y + 22} className="stroke-content-muted" />
    </g>
  );
  return (
    <SimCard title="Do the accounts balance?">
      <p className="text-body-sm text-content-secondary">One country’s year. Change the four parts of its current account.</p>
      {slide('exports', 'Exports', 100, 600)}
      {slide('imports', 'Imports', 100, 600)}
      {slide('income', 'Net income from abroad', -100, 100)}
      {slide('transfers', 'Net transfers from abroad', -100, 100)}
      <svg viewBox="0 0 320 112" className="w-full max-w-md mx-auto block mt-4" role="img" aria-label={`Current account ${money(r.ca)}. Capital and financial account ${money(r.cfa)}. Together zero.`}>
        {row(22, 'Current account', r.ca, g.ca, 'fill-info-500')}
        {row(66, 'Capital and financial account', r.cfa, g.cfa, 'fill-warning-500')}
        <text x="6" y="106" className="fill-content-muted text-[12px]">money flows out</text>
        <text x="314" y="106" textAnchor="end" className="fill-content-muted text-[12px]">money flows in</text>
      </svg>
      <Readout rows={[
        ['Balance of trade', money(r.trade)],
        ['Current account (CA)', money(r.ca)],
        ['Capital and financial account (CFA)', money(r.cfa)],
        ['CA + CFA', '$0'],
      ]}>
        <p>{r.ca < 0
          ? `The country paid out $${-r.ca} billion more than it earned. That money comes back when foreigners buy its stocks, bonds and property, or lend to it.`
          : r.ca > 0
            ? `The country earned $${r.ca} billion more than it paid out. It uses that money to buy assets abroad, so the CFA is in deficit.`
            : 'The country earned exactly what it paid out, so no net financial capital has to move.'}</p>
      </Readout>
    </SimCard>
  );
}
