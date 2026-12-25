import React, { useState } from 'react';
import { SimCard, Slider, btn, num, useSmooth } from './plot';

// Two conducting spheres joined by a long wire share charge until their potentials match. AP Physics C: E&M (10.2). Original to Apex.
/** Radii in cm, charges in nC. V in volts, E at the surface in kV/m, energy in μJ. Exported for tests. */
export function share({ R, Q, joined }) {
  const total = Q[0] + Q[1];
  const q = joined ? R.map((x) => (total * x) / (R[0] + R[1])) : Q;
  const V = q.map((x, i) => (900 * x) / R[i]);
  return { q, V, E: q.map((x, i) => (90 * x) / R[i] ** 2), U: 0.0005 * (q[0] * V[0] + q[1] * V[1]) };
}

const X = [82, 238]; const Y = 64; const U = 6.4; // pixels per cm
/** One sign for each nC, just outside the sphere. */
function Signs({ x, r, q }) {
  const n = Math.round(Math.abs(q));
  return Array.from({ length: n }, (_, i) => {
    const t = ((i + 0.5) / n) * 2 * Math.PI;
    const [a, b] = [x + (r + 6) * Math.cos(t), Y + (r + 6) * Math.sin(t)];
    return <path key={i} d={`M${a - 3} ${b}h6${q > 0 ? 'm-3 -3v6' : ''}`} strokeWidth="1.8" className={q > 0 ? 'stroke-error-400' : 'stroke-info-400'} />;
  });
}

export default function SpheresLab() {
  const [R, setR] = useState([6, 3]);
  const [Q, setQ] = useState([9, 0]);
  const [joined, setJoined] = useState(false);
  const now = share({ R, Q, joined });
  const before = share({ R, Q, joined: false });
  const look = useSmooth({ a: now.q[0], b: now.q[1] }, 4);
  const edit = (set, i) => (v) => { set((old) => old.map((x, j) => (j === i ? v : x))); setJoined(false); };
  const moved = now.q[1] - Q[1];
  const row = (name, list, unit, d) => <tr key={name}><td className="py-0.5 text-content-secondary">{name}</td>{list.map((v, i) => <td key={i} className="text-right font-semibold text-content-primary">{num(v, d)} {unit}</td>)}</tr>;
  return (
    <SimCard title="Two conductors share charge">
      <svg viewBox="0 0 320 146" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img" aria-label={`Sphere 1 has ${num(now.q[0])} nanocoulombs and sphere 2 has ${num(now.q[1])} nanocoulombs. ${joined ? 'A wire joins them.' : 'They are not connected.'}`}>
        <path d={joined ? `M${X[0]} ${Y}H${X[1]}` : `M${X[0]} ${Y}H${X[0] + 76}M${X[1] - 72} ${Y - 16}L${X[1]} ${Y}`} strokeWidth="2.5" className={joined ? 'stroke-primary-500' : 'stroke-content-muted'} />
        {[0, 1].map((i) => (
          <g key={i}>
            <circle cx={X[i]} cy={Y} r={R[i] * U} className="fill-base-750 stroke-content-muted" />
            <Signs x={X[i]} r={R[i] * U} q={i ? look.b : look.a} />
            <text x={X[i]} y="139" textAnchor="middle" fontSize="13" className="fill-content-primary">Sphere {i + 1}</text>
          </g>
        ))}
      </svg>
      <div className="mt-3"><button type="button" aria-pressed={joined} onClick={() => setJoined(!joined)} className={btn(joined)}>{joined ? 'Go back to before' : 'Connect the wire'}</button></div>
      {[0, 1].map((i) => <Slider key={`r${i}`} label={`Radius of sphere ${i + 1}`} value={R[i]} text={`${R[i]} cm`} onChange={edit(setR, i)} min={2} max={8} step={1} />)}
      {[0, 1].map((i) => <Slider key={`q${i}`} label={`Starting charge on sphere ${i + 1}`} value={Q[i]} text={`${Q[i] > 0 ? '+' : ''}${num(Q[i])} nC`} onChange={edit(setQ, i)} min={-12} max={12} step={1} />)}
      <div className="rounded bg-base-800 p-3 mt-3 text-body-sm">
        <table className="w-full tabular-nums" aria-live="polite">
          <thead><tr className="text-content-muted text-right"><th className="font-normal text-left">{joined ? 'After' : 'Before'}</th><th className="font-normal">Sphere 1</th><th className="font-normal">Sphere 2</th></tr></thead>
          <tbody>{row('Charge', now.q, 'nC', 1)}{row('Potential', now.V, 'V', 0)}{row('Field at surface', now.E, 'kV/m', 1)}</tbody>
        </table>
        <p className="mt-2 text-content-secondary">{!joined
          ? (Math.abs(now.V[0] - now.V[1]) < 0.5 ? 'The potentials already match, so connecting the wire would move no charge.' : `Sphere ${now.V[0] > now.V[1] ? 1 : 2} is at the higher potential. Which way will charge move?`)
          : `${Math.abs(moved) < 0.005 ? 'No charge moved.' : `${num(Math.abs(moved), 1)} nC of positive charge moved, in effect, from sphere ${moved > 0 ? '1 to sphere 2' : '2 to sphere 1'}. (Really, electrons went the other way.)`} The potentials now match, and the charges are in the ratio of the radii.${R[0] !== R[1] && Math.abs(now.q[0]) > 0.005 ? ' The smaller sphere has the stronger field.' : ''}`}</p>
        {joined && before.U - now.U > 0.0005 && <p className="mt-1 text-content-secondary">Stored energy fell from {num(before.U)} to {num(now.U)} μJ. The rest heated the wire.</p>}
      </div>
      <p className="mt-2 text-caption text-content-muted">The spheres are assumed to be far apart, so neither one changes the other’s potential.</p>
    </SimCard>
  );
}
