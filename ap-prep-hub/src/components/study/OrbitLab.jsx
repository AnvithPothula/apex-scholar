import React, { useMemo, useState } from 'react';
import { Readout, SimCard, Slider, btn, num, usePlay } from './plot';

/** Launch a satellite sideways and see its orbit and energy (AP Physics 1 6.6, Physics C 6.6). Original to Apex. */
// Lengths in 1000 km, speeds in km/s. Then the energy of a 1000 kg satellite comes out in GJ.
const GM = 400;
export const EARTH = 6.4;
export const R0 = 10;
export const CIRCLE = Math.sqrt(GM / R0);
export const ESCAPE = Math.sqrt((2 * GM) / R0);
const N = 3000;

export function kindOf(v) {
  if (Math.abs(v - CIRCLE) < 0.006) return 'circle';
  if (Math.abs(v - ESCAPE) < 0.006) return 'escape';
  return v < ESCAPE ? 'ellipse' : 'over';
}
/** Positions over one trip round (at most 60 hours; 5 if it never returns), launched at speed v at right angles to r. Time in hours. */
export function orbit(v) {
  const E = (v * v) / 2 - GM / R0;
  const bound = kindOf(v) === 'circle' || kindOf(v) === 'ellipse';
  const a = -GM / (2 * E);
  const T = bound ? 2 * Math.PI * Math.sqrt((a * a * a) / GM) : Infinity; // in 1000 s
  const total = bound ? Math.min(T, 60 * 3.6) : 5 * 3.6;
  const dt = total / N;
  let [x, y, vx, vy] = [-R0, 0, 0, -v];
  const pull = (px, py) => { const k = -GM / Math.hypot(px, py) ** 3; return [k * px, k * py]; };
  let [ax, ay] = pull(x, y);
  const pts = [];
  for (let i = 0; i <= N; i += 1) {
    const r = Math.hypot(x, y);
    const s2 = vx * vx + vy * vy;
    pts.push({ x, y, r, v: Math.sqrt(s2), K: s2 / 2, U: -GM / r, L: Math.abs(x * vy - y * vx) });
    vx += (ax * dt) / 2; vy += (ay * dt) / 2;
    x += vx * dt; y += vy * dt;
    [ax, ay] = pull(x, y);
    vx += (ax * dt) / 2; vy += (ay * dt) / 2;
  }
  return { E, a, T, hours: total / 3.6, pts, far: bound ? 2 * a - R0 : Infinity };
}

export default function OrbitLab() {
  const [v, setV] = useState(7.8);
  const [f, setF] = useState(0);
  const o = useMemo(() => orbit(v), [v]);
  const play = usePlay(f, setF, { min: 0, max: 1, seconds: 8 });
  const p = o.pts[Math.round(f * N)];
  const kind = kindOf(v);
  const pick = (n) => { play.stop(); setF(0); setV(n); };
  const scale = o.far > 62 ? 1.5 : 4; // zoom out for orbits that go far
  const X = (x) => 64 + x * scale;
  const Y = (y) => (scale < 4 ? 150 : 112) + y * scale;
  const path = o.pts.filter((_, i) => i % 15 === 0).map((q, i) => `${i ? 'L' : 'M'}${X(q.x).toFixed(1)} ${Y(q.y).toFixed(1)}`).join('');
  const off = X(p.x) > 318 || Y(p.y) < 2 || Y(p.y) > 222;
  const zero = 196;
  const bar = (y, label, val, cls) => (
    <g>
      <text x="8" y={y + 11} fontSize="12" className="fill-content-secondary">{label}</text>
      <rect x={zero + Math.min(0, val) * 1.8} y={y} width={Math.max(1, Math.abs(val) * 1.8)} height="13" className={cls} />
    </g>
  );
  const why = {
    circle: 'In a circle, the distance never changes, so the potential energy, the kinetic energy and the speed are all constant.',
    ellipse: v < CIRCLE ? 'It is too slow for a circle here, so it falls closer and speeds up. The total energy and the angular momentum stay constant.'
      : 'It is too fast for a circle here, so it climbs and slows down, and then it falls back and speeds up. The total energy and the angular momentum stay constant.',
    escape: 'The total energy is zero. This is the escape speed. It keeps slowing down, but it never stops and never returns.',
    over: 'The total energy is positive. It leaves, and it will still be moving when it is very far away.',
  }[kind];
  return (
    <SimCard title="Launch a satellite">
      <div className="mb-2 flex flex-wrap gap-2" role="group" aria-label="Set the launch speed">
        {[['Circle', CIRCLE], ['Ellipse', 7.8], ['Escape', ESCAPE]].map(([l, n]) => <button key={l} type="button" aria-pressed={Math.abs(v - n) < 0.006} onClick={() => pick(n)} className={btn(Math.abs(v - n) < 0.006)}>{l}</button>)}
      </div>
      <svg viewBox="0 0 320 300" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Orbit: ${kind}. The satellite is ${num(p.r * 1000, 0)} kilometers from the center of Earth, moving at ${num(p.v, 1)} kilometers per second.`}>
        <defs><clipPath id="orbit-lab-view"><rect x="0" y="0" width="320" height="224" /></clipPath></defs>
        <g clipPath="url(#orbit-lab-view)">
          <path d={path} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-content-muted" />
          <line x1={X(0)} y1={Y(0)} x2={X(p.x)} y2={Y(p.y)} strokeWidth="1.5" className="stroke-border-strong" />
          <circle cx={X(0)} cy={Y(0)} r={EARTH * scale} className="fill-info-500" />
          <text x={X(0)} y={Y(0) + (scale < 4 ? 24 : 4)} textAnchor="middle" fontSize="12" className={scale < 4 ? 'fill-content-secondary' : 'fill-base-950 font-semibold'}>Earth</text>
          <circle cx={X(p.x)} cy={Y(p.y)} r="6" className="fill-warning-400" />
        </g>
        {off && <text x="312" y="16" textAnchor="end" fontSize="12" className="fill-content-secondary">off the picture</text>}
        <line x1={zero} x2={zero} y1="230" y2="296" strokeWidth="1.5" className="stroke-content-muted" />
        {bar(234, 'kinetic', p.K, 'fill-warning-400')}
        {bar(255, 'potential', p.U, 'fill-info-400')}
        {bar(276, 'total', p.K + p.U, 'fill-primary-400')}
      </svg>
      <Slider label="Time" value={f} text={`${num(f * o.hours, 1)} h`} play={play} min={0} max={1} step={0.002} onChange={setF} />
      <Slider label="Launch speed" value={v} text={`${num(v, 2)} km/s`} min={5.8} max={10} step={0.05} onChange={pick} />
      <Readout playing={play.playing} rows={[
        ['Distance from the center', `${Math.round(p.r * 1000).toLocaleString('en-US')} km`], ['Speed', `${num(p.v, 2)} km/s`],
        ['Kinetic energy', `${num(p.K, 1)} GJ`], ['Potential energy', `${num(p.U, 1)} GJ`], ['Total energy', `${num(Math.abs(p.K + p.U) < 0.05 ? 0 : p.K + p.U, 1)} GJ`],
        ['Angular momentum', `${num(p.L, 1)} × 10¹² kg·m²/s`],
      ]}>
        <p>{why}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A 1,000 kg satellite, launched sideways 10,000 km from the center of Earth.</p>
    </SimCard>
  );
}
