import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, useSmooth } from './plot';

// Aggregate demand and supply, AP Macro 3.5–3.8: a shock, then either the
// economy left alone (wages adjust, SRAS moves) or policy (AD moves). `policy`
// picks which one is offered: 'fiscal' (Unit 3) or 'monetary' (Unit 4).
// Modeled on the Aggregate Demand and Supply MicroSim in Dan McCreary's
// "Economics" (CC BY-NC-SA 4.0), rebuilt with the long run and policy added.
// Shifts are horizontal, in $ billions; the numbers are made up.

export const EVENTS = [
  { id: 'demand-up', label: 'Demand rises', a: 1, s: 0, l: 0 },
  { id: 'demand-down', label: 'Demand falls', a: -1, s: 0, l: 0 },
  { id: 'costs-up', label: 'Costs rise', a: 0, s: -1, l: 0 },
  { id: 'costs-down', label: 'Costs fall', a: 0, s: 1, l: 0 },
  { id: 'grow', label: 'Economy grows', a: 0, s: 1, l: 0.5 },
];
export const NEXT = [
  { id: 'short', label: 'Short run' },
  { id: 'wages', label: 'Wages adjust' },
  { id: 'fiscal', label: 'Fiscal policy' },
  { id: 'monetary', label: 'Monetary policy' },
];
const FULL = 1000;
const K = 10; // $ billions of output per point of the price level, both curves

/** Curve shifts and the equilibrium after an event of `size`. Exported for tests. */
export function adas({ event, size, next = 'short' }) {
  const e = EVENTS.find((x) => x.id === event);
  let [a, s] = [e.a * size, e.s * size];
  const l = e.l * size;
  if (next === 'wages') s = 2 * l - a;
  if (next === 'fiscal' || next === 'monetary') a = 2 * l - s;
  const y = FULL + (a + s) / 2;
  const full = FULL + l;
  return { a, s, l, y, p: 100 + (a - s) / (2 * K), full, gap: y - full, u: 5 - ((y - full) / full) * 50 };
}

const NOTES = {
  short: {
    'demand-up': 'AD shifts right, for example because consumers feel confident. Output and the price level both rise. This is demand-pull inflation.',
    'demand-down': 'AD shifts left, for example because firms stop investing. Output and the price level both fall, and unemployment rises.',
    'costs-up': 'SRAS shifts left, for example because oil gets expensive. The price level rises while output falls. This is cost-push inflation, or stagflation.',
    'costs-down': 'SRAS shifts right, for example because energy gets cheap. Output rises and the price level falls.',
    grow: 'More workers, more capital or better technology raise what the economy can produce. LRAS and SRAS both shift right.',
  },
  wages: {
    'demand-up': 'Workers are scarce, so wages rise. Higher costs shift SRAS left until output is back at full employment. The price level ends up higher.',
    'demand-down': 'Many workers are jobless, so wages fall. Lower costs shift SRAS right until output is back at full employment. The price level ends up lower.',
    'costs-up': 'Many workers are jobless, so wages fall and SRAS shifts back. Output and the price level return to where they started.',
    'costs-down': 'Workers are scarce, so wages rise and SRAS shifts back. Output and the price level return to where they started.',
  },
  fiscal: {
    'demand-up': 'Contractionary policy: the government spends less or taxes more. AD shifts back, and output and the price level return to where they started.',
    'demand-down': 'Expansionary policy: the government spends more or taxes less. AD shifts back, and output and the price level return to where they started.',
    'costs-up': 'Expansionary policy shifts AD right. Output recovers, but the price level rises even more. Fiscal policy cannot fix both problems.',
    'costs-down': 'Contractionary policy shifts AD left. Output returns to full employment, and the price level falls further.',
  },
  monetary: {
    'demand-up': 'Contractionary policy: the central bank raises interest rates. Borrowing costs more, so investment and consumption fall. AD shifts back, and output and the price level return to where they started.',
    'demand-down': 'Expansionary policy: the central bank lowers interest rates. Borrowing costs less, so investment and consumption rise. AD shifts back, and output and the price level return to where they started.',
    'costs-up': 'Lower interest rates shift AD right. Output recovers, but the price level rises even more. Monetary policy cannot fix both problems.',
    'costs-down': 'Higher interest rates shift AD left. Output returns to full employment, and the price level falls further.',
  },
};

const plot = makePlot([885, 1135], [82, 117], 320, 256);
const [LO, HI, LEFT, RIGHT] = [87, 113, 908, 1108];
const at = (y, p) => `${plot.X(y).toFixed(1)},${plot.Y(p).toFixed(1)}`;
const clampP = (p) => Math.min(HI, Math.max(LO, p));

// One sloped curve: output = 1000 + shift + dir·K·(p − 100). dir −1 is AD, +1 is SRAS.
function Curve({ shift, dir, name, old }) {
  const out = (p) => FULL + shift + dir * K * (p - 100);
  const pAt = (y) => 100 + (dir * (y - FULL - shift)) / K;
  const [stroke, fill] = dir < 0 ? ['stroke-info-400', 'fill-info-400'] : ['stroke-success-400', 'fill-success-400'];
  const [p0, p1] = [clampP(pAt(LEFT)), clampP(pAt(RIGHT))];
  return (
    <g opacity={old ? 0.55 : 1}>
      <path d={`M${at(out(p0), p0)}L${at(out(p1), p1)}`} fill="none" strokeWidth={old ? 1.5 : 2.5} strokeDasharray={old ? '5 4' : undefined} className={stroke} />
      <text x={plot.X(out(p1)) + 3} y={plot.Y(p1) + (dir < 0 ? 10 : -3)} className={`${fill} text-[12px]`}>{name}</text>
    </g>
  );
}

/** The AD–AS graph. `g` holds the (smoothed) curve shifts, `m` the result of adas(). Also used by PhillipsLab and PolicyMixLab. */
export function AdAsGraph({ g, m }) {
  const now = { y: FULL + (g.a + g.s) / 2, p: 100 + (g.a - g.s) / (2 * K) };
  const moved = { a: Math.abs(g.a) > 1, s: Math.abs(g.s) > 1, l: Math.abs(g.l) > 1 };
  return (
    <Plot p={plot} label={`Aggregate demand and supply. Real GDP $${Math.round(m.y)} billion, price level ${m.p.toFixed(1)}, full-employment output $${Math.round(m.full)} billion.`} xName="Real GDP" yName="Price level" xFmt={String}>
      {[[0, true], ...(moved.l ? [[g.l, false]] : [])].map(([l, first]) => (
        <g key={String(first)} opacity={first && moved.l ? 0.55 : 1}>
          <line x1={plot.X(FULL + l)} x2={plot.X(FULL + l)} y1={plot.Y(114)} y2={plot.Y(82)} strokeWidth={first && moved.l ? 1.5 : 2.5} strokeDasharray={first && moved.l ? '5 4' : undefined} className="stroke-warning-400" />
          <text x={plot.X(FULL + l)} y={plot.Y(114) - 5} textAnchor="middle" className="fill-warning-400 text-[12px]">{moved.l ? (first ? 'LRAS₁' : 'LRAS₂') : 'LRAS'}</text>
        </g>
      ))}
      {moved.a && <Curve shift={0} dir={-1} name="AD₁" old />}
      {moved.s && <Curve shift={0} dir={1} name="SRAS₁" old />}
      <Curve shift={g.a} dir={-1} name={moved.a ? 'AD₂' : 'AD'} />
      <Curve shift={g.s} dir={1} name={moved.s ? 'SRAS₂' : 'SRAS'} />
      <circle cx={plot.X(FULL)} cy={plot.Y(100)} r="4" className="fill-content-muted" />
      <circle cx={plot.X(now.y)} cy={plot.Y(now.p)} r="6" className="fill-content-primary" />
    </Plot>
  );
}

export default function AdAsLab({ event: event0 = 'demand-up', next: next0 = 'short', policy = 'fiscal' }) {
  const [event, setEvent] = useState(EVENTS.some((e) => e.id === event0) ? event0 : 'demand-up');
  const [next, setNext] = useState(NEXT.some((n) => n.id === next0) ? next0 : 'short');
  const [size, setSize] = useState(80);
  const m = adas({ event, size, next });
  const g = useSmooth({ a: m.a, s: m.s, l: m.l }, 6);
  const gap = Math.round(m.gap);
  const grow = event === 'grow';
  return (
    <SimCard title="Shock the economy">
      <Picker label="What happens?" list={EVENTS} id={event} onPick={(id) => { setEvent(id); setNext('short'); }} />
      <Slider label="Size of the shift" value={size} text={`$${size} billion`} onChange={setSize} min={20} max={100} step={10} />
      <p className="text-body-sm text-content-secondary mt-3 mb-1.5">What happens next?</p>
      <Picker label="What happens next?" list={NEXT.filter((n) => n.id === policy || !['fiscal', 'monetary'].includes(n.id))} id={next} onPick={setNext} />
      <AdAsGraph g={g} m={m} />
      <Readout rows={[
        ['Real GDP', `$${Math.round(m.y).toLocaleString('en-US')} billion`],
        ['Price level (was 100)', m.p.toFixed(1)],
        ['Output gap', gap ? `${gap > 0 ? '+' : '−'}$${Math.abs(gap)} billion, ${gap > 0 ? 'inflationary' : 'recessionary'}` : 'none'],
        ['Unemployment (natural: 5%)', `${m.u.toFixed(1)}%`],
      ]}>
        <p>{grow && next !== 'short' ? 'Output is already at the new full-employment level, so there is no gap to close.' : NOTES[next][event]}</p>
      </Readout>
    </SimCard>
  );
}
