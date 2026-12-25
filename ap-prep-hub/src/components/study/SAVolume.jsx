import React, { useState } from 'react';
import { SimCard, Slider, Stats, useSmooth } from './plot';

/** SA, V and SA:V for a cube of side s. Exported for tests. */
export function cubeStats(s) {
  const sa = 6 * s * s;
  const v = s * s * s;
  return { sa, v, ratio: sa / v };
}

const fmt = (n) => (Number.isInteger(n) ? n : n.toFixed(2));
const iso = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - z];
const pts = (list) => list.map((p) => iso(...p).map((n) => n.toFixed(2)).join(',')).join(' ');

/** The three visible faces of a box of side a whose near-bottom corner is at o, with lines every 1 μm. */
function Cube({ o: [x, y, z], a }) {
  const lines = Array.from({ length: Math.max(0, Math.ceil(a) - 1) }, (_, i) => i + 1);
  const seg = (p, q) => { const [x1, y1] = iso(...p); const [x2, y2] = iso(...q); return { x1, y1, x2, y2 }; };
  return (
    <g strokeWidth="0.05" strokeLinejoin="round" className="stroke-base-850">
      <polygon points={pts([[x, y, z + a], [x + a, y, z + a], [x + a, y + a, z + a], [x, y + a, z + a]])} className="fill-primary-400" />
      <polygon points={pts([[x, y + a, z], [x + a, y + a, z], [x + a, y + a, z + a], [x, y + a, z + a]])} className="fill-primary-500" />
      <polygon points={pts([[x + a, y, z], [x + a, y + a, z], [x + a, y + a, z + a], [x + a, y, z + a]])} className="fill-primary-600" />
      {lines.map((i) => (
        <g key={i} opacity="0.7">
          <line {...seg([x + i, y, z + a], [x + i, y + a, z + a])} /><line {...seg([x, y + i, z + a], [x + a, y + i, z + a])} />
          <line {...seg([x + i, y + a, z], [x + i, y + a, z + a])} /><line {...seg([x, y + a, z + i], [x + a, y + a, z + i])} />
          <line {...seg([x + a, y + i, z], [x + a, y + i, z + a])} /><line {...seg([x + a, y, z + i], [x + a, y + a, z + i])} />
        </g>
      ))}
    </g>
  );
}

/**
 * Grow a cube-shaped cell and watch the surface-area-to-volume ratio fall,
 * then divide it into 1 μm cells and watch the surface come back.
 * Modeled on the "Surface Area to Volume Ratio Explorer" MicroSim in Dan
 * McCreary's Biology (CC BY-NC-SA 4.0), rebuilt as an Apex component.
 */
export default function SAVolume() {
  const [s, setS] = useState(2);
  const [split, setSplit] = useState(false);
  const one = cubeStats(s);
  const sa = split ? 6 * one.v : one.sa;
  const ratio = sa / one.v;
  const d = useSmooth({ a: s, gap: split && s > 1 ? 0.35 : 0, bar: ratio });
  const n = Math.round(d.a);
  const cells = [];
  // Only the cells that can be seen from this side, back to front.
  if (d.gap > 0.01) for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (x === n - 1 || y === n - 1 || z === n - 1) cells.push([x, y, z]);
  const off = ((n - 1) * d.gap) / 2;

  return (
    <SimCard title="surface area vs volume">
      <svg viewBox="-7.4 -7.6 14.8 15" className="w-full max-w-[17rem] mx-auto block" role="img"
        aria-label={split ? `${one.v} separate 1 micrometer cells` : `One cube-shaped cell with side ${s} micrometers`}>
        {d.gap > 0.01
          ? cells.map(([x, y, z]) => <Cube key={`${x}${y}${z}`} a={1} o={[x, y, z].map((c) => c * (1 + d.gap) - off - n / 2)} />)
          : <Cube a={d.a} o={[-d.a / 2, -d.a / 2, -d.a / 2]} />}
      </svg>
      <Slider label="Side length" value={s} text={`${s} μm`} min="1" max="6" step="1" onChange={setS} />
      <label className="flex items-center gap-2 mt-2 text-body-sm text-content-primary min-h-9 cursor-pointer w-fit">
        <input type="checkbox" checked={split} onChange={(e) => setSplit(e.target.checked)} className="accent-primary-500 w-4 h-4" />
        Divide it into 1 μm cells
      </label>
      <Stats items={[['Surface area (μm²)', sa], ['Volume (μm³)', one.v], ['SA : V', `${fmt(ratio)} : 1`, 'text-primary-400']]} />
      <div className="mt-3" aria-hidden="true">
        <div className="h-2 rounded-full bg-base-800"><div className="h-2 rounded-full bg-primary-500" style={{ width: `${(d.bar / 6) * 100}%` }} /></div>
        <p className="text-caption text-content-muted mt-1">Membrane for each μm³ of cell, compared with a 1 μm cell</p>
      </div>
      <p className="text-body-sm text-content-secondary mt-2" aria-live="polite">
        {s === 1 && 'A 1 μm cube has 6 μm² of membrane for every 1 μm³ of cell. Make it bigger.'}
        {s > 1 && !split && `${s}× the side means ${s * s}× the surface but ${one.v}× the volume, so each μm³ of cell gets only ${fmt(ratio)} μm² of membrane instead of 6.`}
        {s > 1 && split && `Same ${one.v} μm³, now in ${one.v} cells with ${s}× as much membrane in total. Dividing is how a large organism keeps enough surface for exchange.`}
      </p>
    </SimCard>
  );
}
