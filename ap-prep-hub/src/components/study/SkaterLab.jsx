import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, num, useFrame, useSmooth } from './plot';

/**
 * Conservation of angular momentum (AP Physics 1 6.4, Physics C 6.4). "Pull your arms in" is from the Figure
 * Skater MicroSim in Dan McCreary's "Introduction to Physics" (CC BY-NC-SA 4.0); the turntable is Apex's own.
 */
export const MODES = { arms: 'Pull your arms in', drop: 'Drop a ring on a turntable' };
const BODY = 2; // kg·m², skater without the weights
const W0 = 2; // rad/s with the arms all the way out
const OUT = 0.9;
/** Skater holding two weights of mass m at distance r. L is set with the arms out. */
export function skater({ m, r }) {
  const I = BODY + 2 * m * r * r;
  const I0 = BODY + 2 * m * OUT * OUT;
  const L = I0 * W0;
  return { I, L, w: L / I, K: (L * L) / (2 * I), K0: (L * L) / (2 * I0) };
}
const TABLE = 0.5; // kg·m²
const WT = 6; // rad/s
/** A ring (I = m·r²), not spinning, lands on a spinning turntable and sticks. */
export function drop({ m, r }) {
  const ring = m * r * r;
  const L = TABLE * WT;
  const w = L / (TABLE + ring);
  return { ring, L, w, Lring: ring * w, Ltable: TABLE * w, K0: 0.5 * L * WT, K: 0.5 * L * w };
}

export default function SkaterLab({ preset }) {
  const [mode, setMode] = useState(MODES[preset] ? preset : 'arms');
  const [m, setM] = useState(2);
  const [r, setR] = useState(OUT);
  const [ring, setRing] = useState(0.4);
  const [landed, setLanded] = useState(false);
  const [on, setOn] = useState(false);
  const [angle, setAngle] = useState(0);
  const arms = mode === 'arms';
  const s = arms ? skater({ m, r }) : drop({ m, r: ring });
  const w = arms || landed ? s.w : WT;
  const box = useFrame((dt) => setAngle((a) => (a + (w * dt * 180) / Math.PI) % 360), on);
  const K = arms || landed ? s.K : s.K0;
  const look = useSmooth({ r, lift: landed ? 0 : 1 });
  const px = look.r * 100;
  const size = 5 + 1.6 * m;
  const pick = (id) => { setMode(id); setLanded(false); setAngle(0); };
  const bar = (y, label, v, max, cls) => (
    <g>
      <text x="14" y={y + 11} fontSize="12" className="fill-content-secondary">{label}</text>
      <rect x="124" y={y} width="184" height="13" rx="2" className="fill-base-800" />
      <rect x="124" y={y} width={Math.min(1, v / max) * 184} height="13" rx="2" className={cls} />
    </g>
  );
  return (
    <SimCard title="Keep the angular momentum">
      <Picker label="Situation" list={Object.entries(MODES).map(([id, label]) => ({ id, label }))} id={mode} onPick={pick} />
      <svg ref={box} viewBox="0 0 320 292" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Seen from above, turning at ${num(w)} radians per second. Angular momentum ${num(s.L)}.`}>
        <text x="14" y="16" fontSize="12" className="fill-content-secondary">seen from above</text>
        <g transform={`translate(160 112) rotate(${-angle})`}>
          {arms ? (
            <>
              <line x1={-px} x2={px} y1="0" y2="0" strokeWidth="9" strokeLinecap="round" className="stroke-content-muted" />
              <ellipse rx="17" ry="24" className="fill-accent-500" />
              <circle r="11" className="fill-content-primary" />
              <path d="M-4 -10L0 -17L4 -10Z" className="fill-content-primary" />
              {[-px, px].map((x) => <circle key={x < 0} cx={x} r={size} className="fill-info-500" />)}
            </>
          ) : (
            <>
              <circle r="92" className="fill-base-800 stroke-content-muted" strokeWidth="2" />
              <line x1="0" x2="92" y1="0" y2="0" strokeWidth="3" className="stroke-content-muted" />
              <circle r="5" className="fill-content-primary" />
              {landed && <circle r={ring * 200} fill="none" strokeWidth={3 + 2 * m} className="stroke-info-500" />}
              {landed && <circle cx={ring * 200} r="3" className="fill-content-primary" />}
            </>
          )}
        </g>
        {!arms && !landed && <circle cx="160" cy="112" r={ring * 200} fill="none" strokeWidth={3 + 2 * m} strokeDasharray="8 6" opacity="0.6" className="stroke-info-500" />}
        {bar(216, 'inertia', arms ? s.I : TABLE + (landed ? s.ring : 0), arms ? 9 : 1.4, 'fill-info-400')}
        {bar(234, 'angular speed', w, arms ? 9 : 6, 'fill-warning-400')}
        {bar(252, 'momentum', s.L, arms ? 18 : 4, 'fill-primary-400')}
        {bar(270, 'kinetic energy', K, arms ? 75 : 9, 'fill-error-400')}
      </svg>
      <div className="my-3 flex flex-wrap gap-2">
        <button type="button" aria-pressed={on} onClick={() => setOn((v) => !v)} className={btn(on)}>{on ? 'Pause' : 'Spin'}</button>
        {!arms && <button type="button" aria-pressed={landed} onClick={() => setLanded((v) => !v)} className={btn(landed)}>{landed ? 'Lift the ring off and start again' : 'Drop the ring'}</button>}
      </div>
      {arms ? <Slider label="Weights to the axis" value={r} text={`${num(r, 1)} m`} min={0.2} max={OUT} step={0.1} onChange={setR} />
        : <Slider label="Radius of the ring" value={ring} text={`${num(ring, 1)} m`} min={0.1} max={0.4} step={0.1} onChange={(v) => { setLanded(false); setRing(v); }} />}
      <Slider label={arms ? 'Each weight' : 'Mass of the ring'} value={m} text={`${m} kg`} min={1} max={4} step={1} onChange={(v) => { setLanded(false); setM(v); }} />
      <Readout rows={arms ? [
        ['Rotational inertia', `${num(s.I, 2)} kg·m²`], ['Angular speed', `${num(s.w, 2)} rad/s`],
        ['Angular momentum', `${num(s.L, 1)} kg·m²/s`], ['Kinetic energy', `${num(s.K, 1)} J`],
      ] : [
        ['Angular speed', `${num(w, 2)} rad/s`], ['L of the turntable', `${num(landed ? s.Ltable : s.L, 2)} kg·m²/s`],
        ['L of the ring', `${num(landed ? s.Lring : 0, 2)} kg·m²/s`], ['L of both together', `${num(s.L, 2)} kg·m²/s`], ['Kinetic energy', `${num(K, 1)} J`],
      ]}>
        <p>{arms ? (r >= OUT ? 'Pull the weights in. Which of the four bars will stay the same?'
          : `There is no outside torque, so the angular momentum stays the same. The inertia goes down, so the angular speed goes up. The kinetic energy went up by ${num(s.K - s.K0, 1)} J, because the skater did work pulling the weights in.`)
          : landed ? `The turntable and the ring push on each other with equal and opposite torques. What one loses, the other gains. Friction turned ${num(s.K0 - s.K, 1)} J into thermal energy while they slipped.`
            : 'The ring isn’t spinning. Predict what will happen to the angular speed, the angular momentum and the kinetic energy when it lands.'}</p>
      </Readout>
    </SimCard>
  );
}
