import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Gravity inside and outside a sphere, AP Physics C: Mechanics 2.6.E. Original to Apex.

const LIST = [{ id: 'solid', label: 'Solid planet' }, { id: 'shell', label: 'Hollow shell' }];

/** Share of the mass that pulls, and g compared with the surface, at distance x (in radii). Exported for tests. */
export function field(kind, x) {
  const inside = x < 1 ? (kind === 'shell' ? 0 : x ** 3) : 1;
  return { mass: inside, g: x === 0 ? 0 : inside / (x * x) };
}

const p = makePlot([-0.32, 4.2], [-0.13, 1.18], 320, 190);

export default function PlanetLab() {
  const [kind, setKind] = useState('solid');
  const [x, setX] = useState(0.5);
  const r = field(kind, x);
  const R = 60;
  const cx = 66;
  return (
    <SimCard title="fall through a planet">
      <Picker label="Sphere" list={LIST} id={kind} onPick={setKind} />
      <svg viewBox="0 0 320 128" className="w-full max-w-md mx-auto block" role="img" aria-label={`The object is ${num(x)} radii from the center`}>
        <circle cx={cx} cy="64" r={R} strokeWidth={kind === 'shell' ? 4 : 1.5} className={kind === 'shell' ? 'fill-base-800 stroke-content-secondary' : 'fill-base-750 stroke-content-secondary'} />
        {kind === 'solid' && <circle cx={cx} cy="64" r={R * Math.min(1, x)} className="fill-primary-500" opacity="0.6" />}
        <circle cx={cx + R * x} cy="64" r="6" className="fill-content-primary" />
      </svg>
      <Plot p={p} xName="" yName="g ÷ g at the surface" label={`At ${num(x)} radii, g is ${num(r.g)} times its surface value`}>
        <line x1={p.X(1)} x2={p.X(1)} y1={p.Y(1.1)} y2={p.Y(0)} strokeDasharray="4 4" className="stroke-content-muted" />
        <path d={curve(p, (v) => field(kind, v).g, [0, 0.9999])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <path d={curve(p, (v) => field(kind, v).g, [1, 4])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <circle cx={p.X(x)} cy={p.Y(r.g)} r="6" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', kind === 'solid' ? 'mass that pulls, and g' : 'g'], ['bg-content-muted', 'surface']]} />
      <Slider label="Distance from the center (across)" value={x} text={`${num(x)} radii`} min={0} max={4} step={0.05} onChange={setX} />
      <Readout rows={[
        ['Mass that pulls on you', `${num(r.mass * 100, 1)}%`],
        ['g compared with the surface', `${num(r.g, 3)}×`],
      ]}>
        <p>{x === 0
          ? 'At the center, the pulls from all sides cancel, so g is zero.'
          : x >= 1
            ? 'From outside, the sphere pulls as if all its mass were at the center, so g falls as 1/r².'
            : kind === 'shell'
              ? 'Inside a hollow shell, the pulls from all sides cancel everywhere, so g is zero.'
              : 'Only the mass closer to the center than you pulls. That mass grows as r³ and the force falls as 1/r², so g is proportional to r.'}</p>
      </Readout>
    </SimCard>
  );
}
