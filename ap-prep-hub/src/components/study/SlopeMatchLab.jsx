import React, { useState } from 'react';
import { Plot, Readout, SimCard, btn, makePlot, rich, tex } from './plot';

// Match a slope field with its differential equation, AP Calculus 7.3. Original to Apex.
export const RULES = {
  'x': (x) => x, 'y': (x, y) => y, 'x²': (x) => x * x, 'y²': (x, y) => y * y, '−y²': (x, y) => -y * y,
  'x + y': (x, y) => x + y, 'x − y': (x, y) => x - y, 'xy': (x, y) => x * y, '−x/y': (x, y) => -x / y, 'x/y': (x, y) => x / y, 'y/x': (x, y) => y / x,
  'cos x': (x) => Math.cos(x), 'sin x': (x) => Math.sin(x), 'cos y': (x, y) => Math.cos(y), '2 − y': (x, y) => 2 - y,
  'y(2 − y)': (x, y) => y * (2 - y), 'y(y − 2)': (x, y) => y * (y - 2),
};
// [right equation, the four choices, how to see it]
export const ROUNDS = [
  ['x', ['y', 'x', 'xy', 'x²'], tex`Every column has one slope, so only \(x\) matters. The slopes are negative on the left and positive on the right, so it can’t be \(x^2\).`],
  ['y', ['y', 'x', 'y²', 'x + y'], tex`Every row has one slope, so only \(y\) matters. Below the \(x\)-axis the slopes are negative, so it can’t be \(y^2\).`],
  ['x + y', ['xy', 'x − y', 'x + y', 'x/y'], tex`The flat segments lie on the line \(y = -x\). That is where \(x + y = 0\).`],
  ['xy', ['x + y', '−x/y', 'y', 'xy'], tex`The segments are flat on both axes, because \(xy = 0\) there. The slopes are positive where \(x\) and \(y\) have the same sign.`],
  ['−x/y', ['x/y', '−x/y', 'xy', 'y/x'], tex`The segments go around the origin in circles. They are flat on the \(y\)-axis and almost vertical near the \(x\)-axis. In the first quadrant they fall.`],
  ['y²', ['y', 'x²', 'y²', '−y²'], 'Every row has one slope, and no slope is negative. A square does that.'],
  ['cos x', ['cos x', 'sin x', 'cos y', 'x'], tex`Every column has one slope. On the \(y\)-axis the slope is 1, and \(\cos 0 = 1\). The slope of \(\sin x\) would be 0 there.`],
];
export const BC_ROUND = ['y(2 − y)', ['2 − y', 'y(y − 2)', 'y(2 − y)', 'y'], tex`The segments are flat at \(y = 0\) and at \(y = 2\). Between them the slopes are positive. This is logistic growth with carrying capacity 2.`];

// The rules' names as LaTeX; the rest are typed the same way.
const TEX = { 'x²': 'x^2', 'y²': 'y^2', '−y²': '-y^2', '−x/y': tex`-\frac{x}{y}`, 'x/y': tex`\frac{x}{y}`, 'y/x': tex`\frac{y}{x}`, 'cos x': tex`\cos x`, 'sin x': tex`\sin x`, 'cos y': tex`\cos y` };

const P = makePlot([-3.2, 3.2], [-3.2, 3.2], 300, 300);
const GRID = [];
for (let x = -3; x <= 3; x += 0.5) for (let y = -3; y <= 3; y += 0.5) GRID.push([x, y]);

export default function SlopeMatchLab({ preset }) {
  const rounds = preset === 'bc' ? [...ROUNDS, BC_ROUND] : ROUNDS;
  const [n, setN] = useState(0);
  const [pick, setPick] = useState(null);
  const [firsts, setFirsts] = useState({}); // round → was the first answer right?
  const [answer, choices, why] = rounds[n];
  const f = RULES[answer];
  const right = pick === answer;
  const choose = (c) => { setPick(c); setFirsts((s) => (n in s ? s : { ...s, [n]: c === answer })); };
  const go = (to) => { setN(to); setPick(null); };
  const done = Object.keys(firsts).length;
  return (
    <SimCard title="Match the slope field">
      <Plot p={P} size="max-w-sm" label={`Slope field ${n + 1}. Its equation is one of the four choices below.`}>
        {GRID.map(([x, y]) => {
          const m = f(x, y);
          if (!Number.isFinite(m)) return null; // no slope there, so no segment
          const L = 8 / Math.hypot(1, m);
          return <line key={`${x},${y}`} x1={P.X(x) - L} y1={P.Y(y) + m * L} x2={P.X(x) + L} y2={P.Y(y) - m * L} strokeWidth="1.75" className="stroke-primary-400" />;
        })}
      </Plot>
      <p className="mb-2 mt-3 text-body-sm text-content-secondary">Field {n + 1} of {rounds.length}. Which equation is it?</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Equations">
        {choices.map((c) => <button key={c} type="button" aria-pressed={pick === c} onClick={() => choose(c)} className={btn(pick === c)}>{rich(tex`\(\frac{dy}{dx} = ${TEX[c] || c}\)`)}</button>)}
      </div>
      <Readout rows={[
        ['Your answer', pick === null ? 'none yet' : right ? 'right' : 'try another one'],
        ['Right on the first try', `${Object.values(firsts).filter(Boolean).length} of ${done}`],
      ]}>
        <p>{pick === null ? 'Look for flat segments. Then ask: do whole columns match, or whole rows?'
          : rich(right ? why : tex`Test a point. Put its \(x\) and \(y\) into your equation, and compare with the segment there.`)}</p>
      </Readout>
      <div className="mt-3 flex gap-2">
        {n > 0 && <button type="button" onClick={() => go(n - 1)} className={btn(false)}>Back</button>}
        {n < rounds.length - 1 && <button type="button" onClick={() => go(n + 1)} className={btn(false)}>Next field</button>}
      </div>
    </SimCard>
  );
}
