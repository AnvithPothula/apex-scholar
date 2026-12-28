import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex } from './plot';

/**
 * Improper integrals of 1/x^p (AP Calculus BC 6.13). "tail" pushes b toward
 * infinity from 1; "spike" pushes a toward 0. The lower graph is the area so
 * far, which levels off (converges) or keeps climbing (diverges). Original.
 */
const near1 = (p) => Math.abs(p - 1) < 1e-9;

/** Area under 1/x^p between 1 and t (t either side of 1), and its limit. */
export const area = (p, t) => Math.abs(near1(p) ? Math.log(t) : (t ** (1 - p) - 1) / (1 - p));
export const limit = (p, kind) => (kind === 'tail' ? (p > 1 && !near1(p) ? 1 / (p - 1) : Infinity) : (p < 1 && !near1(p) ? 1 / (1 - p) : Infinity));

const KINDS = [{ id: 'tail', label: tex`From 1 to \(\infty\)` }, { id: 'spike', label: 'From 0 to 1' }];
const TOP = { tail: makePlot([-0.5, 10.5], [-0.15, 1.2], 320, 165), spike: makePlot([-0.06, 1.15], [-1, 9], 320, 165) };
const LOW = makePlot([-0.35, 6.3], [-0.8, 6.5], 320, 165);
const show = (t) => (t < 100 ? num(t, t < 0.1 ? 6 : 1) : Math.round(t).toLocaleString('en-US'));

export default function ImproperLab({ preset = 'tail' }) {
  const [kind, setKind] = useState(preset === 'spike' ? 'spike' : 'tail');
  const [p, setP] = useState(2);
  const [k, setK] = useState(1); // the moving limit is 10^k or 10^−k
  const tail = kind === 'tail';
  const t = 10 ** (tail ? k : -k);
  const plot = TOP[kind];
  const f = (x) => x ** -p;
  const [lo, hi] = tail ? [1, Math.min(t, plot.x[1])] : [Math.max(t, 0.002), 1];
  const pts = Array.from({ length: 241 }, (_, i) => lo * (hi / lo) ** (i / 240));
  const sofar = area(p, t);
  const L = limit(p, kind);
  const moving = tail ? 'b' : 'a';
  return (
    <SimCard title="does the area ever stop growing?">
      <Picker label="Interval" list={KINDS} id={kind} onPick={setKind} />
      <Plot p={plot} label={`y = 1 over x to the ${num(p)}, shaded from ${tail ? `1 to ${show(t)}` : `${show(t)} to 1`}`}>
        <path d={`M${plot.X(lo)},${plot.Y(0)}${pts.map((x) => `L${plot.X(x).toFixed(1)},${plot.Y(Math.min(f(x), 50)).toFixed(1)}`).join('')}L${plot.X(hi)},${plot.Y(0)}Z`} className="fill-primary-500/35" />
        <path d={curve(plot, f, [tail ? 0.3 : 0.004, plot.x[1]], 600)} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
      </Plot>
      <p className="text-caption text-content-muted text-center mt-3 mb-1">Area so far</p>
      <Plot p={LOW} xName="" yName="area" xFmt={(v) => (v % 2 || v === 0 ? '' : tail ? `10${'⁰¹²³⁴⁵⁶'[v]}` : `10⁻${'⁰¹²³⁴⁵⁶'[v]}`)} label={`Area so far is ${num(sofar, 3)}; ${L === Infinity ? 'it grows without limit' : `it levels off at ${num(L, 3)}`}`}>
        <path d={curve(LOW, (s) => area(p, 10 ** (tail ? s : -s)), [0, 6.3])} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        {L !== Infinity && <line x1={LOW.X(0)} x2={LOW.X(6.3)} y1={LOW.Y(L)} y2={LOW.Y(L)} strokeWidth="1.5" strokeDasharray="5 4" className="stroke-warning-400" />}
        <circle cx={LOW.X(k)} cy={LOW.Y(sofar)} r="5" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', tex`area against \(${moving}\)`], ...(L === Infinity ? [] : [['bg-warning-400', 'limit']])]} />
      <Slider label={tex`Power \(p\) in \(\frac{1}{x^p}\)`} value={p} text={num(p)} min="0.5" max="3" step="0.1" onChange={setP} />
      <Slider label={tail ? tex`Upper limit \(b\)` : tex`Lower limit \(a\)`} value={k} text={show(t)} min="0" max="6" step="0.25" onChange={setK} />
      <Readout rows={[['Area so far', num(sofar, 3)], ['Limit', L === Infinity ? 'none' : num(L, 3)], [tex`\(\displaystyle\int_${tail ? tex`1^{\infty}` : '0^1'} \frac{1}{x^{${num(p)}}}\,dx\)`, L === Infinity ? 'diverges' : 'converges']]}>
        <p>{rich(near1(p)
          ? tex`\(p = 1\) gives \(\ln\), which grows very slowly but never stops. The integral diverges on both intervals.`
          : tail
            ? (p > 1 ? 'The curve falls fast enough. The region goes on forever, but its area is finite.' : tex`The curve falls too slowly. The area passes every number if \(b\) is large enough.`)
            : (p < 1 ? 'The curve rises slowly near 0. The region is infinitely tall, but its area is finite.' : 'The curve rises too fast near 0. The area has no limit.'))}</p>
      </Readout>
    </SimCard>
  );
}
