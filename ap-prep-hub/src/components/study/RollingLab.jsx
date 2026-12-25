import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, usePlay } from './plot';

/**
 * Four objects race down a ramp, and bars show where their energy goes (AP Physics 1 6.5, Physics C 6.5).
 * From the Rotational Inertia Race and Energy Distribution MicroSims in Dan McCreary's
 * "Introduction to Physics" (CC BY-NC-SA 4.0). The sliding block and the ice are Apex's own.
 */
const G = 10;
const SIN = 0.2; // sine of the ramp angle
/** c in I = c·m·r². The block slides without friction. */
export const RACERS = [['Hoop', 1], ['Solid disk', 0.5], ['Solid ball', 0.4], ['Sliding block', 0]];

/** Motion after t seconds from rest on a ramp of height h. With no grip nothing starts to turn, so c does nothing. */
export function roll(c, { h, t, grip = true }) {
  const k = grip ? c : 0;
  const a = (G * SIN) / (1 + k);
  const L = h / SIN;
  const end = Math.sqrt((2 * L) / a);
  const time = Math.min(t, end);
  const d = 0.5 * a * time * time;
  const v = a * time;
  // energies as fractions of the starting potential energy
  const trans = (0.5 * v * v) / (G * h);
  return { a, end, v, part: d / L, done: t >= end - 1e-9, trans, rot: k * trans, pot: 1 - d / L };
}

const X = [16, 196];
const DROP = (X[1] - X[0]) * SIN;

export default function RollingLab() {
  const [h, setH] = useState(1);
  const [m, setM] = useState(1);
  const [r, setR] = useState(0.1);
  const [surface, setSurface] = useState('grip');
  const [t, setT] = useState(0);
  const grip = surface === 'grip';
  const tMax = roll(1, { h, t: 0 }).end;
  const play = usePlay(t, setT, { min: 0, max: tMax, seconds: 4 });
  const reset = (set) => (v) => { play.stop(); setT(0); set(v); };
  const now = t > tMax - 0.01 ? tMax : t; // the slider’s last step stops just short of the finish
  const list = RACERS.map(([name, c]) => ({ name, c, ...roll(c, { h, t: now, grip }) }));
  const over = list.every((s) => s.done);
  const R = 11;
  return (
    <SimCard title="Race down a ramp">
      <p className="mb-1 text-body-sm text-content-secondary">The ramp is:</p>
      <Picker label="Surface" list={[{ id: 'grip', label: 'Rough, so they roll' }, { id: 'ice', label: 'Ice, no friction' }]} id={surface} onPick={reset(setSurface)} />
      <svg viewBox="0 0 320 272" className="mx-auto block w-full max-w-lg" role="img" aria-label={list.map((s) => `${s.name}: ${Math.round(s.part * 100)}% of the way`).join('. ')}>
        {list.map((s, i) => {
          const y = 30 + i * 64;
          const x = X[0] + s.part * (X[1] - X[0]);
          const turn = grip ? (s.part * (X[1] - X[0])) / R : 0;
          const w = 108;
          const [a, b] = [s.trans * w, (s.trans + s.rot) * w];
          return (
            <g key={s.name}>
              <line x1={X[0] - 12} y1={y - 12 * SIN} x2={X[1] + 10} y2={y + DROP + 10 * SIN} strokeWidth="3" className={grip ? 'stroke-content-muted' : 'stroke-info-400'} />
              <g transform={`translate(${x} ${y + s.part * DROP - R - 2}) rotate(${(turn * 180) / Math.PI})`}>
                {s.name === 'Sliding block' ? <rect x={-R} y={-R} width={2 * R} height={2 * R} transform="rotate(11.3)" className="fill-accent-500" />
                  : s.name === 'Hoop' ? <circle r={R - 2} fill="none" strokeWidth="4" className="stroke-accent-500" />
                    : <circle r={R} className="fill-accent-500" />}
                {s.name === 'Solid ball' && <circle r="6" fill="none" strokeWidth="1.5" className="stroke-base-950" />}
                {s.name !== 'Sliding block' && <line x1="0" x2={R} y1="0" y2="0" strokeWidth="2" className={s.name === 'Hoop' ? 'stroke-accent-500' : 'stroke-base-950'} />}
              </g>
              <text x="208" y={y - 8} fontSize="12" className="fill-content-primary">{s.name}</text>
              <rect x="208" y={y} width={w} height="13" className="fill-content-disabled" />
              <rect x="208" y={y} width={a} height="13" className="fill-primary-400" />
              <rect x={208 + a} y={y} width={b - a} height="13" className="fill-warning-400" />
            </g>
          );
        })}
      </svg>
      <Legend items={[['bg-content-disabled', 'potential'], ['bg-primary-400', 'moving forward'], ['bg-warning-400', 'spinning']]} />
      <Slider label="Time" value={t} text={`${num(t, 2)} s`} play={play} min={0} max={tMax} step={0.01} onChange={setT} />
      <div className="grid gap-x-6 wide:grid-cols-3">
        <Slider label="Ramp height" value={h} text={`${num(h, 1)} m`} min={0.2} max={2} step={0.2} onChange={reset(setH)} />
        <Slider label="Mass of each" value={m} text={`${m} kg`} min={1} max={5} step={1} onChange={reset(setM)} />
        <Slider label="Radius of each" value={r} text={`${num(r, 2)} m`} min={0.05} max={0.2} step={0.05} onChange={reset(setR)} />
      </div>
      <Readout playing={play.playing} rows={[
        ...list.map((s) => [s.name, `${num(s.v, 2)} m/s${s.done ? ` after ${num(s.end, 2)} s` : ''}`]),
        ['Energy of each at the start', `${num(m * G * h, 1)} J`],
      ]}>
        <p>{!over ? 'Which one will win? Decide before you press play. Then change the mass and the radius, and see whether the order changes.'
          : grip ? 'The block spends no energy on spinning, so it is fastest. The hoop has its mass far from the center, so half of its kinetic energy goes into spinning, and it is slowest. Mass and radius cancel out.'
            : 'Without friction there is no torque, so nothing starts to spin. All of the energy goes into moving forward, and they tie.'}</p>
      </Readout>
    </SimCard>
  );
}
