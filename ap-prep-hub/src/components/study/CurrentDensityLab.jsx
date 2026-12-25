import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Add up current density ring by ring: I = ∫ J·2πr dr. AP Physics C: E&M (11.1). Original to Apex.
export const RAD = 2; // the wire's radius, mm
export const SHAPES = [{ id: 'even', label: 'Uniform' }, { id: 'center', label: 'Center-heavy' }, { id: 'edge', label: 'Edge-heavy' }];
/** J in A/mm² and the current inside radius r (mm), in amperes. Exported for tests. */
export function density({ shape, J0, r }) {
  const x = r / RAD;
  const J = J0 * { even: 1, center: 1 - x, edge: x }[shape];
  const inside = Math.PI * RAD ** 2 * J0 * { even: x ** 2, center: x ** 2 - (2 * x ** 3) / 3, edge: (2 * x ** 3) / 3 }[shape];
  return { J, inside };
}
const NOTE = {
  even: 'J is a constant here, so I = JA works. The outer rings still add the most, because they have the most area.',
  center: 'J is largest at the center, but a ring there has almost no area. The rings halfway out add the most.',
  edge: 'The outer rings win twice: J is larger there, and so is the area. Half of the current is in the outer fifth of the radius.',
};
const FORMULA = { even: 'J = J₀', center: 'J = J₀(1 − r/R)', edge: 'J = J₀ r/R' };
const RINGS = 20;
const PX = 38; // pixels per mm

export default function CurrentDensityLab() {
  const [shape, setShape] = useState('center');
  const [J0, setJ0] = useState(3);
  const [r, setR] = useState(1);
  const at = (x) => density({ shape, J0, r: x });
  const now = at(r);
  const total = at(RAD).inside;
  const pJ = makePlot([0, 2.4], [-0.6, 5.6], 320, 140);
  const pI = makePlot([0, 2.4], [-7, 70], 320, 140);
  const mark = (p, y) => <><path d={`M${p.X(r)} ${p.Y(0)}V${p.Y(y)}`} strokeDasharray="4 4" strokeWidth="1.5" className="stroke-warning-400" /><circle cx={p.X(r)} cy={p.Y(y)} r="5" className="fill-warning-400" /></>;
  const area = (f) => `${curve(pJ, f, [0, r])}L${pJ.X(r)} ${pJ.Y(0)}L${pJ.X(0)} ${pJ.Y(0)}Z`;
  const pos = (v) => (v < 0 ? '' : num(v));
  return (
    <SimCard title="Current density in a wire">
      <Picker label="How the current is spread" list={SHAPES} id={shape} onPick={setShape} />
      <svg viewBox="0 0 320 172" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`End of a wire, ${SHAPES.find((s) => s.id === shape).label.toLowerCase()} current density. ${num(now.inside, 1)} of ${num(total, 1)} amperes pass inside a radius of ${num(r, 1)} millimeters.`}>
        {Array.from({ length: RINGS }, (_, i) => {
          const out = ((RINGS - i) * RAD) / RINGS;
          return <g key={i}><circle cx="160" cy="86" r={out * PX} className="fill-base-900" /><circle cx="160" cy="86" r={out * PX} className="fill-primary-500" opacity={0.06 + (0.9 * at(out - RAD / RINGS / 2).J) / 5} /></g>;
        })}
        <circle cx="160" cy="86" r={RAD * PX} fill="none" strokeWidth="1.5" className="stroke-content-muted" />
        <circle cx="160" cy="86" r={r * PX} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
      </svg>
      <p className="mt-2 text-center text-body-sm text-content-secondary">{FORMULA[shape]}. A brighter area has more current through each mm².</p>
      <Slider label="Radius r" value={r} text={`${num(r, 1)} mm`} onChange={setR} min={0} max={RAD} step={0.1} />
      <Slider label="J₀" value={J0} text={`${num(J0, 1)} A/mm²`} onChange={setJ0} min={1} max={5} step={0.5} />
      <Plot p={pJ} label="Current density against radius" xName="r (mm)" yName="J (A/mm²)" yFmt={pos}>
        <path d={area((x) => at(x).J)} className="fill-primary-500" opacity="0.2" />
        <path d={curve(pJ, (x) => at(x).J, [0, RAD])} fill="none" strokeWidth="2.5" className="stroke-primary-500" />
        {mark(pJ, now.J)}
      </Plot>
      <Plot p={pI} label="Current inside a radius, against that radius" xName="r (mm)" yName="Current inside r (A)" yFmt={pos}>
        <path d={curve(pI, (x) => at(x).inside, [0, RAD])} fill="none" strokeWidth="2.5" className="stroke-primary-500" />
        {mark(pI, now.inside)}
      </Plot>
      <Readout rows={[
        ['Current density at r', `${num(now.J)} A/mm²`],
        ['A ring at r, 0.1 mm wide, carries', `${num(now.J * 2 * Math.PI * r * 0.1)} A`],
        ['Current inside r', `${num(now.inside, 1)} A`],
        ['Total current', `${num(total, 1)} A`],
        ['If you used I = J₀A', `${num(Math.PI * RAD ** 2 * J0, 1)} A`],
      ]}>
        <p>{NOTE[shape]}</p>
      </Readout>
    </SimCard>
  );
}
