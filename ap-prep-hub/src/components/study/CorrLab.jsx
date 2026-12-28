import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex, useSmooth } from './plot';
import { fitLine } from './RegressionLab';

// What r does and doesn't tell you, AP Statistics 5.1–5.2. Original to Apex.
export const VIEWS = [{ id: 'slide', label: tex`Choose \(r\)` }, { id: 'same', label: tex`Same \(r\), four graphs` }];

// Two fixed lists of 24 numbers. The second is made uncorrelated with the first below,
// so the cloud has exactly the r that the slider asks for.
const X = [-1.9, -1.6, -1.4, -1.2, -1.1, -0.9, -0.8, -0.6, -0.5, -0.4, -0.2, -0.1, 0.1, 0.2, 0.3, 0.5, 0.6, 0.8, 0.9, 1.0, 1.2, 1.4, 1.6, 2.1];
const RAW = [0.4, -1.1, 1.3, -0.3, 0.9, -1.6, 0.1, 1.7, -0.7, 0.6, -1.9, 1.1, -0.2, 0.8, -1.3, 1.9, -0.5, 0.3, -1.0, 1.4, -0.8, 0.7, -1.5, 0.2];
const unit = (v) => {
  const m = v.reduce((a, b) => a + b, 0) / v.length;
  const s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length);
  return v.map((q) => (q - m) / s);
};
const ZX = unit(X);
const slope = fitLine(ZX.map((x, i) => [x, RAW[i]]));
const ZE = unit(RAW.map((y, i) => y - slope.f(ZX[i])));

/** 24 points whose correlation is exactly r. Exported for tests. */
export const cloud = (r) => ZX.map((x, i) => [5 + 1.8 * x, 5 + 1.8 * (r * x + Math.sqrt(Math.max(0, 1 - r * r)) * ZE[i])]);

// Anscombe's quartet (F. J. Anscombe, 1973): four data sets with the same r and the same line.
const AX = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
const zip = (xs, ys) => xs.map((x, i) => [x, ys[i]]);
export const SETS = [
  { id: 'a', label: 'A', pts: zip(AX, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]), note: tex`A linear pattern with some scatter. Here \(r\) describes the data well.` },
  { id: 'b', label: 'B', pts: zip(AX, [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74]), note: tex`The form is curved. A line is the wrong model, even though \(r\) is strong.` },
  { id: 'c', label: 'C', pts: zip(AX, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]), note: tex`All but one point are on a line. One unusual point lowers \(r\) and tilts the fit.` },
  { id: 'd', label: 'D', pts: zip([8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]), note: tex`Ten points have the same \(x\). One far point creates the whole association.` },
];

const strength = (r) => (Math.abs(r) === 1 ? 'perfect' : Math.abs(r) >= 0.8 ? 'strong' : Math.abs(r) >= 0.5 ? 'moderate' : 'weak');

function Slide() {
  const [r, setR] = useState(0.7);
  const s = useSmooth({ r });
  const p = makePlot([0, 10], [0, 10], 320, 240);
  return (
    <>
      <Plot p={p} xFmt={() => null} yFmt={() => null} label={`24 points with correlation ${num(r)}`}>
        {cloud(s.r).map(([x, y], i) => <circle key={i} cx={p.X(x)} cy={p.Y(y)} r="4.5" className="fill-primary-400" />)}
      </Plot>
      <Slider label={tex`Correlation \(r\)`} value={r} text={num(r)} min={-1} max={1} step={0.05} onChange={(v) => setR(Number(v.toFixed(2)))} />
      <Readout rows={[
        ['Direction', r === 0 ? 'none' : r > 0 ? 'positive' : 'negative'],
        ['Strength', r === 0 ? 'no linear association' : strength(r)],
        [tex`\(r^2\)`, num(r * r)],
      ]}>
        <p>{rich(r === 0
          ? tex`Knowing \(x\) doesn’t help you predict \(y\) with a line.`
          : Math.abs(r) === 1
            ? 'Every point is exactly on one line.'
            : tex`The sign gives the direction. The distance from 0 gives the strength. Compare \(r\) with its opposite: they’re equally strong.`)}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Words like strong and weak have no official cutoffs. This simulation uses 0.8 and 0.5.</p>
    </>
  );
}

function Same() {
  const [id, setId] = useState('a');
  const set = SETS.find((q) => q.id === id);
  const m = fitLine(set.pts);
  const p = makePlot([-1.6, 20], [-1.4, 14], 320, 240);
  return (
    <>
      <Picker label="Data set" list={SETS} id={id} onPick={setId} />
      <Plot p={p} label={`Data set ${set.label}. ${set.note}`}>
        <path d={curve(p, m.f)} fill="none" strokeWidth="2" className="stroke-warning-400" />
        {set.pts.map(([x, y], i) => <circle key={i} cx={p.X(x)} cy={p.Y(y)} r="4.5" className="fill-primary-400" />)}
      </Plot>
      <Legend items={[['bg-primary-400', 'data'], ['bg-warning-400', 'least-squares line']]} />
      <Readout rows={[[tex`Correlation \(r\)`, num(m.r)], ['Line', tex`\(\hat{y} = ${num(m.a, 1)} + ${num(m.b, 1)}x\)`]]}>
        <p>{rich(set.note)}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Four data sets made by the statistician Francis Anscombe in 1973. Their {rich(tex`\(r\)`)} values and lines are the same to one or two decimal places.</p>
    </>
  );
}

export default function CorrLab({ preset = 'slide' }) {
  const [view, setView] = useState(VIEWS.some((v) => v.id === preset) ? preset : 'slide');
  return (
    <SimCard title="What r tells you">
      <Picker label="View" list={VIEWS} id={view} onPick={setView} />
      {view === 'slide' ? <Slide /> : <Same />}
    </SimCard>
  );
}
