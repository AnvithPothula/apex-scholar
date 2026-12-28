import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, num, useSmooth } from './plot';

// Two interest-rate markets side by side, AP Macro 4.5 and 4.7: the money market
// (nominal rate, vertical supply) and the loanable funds market (real rate).
// Pick what changes, then see the shortage or surplus before the rate moves.
// Quantities are made up, in $ billions; shifts are horizontal.

export const MARKETS = {
  money: {
    label: 'Money market', rate: 'Nominal interest rate', x: 'Quantity of money', q0: 1000, kd: 100, ks: 0, window: [580, 1440], D: 'MD', S: 'MS',
    events: [
      { id: 'prices', label: 'Price level rises', d: 1, s: 0, why: 'Everything costs more, so people need to hold more money. Money demand shifts right and the nominal interest rate rises.' },
      { id: 'recession', label: 'Real GDP falls', d: -1, s: 0, why: 'People buy less, so they need to hold less money. Money demand shifts left and the nominal interest rate falls.' },
      { id: 'buy', label: 'Central bank buys bonds', d: 0, s: 1, why: 'The central bank pays with new money. Money supply shifts right and the nominal interest rate falls.' },
      { id: 'sell', label: 'Central bank sells bonds', d: 0, s: -1, why: 'Buyers pay the central bank, and that money leaves the economy. Money supply shifts left and the nominal interest rate rises.' },
    ],
  },
  funds: {
    label: 'Loanable funds', rate: 'Real interest rate', x: 'Quantity of loanable funds', q0: 1000, kd: 50, ks: 50, window: [580, 1440], D: 'D', S: 'S',
    events: [
      { id: 'deficit', label: 'Government borrows more', d: 1, s: 0, why: 'The government joins the borrowers. Demand shifts right and the real interest rate rises, so private firms borrow less.' },
      { id: 'credit', label: 'Investment tax credit', d: 1, s: 0, why: 'New equipment costs firms less, so they want to borrow more. Demand shifts right and the real interest rate rises.' },
      { id: 'save', label: 'Households save more', d: 0, s: 1, why: 'More saving means more funds to lend. Supply shifts right, the real interest rate falls and firms borrow more.' },
      { id: 'inflow', label: 'Foreign savers send money here', d: 0, s: 1, why: 'Financial capital flows in, so there are more funds to lend. Supply shifts right, the real interest rate falls and firms borrow more.' },
      { id: 'outflow', label: 'Savers send money abroad', d: 0, s: -1, why: 'Fewer funds are left to lend at home. Supply shifts left, the real interest rate rises and firms borrow less.' },
    ],
  },
};
const R0 = 5;
const VIEWS = [{ id: 'before', label: 'Before the rate moves' }, { id: 'after', label: 'New equilibrium' }];

/** Equilibrium after a shift, and the gap at the old rate. Exported for tests. */
export function interest({ market, event, size }) {
  const m = MARKETS[market];
  const e = m.events.find((x) => x.id === event);
  const [d, s] = [e.d * size, e.s * size];
  const rate = R0 + (d - s) / (m.kd + m.ks);
  return { d, s, rate, q: m.q0 + d - m.kd * (rate - R0), gap: d - s }; // gap > 0: shortage at the old rate
}

const TOP = 9.6;
const LOW = 0.6;
const EDGE = 1350;
const money = (v) => `$${Math.round(v).toLocaleString('en-US')} billion`;

export default function InterestLab({ market: market0 = 'money', event: event0 }) {
  const start = MARKETS[market0] ? market0 : 'money';
  const [market, setMarket] = useState(start);
  const m = MARKETS[market];
  const [event, setEvent] = useState(m.events.some((e) => e.id === event0) ? event0 : m.events[0].id);
  const [size, setSize] = useState(200);
  const [view, setView] = useState('before');
  const r = interest({ market, event, size });
  const g = useSmooth({ d: r.d, s: r.s, rate: view === 'after' ? r.rate : R0 }, 6);
  const p = makePlot(m.window, [-1.1, 10.8], 320, 250);
  const at = (q, i) => `${p.X(q).toFixed(1)},${p.Y(i).toFixed(1)}`;
  const qd = (i, d) => m.q0 + d - m.kd * (i - R0);
  const qs = (i, s) => m.q0 + s + m.ks * (i - R0);
  const lines = (d, s, old) => {
    // Curves stop short of the right edge, so a big shift never pushes a label off the graph.
    const dEnd = Math.max(LOW + 0.8, R0 + (m.q0 + d - EDGE) / m.kd);
    const sEnd = m.ks ? Math.min(TOP - 0.5, R0 + (EDGE - m.q0 - s) / m.ks) : TOP - 0.5;
    const label = (n) => (old ? `${n}₁` : (n === m.D ? r.d : r.s) ? `${n}₂` : n);
    return (
      <g opacity={old ? 0.55 : 1}>
        {(!old || r.d !== 0) && <>
          <path d={`M${at(qd(TOP - 1, d), TOP - 1)}L${at(qd(dEnd, d), dEnd)}`} fill="none" strokeWidth={old ? 1.5 : 2.5} strokeDasharray={old ? '5 4' : undefined} className="stroke-info-400" />
          <text x={p.X(qd(dEnd, d)) + 4} y={p.Y(dEnd) + 4} className="fill-info-400 text-[12px]">{label(m.D)}</text>
        </>}
        {(!old || r.s !== 0) && <>
          <path d={`M${at(qs(sEnd, s), sEnd)}L${at(qs(m.ks ? LOW + 0.8 : 0, s), m.ks ? LOW + 0.8 : 0)}`} fill="none" strokeWidth={old ? 1.5 : 2.5} strokeDasharray={old ? '5 4' : undefined} className="stroke-success-400" />
          <text x={p.X(qs(sEnd, s))} y={p.Y(sEnd) - 5} textAnchor="middle" className="fill-success-400 text-[12px]">{label(m.S)}</text>
        </>}
      </g>
    );
  };
  const [a, b] = [qd(g.rate, g.d), qs(g.rate, g.s)];
  const short = r.gap > 0;
  const before = view === 'before';
  return (
    <SimCard title="What moves the interest rate?">
      <Picker label="Market" list={Object.entries(MARKETS).map(([id, x]) => ({ id, label: x.label }))} id={market} onPick={(id) => { setMarket(id); setEvent(MARKETS[id].events[0].id); setView('before'); }} />
      <p className="text-body-sm text-content-secondary mb-1.5">What changes?</p>
      <Picker label="What changes?" list={m.events} id={event} onPick={(id) => { setEvent(id); setView('before'); }} />
      <Slider label="Size of the shift" value={size} text={money(size)} onChange={setSize} min={50} max={250} step={50} />
      <p className="text-body-sm text-content-secondary mt-3 mb-1.5">Show</p>
      <Picker label="Show" list={VIEWS} id={view} onPick={setView} />
      <Plot p={p} label={`${m.label}. ${m.rate} ${num(before ? R0 : r.rate, 2)} percent. ${before ? `${short ? 'Shortage' : 'Surplus'} of ${money(Math.abs(r.gap))}` : `Quantity ${money(r.q)}`}.`} xName="" yName={`${m.rate} (%)`} xFmt={(v) => v.toLocaleString('en-US')} yFmt={(v) => (v < 0 ? '' : String(v))}>
        {lines(0, 0, true)}
        {lines(g.d, g.s, false)}
        <line x1="0" x2={p.X(Math.max(a, b))} y1={p.Y(g.rate)} y2={p.Y(g.rate)} strokeDasharray="3 3" className="stroke-content-muted" />
        <line x1={p.X(a)} x2={p.X(b)} y1={p.Y(g.rate)} y2={p.Y(g.rate)} strokeWidth="4" className="stroke-warning-400" />
        <circle cx={p.X(a)} cy={p.Y(g.rate)} r="5" className="fill-content-primary" />
        <circle cx={p.X(b)} cy={p.Y(g.rate)} r="5" className="fill-content-primary" />
      </Plot>
      <p className="text-caption text-content-muted text-center">{m.x}, in billions of dollars</p>
      <Readout rows={[
        [`${m.rate} (was 5%)`, `${num(before ? R0 : r.rate, 2)}%`],
        before ? [short ? 'Shortage at 5%' : 'Surplus at 5%', money(Math.abs(r.gap))] : ['Equilibrium quantity (was $1,000 billion)', money(r.q)],
      ]}>
        <p>{before
          ? short
            ? `At 5%, people want ${market === 'money' ? 'to hold more money than there is' : 'to borrow more than savers will lend'}. The shortage pushes the interest rate up.`
            : `At 5%, there is more ${market === 'money' ? 'money than people want to hold' : 'to lend than borrowers want'}. The surplus pushes the interest rate down.`
          : m.events.find((e) => e.id === event).why}</p>
      </Readout>
    </SimCard>
  );
}
