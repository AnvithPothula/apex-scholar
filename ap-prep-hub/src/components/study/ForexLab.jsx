import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, useSmooth } from './plot';

// The market for dollars and the market for euros, side by side (AP Macro 6.3–6.6).
// They are one market seen from two ends: whoever demands dollars supplies euros,
// and whoever supplies dollars demands euros. Quantities and rates are made up.

const K = 500; // how fast each quantity changes as the rate changes by 1
const Q0 = 500;

export const EVENTS = {
  exports: { label: 'Europeans want more US goods', d: 1, s: 0, why: 'Europeans need dollars to pay for US goods. The demand for dollars rises. To get them, they supply more euros.' },
  imports: { label: 'Americans want more European goods', d: 0, s: 1, why: 'Americans need euros to pay for them, so they supply more dollars. In the other market, the demand for euros rises.' },
  tariff: { label: 'The US puts a tariff on European goods', d: 0, s: -1, why: 'Americans buy fewer European goods, so they need fewer euros. The supply of dollars falls, and so does the demand for euros.' },
  assets: { label: 'Europeans want fewer US stocks and bonds', d: -1, s: 0, why: 'Europeans need fewer dollars to buy US assets. The demand for dollars falls, and so does the supply of euros.' },
  inflation: { label: 'US prices rise faster than European prices', d: -1, s: 1, why: 'US goods now cost more than European goods. Europeans demand fewer dollars, and Americans supply more dollars to buy abroad.' },
  rateUp: { label: 'The US real interest rate rises', d: 1, s: -1, why: 'US bonds now pay more. Europeans demand more dollars to buy them, and Americans keep more of their savings at home, so they supply fewer.' },
  bonds: { label: 'The US central bank buys bonds', d: -1, s: 1, why: 'US interest rates fall. Savers look for higher returns abroad: the demand for dollars falls, and the supply of dollars rises.' },
  deficit: { label: 'The US government borrows more', d: 1, s: -1, why: 'Borrowing raises the US real interest rate. Financial capital flows in: the demand for dollars rises, and the supply falls.' },
};
const SETS = { trade: ['exports', 'imports', 'tariff', 'assets'], policy: ['inflation', 'rateUp', 'bonds', 'deficit'] };
const VIEWS = [{ id: 'before', label: 'Before the rate moves' }, { id: 'after', label: 'New equilibrium' }];

/** Shifts, the new rate in euros per dollar and its inverse, and the gap at the old rate (> 0: shortage of dollars). */
export function forex({ event, size }) {
  const e = EVENTS[event];
  const [d, s] = [e.d * size, e.s * size];
  const rate = 1 + (d - s) / (2 * K);
  // The euro market's shifts are the same trades counted in euros, so its price is exactly 1 / rate.
  return { d, s, rate, inverse: 1 / rate, gap: d - s, euro: { d: s / rate, s: d / rate } };
}

const LO = 180;
const HI = 900;
const per = (v, sign) => `${sign}${v.toFixed(2)}`;

function Market({ name, unit, d, s, price, shown, smooth }) {
  const p = makePlot([130, 1010], [0.2, 1.75], 320, 210);
  const at = (q, v) => `${p.X(q).toFixed(1)},${p.Y(v).toFixed(1)}`;
  const qd = (v, x) => Q0 + x - K * (v - 1);
  const qs = (v, x) => Q0 + x + K * (v - 1);
  const line = (kind, x, old) => {
    const dem = kind === 'D';
    const top = Math.min(1.55, 1 + (dem ? Q0 + x - LO : HI - Q0 - x) / K);
    const low = Math.max(0.42, 1 + (dem ? Q0 + x - HI : LO - Q0 - x) / K);
    const q = dem ? qd : qs;
    const [ex, ey] = dem ? [q(low, x), low] : [q(top, x), top];
    return (
      <g key={kind + old} opacity={old ? 0.55 : 1}>
        <path d={`M${at(q(top, x), top)}L${at(q(low, x), low)}`} fill="none" strokeWidth={old ? 1.5 : 2.5} strokeDasharray={old ? '5 4' : undefined} className={dem ? 'stroke-info-400' : 'stroke-success-400'} />
        <text x={p.X(ex) + 5} y={p.Y(ey) + (dem ? 4 : 0)} className={`${dem ? 'fill-info-400' : 'fill-success-400'} text-[12px]`}>{kind}{old ? '₁' : (dem ? d : s) ? '₂' : ''}</text>
      </g>
    );
  };
  const [a, b] = [qd(smooth.price, smooth.d), qs(smooth.price, smooth.s)];
  return (
    <div>
      <p className="text-body-sm font-semibold text-content-primary mb-1">{name}</p>
      <Plot p={p} xName="" yName={unit} yFmt={(v) => v.toFixed(1)} xFmt={() => ''} label={`${name}. ${unit}: ${shown.toFixed(2)}, was 1.00. New equilibrium ${price.toFixed(2)}.`}>
        {d !== 0 && line('D', 0, true)}
        {s !== 0 && line('S', 0, true)}
        {line('D', smooth.d, false)}
        {line('S', smooth.s, false)}
        <line x1="0" x2={p.X(Math.max(a, b))} y1={p.Y(smooth.price)} y2={p.Y(smooth.price)} strokeDasharray="3 3" className="stroke-content-muted" />
        <line x1={p.X(a)} x2={p.X(b)} y1={p.Y(smooth.price)} y2={p.Y(smooth.price)} strokeWidth="4" className="stroke-warning-400" />
        <circle cx={p.X(a)} cy={p.Y(smooth.price)} r="5" className="fill-content-primary" />
        <circle cx={p.X(b)} cy={p.Y(smooth.price)} r="5" className="fill-content-primary" />
      </Plot>
    </div>
  );
}

export default function ForexLab({ preset = 'trade', event: event0 }) {
  const ids = SETS[preset] || SETS.trade;
  const [event, setEvent] = useState(ids.includes(event0) ? event0 : ids[0]);
  const [size, setSize] = useState(100);
  const [view, setView] = useState('before');
  const r = forex({ event, size });
  const after = view === 'after';
  const g = useSmooth({ d: r.d, s: r.s, ed: r.euro.d, es: r.euro.s, rate: after ? r.rate : 1, inverse: after ? r.inverse : 1 }, 6);
  const up = r.gap > 0;
  return (
    <SimCard title="Two currencies, two graphs">
      <p className="text-body-sm text-content-secondary mb-1.5">What changes?</p>
      <Picker label="What changes?" list={ids.map((id) => ({ id, label: EVENTS[id].label }))} id={event} onPick={(id) => { setEvent(id); setView('before'); }} />
      <Slider label="Size of the change" value={size} text={`$${size} billion`} onChange={setSize} min={50} max={150} step={25} />
      <p className="text-body-sm text-content-secondary mt-3 mb-1.5">Show</p>
      <Picker label="Show" list={VIEWS} id={view} onPick={setView} />
      <div className="grid gap-4 wide:grid-cols-2">
        <Market name="Market for dollars" unit="Euros per dollar" d={r.d} s={r.s} price={r.rate} shown={after ? r.rate : 1} smooth={{ d: g.d, s: g.s, price: g.rate }} />
        <Market name="Market for euros" unit="Dollars per euro" d={r.euro.d} s={r.euro.s} price={r.inverse} shown={after ? r.inverse : 1} smooth={{ d: g.ed, s: g.es, price: g.inverse }} />
      </div>
      <p className="text-caption text-content-muted text-center mt-1">Quantity of each currency runs along the bottom.</p>
      <Readout rows={after ? [
        ['1 dollar buys', per(r.rate, '€')],
        ['1 euro buys', per(r.inverse, '$')],
        ['The dollar', up ? 'appreciates' : 'depreciates'],
        ['The euro', up ? 'depreciates' : 'appreciates'],
      ] : [
        ['1 dollar buys', '€1.00'],
        [up ? 'Shortage of dollars' : 'Surplus of dollars', `$${Math.abs(r.gap)} billion`],
      ]}>
        <p>{after ? EVENTS[event].why : up
          ? 'At the old rate, people want more dollars than others will sell. The shortage pushes the price of a dollar up.'
          : 'At the old rate, more dollars are for sale than people want. The surplus pushes the price of a dollar down.'}</p>
      </Readout>
    </SimCard>
  );
}
