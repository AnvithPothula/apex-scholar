import React, { useState } from 'react';
import { integrate, riemannPieces } from '../../utils/widgetSpec';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * Definite integrals two ways (AP Calculus 6.1–6.6). "sums": left, right,
 * midpoint and trapezoidal sums closing in on the exact area, with the reason
 * each one is too big or too small. "accumulate": g(x) = ∫ f from 0 to x drawn
 * under f, so g′ = f can be read off (the Fundamental Theorem).
 * rise is +1 increasing / −1 decreasing; bend is +1 concave up / −1 down / 0 straight.
 */
export const AREAS = [
  { id: 'up', label: tex`\(f(x) = 1 + \frac{x^2}{4}\)`, f: (x) => 1 + (x * x) / 4, g: (x) => x + x ** 3 / 12, b: 4, y: [-1, 6], gy: [-2, 10], rise: 1, bend: 1 },
  { id: 'root', label: tex`\(f(x) = 1 + \sqrt{x}\)`, f: (x) => 1 + Math.sqrt(Math.max(0, x)), g: (x) => x + (2 / 3) * Math.max(0, x) ** 1.5, b: 4, y: [-1, 4], gy: [-2, 10], rise: 1, bend: -1 },
  { id: 'line', label: tex`\(f(x) = 3 - 2x\)`, f: (x) => 3 - 2 * x, g: (x) => 3 * x - x * x, b: 4, y: [-6, 4], gy: [-5, 4], rise: -1, bend: 0 },
  { id: 'sin', label: tex`\(f(x) = \sin x\)`, f: Math.sin, g: (x) => 1 - Math.cos(x), b: 2 * Math.PI, y: [-1.5, 1.5], gy: [-0.5, 2.5] },
];
const METHODS = [{ id: 'left', label: 'Left' }, { id: 'right', label: 'Right' }, { id: 'midpoint', label: 'Midpoint' }, { id: 'trapezoid', label: 'Trapezoid' }];

/** Is this sum over, under or exact, and why? */
export function verdict({ rise, bend }, method) {
  if (rise === undefined) return { size: null, why: tex`\(\sin x\) rises, falls and bends both ways on this interval, so no rule says whether the sum is over or under.` };
  if (method === 'left' || method === 'right') {
    const under = (method === 'left') === (rise > 0);
    return { size: under ? 'under' : 'over', why: tex`\(f\) is ${rise > 0 ? 'increasing' : 'decreasing'}, so each ${method} height is the ${under ? 'smallest' : 'largest'} value on its piece: an ${under ? 'under' : 'over'}estimate.` };
  }
  if (!bend) return { size: 'exact', why: tex`\(f\) is a straight line, so the ${method} sum is exact with any number of pieces.` };
  const over = (method === 'trapezoid') === (bend > 0);
  return { size: over ? 'over' : 'under', why: tex`\(f\) is concave ${bend > 0 ? 'up' : 'down'}, so the ${method === 'trapezoid' ? `chords lie ${bend > 0 ? 'above' : 'below'} the curve` : `midpoint rectangles ${bend > 0 ? 'miss more than they add' : 'add more than they miss'}`}: an ${over ? 'over' : 'under'}estimate.` };
}

function Sums({ k }) {
  const [n, setN] = useState(4);
  const [method, setMethod] = useState('left');
  const play = usePlay(n, (v) => setN(Math.round(v)), { min: 1, max: 60, seconds: 8 });
  const p = makePlot([-0.6, k.b + 0.6], k.y);
  const { pieces, sum } = riemannPieces(k.f, 0, k.b, n, method);
  const exact = k.g(k.b);
  return (
    <>
      <Picker label="Kind of sum" list={METHODS} id={method} onPick={setMethod} />
      <Plot p={p} label={`${method} sum with ${n} pieces under ${k.label}: ${num(sum, 3)}; the exact integral is ${num(exact, 3)}`}>
        {pieces.map(({ x0, x1, y0, y1 }) => (
          <polygon key={x0} points={`${p.X(x0)},${p.Y(0)} ${p.X(x0)},${p.Y(y0)} ${p.X(x1)},${p.Y(y1)} ${p.X(x1)},${p.Y(0)}`} strokeWidth={n > 30 ? 0.5 : 1}
            className={(y0 + y1) / 2 >= 0 ? 'fill-primary-500/30 stroke-primary-400' : 'fill-error-500/30 stroke-error-400'} />
        ))}
        <path d={curve(p, k.f, [0, k.b])} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', 'counts as positive'], ['bg-error-400', 'below the axis: counts as negative']]} />
      <Slider label={tex`Number of pieces \(n\)`} value={n} text={String(n)} play={play} min="1" max="60" step="1" onChange={setN} />
      <Readout playing={play.playing} rows={[[tex`Width of each piece \(\Delta x\)`, num(k.b / n, 3)], [`${METHODS.find((m) => m.id === method).label} sum`, num(sum, 4)], [tex`Exact integral \(\int_0^{${k.id === 'sin' ? tex`2\pi` : k.b}} f(x)\,dx\)`, num(exact, 4)], ['Error (sum − exact)', num(sum - exact, 4)]]}>
        <p>{rich(verdict(k, method).why)}</p>
        <p>More pieces make the error shrink toward 0. The integral is the limit of these sums.</p>
      </Readout>
    </>
  );
}

function Accumulate({ k }) {
  const [x, setX] = useState(1);
  const play = usePlay(x, setX, { min: 0, max: k.b, seconds: 7 });
  const p = makePlot([-0.6, k.b + 0.6], k.y, 320, 180);
  const q = makePlot([-0.6, k.b + 0.6], k.gy, 320, 150);
  const fx = k.f(x);
  const pts = Array.from({ length: 121 }, (_, i) => (x * i) / 120);
  const region = (up) => `M${p.X(0)},${p.Y(0)} ${pts.map((t) => `L${p.X(t).toFixed(1)},${p.Y(up ? Math.max(0, k.f(t)) : Math.min(0, k.f(t))).toFixed(1)}`).join('')} L${p.X(x)},${p.Y(0)} Z`;
  const sign = Math.abs(fx) < 0.02 ? 0 : Math.sign(fx);
  return (
    <>
      <Plot p={p} yName="f" label={`${k.label.replace(/x/g, 't')} shaded from 0 to ${num(x)}`} xName="t">
        <path d={region(true)} className="fill-primary-500/35" />
        <path d={region(false)} className="fill-error-500/35" />
        <path d={curve(p, k.f, [0, k.b])} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
        <line x1={p.X(x)} x2={p.X(x)} y1={p.Y(0)} y2={p.Y(fx)} strokeWidth="2.5" className="stroke-warning-400" />
        <circle cx={p.X(x)} cy={p.Y(fx)} r="4.5" className="fill-warning-400" />
      </Plot>
      <p className="text-caption text-content-muted text-center mt-3 mb-1">{rich(tex`\(g(x) = \int_0^x f(t)\,dt\)`)}</p>
      <Plot p={q} yName="g" label={`g(${num(x)}) = ${num(k.g(x), 3)}, with slope ${num(fx, 3)}`}>
        <path d={curve(q, k.g, [0, k.b])} fill="none" strokeWidth="1.5" opacity="0.6" className="stroke-content-muted" />
        <path d={curve(q, k.g, [0, Math.max(x, 1e-6)])} fill="none" strokeWidth="2.5" className="stroke-accent-400" />
        <line x1={q.X(x - 0.7)} y1={q.Y(k.g(x) - 0.7 * fx)} x2={q.X(x + 0.7)} y2={q.Y(k.g(x) + 0.7 * fx)} strokeWidth="2" className="stroke-warning-400" />
        <circle cx={q.X(x)} cy={q.Y(k.g(x))} r="4.5" className="fill-accent-400" />
      </Plot>
      <Slider label={tex`Upper limit \(x\)`} value={x} text={num(x)} play={play} min="0" max={k.b} step="0.01" onChange={setX} />
      <Readout playing={play.playing} rows={[[tex`\(g(x)\), the area so far`, num(k.g(x), 3)], [tex`\(f(x)\), the height here`, num(fx, 3)], [tex`\(g'(x)\), the slope of \(g\)`, num(fx, 3)]]}>
        <p>{rich(sign > 0 ? tex`\(f(x)\) is positive, so \(g\) is increasing: area is being added.` : sign < 0 ? tex`\(f(x)\) is negative, so \(g\) is decreasing: area below the axis is taken away.` : tex`\(f(x)\) is 0, so \(g\) is flat here. If \(f\) changes sign at this \(x\), \(g\) has a relative maximum or minimum.`)}</p>
        <p>{rich(tex`The slope of \(g\) always equals the height of \(f\). That is the Fundamental Theorem: \(g'(x) = f(x)\).`)}</p>
      </Readout>
    </>
  );
}

export default function RiemannLab({ preset = 'sums' }) {
  const [mode, setMode] = useState(preset === 'accumulate' ? 'accumulate' : 'sums');
  const [id, setId] = useState(preset === 'accumulate' ? 'sin' : 'up');
  const k = AREAS.find((q) => q.id === id);
  return (
    <SimCard title="area and accumulation">
      <Picker label="Mode" list={[{ id: 'sums', label: 'Riemann sums' }, { id: 'accumulate', label: 'Accumulation function' }]} id={mode} onPick={setMode} />
      <Picker label="Function f" list={AREAS} id={id} onPick={setId} />
      {mode === 'sums' ? <Sums key={id} k={k} /> : <Accumulate key={id} k={k} />}
    </SimCard>
  );
}

/** For the test: the written-out antiderivative against a numeric integral. */
export const checkArea = (k) => k.g(k.b) - integrate(k.f, 0, k.b);
