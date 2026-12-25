import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, num, usePlay, useSmooth } from './plot';

// A string pulls a rod with two sliding masses into rotation, AP Physics 1 5.2, 5.4 and 5.6
// (also Physics C: Mechanics). Seen from above, no friction. Original to Apex.
const HUB = 0.05; // m, where the string is wrapped
const I0 = 0.05; // kg·m², hub and rod
const END = 4;

/** Torque, rotational inertia and motion after t seconds from rest. Exported for tests. */
export function spin({ F, m, r, t }) {
  const tau = F * HUB;
  const I = I0 + 2 * m * r * r;
  const alpha = tau / I;
  return { tau, I, alpha, omega: alpha * t, theta: 0.5 * alpha * t * t, v: r * alpha * t };
}

export default function SpinLab() {
  const [F, setF] = useState(6);
  const [m, setM] = useState(1);
  const [r, setR] = useState(0.3);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: END });
  const s = spin({ F, m, r, t });
  const look = useSmooth({ r, m });
  const edit = (set) => (v) => { play.stop(); setT(0); set(v); };
  const px = look.r * 200;
  const size = 7 + 3.5 * look.m;
  const arrow = s.v * 12;
  return (
    <SimCard title="Get it spinning">
      <svg viewBox="0 0 320 250" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Rod with two ${num(m)} kilogram masses ${num(r)} meters from the axis, turning at ${num(s.omega)} radians per second`}>
        <line x1="160" y1="135" x2="316" y2="135" strokeWidth="2" className="stroke-primary-400" />
        <polygon points="318,135 308,130 308,140" className="fill-primary-400" />
        <text x="312" y="154" textAnchor="end" fontSize="13" className="fill-content-secondary">pull</text>
        <g transform={`translate(160 125) rotate(${(-s.theta * 180) / Math.PI})`}>
          <rect x="-106" y="-3" width="212" height="6" rx="3" className="fill-content-muted" />
          <circle r="10" className="fill-base-800 stroke-content-primary" strokeWidth="2" />
          {[1, -1].map((side) => (
            <g key={side} transform={side < 0 ? 'rotate(180)' : undefined}>
              {arrow > 4 && (
                <>
                  <line x1={px} x2={px} y1="0" y2={-size - arrow + 7} strokeWidth="3" className="stroke-warning-400" />
                  <polygon points={`${px},${-size - arrow} ${px - 5},${-size - arrow + 8} ${px + 5},${-size - arrow + 8}`} className="fill-warning-400" />
                </>
              )}
              <circle cx={px} r={size} className="fill-info-500" />
            </g>
          ))}
        </g>
      </svg>
      <Legend items={[['bg-primary-400', 'string'], ['bg-info-500', 'masses'], ['bg-warning-400', 'velocity']]} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={END} step={0.01} onChange={setT} />
      <div className="grid gap-x-6 wide:grid-cols-3">
        <Slider label="Pull on the string" value={F} text={`${F} N`} min={2} max={10} step={1} onChange={edit(setF)} />
        <Slider label="Each mass" value={m} text={`${num(m)} kg`} min={0.5} max={3} step={0.5} onChange={edit(setM)} />
        <Slider label="Distance from the axis" value={r} text={`${num(r)} m`} min={0.1} max={0.5} step={0.05} onChange={edit(setR)} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Torque', `${num(s.tau)} N·m`],
        ['Rotational inertia', `${num(s.I, 3)} kg·m²`],
        ['Angular acceleration', `${num(s.alpha)} rad/s²`],
        ['Angular velocity', `${num(s.omega)} rad/s`],
        ['Speed of the masses', `${num(s.v)} m/s`],
      ]}>
        <p>{r >= 0.4
          ? 'The masses are far from the axis, so the rod is hard to spin up. Move them in and run it again with the same pull.'
          : 'Press play. Then double the distance and compare the angular acceleration. Distance matters more than mass because it’s squared.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Seen from above, with no friction. The string is wrapped around a hub of radius 0.05 m. The hub and rod add 0.05 kg·m².</p>
    </SimCard>
  );
}
