import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// Transitions between two states, AP Precalculus 4.14. Original to Apex;
// made-up lunch numbers.

export const STEPS = 12;

/** Share buying lunch after each week, and the steady state (null when nobody ever switches). Exported for tests. */
export function transitions({ stayBuy, stayBring, start }) {
  const shares = [start];
  for (let i = 0; i < STEPS; i += 1) {
    const b = shares[i];
    shares.push(stayBuy * b + (1 - stayBring) * (1 - b));
  }
  const leave = 2 - stayBuy - stayBring;
  return { shares, steady: leave < 1e-9 ? null : (1 - stayBring) / leave };
}

const p = makePlot([-0.7, 12.6], [-14, 112], 320, 210);
const pct = (v) => `${num(v * 100, 1)}%`;

export default function MarkovLab() {
  const [buy, setBuy] = useState(80);
  const [bring, setBring] = useState(70);
  const [start, setStart] = useState(20);
  const [week, setWeek] = useState(1);
  const r = transitions({ stayBuy: buy / 100, stayBring: bring / 100, start: start / 100 });
  const path = r.shares.map((s, i) => `${i ? 'L' : 'M'}${p.X(i).toFixed(1)},${p.Y(s * 100).toFixed(1)}`).join('');
  const cells = [buy / 100, 1 - bring / 100, 1 - buy / 100, bring / 100];
  const near = r.steady !== null && Math.abs(r.shares[STEPS] - r.steady) < 0.005;
  return (
    <SimCard title="buy or bring lunch">
      <div className="flex justify-center mb-3 text-body-sm">
        <table className="tabular-nums text-content-primary">
          <thead><tr className="text-content-secondary"><th className="px-3 font-normal" aria-label="Next week" /><th className="px-3 font-normal">from buy</th><th className="px-3 font-normal">from bring</th></tr></thead>
          <tbody>
            {['to buy', 'to bring'].map((name, i) => (
              <tr key={name}><th className="px-3 font-normal text-content-secondary text-left">{name}</th>{[0, 1].map((j) => <td key={j} className="px-3 py-0.5 text-center font-semibold border border-border-strong">{num(cells[i * 2 + j])}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <Plot p={p} size="max-w-lg" xName="week" yName="% buying" label={`${pct(r.shares[week])} buy lunch in week ${week}; steady state ${r.steady === null ? 'none' : pct(r.steady)}`}>
        {r.steady !== null && <line x1={p.X(0)} x2={p.X(12.4)} y1={p.Y(r.steady * 100)} y2={p.Y(r.steady * 100)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />}
        <path d={path} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        {r.shares.map((s, i) => <circle key={i} cx={p.X(i)} cy={p.Y(s * 100)} r={i === week ? 6 : 3} className={i === week ? 'fill-content-primary' : 'fill-primary-400'} />)}
      </Plot>
      <Legend items={[['bg-primary-400', 'share buying lunch'], ...(r.steady === null ? [] : [['bg-warning-400', 'steady state']])]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Buyers who buy again" value={buy} text={`${buy}%`} min={0} max={100} step={5} onChange={setBuy} />
        <Slider label="Bringers who bring again" value={bring} text={`${bring}%`} min={0} max={100} step={5} onChange={setBring} />
        <Slider label="Buying in week 0" value={start} text={`${start}%`} min={0} max={100} step={5} onChange={setStart} />
        <Slider label="Week" value={week} text={String(week)} min={0} max={STEPS} step={1} onChange={setWeek} />
      </div>
      <Readout rows={[
        [`Week ${week}: buy, bring`, `${pct(r.shares[week])}, ${pct(1 - r.shares[week])}`],
        ['Steady state: buy, bring', r.steady === null ? 'none' : `${pct(r.steady)}, ${pct(1 - r.steady)}`],
      ]}>
        <p>{r.steady === null ? 'Nobody ever switches, so the shares never change. Every start is its own steady state.'
          : buy === 0 && bring === 0 ? 'Everyone switches every week, so the shares swap back and forth and never settle.'
            : near ? 'By week 12 the shares have settled. Change the week 0 slider: the steady state stays where it is.'
              : 'The shares are moving toward the steady state but haven’t reached it by week 12.'}</p>
      </Readout>
    </SimCard>
  );
}
