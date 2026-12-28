import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, rich, tex } from './plot';

/**
 * A graph made of shapes, integrated with geometry (AP Calculus 6.6). Slide the
 * limits: area above the axis adds, area below subtracts, and a > b flips the
 * sign. Idea from Dan McCreary's "Net Signed Area Visualizer" MicroSim
 * (CC BY-NC-SA 4.0), rebuilt on the kind of graph the exam gives.
 */
export const f = (x) => (x < 2 ? 2 : x < 4 ? 6 - 2 * x : x < 5 ? -2 : x < 6 ? 2 * x - 12 : Math.sqrt(Math.max(0, 4 - (x - 8) ** 2)));

/** Area above and below the axis from 0 to x, exactly. */
function upTo(x) {
  const c = (lo, hi) => Math.min(Math.max(x, lo), hi) - lo; // how far x reaches into a piece
  const u = c(6, 10) - 2;
  const cap = (u * Math.sqrt(Math.max(0, 4 - u * u))) / 2 + 2 * Math.asin(u / 2) + Math.PI;
  const [s, d, e, g] = [c(2, 3), c(3, 4), c(4, 5), c(5, 6)];
  return { up: 2 * c(0, 2) + 2 * s - s * s + cap, down: d * d + 2 * e + 2 * g - g * g };
}
export function net(a, b) {
  const [p, q] = [upTo(Math.min(a, b)), upTo(Math.max(a, b))];
  const up = q.up - p.up;
  const down = q.down - p.down;
  return { up, down, value: (a > b ? -1 : 1) * (up - down) };
}

const P = makePlot([-0.6, 10.6], [-3, 3], 330, 177);
const XS = Array.from({ length: 501 }, (_, i) => i / 50);
const path = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${P.X(x).toFixed(1)},${P.Y(y).toFixed(1)}`).join('');

export default function NetAreaLab() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(5);
  const { up, down, value } = net(a, b);
  const [lo, hi] = [Math.min(a, b), Math.max(a, b)];
  const inside = XS.filter((x) => x >= lo && x <= hi);
  const region = (keep) => `${path([[lo, 0], ...inside.map((x) => [x, keep(f(x))]), [hi, 0]])}Z`;
  return (
    <SimCard title="area with a sign">
      <Plot p={P} label={`f on 0 to 10, made of line segments and a half circle. The integral from ${num(a)} to ${num(b)} is ${num(value)}`}>
        <path d={region((y) => Math.max(0, y))} className="fill-primary-500/40" />
        <path d={region((y) => Math.min(0, y))} className="fill-error-500/40" />
        <path d={path(XS.map((x) => [x, f(x)]))} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
        {[a, b].map((x, i) => <line key={i} x1={P.X(x)} x2={P.X(x)} y1={P.Y(-2.6)} y2={P.Y(2.6)} strokeWidth="1.5" strokeDasharray="4 3" className="stroke-warning-400" />)}
      </Plot>
      <Legend items={[['bg-primary-400', 'adds'], ['bg-error-400', 'subtracts']]} />
      <Slider label={tex`Lower limit \(a\)`} value={a} text={num(a)} min="0" max="10" step="0.5" onChange={setA} />
      <Slider label={tex`Upper limit \(b\)`} value={b} text={num(b)} min="0" max="10" step="0.5" onChange={setB} />
      <Readout rows={[['Area above the axis', num(up)], ['Area below the axis', num(down)], ['Total area', num(up + down)], [tex`Integral \(\int_{${num(a)}}^{${num(b)}} f(x)\,dx\)`, num(value)]]}>
        <p>{a === b
          ? 'The limits are equal. The interval has no width, so the integral is 0.'
          : a > b
            ? rich(tex`\(a\) is greater than \(b\), so the integral runs right to left. Its sign flips: below minus above.`)
            : down === 0
              ? 'All of this region is above the axis, so the integral equals the area.'
              : 'The integral is the area above minus the area below. That is not the total area.'}</p>
      </Readout>
    </SimCard>
  );
}
