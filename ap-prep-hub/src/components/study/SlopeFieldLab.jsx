import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * Slope fields and Euler's method (AP Calculus 7.3–7.5). Tap a starting point:
 * the solution curve follows the little segments, and Euler's method walks
 * beside it in straight steps, each using the slope where it stands.
 */
export const EQUATIONS = [
  { id: 'x', label: tex`\(\frac{dy}{dx} = x\)`, f: (x) => x, note: tex`The slope depends only on \(x\), so every column of segments matches. Solutions are parabolas \(y = \frac{x^2}{2} + C\).` },
  { id: 'y', label: tex`\(\frac{dy}{dx} = y\)`, f: (x, y) => y, note: tex`The slope depends only on \(y\), so every row matches. Solutions are \(y = Ce^x\), and \(y = 0\) is one of them.` },
  { id: 'diff', label: tex`\(\frac{dy}{dx} = x - y\)`, f: (x, y) => x - y, note: tex`The slope is 0 along the line \(y = x\). Every solution settles toward the line \(y = x - 1\).` },
  { id: 'circle', label: tex`\(\frac{dy}{dx} = -\frac{x}{y}\)`, f: (x, y) => -x / y, note: tex`Solutions are parts of circles \(x^2 + y^2 = C\). The slope is undefined on the \(x\)-axis, so a solution stops there.` },
  { id: 'logistic', label: tex`\(\frac{dy}{dx} = y\left(1 - \frac{y}{3}\right)\)`, f: (x, y) => y * (1 - y / 3), note: tex`Logistic growth with carrying capacity 3 (BC only). Solutions that start above 0 level off at \(y = 3\), and growth is fastest at \(y = 1.5\).` },
];
const LIM = 4;

/** Euler's method: the points (x₀, y₀), (x₁, y₁), … after n steps of size h. */
export function euler(f, x0, y0, h, n) {
  const pts = [[x0, y0]];
  for (let i = 0; i < n; i++) {
    const [x, y] = pts[i];
    const m = f(x, y);
    if (!Number.isFinite(m)) break;
    pts.push([x0 + (i + 1) * h, y + h * m]);
  }
  return pts;
}

/** The solution through (x0, y0), by fourth-order Runge–Kutta, until x reaches `to` or it leaves the picture. */
export function solution(f, x0, y0, to, limit = LIM * 2) {
  const n = Math.max(1, Math.ceil(Math.abs(to - x0) / 0.001));
  const h = (to - x0) / n;
  const pts = [[x0, y0]];
  let [x, y] = pts[0];
  for (let i = 0; i < n; i++) {
    const a = f(x, y), b = f(x + h / 2, y + (h / 2) * a), c = f(x + h / 2, y + (h / 2) * b), d = f(x + h, y + h * c);
    const next = y + (h / 6) * (a + 2 * b + 2 * c + d);
    // A steep slope that flips sign inside one step is a vertical tangent
    // (−x/y at y = 0), where the solution ends.
    const flips = Math.min(a, b, c, d) < -1 && Math.max(a, b, c, d) > 1;
    if (!Number.isFinite(next) || Math.abs(next) > limit || Math.abs(a) > 60 || flips) break;
    [x, y] = [x0 + (i + 1) * h, next];
    if (i % 10 === 9) pts.push([x, y]);
  }
  if (pts[pts.length - 1][0] !== x) pts.push([x, y]);
  return pts;
}

const P = makePlot([-LIM, LIM], [-LIM, LIM], 320, 320);
const poly = (pts) => pts.map(([x, y]) => `${P.X(x).toFixed(1)},${P.Y(y).toFixed(1)}`).join(' ');
const snap = (v) => Math.max(-LIM, Math.min(LIM, Math.round(v * 2) / 2)) || 0;

/** `plain` leaves out Euler's method and the logistic equation, which only BC has. */
export default function SlopeFieldLab({ preset = 'diff', plain = false }) {
  const [id, setId] = useState(EQUATIONS.some((q) => q.id === preset) ? preset : 'diff');
  const [[x0, y0], setStart] = useState([-2, 1]);
  const [h, setH] = useState(0.5);
  const [n, setN] = useState(4);
  const { f, note } = EQUATIONS.find((q) => q.id === id);
  const most = Math.max(1, Math.floor((LIM - x0) / h + 1e-9));
  const steps = Math.min(n, most);
  const play = usePlay(steps, (v) => setN(Math.round(v)), { min: 0, max: most, seconds: Math.min(8, 1 + most * 0.5) });
  const move = (x, y) => { play.stop(); setStart([Math.min(snap(x), LIM - 1), snap(y)]); };
  const walk = euler(f, x0, y0, h, steps);
  const [ex, ey] = walk[walk.length - 1];
  const exact = solution(f, x0, y0, ex, 1e4);
  const [tx, ty] = exact[exact.length - 1];
  const reached = Math.abs(tx - ex) < 1e-6;
  const grid = [];
  for (let x = -LIM + 0.25; x < LIM; x += 0.5) for (let y = -LIM + 0.25; y < LIM; y += 0.5) grid.push([x, y]);
  const last = walk.length > 1 ? walk[walk.length - 2] : null;
  const start = f(x0, y0);

  return (
    <SimCard title={plain ? 'Follow a slope field' : 'Slope fields and Euler’s method'}>
      <Picker label="Differential equation" list={EQUATIONS.filter((q) => !plain || q.id !== 'logistic')} id={id} onPick={setId} />
      <Plot p={P} size="max-w-sm" onPick={move} label={`Slope field with a solution through (${num(x0)}, ${num(y0)})${plain ? '' : ` and ${steps} Euler steps of size ${h}`}`}>
        {grid.map(([x, y]) => {
          const m = f(x, y);
          const L = 7 / Math.hypot(1, m);
          return <line key={`${x},${y}`} x1={P.X(x) - L} y1={P.Y(y) + m * L} x2={P.X(x) + L} y2={P.Y(y) - m * L} strokeWidth="1.5" className="stroke-accent-400/70" />;
        })}
        <polyline points={poly([...solution(f, x0, y0, -LIM).reverse(), ...solution(f, x0, y0, LIM)])} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        {!plain && <polyline points={poly(walk)} fill="none" strokeWidth="2" className="stroke-warning-400" />}
        {!plain && walk.map(([x, y], i) => <circle key={i} cx={P.X(x)} cy={P.Y(y)} r={h < 0.2 ? 2 : 3.5} className="fill-warning-400" />)}
        <circle cx={P.X(x0)} cy={P.Y(y0)} r="5.5" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-primary-400', 'solution curve'], ...(plain ? [] : [['bg-warning-400', 'Euler’s method']])]} />
      <p className="text-caption text-content-muted text-center mt-1">Tap the picture to move the starting point.</p>
      <div className="grid wide:grid-cols-2 gap-x-4">
        <Slider label={tex`Start \(x_0\)`} value={x0} text={num(x0)} min={-LIM} max={LIM - 1} step="0.5" onChange={(v) => move(v, y0)} />
        <Slider label={tex`Start \(y_0\)`} value={y0} text={num(y0)} min={-LIM} max={LIM} step="0.5" onChange={(v) => move(x0, v)} />
      </div>
      {!plain && <Slider label="Euler steps" value={steps} text={String(steps)} play={play} min="0" max={most} step="1" onChange={setN} />}
      {!plain && <div className="mt-3"><Picker label="Step size" list={[1, 0.5, 0.25, 0.1].map((v) => ({ id: v, label: tex`\(\Delta x = ${v}\)` }))} id={h} onPick={(v) => { play.stop(); setN(Math.round((steps * h) / v)); setH(v); }} /></div>}
      <Readout playing={play.playing} rows={[
        ['Slope at the start', Number.isFinite(start) ? num(start, 3) : 'undefined'],
        ...(plain ? [] : [
          [tex`Euler at \(x = ${num(ex)}\)`, num(ey, 4)],
          [tex`Solution at \(x = ${num(ex)}\)`, reached ? num(ty, 4) : 'has already ended'],
          ...(reached ? [['Error', num(Math.abs(ey - ty), 4)]] : []),
        ]),
      ]}>
        {!plain && last && <p>{rich(tex`Last step: \(y = ${num(last[1], 3)} + (${num(f(...last), 3)})(${h}) = ${num(ey, 3)}\).`)}</p>}
        <p>{rich(note)}</p>
        {!plain && <p>Smaller steps stay closer to the curve, because the slope is updated more often.</p>}
      </Readout>
    </SimCard>
  );
}
