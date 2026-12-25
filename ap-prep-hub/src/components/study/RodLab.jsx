import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

/** Rotational inertia of a rod as a sum of slices, and the parallel axis theorem (AP Physics C: Mechanics 5.4). Original to Apex. */
export const MASS = 3; // kg
export const LENGTH = 1.2; // m
export const RODS = {
  even: { label: 'Same all along', cm: LENGTH / 2, Icm: (MASS * LENGTH ** 2) / 12, density: () => MASS / LENGTH, top: 3.9 },
  heavy: { label: 'Denser to the right', cm: (2 * LENGTH) / 3, Icm: (MASS * LENGTH ** 2) / 18, density: (x) => (2 * MASS * x) / LENGTH ** 2, top: 7.8 },
};

/** Slice the rod into n pieces and add up m r² about an axis `at` meters from the left end. */
export function rod(kind, at, n) {
  const { cm, Icm, density } = RODS[kind];
  const dx = LENGTH / n;
  const slices = Array.from({ length: n }, (_, i) => {
    const x = (i + 0.5) * dx;
    return { x0: i * dx, x, m: density(x) * dx, r2: (x - at) ** 2 };
  });
  const d = Math.abs(at - cm);
  return { slices, dx, sum: slices.reduce((s, k) => s + k.m * k.r2, 0), exact: Icm + MASS * d * d, d, Icm, shift: MASS * d * d };
}

export default function RodLab() {
  const [kind, setKind] = useState('even');
  const [at, setAt] = useState(0);
  const [n, setN] = useState(4);
  const { density, cm, top } = RODS[kind];
  const r = rod(kind, at, n);
  const p = makePlot([-0.1, 1.42], [-0.28 * top, top], 320, 245);
  const bar = p.Y(0) + 18; // the rod sits below the axis numbers
  const curve = Array.from({ length: 61 }, (_, i) => (i * LENGTH) / 60).map((x, i) => `${i ? 'L' : 'M'}${p.X(x).toFixed(1)},${p.Y(density(x) * (x - at) ** 2).toFixed(1)}`).join('');
  const atCm = r.d < 0.001;
  const say = () => {
    if (atCm) return 'The axis is at the center of mass, so I is as small as it can be for this rod.';
    if (n < 8) return 'Each bar is one slice’s mass times its distance squared. Use more slices, and the sum gets closer to the integral.';
    return `Moving the axis ${num(r.d)} m from the center of mass adds Md² = ${num(r.shift, 3)}. That is the parallel axis theorem.`;
  };
  return (
    <SimCard title="Add up a rod, slice by slice">
      <Picker label="Mass of the rod" list={Object.entries(RODS).map(([id, k]) => ({ id, label: k.label }))} id={kind} onPick={setKind} />
      <Plot p={p} size="max-w-lg" label={`Rod with its axis ${num(at)} meters from the left end. The slices add up to ${num(r.sum, 3)}, and the exact value is ${num(r.exact, 3)}.`} xName="x (m)" yName="mass per meter × r²" xFmt={(v) => (v < 0 ? '' : num(v))} yFmt={(v) => (v < 0 ? '' : num(v))}>
        {r.slices.map((s) => {
          const h = (s.m / r.dx) * s.r2;
          return (
            <g key={s.x0}>
              <rect x={p.X(s.x0)} y={p.Y(h)} width={p.X(r.dx) - p.X(0) - 0.8} height={p.Y(0) - p.Y(h)} className="fill-primary-500" opacity="0.55" />
              <rect x={p.X(s.x0)} y={bar} width={p.X(r.dx) - p.X(0) - 0.8} height="12" className="fill-info-500" opacity={kind === 'even' ? 0.7 : 0.15 + (0.85 * s.x) / LENGTH} />
            </g>
          );
        })}
        <path d={curve} fill="none" strokeWidth="2" className="stroke-warning-400" />
        <circle cx={p.X(cm)} cy={bar + 6} r="3.5" className="fill-base-950 stroke-content-primary" strokeWidth="1.5" />
        <path d={`M${p.X(at)},${bar + 13}l-7,12h14z`} className="fill-error-500" />
      </Plot>
      <p className="mt-1.5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-caption text-content-secondary">
        {[['bg-info-500', 'rod'], ['bg-error-500', 'axis'], ['bg-content-primary', 'center of mass'], ['bg-primary-500', 'area = I']].map(([c, t]) => <span key={t}><span className={`mr-1.5 inline-block h-2.5 w-2.5 rounded-full ${c}`} />{t}</span>)}
      </p>
      <Slider label="Axis, from the left end" value={at} text={`${num(at)} m`} min={0} max={LENGTH} step={0.05} onChange={setAt} />
      <Slider label="Number of slices" value={n} text={String(n)} min={2} max={40} step={1} onChange={setN} />
      <Readout rows={[
        ['Sum of the slices', `${num(r.sum, 3)} kg·m²`],
        ['Integral', `${num(r.exact, 3)} kg·m²`],
        ['I about the center of mass', `${num(r.Icm, 3)} kg·m²`],
        ['Md², from moving the axis', `${num(r.shift, 3)} kg·m²`],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
