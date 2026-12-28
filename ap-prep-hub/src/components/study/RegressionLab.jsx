import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex } from './plot';

/**
 * Fitting a model and checking it (AP Precalculus 1.13–1.14, 2.5–2.6; AP
 * Statistics, regression): scatterplot with a least-squares line, parabola or
 * exponential, and the residual plot that says whether the shape was right.
 * An extra point can be dragged in to see influence. The data are made up.
 */
export const DATA = [
  { id: 'line', label: 'Hours studied and score', x: 'hours', y: 'score', pts: [[1, 62], [2, 63], [3, 70], [4, 69], [5, 77], [6, 76], [7, 84], [8, 85], [9, 88]], best: 'linear' },
  { id: 'growth', label: 'Followers by week', x: 'week', y: 'followers', pts: [[1, 13], [2, 15], [3, 21], [4, 25], [5, 34], [6, 42], [7, 57], [8, 71], [9, 94]], best: 'exponential' },
  { id: 'arc', label: 'Height of a ball', x: 'time', y: 'height', pts: [[1, 22], [2, 41], [3, 53], [4, 61], [5, 64], [6, 60], [7, 54], [8, 40], [9, 23]], best: 'quadratic' },
];
const MODELS = [{ id: 'linear', label: 'Linear' }, { id: 'quadratic', label: 'Quadratic' }, { id: 'exponential', label: 'Exponential' }];
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;

export function fitLine(pts) {
  const mx = mean(pts.map((p) => p[0]));
  const my = mean(pts.map((p) => p[1]));
  const sxx = pts.reduce((s, [x]) => s + (x - mx) ** 2, 0);
  const syy = pts.reduce((s, [, y]) => s + (y - my) ** 2, 0);
  const sxy = pts.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0);
  const b = sxy / sxx;
  return { a: my - b * mx, b, r: sxy / Math.sqrt(sxx * syy), f: (x) => my + b * (x - mx) };
}

/** Least-squares parabola, from the 3 × 3 normal equations with x measured from its mean. */
export function fitQuadratic(pts) {
  const m = mean(pts.map((p) => p[0]));
  const S = (k) => pts.reduce((s, [x]) => s + (x - m) ** k, 0);
  const T = (k) => pts.reduce((s, [x, y]) => s + (x - m) ** k * y, 0);
  const M = [[S(0), S(1), S(2), T(0)], [S(1), S(2), S(3), T(1)], [S(2), S(3), S(4), T(2)]];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (j === i) continue;
      const q = M[j][i] / M[i][i];
      for (let k = i; k < 4; k++) M[j][k] -= q * M[i][k];
    }
  }
  const [c0, c1, c2] = [0, 1, 2].map((i) => M[i][3] / M[i][i]);
  return { a: c2, b: c1 - 2 * c2 * m, c: c0 - c1 * m + c2 * m * m, f: (x) => c0 + c1 * (x - m) + c2 * (x - m) ** 2 };
}

/** y = a·bˣ the way a graphing calculator does it: a line through (x, ln y). */
export function fitExponential(pts) {
  const l = fitLine(pts.map(([x, y]) => [x, Math.log(y)]));
  return { a: Math.exp(l.a), b: Math.exp(l.b), f: (x) => Math.exp(l.a + l.b * x) };
}

const sse = (v) => v.reduce((s, q) => s + q * q, 0);
/** Do the residuals follow a curve? True when a parabola explains over half of their variation. */
export function bends(xs, res) {
  const f = fitQuadratic(xs.map((x, i) => [x, res[i]])).f;
  return sse(res.map((v, i) => v - f(xs[i]))) < 0.5 * sse(res);
}

const FIT = { linear: fitLine, quadratic: fitQuadratic, exponential: fitExponential };
const plus = (v, t = '') => `${v < 0 ? '−' : '+'} ${num(Math.abs(v))}${t}`;
const formula = { linear: (m) => tex`\(\hat{y} = ${num(m.a)} ${plus(m.b, 'x')}\)`, quadratic: (m) => tex`\(\hat{y} = ${num(m.a)}x^2 ${plus(m.b, 'x')} ${plus(m.c)}\)`, exponential: (m) => tex`\(\hat{y} = ${num(m.a)}(${num(m.b, 3)})^x\)` };

export default function RegressionLab({ preset = 'growth', model: startModel = 'linear' }) {
  const [id, setId] = useState(DATA.some((q) => q.id === preset) ? preset : 'growth');
  const [model, setModel] = useState(startModel);
  const [extra, setExtra] = useState(null);
  const k = DATA.find((q) => q.id === id);
  const all = extra ? [...k.pts, extra] : k.pts;
  const m = FIT[model](all);
  const res = all.map(([x, y]) => y - m.f(x));
  const big = Math.max(...res.map(Math.abs));
  const span = [5, 10, 20, 50, 100].find((v) => v >= big * 1.1) || 200;
  const p = makePlot([-1.2, 12], [-9, 110], 320, 240);
  const q = makePlot([-1.2, 12], [-span, span], 320, 120);
  const without = extra && FIT[model](k.pts);
  const place = (x, y) => setExtra([Math.max(0.5, Math.min(11.5, Math.round(x * 2) / 2)), Math.max(1, Math.min(105, Math.round(y)))]);
  const pick = (next) => { setId(next); setExtra(null); };
  const named = `${model === 'exponential' ? 'an' : 'a'} ${model} model`;

  let note;
  if (extra) note = `The dashed curve is the fit without your point. ${extra[0] > 9 || extra[0] < 1 ? tex`Points far from the others in the \(x\) direction have high leverage: they pull the fit hardest.` : tex`Inside the range of the other \(x\)-values, one point mostly shifts the fit up or down.`}`;
  else if (bends(k.pts.map((v) => v[0]), res)) note = `The residuals are not random: they follow a curve. That pattern means ${named} is the wrong shape for these data${model === 'linear' && m.r > 0.9 ? tex`, even though \(r = ${num(m.r, 3)}\) looks strong` : ''}.`;
  else if (model === k.best) note = `The residuals scatter around 0 with no pattern, so ${named} is appropriate.`;
  else note = `These residuals show no clear pattern either, so ${named} is not ruled out. Compare the sums of squared residuals (the ${k.best} model's is ${num(sse(k.pts.map(([x, y]) => y - FIT[k.best](k.pts).f(x))), 1)})${k.best === 'linear' ? ', and when a line does the job, choose the simpler model' : ', and ask which shape makes sense for what is being measured'}.`;

  return (
    <SimCard title="fit a model, check the residuals">
      <Picker label="Data" list={DATA} id={id} onPick={pick} />
      <Picker label="Model" list={MODELS} id={model} onPick={setModel} />
      <Plot p={p} xName={k.x} yName={k.y} onPick={place} label={`${k.label} with a ${model} fit, ${formula[model](m)}`}>
        {all.map(([x, y], i) => <line key={i} x1={p.X(x)} x2={p.X(x)} y1={p.Y(y)} y2={p.Y(m.f(x))} strokeWidth="2" className="stroke-warning-400" />)}
        {without && <path d={curve(p, without.f)} fill="none" strokeWidth="1.5" strokeDasharray="5 4" className="stroke-content-secondary" />}
        <path d={curve(p, m.f)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        {all.map(([x, y], i) => <circle key={i} cx={p.X(x)} cy={p.Y(y)} r={i === k.pts.length ? 6 : 4} className={i === k.pts.length ? 'fill-error-400' : 'fill-content-primary'} />)}
      </Plot>
      <p className="text-caption text-content-muted text-center mt-3 mb-1">{rich(tex`Residual plot: \(y - \hat{y}\), actual minus predicted`)}</p>
      <Plot p={q} xName={k.x} xFmt={() => null} yName="residual" label={`Residuals: ${res.map((v) => num(v, 1)).join(', ')}`}>
        {all.map(([x], i) => <line key={i} x1={q.X(x)} x2={q.X(x)} y1={q.Y(0)} y2={q.Y(res[i])} strokeWidth="1.5" className="stroke-warning-400" />)}
        {all.map(([x], i) => <circle key={i} cx={q.X(x)} cy={q.Y(res[i])} r="4" className={i === k.pts.length ? 'fill-error-400' : 'fill-warning-400'} />)}
      </Plot>
      <Legend items={[['bg-primary-400', 'model'], ['bg-warning-400', 'residuals'], ...(extra ? [['bg-error-400', 'your point']] : [])]} />
      <div className="mt-3">
        <button type="button" aria-pressed={!!extra} onClick={() => setExtra(extra ? null : [11, 20])} className={btn(!!extra)}>{extra ? 'Remove the extra point' : 'Add an extra point'}</button>
        <span className="text-caption text-content-muted ml-3">or tap the top graph</span>
      </div>
      {extra && (
        <div className="grid wide:grid-cols-2 gap-x-4">
          <Slider label={tex`Extra point \(x\)`} value={extra[0]} text={num(extra[0])} min="0.5" max="11.5" step="0.5" onChange={(v) => setExtra([v, extra[1]])} />
          <Slider label={tex`Extra point \(y\)`} value={extra[1]} text={num(extra[1])} min="1" max="105" step="1" onChange={(v) => setExtra([extra[0], v])} />
        </div>
      )}
      <Readout rows={[
        ['Model', formula[model](m)],
        ...(model === 'linear' ? [[tex`Correlation \(r\)`, num(m.r, 3)], [tex`\(r^2\)`, num(m.r ** 2, 3)]] : []),
        ['Largest residual', num(res.find((v) => Math.abs(v) === big), 1)],
        ['Sum of squared residuals', num(sse(res), 1)],
      ]}><p>{rich(note)}</p></Readout>
    </SimCard>
  );
}
