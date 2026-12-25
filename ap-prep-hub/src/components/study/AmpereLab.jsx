import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

/** Ampère's law around round conductors (AP Physics C: E&M 12.4). Original to Apex. Radii in cm, currents in A, fields in µT. */
export const SHAPES = {
  solid: { label: 'Solid wire', parts: [[0, 4, 1]] }, // [inner radius, outer radius, share of I]
  pipe: { label: 'Hollow pipe', parts: [[2, 4, 1]] },
  coax: { label: 'Coaxial cable', parts: [[0, 1.5, 1], [3.5, 4.5, -1]] },
};
/** Current inside a circle of radius r when every part carries its current evenly, and the field there. */
export function ampere({ shape, I, r }) {
  const inside = SHAPES[shape].parts.reduce((sum, [a, b, k]) => sum + k * I * (Math.max(0, Math.min(r, b) ** 2 - a * a) / (b * b - a * a)), 0);
  return { inside, B: r > 0 ? (20 * inside) / r : 0 };
}
const NOTES = {
  solid: [[4, 'The loop is inside the wire, so it encloses only part of the current. That part grows as r², and the path grows as r, so the field grows as r.'],
    [99, 'The loop encloses all of the current. The field falls as 1/r, as if all the current were on the axis.']],
  pipe: [[2.001, 'The loop is in the hole and encloses no current. By symmetry, the field is zero everywhere in the hole.'],
    [4, 'The loop is in the metal and encloses part of the current.'], [99, 'The loop encloses all of the current. From outside, the pipe looks the same as a solid wire.']],
  coax: [[1.5, 'The loop is inside the inner wire, and the field grows as r.'], [3.501, 'The loop encloses the whole inner current. The outer tube has no effect here.'],
    [4.5, 'The loop is in the outer tube. The current there goes the other way, so the total enclosed shrinks.'], [99, 'The two currents are equal and opposite, so the loop encloses zero. There is no field outside the cable.']],
};
const C = [160, 98];
const U = 11; // px for each cm

export default function AmpereLab({ shape: shape0 = 'solid' }) {
  const [shape, setShape] = useState(SHAPES[shape0] ? shape0 : 'solid');
  const [r, setR] = useState(3);
  const [I, setI] = useState(20);
  const s = ampere({ shape, I, r });
  const top = shape === 'coax' ? 300 : 110;
  const p = makePlot([0, 10], [-0.16 * top * (I / 20), 1.1 * top * (I / 20)], 320, 190);
  const ring = (a, b) => `M${C[0] - b * U} ${C[1]}a${b * U} ${b * U} 0 1 0 ${2 * b * U} 0a${b * U} ${b * U} 0 1 0 ${-2 * b * U} 0Z${a ? `M${C[0] - a * U} ${C[1]}a${a * U} ${a * U} 0 1 0 ${2 * a * U} 0a${a * U} ${a * U} 0 1 0 ${-2 * a * U} 0Z` : ''}`;
  return (
    <SimCard title="Draw an Amperian loop">
      <Picker label="Conductor" list={Object.entries(SHAPES).map(([id, x]) => ({ id, label: x.label }))} id={shape} onPick={setShape} />
      <svg viewBox="0 0 320 196" className="mx-auto mt-3 block w-full max-w-md" role="img" aria-label={`${SHAPES[shape].label} seen end-on, with a circular loop of radius ${r} centimeters. The loop encloses ${num(s.inside, 1)} amperes.`}>
        <defs><clipPath id="ampere-loop"><circle cx={C[0]} cy={C[1]} r={r * U} /></clipPath></defs>
        {SHAPES[shape].parts.map(([a, b, k]) => (
          <g key={a}>
            <path d={ring(a, b)} fillRule="evenodd" opacity="0.4" className="fill-content-muted" />
            <path d={ring(a, b)} fillRule="evenodd" clipPath="url(#ampere-loop)" className={k > 0 ? 'fill-warning-500' : 'fill-info-500'} />
          </g>
        ))}
        <circle cx={C[0]} cy={C[1]} r={r * U} fill="none" strokeWidth="2.5" strokeDasharray="6 4" className="stroke-primary-400" />
        {Math.abs(s.B) > 0.05 && [0, 90, 180, 270].map((t) => <path key={t} d="M-5 5L0 -5L5 5" transform={`rotate(${-t} ${C[0]} ${C[1]}) translate(${C[0] + r * U} ${C[1]})`} fill="none" strokeWidth="2.5" className="stroke-primary-400" />)}
        <text x="6" y="14" fontSize="12" className="fill-content-secondary">{shape === 'coax' ? 'inner: toward you' : 'current toward you'}</text>
        {shape === 'coax' && <text x="6" y="30" fontSize="12" className="fill-content-secondary">outer: away</text>}
      </svg>
      <p className="mt-1 text-center text-caption text-content-muted">The dashed circle is the loop. The bright metal is the part inside it.</p>
      <Plot p={p} label={`Field against distance from the axis. At ${r} centimeters it is ${num(s.B, 1)} microtesla.`} xName="r (cm)" yName="B (µT)" yFmt={(v) => (v < 0 ? '' : String(v))}>
        <path d={curve(p, (x) => ampere({ shape, I, r: x }).B, [0, 9.9], 200)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        <circle cx={p.X(r)} cy={p.Y(s.B)} r="6" className="fill-primary-400" />
      </Plot>
      <Slider label="Radius of the loop" value={r} text={`${num(r, 1)} cm`} min={0.5} max={8.5} step={0.5} onChange={setR} />
      <Slider label="Current" value={I} text={`${I} A`} min={5} max={50} step={5} onChange={setI} />
      <Readout rows={[
        ['Current inside the loop', `${num(s.inside, 1)} A`], ['Length of the loop', `${num(2 * Math.PI * r, 1)} cm`], ['Field on the loop', `${num(s.B, 1)} µT`],
      ]}>
        <p>{NOTES[shape].find(([end]) => r < end)[1]}</p>
      </Readout>
    </SimCard>
  );
}
