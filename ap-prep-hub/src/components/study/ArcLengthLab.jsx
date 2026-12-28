import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex } from './plot';

/** Arc length as a limit of straight pieces (AP Calculus BC 8.13). Original to Apex. `length` is the exact length. */
export const ARCS = [
  { id: 'power', label: tex`\(y = \frac{2}{3}x^{3/2}\)`, f: (x) => (2 / 3) * x ** 1.5, d: Math.sqrt, b: 3, length: 14 / 3, set: tex`\(\int_0^3 \sqrt{1 + x}\,dx\)`, win: [[-0.4, 4], [-0.6, 3.9]], say: tex`\(\frac{dy}{dx} = \sqrt{x}\), so the root becomes \(\sqrt{1 + x}\). You can integrate this one by hand.` },
  { id: 'parabola', label: tex`\(y = x^2\)`, f: (x) => x * x, d: (x) => 2 * x, b: 2, length: Math.sqrt(17) + Math.asinh(4) / 4, set: tex`\(\int_0^2 \sqrt{1 + 4x^2}\,dx\)`, win: [[-1.6, 3.6], [-0.6, 4.6]], say: tex`\(\frac{dy}{dx} = 2x\). On the exam you set this up and use the calculator.` },
  { id: 'sine', label: tex`\(y = \sin x\)`, f: Math.sin, d: Math.cos, b: Math.PI, length: 3.8201977890277, set: tex`\(\int_0^{\pi} \sqrt{1 + \cos^2 x}\,dx\)`, win: [[-0.3, 3.5], [-1, 2.4]], say: tex`\(\frac{dy}{dx} = \cos x\). Square the derivative, not the function.` },
];
/** The corners of n straight pieces with equal steps in x, and their total length. */
export function chords(arc, n) {
  const pts = Array.from({ length: n + 1 }, (_, i) => [(arc.b * i) / n, arc.f((arc.b * i) / n)]);
  return { pts, total: pts.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - pts[i][0], y - pts[i][1]), 0) };
}

export default function ArcLengthLab() {
  const [id, setId] = useState('power');
  const [n, setN] = useState(2);
  const arc = ARCS.find((q) => q.id === id);
  const { pts, total } = chords(arc, n);
  const p = makePlot(...arc.win, 320, (320 * (arc.win[1][1] - arc.win[1][0])) / (arc.win[0][1] - arc.win[0][0]));
  const i = Math.floor((n - 1) / 2) + (n > 1 ? 1 : 0); // the piece that shows its triangle
  const [[ax, ay], [bx, by]] = [pts[i], pts[i + 1] || pts[i]];
  const xy = ([x, y]) => `${p.X(x).toFixed(1)},${p.Y(y).toFixed(1)}`;
  return (
    <SimCard title="measure a curve with straight pieces">
      <Picker label="Curve" list={ARCS} id={id} onPick={setId} />
      <Plot p={p} size="max-w-sm" label={`The curve and ${n} straight pieces with a total length of ${num(total, 4)}`}>
        <path d={curve(p, arc.f, [0, arc.b])} fill="none" strokeWidth="3" className="stroke-content-muted" />
        <path d={`M${xy([ax, ay])}L${xy([bx, ay])}L${xy([bx, by])}`} fill="none" strokeWidth="2" strokeDasharray="4 3" className="stroke-warning-400" />
        <path d={`M${pts.map(xy).join('L')}`} fill="none" strokeWidth="2" className="stroke-primary-400" />
        {pts.map((q) => <circle key={q[0]} cx={p.X(q[0])} cy={p.Y(q[1])} r="3" className="fill-primary-400" />)}
      </Plot>
      <Legend items={[['bg-content-muted', 'curve'], ['bg-primary-400', 'straight pieces'], ['bg-warning-400', tex`\(\Delta x\) and \(\Delta y\) of one piece`]]} />
      <Slider label="Number of pieces" value={n} text={String(n)} min="1" max="20" step="1" onChange={setN} />
      <Readout rows={[
        ['This piece', `√(${num(bx - ax)}² + ${num(Math.abs(by - ay))}²) = ${num(Math.hypot(bx - ax, by - ay), 3)}`],
        ['All pieces together', num(total, 4)], ['Exact length', arc.set], ['', num(arc.length, 4)],
      ]}>
        <p>{rich(arc.say)}</p>
        <p>A straight piece is the shortest way between its ends, so the total is never longer than the curve.</p>
      </Readout>
    </SimCard>
  );
}
