import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex, useSmooth } from './plot';
import { fitLine } from './RegressionLab';

// Move a line to make the squares of the residuals as small as possible, AP Statistics 5.4–5.5.
// Rebuilt from the Least Squares Explorer MicroSim in Dan McCreary's Statistics course
// (CC BY-NC-SA 4.0). The data are made up.
export const PTS = [[1, 4], [2, 3], [3, 6], [4, 5], [5, 8], [6, 7], [7, 9]];
const MX = 4;
const MY = 6;

/** Sum of squared residuals for y = a + bx. Exported for tests. */
export const ssr = (a, b, pts = PTS) => pts.reduce((s, [x, y]) => s + (y - a - b * x) ** 2, 0);
export const BEST = fitLine(PTS);
const LOW = ssr(BEST.a, BEST.b);
const FLAT = ssr(MY, 0); // the line ŷ = ȳ

const p = makePlot([-0.9, 11.1], [-0.9, 11.1], 320, 320);

export default function SquaresLab() {
  const [a, setA] = useState(6);
  const [b, setB] = useState(0);
  const best = Math.abs(a - BEST.a) < 0.051 && Math.abs(b - BEST.b) < 0.026;
  const now = ssr(a, b);
  const line = useSmooth({ a, b });
  const f = (x) => line.a + line.b * x;
  return (
    <SimCard title="Least squares">
      <Plot p={p} xName="x" yName="y" label={`Seven points and the line y equals ${num(a, 1)} plus ${num(b)} x. The squares add to ${num(now, 1)}.`}>
        {PTS.map(([x, y]) => {
          const e = y - f(x);
          const side = Math.abs(e);
          return <rect key={x} x={p.X(e > 0 ? x - side : x)} y={p.Y(Math.max(y, f(x)))} width={p.X(side) - p.X(0)} height={p.Y(0) - p.Y(side)} strokeWidth="1.5" className="fill-warning-500/25 stroke-warning-400" />;
        })}
        <path d={curve(p, f)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        {PTS.map(([x, y]) => <circle key={x} cx={p.X(x)} cy={p.Y(y)} r="4.5" className="fill-content-primary" />)}
        <circle cx={p.X(MX)} cy={p.Y(MY)} r="6" fill="none" strokeWidth="2.5" className="stroke-error-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'your line'], ['bg-warning-400', 'squared residuals'], ['bg-error-400', 'mean point (4, 6)']]} />
      <Slider label={tex`Intercept \(a\)`} value={a} text={num(a, 1)} min={0} max={8} step={0.1} onChange={setA} />
      <Slider label={tex`Slope \(b\)`} value={b} text={num(b)} min={-1} max={2} step={0.05} onChange={setB} />
      <div className="mt-3">
        <button type="button" onClick={() => { setA(BEST.a); setB(BEST.b); }} className={btn(best)}>Show the least-squares line</button>
      </div>
      <Readout rows={[
        ['Your line', tex`\(\hat{y} = ${num(a, 1)} ${b < 0 ? '−' : '+'} ${num(Math.abs(b))}x\)`],
        ['Sum of squared residuals', num(now, 1)],
        ['Smallest possible', num(LOW, 1)],
        ['Flat line at the mean', num(FLAT, 1)],
      ]}>
        <p>{rich(best
          ? tex`This is the least-squares line. It goes through the mean point. It cuts the sum from ${num(FLAT, 1)} to ${num(LOW, 1)}, which is ${num((1 - LOW / FLAT) * 100, 0)}% smaller, so \(r^2 = ${num(1 - LOW / FLAT)}\).`
          : b === 0 && Math.abs(a - MY) < 0.05
            ? tex`This flat line predicts the mean of \(y\) for everyone. Tilt it to follow the points, and watch the squares shrink.`
          : now > FLAT
            ? tex`Your line predicts worse than a flat line at the mean of \(y\). Keep adjusting.`
            : 'Better than the flat line at the mean. Try to pass through the red circle, then adjust the slope.')}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Each square’s side is one residual: {rich(tex`\(y - \hat{y}\)`)}, actual minus predicted. The data are made up.</p>
    </SimCard>
  );
}
