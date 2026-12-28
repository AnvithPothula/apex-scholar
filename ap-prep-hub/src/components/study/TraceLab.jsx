import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, exactLabel, num, rich, tex, usePlay } from './plot';

// A parametric path beside its x(t) and y(t) graphs, AP Precalculus 4.1–4.4
// and 4.7. No derivatives, unlike parametric-lab (Calculus BC). Original to Apex.

const TAU = 2 * Math.PI;
export const PATHS = [
  { id: 'parabola', label: 'Parabola', eq: tex`\(x = 4t - t^2,\quad y = t - 3\)`, t: [0, 5], step: 0.25, x: (t) => 4 * t - t * t, y: (t) => t - 3 },
  { id: 'segment', label: 'Line segment', eq: tex`\(x = -3 + 2t,\quad y = 4 - t\)`, t: [0, 4], step: 0.25, x: (t) => -3 + 2 * t, y: (t) => 4 - t },
  { id: 'circle', label: 'Circle', eq: tex`\(x = 3\cos t,\quad y = 3\sin t\)`, t: [0, TAU], step: Math.PI / 12, pi: true, x: (t) => 3 * Math.cos(t), y: (t) => 3 * Math.sin(t) },
  { id: 'clockwise', label: 'Circle, clockwise', eq: tex`\(x = 3\cos t,\quad y = -3\sin t\)`, t: [0, TAU], step: Math.PI / 12, pi: true, x: (t) => 3 * Math.cos(t), y: (t) => -3 * Math.sin(t) },
  { id: 'ellipse', label: 'Ellipse', eq: tex`\(x = 1 + 4\cos t,\quad y = -1 + 2\sin t\)`, t: [0, TAU], step: Math.PI / 12, pi: true, x: (t) => 1 + 4 * Math.cos(t), y: (t) => -1 + 2 * Math.sin(t) },
  { id: 'hyperbola', label: 'Hyperbola', eq: tex`\(x = 2\sec t,\quad y = 3\tan t\)`, t: [0, TAU], step: Math.PI / 12, pi: true, gaps: true, x: (t) => 2 / Math.cos(t), y: (t) => 3 * Math.tan(t) },
];

const tiny = (v) => (Math.abs(v) < 1e-9 ? 0 : v);
const word = (f, t, [lo, hi], more, less) => {
  const h = 1e-4;
  const d = f(Math.min(hi, t + h)) - f(Math.max(lo, t - h));
  return Math.abs(d) < 1e-6 ? null : d > 0 ? more : less;
};

/** Position, direction in words, and average rates since the start of the path. Exported for tests. */
export function traceAt(id, t) {
  const p = PATHS.find((q) => q.id === id);
  if (p.gaps && Math.abs(Math.cos(t)) < 1e-6) return { x: null, y: null, dir: null };
  const x = tiny(p.x(t));
  const y = tiny(p.y(t));
  const dir = [word(p.x, t, p.t, 'right', 'left'), word(p.y, t, p.t, 'up', 'down')].filter(Boolean).join(' and ') || 'stopped';
  if (p.gaps || t - p.t[0] < 1e-9) return { x, y, dir };
  const dx = tiny(x - p.x(p.t[0]));
  const dy = tiny(y - p.y(p.t[0]));
  const dt = t - p.t[0];
  return { x, y, dir, rx: dx / dt, ry: dy / dt, slope: dx === 0 ? null : dy / dx };
}

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const tText = (p, t) => {
  if (!p.pi) return num(t);
  const n = Math.round((t * 12) / Math.PI);
  if (Math.abs((t * 12) / Math.PI - n) > 1e-6) return num(t);
  if (!n) return '0';
  const g = gcd(n, 12);
  return `${n / g === 1 ? '' : n / g}π${12 / g === 1 ? '' : `/${12 / g}`}`;
};

const main = makePlot([-6.5, 6.5], [-5.5, 5.5], 320, 271);
// The path for t from a to b; the pen lifts where the curve leaves the window.
const trail = (q, a, b) => {
  let d = '';
  let down = false;
  for (let i = 0; i <= 400; i += 1) {
    const t = a + ((b - a) * i) / 400;
    const [x, y] = [q.x(t), q.y(t)];
    if (!Number.isFinite(x + y) || Math.abs(x) > 14 || Math.abs(y) > 14) { down = false; continue; }
    d += `${down ? 'L' : 'M'}${main.X(x).toFixed(1)},${main.Y(y).toFixed(1)}`;
    down = true;
  }
  return d;
};

export default function TraceLab({ preset = 'parabola' }) {
  const [id, setId] = useState(PATHS.some((q) => q.id === preset) ? preset : 'parabola');
  const q = PATHS.find((o) => o.id === id);
  const [t, setT] = useState(q.t[0]);
  const play = usePlay(t, setT, { min: q.t[0], max: q.t[1], seconds: 8 });
  const s = traceAt(id, t);
  const small = makePlot([-0.06 * q.t[1], q.t[1] * 1.04], [-5.5, 5.5], 320, 130);
  const pick = (next) => { play.stop(); setId(next); setT(0); };
  const piFmt = (v) => num(v);
  return (
    <SimCard title="trace a parametric path">
      <Picker label="Path" list={PATHS} id={id} onPick={pick} />
      <p className="text-body-sm text-content-primary font-semibold text-center mb-2">{rich(q.eq)}</p>
      <div className="grid wide:grid-cols-2 gap-4 items-center">
        <Plot p={main} label={s.x === null ? 'No point: the path is undefined here' : `The path at (${num(s.x)}, ${num(s.y)}), moving ${s.dir}`}>
          <path d={trail(q, ...q.t)} fill="none" strokeWidth="1.5" strokeDasharray="3 4" className="stroke-content-muted" />
          <path d={trail(q, q.t[0], t)} fill="none" strokeWidth="3" className="stroke-primary-400" />
          {s.x !== null && <>
            <line x1={main.X(s.x)} x2={main.X(s.x)} y1={main.Y(0)} y2={main.Y(s.y)} strokeDasharray="3 3" className="stroke-success-400" />
            <line x1={main.X(0)} x2={main.X(s.x)} y1={main.Y(s.y)} y2={main.Y(s.y)} strokeDasharray="3 3" className="stroke-warning-400" />
            <circle cx={main.X(s.x)} cy={main.Y(s.y)} r="5.5" className="fill-content-primary" />
          </>}
        </Plot>
        <div className="space-y-2">
          {[['x', q.x, s.x, 'stroke-warning-400', 'fill-warning-400'], ['y', q.y, s.y, 'stroke-success-400', 'fill-success-400']].map(([name, f, v, cls, dot]) => (
            <Plot key={name} p={small} xName="t" yName={`${name}(t)`} xFmt={piFmt} label={`${name} against t`}>
              <path d={curve(small, f, q.t)} fill="none" strokeWidth="2.5" className={cls} />
              {v !== null && <circle cx={small.X(t)} cy={small.Y(v)} r="5" className={dot} />}
            </Plot>
          ))}
        </div>
      </div>
      <Slider label={tex`Parameter \(t\)`} value={t} text={exactLabel(tText(q, t))} play={play} min={q.t[0]} max={q.t[1] + q.step / 10} step={q.step}
        onChange={(v) => setT(Math.min(q.t[1], Math.round(v / q.step) * q.step))} />
      <Readout playing={play.playing} rows={s.x === null ? [['Position', 'undefined']] : [
        [tex`Position \((x, y)\)`, `(${num(s.x)}, ${num(s.y)})`],
        ['Moving', s.dir],
        ...(s.rx === undefined ? [] : [
          [tex`Average rate of \(x\) since \(t = 0\)`, num(s.rx)],
          [tex`Average rate of \(y\) since \(t = 0\)`, num(s.ry)],
          ['Slope from the start point', s.slope === null ? 'undefined' : num(s.slope)],
        ]),
      ]}>
        <p>{rich(s.x === null ? tex`\(\cos t\) is 0 here, so \(\sec t\) and \(\tan t\) are undefined. The path jumps to the other branch.`
          : Math.abs(s.x) < 1e-9 && Math.abs(s.y) > 1e-9 ? tex`\(x(t) = 0\) here, so the path crosses the \(y\)-axis.`
            : Math.abs(s.y) < 1e-9 ? tex`\(y(t) = 0\) here, so the path crosses the \(x\)-axis.`
              : tex`Read left or right from the \(x(t)\) graph, and up or down from the \(y(t)\) graph.`)}</p>
      </Readout>
    </SimCard>
  );
}
