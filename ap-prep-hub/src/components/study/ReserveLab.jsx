import React, { useState } from 'react';
import { Plot, Readout, SimCard, Slider, makePlot, num, useSmooth } from './plot';

// The reserve market, AP Macro 4.6: banks' demand for reserves slopes down
// while reserves are limited and goes flat at the interest rate on reserves
// once they are ample. The discount rate is the ceiling. Quantities are made up.

const GAP = 2; // the discount rate stays this many points above interest on reserves
const [FEW, AMPLE] = [200, 1000]; // $ billions where demand leaves the ceiling and reaches the floor

/** The policy rate for a quantity of reserves and an interest rate on reserves. Exported for tests. */
export function policyRate(reserves, ior) {
  return ior + GAP * Math.min(1, Math.max(0, (AMPLE - reserves) / (AMPLE - FEW)));
}
export const isAmple = (reserves) => reserves >= AMPLE;

const START = { reserves: 1600, ior: 4 };
const money = (v) => `$${Math.round(v).toLocaleString('en-US')} billion`;
const pct = (v) => `${num(v, 2)}%`;

export default function ReserveLab() {
  const [reserves, setReserves] = useState(START.reserves);
  const [ior, setIor] = useState(START.ior);
  const rate = policyRate(reserves, ior);
  const g = useSmooth({ q: reserves, ior }, 8);
  const p = makePlot([0, 3000], [-1, 10.6], 320, 250) // supply stops at 2,000, so the labels on the right stay clear;
  const ample = isAmple(reserves);
  const demand = `M0,${p.Y(g.ior + GAP)}H${p.X(FEW)}L${p.X(AMPLE)},${p.Y(g.ior)}H${p.w}`;
  const buy = policyRate(reserves + 200, ior) - rate;
  return (
    <SimCard title="How does the Fed set its policy rate?">
      <Slider label="Reserves in the banking system" value={reserves} text={money(reserves)} onChange={setReserves} min={200} max={2000} step={100} />
      <Slider label="Interest rate on reserves" value={ior} text={pct(ior)} onChange={setIor} min={0} max={6} step={0.25} />
      <div className="mt-3">
        <Plot p={p} label={`Reserve market. ${money(reserves)} of reserves, policy rate ${pct(rate)}, interest on reserves ${pct(ior)}, discount rate ${pct(ior + GAP)}.`} xName="" yName="Policy rate (%)" xFmt={(v) => v.toLocaleString('en-US')} yFmt={(v) => (v < 0 ? '' : String(v))}>
          <rect x={p.X(AMPLE)} y="0" width={p.w - p.X(AMPLE)} height={p.Y(0)} className="fill-content-muted" opacity="0.1" />
          <text x={p.w - 6} y="28" textAnchor="end" className="fill-content-muted text-[11px]">Ample reserves</text>
          <path d={demand} fill="none" strokeWidth="2.5" className="stroke-info-400" />
          <line x1={p.X(FEW)} x2={p.w} y1={p.Y(g.ior + GAP)} y2={p.Y(g.ior + GAP)} strokeDasharray="4 4" className="stroke-warning-400" />
          <text x={p.w - 6} y={p.Y(g.ior + GAP) - 5} textAnchor="end" className="fill-warning-400 text-[11px]">Discount rate</text>
          <text x={p.w - 6} y={p.Y(g.ior) - 5} textAnchor="end" className="fill-info-400 text-[11px]">Interest on reserves</text>
          <text x={p.X(FEW) + 2} y={p.Y(g.ior + GAP) - 5} className="fill-info-400 text-[12px]">D</text>
          <line x1={p.X(g.q)} x2={p.X(g.q)} y1={p.Y(9)} y2={p.Y(0)} strokeWidth="2.5" className="stroke-success-400" />
          <text x={p.X(g.q)} y={p.Y(9) - 5} textAnchor="middle" className="fill-success-400 text-[12px]">S</text>
          <circle cx={p.X(g.q)} cy={p.Y(policyRate(g.q, g.ior))} r="6" className="fill-content-primary" />
        </Plot>
      </div>
      <p className="text-caption text-content-muted text-center">Quantity of reserves, in billions of dollars</p>
      <Readout rows={[
        ['Policy rate', pct(rate)],
        ['Reserves are', ample ? 'ample' : 'limited'],
        ['If the Fed buys $200 billion of bonds', buy ? `rate falls ${num(-buy, 2)} points` : 'no change'],
        ['If it raises interest on reserves by 0.25', 'rate rises 0.25 points'],
      ]}>
        <p>{ample
          ? 'Supply crosses the flat part of demand. Adding or removing some reserves doesn’t move the policy rate, so the Fed changes the interest it pays on reserves.'
          : 'Supply crosses the sloping part of demand. Buying bonds adds reserves and lowers the policy rate; selling bonds raises it.'}</p>
        <p>The discount rate is the ceiling. Here it always moves with interest on reserves, 2 points above it.</p>
      </Readout>
    </SimCard>
  );
}
