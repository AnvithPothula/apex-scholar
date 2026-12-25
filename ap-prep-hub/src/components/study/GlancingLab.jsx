import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';
import { Arrow } from './VectorLab';

// Two pucks on frictionless ice, AP Physics C: Mechanics 4.3 and 4.4: puck 1
// strikes puck 2 off center and momentum is conserved in x and in y. Rebuilt
// from the 2D Collision Vectors MicroSim in Dan McCreary's Introduction to
// Physics (CC BY-NC-SA 4.0), with an adjustable aim and bounce.
const M1 = 2; // kg
const V = 4; // m/s, along +x
const R = 0.35; // m, both pucks

/**
 * Velocities after smooth pucks collide. `aim` is how far off center puck 1 is,
 * as a fraction of two radii; `bounce` is 1 for elastic, 0 for no rebound along
 * the line of centers. The pucks push only along that line. Exported for tests.
 */
export function glance({ m2, aim, bounce }) {
  const n = [Math.sqrt(1 - aim * aim), aim];
  const J = ((1 + bounce) * V * n[0] * M1 * m2) / (M1 + m2);
  const v1 = [V - (J / M1) * n[0], -(J / M1) * n[1]];
  const v2 = [(J / m2) * n[0], (J / m2) * n[1]];
  const K = (m, [x, y]) => 0.5 * m * (x * x + y * y);
  return { n, v1, v2, p1: v1.map((c) => c * M1), p2: v2.map((c) => c * m2), K0: K(M1, [V, 0]), K: K(M1, v1) + K(m2, v2) };
}

const scene = makePlot([-4, 4], [-2.4, 2.4], 320, 192);
const mom = makePlot([-5, 13], [-6.6, 6.6], 320, 235);
const T = 0.5; // s; short enough that neither puck leaves the picture at any setting
const heading = ([x, y]) => {
  if (Math.hypot(x, y) < 0.005) return 'at rest';
  const a = Math.round((Math.atan2(y, x) * 180) / Math.PI);
  return `${num(Math.hypot(x, y))} m/s, ${a === 0 ? 'straight ahead' : Math.abs(a) === 180 ? 'straight back' : `${Math.abs(a)}° ${a > 0 ? 'up' : 'down'}`}`;
};
const sum = (a, b) => `${num(a)} ${b < -0.005 ? '−' : '+'} ${num(Math.abs(b))} = ${num(a + b)}`;

export default function GlancingLab() {
  const [aim, setAim] = useState(0.5);
  const [m2, setM2] = useState(2);
  const [bounce, setBounce] = useState(1);
  const [t, setT] = useState(T);
  const play = usePlay(t, setT, { min: -T, max: T, seconds: 3 });
  const r = glance({ m2, aim, bounce });
  const hit = [-2 * R * r.n[0], -2 * R * r.n[1]]; // where puck 1's center is at contact; puck 2 waits at (0, 0)
  const one = t < 0 ? [hit[0] + V * t, hit[1]] : [hit[0] + r.v1[0] * t, hit[1] + r.v1[1] * t];
  const two = t < 0 ? [0, 0] : [r.v2[0] * t, r.v2[1] * t];
  const lost = r.K0 - r.K;
  const disc = ([x, y], cls, label) => (
    <g>
      <circle cx={scene.X(x)} cy={scene.Y(y)} r={R * 40} className={cls} />
      <text x={scene.X(x)} y={scene.Y(y) + 4} textAnchor="middle" className="fill-base-950 text-[12px] font-semibold">{label}</text>
    </g>
  );
  const track = (a, b, cls) => <line x1={scene.X(a[0])} y1={scene.Y(a[1])} x2={scene.X(b[0])} y2={scene.Y(b[1])} strokeDasharray="3 4" strokeWidth="1.5" className={cls} />;
  return (
    <SimCard title="A collision in two dimensions">
      <svg viewBox="0 0 320 192" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img" aria-label={`Puck 1 ${t < 0 ? 'approaches puck 2' : `leaves at ${heading(r.v1)}; puck 2 leaves at ${heading(r.v2)}`}`}>
        {track([-4, hit[1]], hit, 'stroke-info-400')}
        {t > 0 && track(hit, one, 'stroke-info-400')}
        {t > 0 && track([0, 0], two, 'stroke-warning-400')}
        {disc(two, 'fill-warning-500', '2')}
        {disc(one, 'fill-info-500', '1')}
      </svg>
      <Slider label="Time" value={t} text={t < 0 ? `${num(-t)} s before` : `${num(t)} s after`} play={play} min={-T} max={T} step={0.01} onChange={setT} />
      <Slider label="Aim (0 is head-on)" value={aim} text={num(aim)} min={0} max={0.9} step={0.05} onChange={setAim} />
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Mass of puck 2" value={m2} text={`${m2} kg`} min={1} max={6} step={1} onChange={setM2} />
        <Slider label="Bounciness" value={bounce} text={bounce === 1 ? '1 (elastic)' : num(bounce)} min={0} max={1} step={0.1} onChange={setBounce} />
      </div>
      <Plot p={mom} xName="px (kg·m/s)" yName="py" label={`Momentum after: puck 1 (${num(r.p1[0])}, ${num(r.p1[1])}) and puck 2 (${num(r.p2[0])}, ${num(r.p2[1])}) add to (8, 0) kilogram meters per second.`}>
        <line x1={mom.X(0)} x2={mom.X(M1 * V)} y1={mom.Y(0)} y2={mom.Y(0)} strokeWidth="7" className="stroke-content-muted" opacity="0.45" />
        <Arrow p={mom} to={r.p1} stroke="stroke-info-400" fill="fill-info-400" />
        <Arrow p={mom} from={r.p1} to={[r.p1[0] + r.p2[0], r.p1[1] + r.p2[1]]} stroke="stroke-warning-400" fill="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-content-muted', 'total before'], ['bg-info-400', 'puck 1 after'], ['bg-warning-400', 'puck 2 after']]} />
      <Readout playing={play.playing} rows={[
        ['Puck 1 (2 kg) after', heading(r.v1)],
        [`Puck 2 (${m2} kg) after`, heading(r.v2)],
        ['x momentum (8 before)', sum(r.p1[0], r.p2[0])],
        ['y momentum (0 before)', sum(r.p1[1], r.p2[1])],
        ['Kinetic energy (16 J before)', `${num(r.K, 1)} J`],
      ]}>
        <p>{lost > 0.05
          ? `Momentum is conserved in both directions, but ${num(lost, 1)} J of kinetic energy is gone. The collision is inelastic.`
          : m2 === M1 && aim > 0
            ? 'Equal masses in an elastic, off-center collision always leave at right angles to each other.'
            : m2 === M1
              ? 'Equal masses, head-on and elastic: puck 1 stops and puck 2 takes all of its velocity.'
              : 'Momentum is conserved in both directions, and no kinetic energy is lost. The collision is elastic.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Puck 1 always arrives at {V} m/s ({M1 * V} kg·m/s). The pucks are smooth, so they push only along the line between their centers.</p>
    </SimCard>
  );
}
