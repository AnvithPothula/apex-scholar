import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, makePlot, num, rich, tex } from './plot';

/**
 * The average value of a function (AP Calculus 8.1): set a rectangle's height until its area matches the area under the curve.
 * Idea from Dan McCreary's "Average Value" MicroSim (CC BY-NC-SA 4.0), rebuilt so that the student does the leveling.
 */
export const CURVES = [
  { id: 'arch', label: tex`\(4x - x^2\)`, f: (x) => 4 * x - x * x, b: 4, area: 32 / 3, at: [2 - Math.sqrt(4 / 3), 2 + Math.sqrt(4 / 3)], y: [-0.8, 5], note: 'The ends average 0 and the top is 4. The average value is neither 0 nor 2: the curve stays high for most of the interval.' },
  { id: 'root', label: tex`\(\sqrt{x}\)`, f: Math.sqrt, b: 4, area: 16 / 3, at: [16 / 9], y: [-0.5, 2.6], note: 'The average of the two ends would be 1. The curve is above 1 for most of the interval, so its average value is higher.' },
  { id: 'line', label: tex`\(\frac{x}{2} + 1\)`, f: (x) => x / 2 + 1, b: 4, area: 8, at: [2], y: [-0.6, 3.6], note: 'For a straight line, the average value is the average of the two ends. This shortcut works only for lines.' },
  { id: 'wave', label: tex`\(2\sin x\)`, f: (x) => 2 * Math.sin(x), b: 2 * Math.PI, area: 0, at: [Math.PI], y: [-2.6, 2.6], note: 'The part below the axis cancels the part above, so the average value is 0.' },
];
export const average = (c) => c.area / c.b;

export default function AverageLab({ preset = 'arch' }) {
  const [id, setId] = useState(CURVES.some((c) => c.id === preset) ? preset : 'arch');
  const [h, setH] = useState(1);
  const c = CURVES.find((q) => q.id === id);
  const avg = average(c);
  const level = Math.abs(h - avg) < 0.026;
  const p = makePlot([-0.12 * c.b, 1.12 * c.b], c.y, 320, 220);
  const pts = Array.from({ length: 161 }, (_, i) => (c.b * i) / 160);
  const path = (list) => list.map(([x, y], i) => `${i ? 'L' : 'M'}${p.X(x).toFixed(1)},${p.Y(y).toFixed(1)}`).join('');
  const between = (keep) => `${path([[0, h], ...pts.map((x) => [x, keep(c.f(x))]), [c.b, h]])}Z`;
  const pick = (next) => { setId(next); setH(1); };
  return (
    <SimCard title="level the area">
      <Picker label="Function" list={CURVES} id={id} onPick={pick} />
      <Plot p={p} label={`The curve from 0 to ${num(c.b)} and a rectangle of height ${num(h)}`}>
        <rect x={p.X(0)} width={p.X(c.b) - p.X(0)} y={Math.min(p.Y(h), p.Y(0))} height={Math.abs(p.Y(h) - p.Y(0))} className="fill-primary-500/20" />
        <path d={between((y) => Math.max(y, h))} className="fill-success-500/50" />
        <path d={between((y) => Math.min(y, h))} className="fill-warning-500/50" />
        <path d={path(pts.map((x) => [x, c.f(x)]))} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
        <line x1={p.X(0)} x2={p.X(c.b)} y1={p.Y(h)} y2={p.Y(h)} strokeWidth="2.5" className="stroke-primary-400" />
        {level && c.at.map((x) => <circle key={x} cx={p.X(x)} cy={p.Y(avg)} r="5" className="fill-content-primary" />)}
      </Plot>
      <Legend items={[['bg-success-400', 'curve above your line'], ['bg-warning-400', 'curve below your line']]} />
      <Slider label="Height of the rectangle" value={h} text={num(h)} min={Math.ceil(c.y[0] * 10) / 10 + 0.1} max={c.y[1] - 0.2} step="0.05" onChange={setH} />
      <button type="button" className={`${btn(level)} mt-3`} onClick={() => setH(avg)}>Level it exactly</button>
      <Readout rows={[
        [tex`Integral \(\int_0^{${c.id === 'wave' ? '2\\pi' : c.b}} f(x)\,dx\)`, num(c.area)],
        ['Rectangle: height × width', num(h * c.b)],
        ...(level ? [['Average value', num(avg)], [tex`\(f(c)\) equals it at`, c.at.map((x) => `c = ${num(x)}`).join(' and ')]] : []),
      ]}>
        <p>{level ? c.note : rich(h > avg ? 'The rectangle is too big. There is more orange than green, so lower the line.' : 'The rectangle is too small. There is more green than orange, so raise the line.')}</p>
      </Readout>
    </SimCard>
  );
}
