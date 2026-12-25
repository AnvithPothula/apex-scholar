import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, useSmooth } from './plot';
import { Arrow } from './VectorLab';

// What a 2 × 2 matrix does to the plane, AP Precalculus 4.11–4.13. The unit
// square and an L show area and orientation. Original to Apex; McCreary's
// "Pre-Calculus" ch. 23 suggests a similar visualizer.

const R = Math.SQRT1_2;
export const MATRICES = [
  { id: 'rotate90', label: 'Rotate 90°', m: [0, -1, 1, 0] },
  { id: 'rotate45', label: 'Rotate 45°', m: [R, -R, R, R] },
  { id: 'stretch', label: 'Stretch', m: [2, 0, 0, 1.5] },
  { id: 'reflect', label: 'Reflect over the y-axis', m: [-1, 0, 0, 1] },
  { id: 'shear', label: 'Shear', m: [1, 1, 0, 1] },
  { id: 'flatten', label: 'Flatten', m: [2, 1, 2, 1] },
];

export const det = ([a, b, c, d]) => a * d - b * c;
export const apply = ([a, b, c, d], [x, y]) => [a * x + b * y, c * x + d * y];
/** The inverse, or null when the determinant is 0. Exported for tests. */
export function inverse(m) {
  const D = det(m);
  if (Math.abs(D) < 1e-9) return null;
  const [a, b, c, d] = m;
  return [d / D, -b / D, -c / D, a / D].map((v) => (Math.abs(v) < 1e-12 ? 0 : v));
}

const p = makePlot([-5.25, 5.25], [-4.25, 4.25], 320, 259);
const SQUARE = [[0, 0], [1, 0], [1, 1], [0, 1]];
const ELL = [[0.2, 0.15], [0.75, 0.15], [0.75, 0.35], [0.4, 0.35], [0.4, 0.9], [0.2, 0.9]];
const pts = (list) => list.map(([x, y]) => `${p.X(x).toFixed(1)},${p.Y(y).toFixed(1)}`).join(' ');

function Matrix({ name, m }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-content-primary font-semibold tabular-nums">
      <span className="whitespace-nowrap">{name} =</span>
      <span className="grid grid-cols-2 gap-x-3 text-center px-2 py-0.5 border-l-2 border-r-2 border-content-secondary rounded">{m.map((v, i) => <span key={i}>{num(v)}</span>)}</span>
    </span>
  );
}

export default function TransformLab({ preset = 'rotate90' }) {
  const [m, setM] = useState((MATRICES.find((q) => q.id === preset) || MATRICES[0]).m);
  const id = MATRICES.find((q) => q.m.every((v, i) => v === m[i]))?.id;
  const s = useSmooth({ a: m[0], b: m[1], c: m[2], d: m[3] });
  const now = [s.a, s.b, s.c, s.d];
  const D = Math.abs(det(m)) < 1e-9 ? 0 : det(m);
  const inv = inverse(m);
  const set = (i) => (v) => setM(m.map((q, j) => (j === i ? v : q)));
  const pair = (v) => `⟨${v.map((q) => num(q)).join(', ')}⟩`;
  return (
    <SimCard title="transform the plane">
      <Picker label="Matrix" list={MATRICES} id={id} onPick={(k) => setM(MATRICES.find((q) => q.id === k).m)} />
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-3 text-body-sm">
        <Matrix name="A" m={m} />
        {inv ? <Matrix name="A⁻¹" m={inv} /> : <span className="self-center text-content-secondary">A has no inverse</span>}
      </div>
      <Plot p={p} size="max-w-lg" label={`The unit square becomes a parallelogram with area ${num(Math.abs(D))}`}>
        <polygon points={pts(SQUARE)} fill="none" strokeDasharray="3 3" strokeWidth="1.5" className="stroke-content-secondary" />
        <polygon points={pts(SQUARE.map((q) => apply(now, q)))} opacity="0.35" className="fill-primary-500" />
        <polygon points={pts(ELL.map((q) => apply(now, q)))} className="fill-primary-400 stroke-primary-400" strokeWidth="0.5" />
        <Arrow p={p} to={apply(now, [1, 0])} stroke="stroke-info-400" fill="fill-info-400" />
        <Arrow p={p} to={apply(now, [0, 1])} stroke="stroke-warning-400" fill="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-info-400', 'where i goes'], ['bg-warning-400', 'where j goes'], ['bg-content-secondary', 'the unit square before']]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        {['Row 1, column 1', 'Row 1, column 2', 'Row 2, column 1', 'Row 2, column 2'].map((label, i) => (
          <Slider key={label} label={label} value={m[i]} text={num(m[i])} min={-2} max={2} step={0.5} onChange={set(i)} />
        ))}
      </div>
      <Readout rows={[
        ['i goes to column 1', pair([m[0], m[2]])],
        ['j goes to column 2', pair([m[1], m[3]])],
        ['Determinant', num(D)],
        ['Area is multiplied by', num(Math.abs(D))],
      ]}>
        <p>{D === 0 ? 'The determinant is 0. The square is flattened, so different points land in the same place and the matrix can’t be undone.'
          : D < 0 ? 'The determinant is negative, so the L comes out as a mirror image. The inverse undoes the change.'
            : 'The determinant is positive, so the L is not mirrored. The inverse undoes the change.'}</p>
      </Readout>
    </SimCard>
  );
}
