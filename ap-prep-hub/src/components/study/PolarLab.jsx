import React, { useState } from 'react';

/**
 * Polar graphs (AP Precalculus 3.13–3.15): r = a + b·cos(kθ) covers circles
 * through the origin, limaçons, cardioids and roses. A θ slider traces the
 * curve beside its r-versus-θ graph, and the readout says whether the point is
 * moving toward or away from the origin (r positive and increasing, or
 * negative and decreasing, means away).
 */
export function polarAt({ a, b, k }, th) {
  const r = a + b * Math.cos(k * th);
  const dr = -b * k * Math.sin(k * th);
  const d2r = -b * k * k * Math.cos(k * th);
  const zero = (v) => Math.abs(v) < 1e-9;
  let trend;
  if (zero(r)) trend = 'origin';
  else if (zero(dr)) trend = zero(d2r) ? 'still' : r * d2r < 0 ? 'farthest' : 'closest';
  else trend = r * dr > 0 ? 'away' : 'toward';
  return { r, x: r * Math.cos(th), y: r * Math.sin(th), trend };
}

/** Area swept from θ = 0: ½∫r² dθ, worked out exactly (overlaps count every pass). */
export function sweptArea({ a, b, k }, th) {
  return 0.5 * ((a * a + (b * b) / 2) * th + (2 * a * b * Math.sin(k * th)) / k + (b * b * Math.sin(2 * k * th)) / (4 * k));
}

export const PRESETS = [
  { id: 'circle', label: 'Circle', p: { a: 0, b: 2, k: 1 } },
  { id: 'cardioid', label: 'Cardioid', p: { a: 2, b: 2, k: 1 } },
  { id: 'loop', label: 'Limaçon with loop', p: { a: 1, b: 2, k: 1 } },
  { id: 'rose3', label: '3-petal rose', p: { a: 0, b: 3, k: 3 } },
  { id: 'rose4', label: '4-petal rose', p: { a: 0, b: 3, k: 2 } },
];

const N = 48; // θ steps of π/24
const gcd = (m, n) => (n ? gcd(n, m % n) : m);
export const piLabel = (i, den = N / 2) => {
  if (!i) return '0';
  const g = gcd(i, den), n = i / g, dd = den / g;
  return `${n === 1 ? '' : n}π${dd === 1 ? '' : `/${dd}`}`;
};
const f2 = (v) => { const r = Number(v.toFixed(2)); return (Object.is(r, -0) ? 0 : r).toString().replace('-', '−'); };
const num = (v) => (v < 0 ? `−${-v}` : `${v}`);
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

const S = 260, C = S / 2;
const GW = 300, GH = 170, GL = 26, GR = 8, GT = 10, GB = 24;
const gx = (t) => GL + (t / (2 * Math.PI)) * (GW - GL - GR);

// `area` shades the region the radius has swept and shows ½∫r² dθ (Calculus BC 9.8).
export default function PolarLab({ preset = 'cardioid', area = false }) {
  const start = (PRESETS.find((q) => q.id === preset) || PRESETS[1]).p;
  const [p, setP] = useState(start);
  const [i, setI] = useState(8);
  const th = (i * Math.PI) / (N / 2);
  const pt = polarAt(p, th);
  const R = Math.max(1, Math.abs(p.a) + Math.abs(p.b));
  const s = (C - 14) / R;
  const X = (x) => C + x * s, Y = (y) => C - y * s;
  const gy = (r) => GT + ((R - r) / (2 * R)) * (GH - GT - GB);

  const path = (to, polar) => {
    let d = '';
    const n = Math.max(2, Math.round((to / (2 * Math.PI)) * 360));
    for (let j = 0; j <= n; j++) {
      const t = (j / n) * to;
      const q = polarAt(p, t);
      d += `${j ? 'L' : 'M'}${(polar ? X(q.x) : gx(t)).toFixed(1)},${(polar ? Y(q.y) : gy(q.r)).toFixed(1)}`;
    }
    return d;
  };
  const set = (key, v) => setP({ ...p, [key]: v });
  const name = PRESETS.find((q) => q.p.a === p.a && q.p.b === p.b && q.p.k === p.k);
  const formula = !p.b ? `r = ${num(p.a)}` : `r = ${p.a ? `${num(p.a)} ${p.b < 0 ? '−' : '+'} ${Math.abs(p.b)}` : num(p.b)}cos(${p.k === 1 ? '' : p.k}θ)`;

  const where = `At θ = ${piLabel(i)}, r = ${f2(pt.r)}`;
  const msg = {
    origin: `${where}: the curve passes through the origin.`,
    still: `${where}, and r is not changing here.`,
    farthest: `${where}. r changes direction here, so this point is relatively farthest from the origin.`,
    closest: `${where}. r changes direction here, so this point is relatively closest to the origin.`,
    away: `${where}. r is ${pt.r > 0 ? 'positive and increasing' : 'negative and decreasing'}, so the point is moving away from the origin.`,
    toward: `${where}. r is ${pt.r > 0 ? 'positive and decreasing' : 'negative and increasing'}, so the point is moving toward the origin.`,
  }[pt.trend];

  const rings = Array.from({ length: Math.ceil(R) }, (_, j) => j + 1);
  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · polar graphs</p>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Curve">
        {PRESETS.map((q) => <button key={q.id} type="button" role="radio" aria-checked={name?.id === q.id} onClick={() => setP(q.p)} className={btn(name?.id === q.id)}>{q.label}</button>)}
      </div>
      <p className="text-body text-content-primary font-semibold text-center mb-2">{formula}</p>
      <div className="grid md:grid-cols-2 gap-3 items-center">
        <svg viewBox={`0 0 ${S} ${S}`} className="w-full max-w-[17rem] mx-auto block" role="img" aria-label={`Polar graph of ${formula}, point at θ = ${piLabel(i)}, r = ${f2(pt.r)}`}>
          <defs><clipPath id="polar-clip"><rect x="0" y="0" width={S} height={S} /></clipPath></defs>
          <g clipPath="url(#polar-clip)">
            {rings.map((q) => <circle key={q} cx={C} cy={C} r={q * s} fill="none" className="stroke-border-subtle" />)}
            <line x1="0" y1={C} x2={S} y2={C} className="stroke-content-muted" />
            <line x1={C} y1="0" x2={C} y2={S} className="stroke-content-muted" />
            <path d={path(2 * Math.PI, true)} fill="none" className="stroke-border-strong" strokeWidth="1.5" />
            {area && <path d={`${path(th, true)} L${C},${C} Z`} className="fill-primary-500/20" />}
            <path d={path(th, true)} fill="none" className="stroke-primary-400" strokeWidth="2.5" />
            <line x1={C} y1={C} x2={C + (C - 4) * Math.cos(th)} y2={C - (C - 4) * Math.sin(th)} className="stroke-content-muted" strokeDasharray="3 3" />
            <line x1={C} y1={C} x2={X(pt.x)} y2={Y(pt.y)} className="stroke-warning-400" strokeWidth="2" />
            <circle cx={X(pt.x)} cy={Y(pt.y)} r="5" className="fill-warning-400" />
          </g>
          {rings.length <= 6 && rings.map((q) => <text key={q} x={C + q * s - 2} y={C + 11} fontSize="9" textAnchor="end" className="fill-content-muted">{q}</text>)}
        </svg>
        <svg viewBox={`0 0 ${GW} ${GH}`} className="w-full block" role="img" aria-label={`r against θ from 0 to 2π for ${formula}`}>
          <defs><clipPath id="polar-graph"><rect x={GL} y={GT} width={GW - GL - GR} height={GH - GT - GB} /></clipPath></defs>
          <line x1={GL} y1={gy(0)} x2={GW - GR} y2={gy(0)} className="stroke-content-muted" />
          <line x1={GL} y1={GT} x2={GL} y2={GH - GB} className="stroke-content-muted" />
          {[1, 2, 3, 4].map((q) => <text key={q} x={gx((q * Math.PI) / 2)} y={GH - 8} fontSize="10" textAnchor="middle" className="fill-content-muted">{['π/2', 'π', '3π/2', '2π'][q - 1]}</text>)}
          <text x={GL - 4} y={gy(R) + 8} fontSize="10" textAnchor="end" className="fill-content-muted">{f2(R)}</text>
          <text x={GL - 4} y={gy(-R)} fontSize="10" textAnchor="end" className="fill-content-muted">{f2(-R)}</text>
          <text x={GL + 4} y={GT + 9} fontSize="10" className="fill-content-muted">r</text>
          <g clipPath="url(#polar-graph)">
            <path d={path(2 * Math.PI, false)} fill="none" className="stroke-primary-400" strokeWidth="2" />
            <line x1={gx(th)} y1={gy(0)} x2={gx(th)} y2={gy(pt.r)} className="stroke-warning-400" strokeDasharray="2 2" />
            <circle cx={gx(th)} cy={gy(pt.r)} r="5" className="fill-warning-400" />
          </g>
        </svg>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2 mt-3">
        {[['a', 'a', -3, 3, 0.5], ['b', 'b', -3, 3, 0.5], ['k', 'k (petal number)', 1, 5, 1]].map(([key, label, lo, hi, st]) => (
          <label key={key} className="block text-body-sm text-content-secondary">
            <span className="flex justify-between"><span>{label}</span><span className="font-semibold text-content-primary">{num(p[key])}</span></span>
            <input type="range" min={lo} max={hi} step={st} value={p[key]} onChange={(e) => set(key, Number(e.target.value))} className="w-full accent-primary-500" aria-label={label} />
          </label>
        ))}
        <label className="block text-body-sm text-content-secondary">
          <span className="flex justify-between"><span>Angle θ</span><span className="font-semibold text-content-primary">{piLabel(i)}</span></span>
          <input type="range" min="0" max={N} step="1" value={i} onChange={(e) => setI(Number(e.target.value))} className="w-full accent-primary-500" aria-label="Angle θ" aria-valuetext={`${piLabel(i)} radians`} />
        </label>
      </div>
      <div className="rounded bg-base-800 p-3 mt-3" aria-live="polite">
        <dl className="grid grid-cols-3 gap-2 text-body-sm mb-2 text-center">
          <div><dt className="text-content-muted">r</dt><dd className="font-semibold text-content-primary">{f2(pt.r)}</dd></div>
          <div><dt className="text-content-muted">(x, y)</dt><dd className="font-semibold text-content-primary">({f2(pt.x)}, {f2(pt.y)})</dd></div>
          <div><dt className="text-content-muted">distance |r|</dt><dd className="font-semibold text-content-primary">{f2(Math.abs(pt.r))}</dd></div>
        </dl>
        {area && <p className="text-body-sm text-content-primary mb-2">Area swept from θ = 0 to {piLabel(i)}: ½∫r² dθ = <strong>{f2(sweptArea(p, th))}</strong> ({f2(sweptArea(p, th) / Math.PI).replace(/^1$/, '')}π). If the curve retraces itself, the integral counts that region again.</p>}
        <p className="text-body-sm text-content-secondary">{msg}{pt.r < 0 ? ' Because r is negative, the point sits on the opposite side of the origin from the dashed ray at angle θ.' : ''}</p>
      </div>
    </div>
  );
}
