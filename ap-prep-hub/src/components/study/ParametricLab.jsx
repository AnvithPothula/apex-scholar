import React, { useState } from 'react';

/**
 * Motion along a parametric curve (AP Calculus BC 9.1–9.6). A t slider moves
 * the particle; the sim shows its velocity vector and tangent slope, its speed,
 * and the distance traveled beside the straight-line displacement. x, y and
 * their first two derivatives are written out, so nothing is approximated but
 * the arc length (Simpson's rule).
 */
export const PATHS = [
  {
    id: 'loop', label: 'Loop', eq: 'x = t² + 1,  y = t³ − 3t', t: [-2, 2], step: 0.1, start: 1, win: [[-0.5, 6], [-3.25, 3.25]],
    x: (t) => t * t + 1, y: (t) => t ** 3 - 3 * t, dx: (t) => 2 * t, dy: (t) => 3 * t * t - 3, ddx: () => 2, ddy: (t) => 6 * t,
    picks: [['t = −1', -1], ['t = 0', 0], ['t = 1', 1], ['t = 2', 2]],
  },
  {
    id: 'ellipse', label: 'Ellipse', eq: 'x = 3 cos t,  y = 2 sin t', t: [0, 2 * Math.PI], step: Math.PI / 24, start: Math.PI / 4, pi: true, win: [[-3.75, 3.75], [-3.75, 3.75]],
    x: (t) => 3 * Math.cos(t), y: (t) => 2 * Math.sin(t), dx: (t) => -3 * Math.sin(t), dy: (t) => 2 * Math.cos(t), ddx: (t) => -3 * Math.cos(t), ddy: (t) => -2 * Math.sin(t),
    picks: [['t = 0', 0], ['t = π/2', Math.PI / 2], ['t = π', Math.PI], ['t = 2π', 2 * Math.PI]],
  },
  {
    id: 'cycloid', label: 'Cycloid', eq: 'x = t − sin t,  y = 1 − cos t', t: [0, 4 * Math.PI], step: Math.PI / 12, start: Math.PI / 2, pi: true, win: [[-0.5, 13], [-5, 8.5]],
    x: (t) => t - Math.sin(t), y: (t) => 1 - Math.cos(t), dx: (t) => 1 - Math.cos(t), dy: (t) => Math.sin(t), ddx: (t) => Math.sin(t), ddy: (t) => Math.cos(t),
    picks: [['t = π/2', Math.PI / 2], ['t = π', Math.PI], ['t = 2π', 2 * Math.PI], ['t = 4π', 4 * Math.PI]],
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
  if (!n) return '0';
  const g = gcd(n, 24), num = n / g, den = 24 / g;
  return `${num === 1 ? '' : num}π${den === 1 ? '' : `/${den}`}`;
};
const S = 280;
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

export default function ParametricLab({ preset = 'loop' }) {
  const [id, setId] = useState(PATHS.some((q) => q.id === preset) ? preset : 'loop');
  const p = PATHS.find((q) => q.id === id);
  const [t, setT] = useState(p.start);
  const s = stateAt(id, t);
  const [[x0, x1], [y0, y1]] = p.win;
  const X = (x) => ((x - x0) / (x1 - x0)) * S, Y = (y) => S - ((y - y0) / (y1 - y0)) * S;
  const path = (to) => Array.from({ length: 161 }, (_, i) => p.t[0] + ((to - p.t[0]) * i) / 160)
    .map((u, i) => `${i ? 'L' : 'M'}${X(p.x(u)).toFixed(1)},${Y(p.y(u)).toFixed(1)}`).join(' ');
  const pick = (next) => { setId(next); setT(PATHS.find((q) => q.id === next).start); };
  // The velocity arrow: true direction, length growing with speed but capped to stay readable.
  const len = s.speed ? Math.min(90, 22 + 14 * s.speed) : 0;
  const ux = s.speed ? s.dx / s.speed : 0, uy = s.speed ? -s.dy / s.speed : 0;
  const px = X(s.x), py = Y(s.y), ax = px + ux * len, ay = py + uy * len;

  const note = {
    rest: 'Both derivatives are 0, so the particle is at rest for an instant and dy/dx is 0/0: the formula can’t give a slope here.',
    vertical: 'dx/dt = 0 but dy/dt isn’t, so the tangent is vertical and dy/dx is undefined. The particle is still moving.',
    horizontal: 'dy/dt = 0 but dx/dt isn’t, so the tangent is horizontal.',
    slope: `dy/dx = (dy/dt) ÷ (dx/dt). The curve is concave ${s.second > 0 ? 'up' : 'down'} here because d²y/dx² is ${s.second > 0 ? 'positive' : 'negative'}.`,
  }[s.kind];
  const rows = [
    ['Position', `(${f2(s.x)}, ${f2(s.y)})`],
    ['Velocity ⟨dx/dt, dy/dt⟩', `⟨${f2(s.dx)}, ${f2(s.dy)}⟩`],
    ['Speed', f2(s.speed)],
    ['Slope dy/dx', s.slope === null ? 'undefined' : f2(s.slope)],
    ['d²y/dx²', s.second === null ? 'undefined' : f2(s.second)],
    [`Distance since t = ${tLabel(p, p.t[0])}`, f2(s.dist)],
    ['Straight-line displacement', f2(s.disp)],
  ];

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · motion along a curve</p>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Path">
        {PATHS.map((q) => <button key={q.id} type="button" role="radio" aria-checked={id === q.id} onClick={() => pick(q.id)} className={btn(id === q.id)}>{q.label}</button>)}
      </div>
      <p className="text-body-sm text-content-primary font-semibold text-center mb-2">{p.eq}</p>
      <div className="grid md:grid-cols-2 gap-4 items-center">
        <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[18rem] mx-auto block" role="img"
          aria-label={`${p.label}: particle at (${f2(s.x)}, ${f2(s.y)}) when t = ${tLabel(p, t)}, with its velocity vector`}>
          <defs>
            <clipPath id="param-clip"><rect x="0" y="0" width={S} height={S} /></clipPath>
            <marker id="param-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" className="fill-warning-400" /></marker>
          </defs>
          <g clipPath="url(#param-clip)">
            <line x1="0" y1={Y(0)} x2={S} y2={Y(0)} className="stroke-content-muted" />
            <line x1={X(0)} y1="0" x2={X(0)} y2={S} className="stroke-content-muted" />
            <path d={path(p.t[1])} fill="none" className="stroke-border-strong" strokeWidth="1.5" />
            <path d={path(t)} fill="none" className="stroke-primary-400" strokeWidth="2.5" />
            <line x1={X(p.x(p.t[0]))} y1={Y(p.y(p.t[0]))} x2={px} y2={py} className="stroke-content-muted" strokeDasharray="3 3" />
            {s.speed > 0 && <line x1={px} y1={py} x2={ax} y2={ay} className="stroke-warning-400" strokeWidth="2.5" markerEnd="url(#param-arrow)" />}
            <circle cx={px} cy={py} r="5" className="fill-content-primary" />
          </g>
          <text x={S - 4} y={Y(0) - 5} textAnchor="end" fontSize="12" className="fill-content-muted">x</text>
          <text x={X(0) + 5} y="12" fontSize="12" className="fill-content-muted">y</text>
        </svg>
        <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-body-sm rounded bg-base-800 p-3">
          {rows.map(([k, v]) => <React.Fragment key={k}><dt className="text-content-secondary">{k}</dt><dd className="font-semibold text-content-primary text-right">{v}</dd></React.Fragment>)}
        </dl>
      </div>
      <label className="block text-body-sm text-content-secondary mt-3">
        <span className="flex justify-between"><span>Time t</span><span className="font-semibold text-content-primary">{tLabel(p, t)}</span></span>
        <input type="range" min={p.t[0]} max={p.t[1] + p.step / 10} step={p.step} value={t} aria-label="Time t" aria-valuetext={tLabel(p, t)}
          onChange={(e) => setT(p.t[0] + Math.round((Number(e.target.value) - p.t[0]) / p.step) * p.step)} className="w-full accent-primary-500" />
      </label>
      <div className="flex flex-wrap gap-2 my-3">
        {p.picks.map(([label, v]) => <button key={label} type="button" onClick={() => setT(v)} className={btn(Math.abs(t - v) < 1e-6)}>{label}</button>)}
      </div>
      <p className="text-body-sm text-content-secondary" aria-live="polite">{note}</p>
    </div>
  );
}
