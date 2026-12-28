import React, { useState } from 'react';
import { AxisNumbers, Grid, Slider, btn, exact, exactLabel, makePlot, rich, tex, usePlay, SimTitle } from './plot';

/**
 * Motion along a parametric curve (AP Calculus BC 9.1–9.6). A t slider moves
 * the particle; the sim shows its velocity vector and tangent slope, its speed,
 * and the distance traveled beside the straight-line displacement. x, y and
 * their first two derivatives are written out, so nothing is approximated but
 * the arc length (Simpson's rule).
 */
export const PATHS = [
  {
    id: 'loop', label: 'Loop', eq: tex`\(x = t^2 + 1,\quad y = t^3 - 3t\)`, t: [-2, 2], step: 0.1, start: 1, win: [[-0.5, 6], [-3.25, 3.25]],
    x: (t) => t * t + 1, y: (t) => t ** 3 - 3 * t, dx: (t) => 2 * t, dy: (t) => 3 * t * t - 3, ddx: () => 2, ddy: (t) => 6 * t,
    picks: [-1, 0, 1, 2],
  },
  {
    id: 'ellipse', label: 'Ellipse', eq: tex`\(x = 3\cos t,\quad y = 2\sin t\)`, t: [0, 2 * Math.PI], step: Math.PI / 24, start: Math.PI / 4, pi: true, win: [[-3.75, 3.75], [-3.75, 3.75]],
    x: (t) => 3 * Math.cos(t), y: (t) => 2 * Math.sin(t), dx: (t) => -3 * Math.sin(t), dy: (t) => 2 * Math.cos(t), ddx: (t) => -3 * Math.cos(t), ddy: (t) => -2 * Math.sin(t),
    picks: [0, Math.PI / 2, Math.PI, 2 * Math.PI],
  },
  {
    id: 'cycloid', label: 'Cycloid', eq: tex`\(x = t - \sin t,\quad y = 1 - \cos t\)`, t: [0, 4 * Math.PI], step: Math.PI / 12, start: Math.PI / 2, pi: true, win: [[-0.5, 13], [-5, 8.5]],
    x: (t) => t - Math.sin(t), y: (t) => 1 - Math.cos(t), dx: (t) => 1 - Math.cos(t), dy: (t) => Math.sin(t), ddx: (t) => Math.sin(t), ddy: (t) => Math.cos(t),
    picks: [Math.PI / 2, Math.PI, 2 * Math.PI, 4 * Math.PI],
  },
];

const EPS = 1e-9;

export function stateAt(id, t) {
  const p = PATHS.find((q) => q.id === id);
  const [dx, dy] = [p.dx(t), p.dy(t)].map((v) => (Math.abs(v) < EPS ? 0 : v));
  const speed = Math.hypot(dx, dy);
  const t0 = p.t[0];
  // Simpson's rule on the speed from the start of the path to t.
  const n = 200, h = (t - t0) / n;
  let dist = 0;
  for (let i = 0; i <= n; i++) dist += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.hypot(p.dx(t0 + i * h), p.dy(t0 + i * h));
  dist *= h / 3;
  const x = p.x(t), y = p.y(t);
  return {
    x, y, dx, dy, speed, dist,
    disp: Math.hypot(x - p.x(t0), y - p.y(t0)),
    slope: dx === 0 ? null : dy / dx,
    // d²y/dx² = (d/dt of dy/dx) ÷ dx/dt = (x'y'' − y'x'') / x'³
    second: dx === 0 ? null : (dx * p.ddy(t) - dy * p.ddx(t)) / dx ** 3,
    kind: speed === 0 ? 'rest' : dx === 0 ? 'vertical' : dy === 0 ? 'horizontal' : 'slope',
  };
}

const f2 = (v) => { const r = Number(v.toFixed(2)); return (Object.is(r, -0) ? 0 : r).toString().replace('-', '−'); };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const tLabel = (p, t) => {
  if (!p.pi) return f2(t);
  const n = Math.round((t * 24) / Math.PI);
  if (Math.abs((t * 24) / Math.PI - n) > 1e-6) return f2(t); // between steps, while playing
  if (!n) return '0';
  const g = gcd(n, 24), num = n / g, den = 24 / g;
  return `${num === 1 ? '' : num}π${den === 1 ? '' : `/${den}`}`;
};
const S = 280;

export default function ParametricLab({ preset = 'loop' }) {
  const [id, setId] = useState(PATHS.some((q) => q.id === preset) ? preset : 'loop');
  const p = PATHS.find((q) => q.id === id);
  const [t, setT] = useState(p.start);
  const s = stateAt(id, t);
  const plot = makePlot(p.win[0], p.win[1], S, S);
  const { X, Y } = plot;
  const play = usePlay(t, setT, { min: p.t[0], max: p.t[1], seconds: 8 });
  const path = (to) => Array.from({ length: 161 }, (_, i) => p.t[0] + ((to - p.t[0]) * i) / 160)
    .map((u, i) => `${i ? 'L' : 'M'}${X(p.x(u)).toFixed(1)},${Y(p.y(u)).toFixed(1)}`).join(' ');
  const pick = (next) => { play.stop(); setId(next); setT(PATHS.find((q) => q.id === next).start); };
  // The velocity arrow: true direction, length growing with speed but capped to stay readable.
  const len = s.speed ? Math.min(90, 22 + 14 * s.speed) : 0;
  const ux = s.speed ? s.dx / s.speed : 0, uy = s.speed ? -s.dy / s.speed : 0;
  const px = X(s.x), py = Y(s.y), ax = px + ux * len, ay = py + uy * len;

  const note = {
    rest: tex`Both derivatives are 0, so the particle is at rest for an instant and \(\frac{dy}{dx}\) is \(\frac{0}{0}\): the formula can’t give a slope here.`,
    vertical: tex`\(\frac{dx}{dt} = 0\) but \(\frac{dy}{dt}\) isn’t, so the tangent is vertical and \(\frac{dy}{dx}\) is undefined. The particle is still moving.`,
    horizontal: tex`\(\frac{dy}{dt} = 0\) but \(\frac{dx}{dt}\) isn’t, so the tangent is horizontal.`,
    slope: tex`\(\frac{dy}{dx} = \frac{dy}{dt} \div \frac{dx}{dt}\). The curve is concave ${s.second > 0 ? 'up' : 'down'} here because \(\frac{d^2y}{dx^2}\) is ${s.second > 0 ? 'positive' : 'negative'}.`,
  }[s.kind];
  const rows = [
    ['Position', `(${f2(s.x)}, ${f2(s.y)})`],
    [tex`Velocity \(\left\langle \dfrac{dx}{dt}, \dfrac{dy}{dt} \right\rangle\)`, `⟨${f2(s.dx)}, ${f2(s.dy)}⟩`],
    ['Speed', f2(s.speed)],
    [tex`Slope \(\dfrac{dy}{dx}\)`, s.slope === null ? 'undefined' : Math.abs(s.slope) > 1000 ? `${s.slope < 0 ? 'below −' : 'above '}1000` : f2(s.slope)],
    [tex`\(\dfrac{d^2y}{dx^2}\)`, s.second === null ? 'undefined' : Math.abs(s.second) > 1000 ? `${s.second < 0 ? 'below −' : 'above '}1000` : f2(s.second)],
    [tex`Distance since \(t = ${tLabel(p, p.t[0])}\)`, f2(s.dist)],
    ['Straight-line displacement', f2(s.disp)],
  ];

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>motion along a curve</SimTitle>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Path">
        {PATHS.map((q) => <button key={q.id} type="button" role="radio" aria-checked={id === q.id} onClick={() => pick(q.id)} className={btn(id === q.id)}>{q.label}</button>)}
      </div>
      <p className="text-body-sm text-content-primary font-semibold text-center mb-2">{rich(p.eq)}</p>
      <div className="grid wide:grid-cols-2 gap-4 items-center">
        <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[18rem] mx-auto block" role="img"
          aria-label={`${p.label}: particle at (${f2(s.x)}, ${f2(s.y)}) when t = ${tLabel(p, t)}, with its velocity vector`}>
          <defs>
            <clipPath id="param-clip"><rect x="0" y="0" width={S} height={S} /></clipPath>
            <marker id="param-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" className="fill-warning-400" /></marker>
          </defs>
          <g clipPath="url(#param-clip)">
            <Grid p={plot} />
            <path d={path(p.t[1])} fill="none" className="stroke-content-muted" opacity="0.6" strokeWidth="1.5" />
            <path d={path(t)} fill="none" className="stroke-primary-400" strokeWidth="2.5" />
            <line x1={X(p.x(p.t[0]))} y1={Y(p.y(p.t[0]))} x2={px} y2={py} className="stroke-content-muted" strokeDasharray="3 3" />
            {s.speed > 0 && <line x1={px} y1={py} x2={ax} y2={ay} className="stroke-warning-400" strokeWidth="2.5" markerEnd="url(#param-arrow)" />}
            <circle cx={px} cy={py} r="5" className="fill-content-primary" />
            <AxisNumbers p={plot} />
          </g>
        </svg>
        <dl className="grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-1 text-body-sm rounded bg-base-800 p-3">
          {rows.map(([k, v]) => <React.Fragment key={k}><dt className="text-content-secondary">{rich(k)}</dt><dd className="font-semibold text-content-primary text-right">{rich(v)}</dd></React.Fragment>)}
        </dl>
      </div>
      <Slider label={tex`Time \(t\)`} value={t} text={exactLabel(tLabel(p, t))} play={play} min={p.t[0]} max={p.t[1] + p.step / 10} step={p.step}
        onChange={(v) => setT(p.t[0] + Math.round((v - p.t[0]) / p.step) * p.step)} />
      <div className="flex flex-wrap gap-2 my-3">
        {p.picks.map((v) => <button key={v} type="button" onClick={() => { play.stop(); setT(v); }} className={btn(Math.abs(t - v) < 1e-6)}>{rich(tex`\(t = ${exact(tLabel(p, v))}\)`)}</button>)}
      </div>
      <p className="text-body-sm leading-loose text-content-secondary" aria-live={play.playing ? 'off' : 'polite'}>{rich(note)}</p>
    </div>
  );
}
