import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, tex, usePlay } from './plot';

/**
 * Pendulums that aren't points on strings: the real swing beside the small-angle
 * formula (Mechanics 7.2 and 7.5). Built from the "Simple vs. Physical Pendulum"
 * MicroSim in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0).
 */
const G = 10;
const TMAX = 6; // s
export const BODIES = [
  { id: 'bob', label: 'Ball on a string', size: 'String length' },
  { id: 'rod', label: 'Rod', size: 'Rod length' },
  { id: 'hoop', label: 'Hoop', size: 'Diameter' },
  { id: 'disk', label: 'Disk', size: 'Diameter' },
];

/** I per kilogram about the pivot, and the distance d from the pivot to the center of mass. L is the string, the rod or the diameter. */
export function body(id, L, pivot) {
  if (id === 'rod') return { I: (L * L) / 12 + pivot * pivot, d: pivot };
  if (id === 'bob') return { I: L * L, d: L };
  const R = L / 2;
  return { I: (id === 'hoop' ? 2 : 1.5) * R * R, d: R };
}

const agm = (a, b) => { let [p, q] = [a, b]; while (Math.abs(p - q) > 1e-12) [p, q] = [(p + q) / 2, Math.sqrt(p * q)]; return p; };

/** T from the formula, and the real period when it is let go at `deg` degrees. */
export function periods({ I, d }, deg) {
  const T = 2 * Math.PI * Math.sqrt(I / (G * d));
  return { T, real: T / agm(1, Math.cos((deg * Math.PI) / 360)) };
}

/** The real angle (radians) every `dt` seconds: θ″ = −(gd/I) sin θ, by Runge–Kutta. */
export function swing({ I, d }, deg, dt = 0.01, end = TMAX) {
  const f = (q) => -((G * d) / I) * Math.sin(q);
  let q = (deg * Math.PI) / 180;
  let w = 0;
  const out = [q];
  for (let i = 0; i < Math.round(end / dt); i += 1) {
    const [k1, l1] = [w, f(q)];
    const [k2, l2] = [w + (dt / 2) * l1, f(q + (dt / 2) * k1)];
    const [k3, l3] = [w + (dt / 2) * l2, f(q + (dt / 2) * k2)];
    const [k4, l4] = [w + dt * l3, f(q + dt * k3)];
    q += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    w += (dt / 6) * (l1 + 2 * l2 + 2 * l3 + l4);
    out.push(q);
  }
  return out;
}

const S = 72; // px per meter
const [PX, PY] = [160, 78];

function Shape({ id, L, d, rad, cls = '' }) {
  return (
    <g transform={`translate(${PX} ${PY}) rotate(${(-rad * 180) / Math.PI})`} className={cls}>
      {id === 'bob' && <><line y2={L * S} strokeWidth="2" className="stroke-content-secondary" /><circle cy={L * S} r="9" className="fill-accent-500" /></>}
      {id === 'rod' && <rect x="-5" y={(d - L / 2) * S} width="10" height={L * S} rx="3" className="fill-accent-500" />}
      {id === 'hoop' && <circle cy={d * S} r={d * S} fill="none" strokeWidth="6" className="stroke-accent-500" />}
      {id === 'disk' && <circle cy={d * S} r={d * S} className="fill-accent-500" />}
      {id !== 'bob' && <path d={`M-5,${d * S}h10M0,${d * S - 5}v10`} strokeWidth="2" className={id === 'hoop' ? 'stroke-content-primary' : 'stroke-base-950'} />}
    </g>
  );
}

export default function PendulumLab({ preset }) {
  const [id, setId] = useState(preset === 'angle' ? 'bob' : 'rod');
  const [L, setL] = useState(preset === 'angle' ? 1 : 1.2);
  const [frac, setFrac] = useState(1); // rod only: pivot distance as a share of L/2
  const [deg, setDeg] = useState(preset === 'angle' ? 40 : 10);
  const [t, setT] = useState(0);
  const [graph, setGraph] = useState('time');
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: TMAX });
  const edit = (set) => (v) => { play.stop(); setT(0); set(v); };
  const pivot = (frac * L) / 2;
  const it = body(id, L, pivot);
  const { T, real } = periods(it, deg);
  const path = swing(it, deg);
  const q0 = (deg * Math.PI) / 180;
  const real_ = (x) => path[Math.min(path.length - 1, Math.round(x / 0.01))];
  const small = (x) => q0 * Math.cos((2 * Math.PI * x) / T);
  const byPivot = graph === 'pivot' && id === 'rod';
  const top = [12, 24, 48, 100].find((v) => v >= deg * 1.08);
  const p = byPivot ? makePlot([0, 1.04], [0, 6], 320, 190) : makePlot([0, TMAX], [-top, top], 320, 170);
  const rodT = (x) => periods(body('rod', L, x), 1).T;
  const best = L / Math.sqrt(12);
  const off = (real / T - 1) * 100;
  const name = BODIES.find((b) => b.id === id);
  return (
    <SimCard title="Swing something real">
      <Picker label="Pendulum" list={BODIES} id={id} onPick={edit(setId)} />
      <svg viewBox="0 0 320 246" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`${name.label}, now at ${num((real_(t) * 180) / Math.PI, 0)} degrees. Its center of mass is ${num(it.d)} meters from the pivot.`}>
        <path d={`M${PX},${PY}V240`} strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />
        <Shape id={id} L={L} d={it.d} rad={small(t)} cls="opacity-25" />
        <Shape id={id} L={L} d={it.d} rad={real_(t)} />
        <circle cx={PX} cy={PY} r="4.5" strokeWidth="2" className="fill-base-900 stroke-content-primary" />
        <text x="8" y="18" fontSize="12" className="fill-content-secondary">{`${num((real_(t) * 180) / Math.PI, 0)}°`}</text>
      </svg>
      <Slider label="Time" value={t} text={`${num(t)} s`} play={play} min={0} max={TMAX} step={0.01} onChange={setT} />
      {id === 'rod' && <div className="mt-3"><Picker label="Graph" list={[{ id: 'time', label: 'Angle and time' }, { id: 'pivot', label: 'Period and pivot' }]} id={graph} onPick={setGraph} /></div>}
      <div className="mt-3">
        {byPivot ? (
          <Plot p={p} xName="d (m)" yName="T (s)" label={`Period against the distance from the pivot to the center of the rod. It is shortest at ${num(best)} meters.`}>
            <path d={curve(p, rodT, [0.02, L / 2])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
            <circle cx={p.X(pivot)} cy={p.Y(T)} r="5.5" className="fill-primary-400" />
          </Plot>
        ) : (
          <Plot p={p} xName="t (s)" yName="angle (°)" label={`Angle against time. The real period is ${num(real)} seconds and the formula gives ${num(T)} seconds.`}>
            <path d={curve(p, (x) => (small(x) * 180) / Math.PI)} fill="none" strokeWidth="2" strokeDasharray="6 4" className="stroke-content-secondary" />
            <path d={curve(p, (x) => (real_(x) * 180) / Math.PI)} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
            <circle cx={p.X(t)} cy={p.Y((real_(t) * 180) / Math.PI)} r="5.5" className="fill-primary-400" />
          </Plot>
        )}
      </div>
      {!byPivot && <Legend items={[['bg-primary-400', 'real swing'], ['bg-content-secondary', 'small-angle formula (the faint one)']]} />}
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label={name.size} value={L} text={`${num(L)} m`} min={0.4} max={2} step={0.1} onChange={edit(setL)} />
        {id === 'rod' && <Slider label="Pivot to center, d" value={frac} text={`${num(pivot)} m`} min={0.1} max={1} step={0.02} onChange={edit(setFrac)} />}
        <Slider label="Let go at" value={deg} text={`${deg}°`} min={5} max={90} step={5} onChange={edit(setDeg)} />
      </div>
      <Readout playing={play.playing} rows={[
        [tex`Period from \(2\pi\sqrt{I/mgd}\)`, `${num(T)} s`], ['Real period', `${num(real)} s`], [tex`\(I\) about the pivot, for each kg`, `${num(it.I, 3)} m²`],
        ['Simple pendulum with the same period', `${num(it.I / it.d)} m`],
      ]}>
        <p>{byPivot
          ? `The period is shortest with the pivot ${num(best)} m from the center. Closer in, gravity has almost no lever arm, so the rod swings back very slowly.`
          : off < 1 ? `The formula is off by ${num(off, 1)}%. At this angle sin θ is almost equal to θ.` : `The real swing takes ${num(off, off < 9.95 ? 1 : 0)}% longer than the formula says. At a big angle sin θ is smaller than θ, so the torque is weaker than the formula assumes.`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">No friction, g = 10 m/s². The mass cancels, so there is no slider for it.</p>
    </SimCard>
  );
}
