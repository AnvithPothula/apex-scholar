import React, { useState } from 'react';
import { integrate } from '../../utils/widgetSpec';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

/**
 * Why substitution changes the limits (AP Calculus 6.9). The x graph and the u
 * graph have different shapes, but the shaded areas always match: a strip dx
 * wide at x becomes a strip u′(x) dx wide at u. Original.
 * F is the antiderivative in u, for the test.
 */
export const SUBS = [
  { id: 'root', label: 'u = x² + 1', left: '2x√(x² + 1)', right: '√u', f: (x) => 2 * x * Math.sqrt(x * x + 1), u: (x) => x * x + 1, du: (x) => 2 * x, g: (u) => Math.sqrt(Math.max(0, u)), F: (u) => (2 / 3) * u ** 1.5, b: 2, x: [-0.3, 2.3], y: [-1.5, 10], ux: [-0.6, 5.6], uy: [-0.5, 3] },
  { id: 'sin', label: 'u = sin x', left: 'sin²x cos x', right: 'u²', f: (x) => Math.sin(x) ** 2 * Math.cos(x), u: Math.sin, du: Math.cos, g: (u) => u * u, F: (u) => u ** 3 / 3, b: Math.PI / 2, x: [-0.2, 1.8], y: [-0.1, 0.5], ux: [-0.12, 1.12], uy: [-0.2, 1.15] },
  { id: 'cos', label: 'u = cos x', left: 'cos²x sin x', right: '−u²', f: (x) => Math.cos(x) ** 2 * Math.sin(x), u: Math.cos, du: (x) => -Math.sin(x), g: (u) => -u * u, F: (u) => -(u ** 3) / 3, b: Math.PI / 2, x: [-0.2, 1.8], y: [-0.1, 0.5], ux: [-0.12, 1.12], uy: [-1.15, 0.25] },
];

/** Both sides of the substitution, integrated numerically and separately. */
export function sides(k, x) {
  return { left: integrate(k.f, 0, x), right: integrate(k.g, k.u(0), k.u(x)) };
}

function Region({ p, f, a, b, className }) {
  const pts = Array.from({ length: 121 }, (_, i) => a + ((b - a) * i) / 120);
  return <path d={`M${p.X(a)},${p.Y(0)}${pts.map((t) => `L${p.X(t).toFixed(1)},${p.Y(f(t)).toFixed(1)}`).join('')}L${p.X(b)},${p.Y(0)}Z`} className={className} />;
}

export default function UsubLab() {
  const [id, setId] = useState('root');
  const [x, setX] = useState(1);
  const k = SUBS.find((s) => s.id === id);
  const play = usePlay(x, setX, { min: 0, max: k.b, seconds: 6 });
  const p = makePlot(k.x, k.y, 320, 165);
  const q = makePlot(k.ux, k.uy, 320, 165);
  const dx = k.b / 14;
  const [x0, u0, u1] = [Math.max(0, x - dx), k.u(0), k.u(x)];
  const { left, right } = sides(k, x);
  return (
    <SimCard title="same area, new variable">
      <Picker label="Substitution" list={SUBS} id={id} onPick={(v) => { setId(v); setX(1); }} />
      <p className="text-caption text-content-muted text-center mb-1">y = {k.left}</p>
      <Plot p={p} label={`y = ${k.left} shaded from 0 to ${num(x)}, area ${num(left, 3)}`}>
        <Region p={p} f={k.f} a={0} b={x} className="fill-primary-500/30" />
        <Region p={p} f={k.f} a={x0} b={x} className="fill-warning-400/70" />
        <path d={curve(p, k.f, [0, k.b])} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
      </Plot>
      <p className="text-caption text-content-muted text-center mt-3 mb-1">y = {k.right}</p>
      <Plot p={q} xName="u" label={`y = ${k.right} shaded from ${num(u0)} to ${num(u1)}, integral ${num(right, 3)}`}>
        <Region p={q} f={k.g} a={u0} b={u1} className="fill-primary-500/30" />
        <Region p={q} f={k.g} a={k.u(x0)} b={u1} className="fill-warning-400/70" />
        <path d={curve(q, k.g, [Math.min(u0, k.u(k.b)), Math.max(u0, k.u(k.b))])} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
      </Plot>
      <Slider label="Upper limit x" value={x} text={num(x)} play={play} min="0" max={k.b} step="0.01" onChange={setX} />
      <Readout playing={play.playing} rows={[['x runs from', `0 to ${num(x)}`], ['u runs from', `${num(u0)} to ${num(u1)}`], ['Integral in x', num(left, 3)], ['Integral in u', num(right, 3)]]}>
        <p>{id === 'cos'
          ? 'Here u goes down as x goes up, so the new upper limit is the smaller number. Keep that order. The region is below the axis, but running right to left makes the integral positive.'
          : 'The two integrals always match. The highlighted strip changes width by a factor of u′(x), and its height changes to make up for it.'}</p>
      </Readout>
    </SimCard>
  );
}
