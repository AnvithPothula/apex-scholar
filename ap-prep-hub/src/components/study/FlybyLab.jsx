import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, num, usePlay, useSmooth } from './plot';

/**
 * A puck glides past point O in a straight line and keeps its angular momentum about O (AP Physics 1 6.3,
 * Physics C 6.3). Preset `vector` also names the direction of L, which AP Physics 1 doesn't test. Original to Apex.
 */
const END = 5; // m, each side of O

/** L about O for a puck at (x, b) moving to the right at speed v. Positive L is counterclockwise. */
export function flyby({ m, v, b, x }) {
  const r = Math.hypot(x, b);
  return { r, angle: r ? (Math.acos(x / r) * 180) / Math.PI : null, arm: Math.abs(b), L: b === 0 ? 0 : -b * m * v };
}

export default function FlybyLab({ preset }) {
  const [x, setX] = useState(-5);
  const [b, setB] = useState(3);
  const [v, setV] = useState(4);
  const [m, setM] = useState(1);
  const play = usePlay(x, setX, { min: -END, max: END, seconds: 5 });
  const s = flyby({ m, v, b, x });
  const look = useSmooth({ b, v });
  const [ox, oy, k] = [160, 112, 24];
  const [px, py] = [ox + x * k, oy - look.b * k];
  const tip = px + look.v * 7;
  const turn = s.L < 0 ? 'clockwise' : 'counterclockwise';
  return (
    <SimCard title="Gliding past a point">
      <svg viewBox="0 0 320 224" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Puck ${num(s.r, 1)} meters from point O, on a line that passes ${num(s.arm, 1)} meters from it. Angular momentum ${num(Math.abs(s.L), 1)}.`}>
        <polygon points={`${ox},${oy} ${px},${py} ${tip},${py}`} className="fill-primary-400" opacity="0.25" />
        <line x1="8" x2="312" y1={py} y2={py} strokeWidth="1.5" strokeDasharray="5 5" className="stroke-content-muted" />
        {b !== 0 && <line x1={ox} x2={ox} y1={oy} y2={py} strokeWidth="3" className="stroke-info-400" />}
        <line x1={ox} y1={oy} x2={px} y2={py} strokeWidth="2" className="stroke-content-secondary" />
        <path d={`M${px},${py}H${tip}m-7,-5l7,5l-7,5`} fill="none" strokeWidth="3" className="stroke-warning-400" />
        <circle cx={px} cy={py} r={5 + m} className="fill-accent-500" />
        <circle cx={ox} cy={oy} r="4" className="fill-content-primary" />
        <text x={ox + (b === 0 ? 0 : 9)} y={oy + (b > 0 ? 17 : b < 0 ? -8 : 22)} fontSize="13" className="fill-content-primary">O</text>
      </svg>
      <Legend items={[['bg-content-secondary', 'r'], ['bg-info-400', 'closest distance, r sin θ'], ['bg-warning-400', 'velocity']]} />
      <Slider label="Position along the line" value={x} text={`${num(x, 1)} m`} play={play} min={-END} max={END} step={0.1} onChange={setX} />
      <div className="grid gap-x-6 wide:grid-cols-3">
        <Slider label="Line from O" value={b} text={b === 0 ? 'through O' : `${num(Math.abs(b), 1)} m ${b > 0 ? 'above' : 'below'}`} min={-4} max={4} step={0.5} onChange={setB} />
        <Slider label="Speed" value={v} text={`${num(v, 1)} m/s`} min={1} max={5} step={0.5} onChange={setV} />
        <Slider label="Mass" value={m} text={`${num(m, 1)} kg`} min={0.5} max={3} step={0.5} onChange={setM} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Distance r', `${num(s.r, 2)} m`],
        ['Angle θ from r to v', s.angle === null ? 'not defined' : `${num(s.angle, 0)}°`],
        ['r sin θ', `${num(s.arm, 2)} m`],
        ['L about O', `${num(Math.abs(s.L), 1)} kg·m²/s`],
        ...(preset === 'vector' ? [['Direction', s.L === 0 ? 'none' : `${s.L < 0 ? 'into' : 'out of'} the page`]] : []),
      ]}>
        <p>{b === 0
          ? 'The line passes through O. The puck never goes around O, so its angular momentum about O is zero.'
          : `Move the puck. r and θ both change, but r sin θ doesn’t, so the angular momentum stays the same. The shaded triangle changes shape, but not area. Seen from O, the puck goes around ${turn}.`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Seen from above. No forces act on the puck along the ice.</p>
    </SimCard>
  );
}
