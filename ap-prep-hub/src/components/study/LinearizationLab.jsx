import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex, useSmooth } from './plot';

/**
 * Local linearity (AP Calculus 4.6): the tangent line at a as an estimate of
 * f(x), its error, and why it is over or under. Zooming in on (a, f(a)) shows
 * the curve becoming its tangent. Modeled on the Linear Approximation Error and
 * Zoom to Linear MicroSims in Dan McCreary's "Calculus" (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component.
 */
export const LINEAR_FUNCS = [
  { id: 'root', label: tex`\(f(x) = \sqrt{x}\)`, f: Math.sqrt, fp: (x) => 0.5 / Math.sqrt(x), fpp: (x) => -0.25 * x ** -1.5, dom: [0.5, 9], a: 4, x: 5, span: 6 },
  { id: 'exp', label: tex`\(f(x) = e^x\)`, f: Math.exp, fp: Math.exp, fpp: Math.exp, dom: [-2, 2], a: 0, x: 0.5, span: 3 },
  { id: 'ln', label: tex`\(f(x) = \ln x\)`, f: Math.log, fp: (x) => 1 / x, fpp: (x) => -1 / (x * x), dom: [0.25, 5], a: 1, x: 1.5, span: 4 },
  { id: 'cubic', label: tex`\(f(x) = \frac{x^3}{4}\)`, f: (x) => x ** 3 / 4, fp: (x) => 0.75 * x * x, fpp: (x) => 1.5 * x, dom: [-2.5, 2.5], a: 1, x: 1.5, span: 4 },
];

export function estimate(id, a, x) {
  const k = LINEAR_FUNCS.find((q) => q.id === id);
  const line = k.f(a) + k.fp(a) * (x - a);
  const actual = k.f(x);
  const error = line - actual;
  // Which way the curve bends between a and x; null when it changes on the way.
  const [m, n] = [k.fpp(a), k.fpp(x)];
  const bend = m >= 0 && n >= 0 && m + n > 0 ? 'up' : m <= 0 && n <= 0 && m + n < 0 ? 'down' : null;
  return { line, actual, error, bend, kind: Math.abs(error) < 1e-9 ? 'exact' : error > 0 ? 'over' : 'under' };
}

export default function LinearizationLab({ preset = 'root' }) {
  const [id, setId] = useState(LINEAR_FUNCS.some((q) => q.id === preset) ? preset : 'root');
  const k = LINEAR_FUNCS.find((q) => q.id === id);
  const [a, setA] = useState(k.a);
  const [x, setX] = useState(k.x);
  const [z, setZ] = useState(0);
  const e = estimate(id, a, x);
  const zoom = 2 ** z;
  const v = useSmooth({ a, x, half: Math.max(k.span, Math.abs(x - a) * 1.1) / zoom });
  const p = makePlot([v.a - v.half, v.a + v.half], [k.f(v.a) - v.half * 0.75, k.f(v.a) + v.half * 0.75], 320, 240);
  const tangent = (q) => k.f(v.a) + k.fp(v.a) * (q - v.a);
  const safe = (q) => ((id === 'root' && q < 0) || (id === 'ln' && q <= 0) ? NaN : k.f(q));
  const pick = (next) => { const q = LINEAR_FUNCS.find((f) => f.id === next); setId(next); setA(q.a); setX(q.x); setZ(0); };
  const fa = k.f(a); const m = k.fp(a);

  let why;
  if (x === a) why = tex`At \(x = a\) the line touches the curve, so the estimate is exact. Move \(x\) away from \(a\).`;
  else if (e.bend === 'down') why = tex`The curve bends down (concave down) between \(a\) and \(x\), so the tangent line lies above it: an overestimate.`;
  else if (e.bend === 'up') why = tex`The curve bends up (concave up) between \(a\) and \(x\), so the tangent line lies below it: an underestimate.`;
  else why = tex`The curve changes concavity between \(a\) and \(x\), so its bend alone does not settle it. Here the line is ${e.kind === 'over' ? 'above' : e.kind === 'under' ? 'below' : 'on'} the curve.`;

  return (
    <SimCard title="tangent line estimates">
      <Picker label="Function f" list={LINEAR_FUNCS} id={id} onPick={pick} />
      <Plot p={p} label={`${k.label} and its tangent at x = ${num(a)}; at x = ${num(x)} the line gives ${num(e.line, 4)} and f gives ${num(e.actual, 4)}`}>
        <path d={curve(p, safe)} fill="none" strokeWidth="3" className="stroke-primary-400" />
        <path d={curve(p, tangent)} fill="none" strokeWidth="2" strokeDasharray="7 4" className="stroke-warning-400" />
        <line x1={p.X(v.x)} x2={p.X(v.x)} y1={p.Y(k.f(v.x))} y2={p.Y(tangent(v.x))} strokeWidth="4" className="stroke-error-400" />
        <circle cx={p.X(v.x)} cy={p.Y(k.f(v.x))} r="4" className="fill-primary-400" />
        <circle cx={p.X(v.x)} cy={p.Y(tangent(v.x))} r="4" className="fill-warning-400" />
        <circle cx={p.X(v.a)} cy={p.Y(k.f(v.a))} r="5" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', tex`\(f\)`], ['bg-warning-400', tex`tangent line \(L\)`], ['bg-error-400', tex`error at \(x\)`]]} />
      <Slider label={tex`Point of tangency \(a\)`} value={a} text={num(a)} min={k.dom[0]} max={k.dom[1]} step="0.25" onChange={setA} />
      <Slider label={tex`Estimate \(f\) at \(x\)`} value={x} text={num(x)} min={k.dom[0]} max={k.dom[1]} step="0.05" onChange={setX} />
      <Slider label="Zoom in on the point of tangency" value={z} text={`${num(zoom, 0)}×`} min="0" max="6" step="1" onChange={setZ} />
      <Readout rows={[
        [tex`Tangent line estimate \(L(x)\)`, num(e.line, 4)],
        [tex`Actual \(f(x)\)`, num(e.actual, 4)],
        [tex`Error \(L(x) - f(x)\)`, num(e.error, 4)],
        ['Estimate is', { over: 'an overestimate', under: 'an underestimate', exact: 'exact' }[e.kind]],
      ]}>
        <p>{rich(tex`\(L(x) = f(a) + f'(a)(x - a) = ${num(fa, 3)} ${m < 0 ? '-' : '+'} ${num(Math.abs(m), 3)}(x ${a < 0 ? '+' : '-'} ${num(Math.abs(a))})\)`)}</p>
        <p>{rich(why)}{zoom >= 16 ? ' At this zoom the curve and its tangent are almost the same line: that is local linearity.' : ''}</p>
      </Readout>
    </SimCard>
  );
}
