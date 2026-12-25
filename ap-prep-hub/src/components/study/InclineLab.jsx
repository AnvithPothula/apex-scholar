import React, { useId, useState } from 'react';
import { Button } from '../ui/UIComponents';
import { SimCard, Slider, reducedMotion, useFrame, useSmooth } from './plot';

const G = 10; // m/s², as on the AP Physics 1 exam

/**
 * Forces on a block that starts at rest on an incline. Static friction holds
 * it if mg·sinθ ≤ μs·N; otherwise it slides and kinetic friction μk·N acts.
 * Exported for tests.
 */
export function inclineForces({ deg, m, mus, muk }) {
  const th = (deg * Math.PI) / 180;
  const weight = m * G;
  const along = weight * Math.sin(th);
  const normal = weight * Math.cos(th);
  const staticMax = mus * normal;
  const slides = along > staticMax + 1e-9;
  const friction = slides ? muk * normal : along;
  const net = slides ? along - friction : 0;
  return { weight, along, normal, staticMax, slides, friction, net, a: net / m };
}

const r1 = (n) => (Math.abs(n) < 0.005 ? '0' : n.toFixed(1));

/**
 * Tilt an incline, change the surfaces, and see when static friction stops
 * holding the block. Modeled on the inclined-plane and static friction
 * MicroSims in Dan McCreary's "Introduction to Physics" (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component. The drawing shows whole forces from the
 * block's center, as the exam's free-body diagrams require, not components.
 */
export default function InclineLab() {
  const [deg, setDeg] = useState(20);
  const [m, setM] = useState(2);
  const [mus, setMus] = useState(0.5);
  const [muk, setMuk] = useState(0.3);
  const f = inclineForces({ deg, m, mus, muk });
  const uid = useId().replace(/[^a-z0-9]/gi, '');

  // How far the block has slid (m) down a 1.2 m run, and how fast it is going.
  const [run, setRun] = useState({ x: 0, v: 0, t: 0, on: false });
  const RUN = 1.2;
  const step = (dt) => setRun((r) => {
    if (!r.on) return r;
    const v = r.v + f.a * dt;
    const x = r.x + v * dt;
    // Constant acceleration from rest, so the end values are exact.
    if (x >= RUN || f.a < 0.01) return { x: f.a < 0.01 ? r.x : RUN, v: Math.sqrt(2 * f.a * RUN), t: Math.sqrt((2 * RUN) / Math.max(f.a, 0.01)), on: false };
    return { x, v, t: r.t + dt, on: true };
  });
  const ref = useFrame(step, run.on);
  const letGo = () => { setRun({ x: 0, v: 0, t: 0, on: true }); if (reducedMotion()) step(60); };
  const reset = (set) => (v) => { setRun({ x: 0, v: 0, t: 0, on: false }); set(v); };

  // Geometry (SVG y points down). The slope starts at (24, 214) and is 250 long.
  const g = useSmooth({ deg, normal: f.normal / f.weight, friction: f.friction / f.weight });
  const th = (g.deg * Math.PI) / 180;
  const [ox, oy, L] = [24, 214, 250];
  const top = [ox + L * Math.cos(th), oy - L * Math.sin(th)];
  const u = [Math.cos(th), -Math.sin(th)]; // up the slope
  const n = [-Math.sin(th), -Math.cos(th)]; // away from the surface
  const s = L * (0.68 - 0.5 * (run.x / RUN));
  const h = 32;
  const c = [ox + s * u[0] + n[0] * (h / 2), oy + s * u[1] + n[1] * (h / 2)];
  const arrow = (dir, share) => [c[0] + dir[0] * share * 84, c[1] + dir[1] * share * 84]; // weight is 84 px
  const forces = [
    { key: 'g', end: arrow([0, 1], 1), cls: 'text-warning-400', label: 'Fg' },
    { key: 'n', end: arrow(n, g.normal), cls: 'text-info-400', label: 'Fn' },
    ...(f.friction > 1e-9 ? [{ key: 'f', end: arrow(u, g.friction), cls: 'text-error-400', label: f.slides ? 'fk' : 'fs' }] : []),
  ];

  return (
    <SimCard title="block on an incline">
      <svg ref={ref} viewBox="0 0 320 300" className="w-full max-w-md mx-auto block" role="img"
        aria-label={`Incline at ${deg} degrees; the block ${f.slides ? 'slides' : 'stays at rest'}`}>
        <defs>
          {/* One marker per color: a marker's currentColor comes from <defs>, not the line using it. */}
          {forces.map((fo) => (
            <marker key={fo.key} id={`${uid}${fo.key}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse" className={fo.cls}>
              <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
            </marker>
          ))}
        </defs>
        <polygon points={`${ox},${oy} ${top[0]},${oy} ${top[0]},${top[1]}`} strokeLinejoin="round" className="fill-base-800 stroke-border-strong" strokeWidth="2" />
        <path d={`M${ox + 44} ${oy} A44 44 0 0 0 ${ox + 44 * u[0]} ${oy + 44 * u[1]}`} fill="none" className="stroke-content-muted" />
        <text x={ox + 52 * Math.cos(th / 2)} y={oy - 52 * Math.sin(th / 2) + 3} fontSize="13" className="fill-content-secondary">{deg}°</text>
        <rect x={c[0] - 22} y={c[1] - h / 2} width="44" height={h} rx="4" transform={`rotate(${-g.deg} ${c[0]} ${c[1]})`} className="fill-primary-500" />
        {forces.map((fo) => (
          <g key={fo.key} className={fo.cls}>
            <line x1={c[0]} y1={c[1]} x2={fo.end[0]} y2={fo.end[1]} stroke="currentColor" strokeWidth="3.5" markerEnd={`url(#${uid}${fo.key})`} />
            <text x={fo.end[0] + (fo.key === 'g' || fo.end[0] >= c[0] ? 7 : -7)} y={fo.end[1] + (fo.key === 'g' ? -2 : -5)}
              textAnchor={fo.key === 'g' || fo.end[0] >= c[0] ? 'start' : 'end'} fill="currentColor" fontSize="14" fontWeight="700">{fo.label}</text>
          </g>
        ))}
        <circle cx={c[0]} cy={c[1]} r="3" className="fill-content-primary" />
      </svg>
      <div className="flex flex-wrap items-center gap-3 mt-1">
        <Button size="sm" onClick={letGo} disabled={run.on}>Let go</Button>
        <p className="text-body-sm text-content-secondary flex-1 min-w-[12rem]" aria-live="polite">
          {run.x >= RUN ? `Slid 1.2 m in ${run.t.toFixed(2)} s and reached ${run.v.toFixed(1)} m/s.`
            : run.on && f.slides ? 'Sliding…'
              : f.slides ? 'It will slide. Let go to see it.' : 'Static friction is holding it.'}
        </p>
      </div>
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Angle θ" value={deg} text={`${deg}°`} min="0" max="60" step="1" onChange={reset(setDeg)} />
        <Slider label="Mass" value={m} text={`${m} kg`} min="1" max="10" step="1" onChange={reset(setM)} />
        <Slider label="Static coefficient μs" value={mus} text={mus.toFixed(2)} min="0" max="1" step="0.05" onChange={reset((v) => { setMus(v); if (muk > v) setMuk(v); })} />
        <Slider label="Kinetic coefficient μk (≤ μs)" value={muk} text={muk.toFixed(2)} min="0" max="1" step="0.05" onChange={reset((v) => setMuk(Math.min(v, mus)))} />
      </div>
      <div className="mt-3 text-body-sm">
        <Row label="Weight, mg" value={`${r1(f.weight)} N`} cls="text-warning-400" />
        <Row label="Normal force, mg cos θ" value={`${r1(f.normal)} N`} cls="text-info-400" />
        <Row label="Pull down the slope, mg sin θ" value={`${r1(f.along)} N`} />
        <Row label="Max static friction, μs·Fn" value={`${r1(f.staticMax)} N`} />
        <Row label={f.slides ? 'Kinetic friction, μk·Fn' : 'Static friction (only what\'s needed)'} value={`${r1(f.friction)} N`} cls="text-error-400" />
        <Row label="Net force along the slope" value={`${r1(f.net)} N`} />
        <Row label="Acceleration" value={`${r1(f.a)} m/s²`} />
      </div>
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">
        {f.slides
          ? `mg sin θ (${r1(f.along)} N) is more than static friction can supply (${r1(f.staticMax)} N), so the block slides and kinetic friction takes over: a = ${r1(f.a)} m/s² down the slope.`
          : `Static friction supplies exactly ${r1(f.friction)} N, matching the pull down the slope, so the net force is zero and the block stays at rest. Tilt past tan⁻¹(μs) = ${r1((Math.atan(mus) * 180) / Math.PI)}° and it slips.`}
      </p>
      <p className="text-caption text-content-muted mt-1">g = 10 N/kg. Mass changes every force equally, so it never decides whether the block slips.</p>
    </SimCard>
  );
}

function Row({ label, value, cls = 'text-content-primary' }) {
  return (
    <div className="flex justify-between gap-3 border-b border-border-subtle py-1">
      <span className="text-content-secondary">{label}</span>
      <span className={`font-semibold tabular-nums whitespace-nowrap ${cls}`}>{value}</span>
    </div>
  );
}
