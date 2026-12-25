import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, useSmooth } from './plot';
import { AdAsGraph, adas } from './AdAsLab';

/**
 * The same shock on the AD–AS graph and on the Phillips curve graph (AP Macro 5.2). The Phillips curve side is
 * based on the Phillips Curve Explorer MicroSim in Dan McCreary's "Economics" (CC BY-NC-SA 4.0).
 */
export const SHOCKS = [
  { id: 'demand-up', label: 'Demand rises' },
  { id: 'demand-down', label: 'Demand falls' },
  { id: 'costs-up', label: 'Costs rise' },
  { id: 'costs-down', label: 'Costs fall' },
  { id: 'grow', label: 'Natural rate falls' },
];
const VIEWS = [{ id: 'short', label: 'Short run' }, { id: 'wages', label: 'Long run' }];

/** Where the economy is on both graphs. The SRPC is inflation = 7 − u + shift, so it starts through (5%, 2%). */
export function phillips({ event, size, next }) {
  const m = adas({ event, size, next });
  const natural = 5 - m.l / 40;
  const u = natural - m.gap / 20;
  const inflation = 2 + (m.p - 100) / 2;
  return { ...m, natural, u, inflation, shift: inflation - 7 + u };
}

const p = makePlot([0, 11], [-3.6, 9.4], 320, 250);
const NOTES = {
  short: {
    'demand-up': 'AD shifts right. Output and prices rise, so unemployment falls and inflation rises. That is a movement along the SRPC, up and to the left.',
    'demand-down': 'AD shifts left. Unemployment rises and inflation falls. That is a movement along the SRPC, down and to the right.',
    'costs-up': 'SRAS shifts left, so the SRPC shifts right. Unemployment and inflation are both higher. This is stagflation.',
    'costs-down': 'SRAS shifts right, so the SRPC shifts left. Unemployment and inflation are both lower.',
    grow: 'Workers find jobs that suit them more easily, so the natural rate falls. The LRPC shifts left. On the other graph, LRAS shifts right.',
  },
  wages: {
    'demand-up': 'People now expect higher inflation and ask for higher wages. SRAS shifts left, and the SRPC shifts right. Unemployment is back at the natural rate, with higher inflation.',
    'demand-down': 'People expect lower inflation, and wages adjust. SRAS shifts right, and the SRPC shifts left. Unemployment is back at the natural rate, with lower inflation.',
    'costs-up': 'High unemployment pulls wages down. SRAS and the SRPC shift back to where they started.',
    'costs-down': 'Low unemployment pushes wages up. SRAS and the SRPC shift back to where they started.',
    grow: 'The economy is already at its new long-run equilibrium. Only a change in the natural rate moves the LRPC.',
  },
};

export default function PhillipsLab({ event: event0 = 'demand-up' }) {
  const [event, setEvent] = useState(SHOCKS.some((s) => s.id === event0) ? event0 : 'demand-up');
  const [next, setNext] = useState('short');
  const [size, setSize] = useState(80);
  const s = phillips({ event, size, next });
  const g = useSmooth({ a: s.a, s: s.s, l: s.l, u: s.u, i: s.inflation, n: s.natural, k: s.shift }, 6);
  const line = (k) => { const at = (u) => `${p.X(u)} ${p.Y(7 - u + k)}`; const a = Math.max(0.6, k - 2); return `M${at(a)}L${at(Math.min(9.6, 10 + k))}`; };
  const end = Math.min(9.6, 10 + g.k);
  const movedS = Math.abs(g.k) > 0.05;
  const movedL = Math.abs(g.n - 5) > 0.05;
  return (
    <SimCard title="One shock, two graphs">
      <Picker label="Shock" list={SHOCKS} id={event} onPick={(id) => { setEvent(id); setNext('short'); }} />
      <Picker label="Time" list={VIEWS} id={next} onPick={setNext} />
      <Slider label="Size of the shock" value={size} text={`$${size} billion`} min={20} max={100} step={10} onChange={setSize} />
      <div className="grid gap-x-4 wide:grid-cols-2">
        <Plot p={p} label={`Phillips curve. Unemployment ${s.u.toFixed(1)} percent, inflation ${s.inflation.toFixed(1)} percent, natural rate ${s.natural.toFixed(1)} percent.`} xName="Unemployment (%)" yName="Inflation (%)">
          {movedL && <line x1={p.X(5)} x2={p.X(5)} y1={p.Y(8.6)} y2={p.Y(-3.4)} strokeWidth="1.5" strokeDasharray="5 4" opacity="0.55" className="stroke-warning-400" />}
          <line x1={p.X(g.n)} x2={p.X(g.n)} y1={p.Y(8.6)} y2={p.Y(-3.4)} strokeWidth="2.5" className="stroke-warning-400" />
          <text x={p.X(g.n) + (movedL ? -5 : 5)} y={p.Y(8.1)} textAnchor={movedL ? 'end' : 'start'} className="fill-warning-400 text-[12px]">LRPC</text>
          {movedS && <path d={line(0)} fill="none" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.55" className="stroke-success-400" />}
          <path d={line(g.k)} fill="none" strokeWidth="2.5" className="stroke-success-400" />
          {movedS && <text x={p.X(9.6) + 3} y={p.Y(-2.6) + 4} opacity="0.55" className="fill-success-400 text-[12px]">SRPC₁</text>}
          <text x={p.X(end) + 3} y={p.Y(7 - end + g.k) + 4} className="fill-success-400 text-[12px]">{movedS ? 'SRPC₂' : 'SRPC'}</text>
          <circle cx={p.X(5)} cy={p.Y(2)} r="4" className="fill-content-muted" />
          <circle cx={p.X(g.u)} cy={p.Y(g.i)} r="6" className="fill-content-primary" />
        </Plot>
        <AdAsGraph g={g} m={s} />
      </div>
      <Readout rows={[
        ['Unemployment (was 5%)', `${s.u.toFixed(1)}%`], ['Inflation (was 2%)', `${s.inflation.toFixed(1).replace('-', '−')}%`],
        ['Natural rate', `${s.natural.toFixed(1)}%`],
        ['Output gap', Math.abs(s.gap) < 0.5 ? 'none' : s.gap > 0 ? 'inflationary' : 'recessionary'],
      ]}>
        <p>{NOTES[next][event]}</p>
      </Readout>
    </SimCard>
  );
}
