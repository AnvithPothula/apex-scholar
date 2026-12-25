import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, useSmooth } from './plot';

// Torque of one force, and a balanced beam, AP Physics 1 5.3 and 5.5 (also Physics C: Mechanics).
// "One force" is rebuilt from the Interactive Torque Diagram MicroSim in Dan McCreary's
// Introduction to Physics (CC BY-NC-SA 4.0). "Balance" is original to Apex.
export const VIEWS = [{ id: 'angle', label: 'One force' }, { id: 'balance', label: 'Balance a beam' }];
const G = 10;
const BEAM = 2; // kg
const rad = (d) => (d * Math.PI) / 180;

/** Torque and lever arm of a force F at distance r, `deg` from the bar. Exported for tests. */
export const torque = (F, r, deg) => ({ arm: r * Math.sin(rad(deg)), tau: F * r * Math.sin(rad(deg)) });

/** Torques on a beam held at its center, counterclockwise positive. Exported for tests. */
export function balance({ mL, xL, mR, xR }) {
  const left = mL * G * xL;
  const right = mR * G * xR;
  const net = Number((left - right).toFixed(6));
  return { left, right, net, support: (mL + mR + BEAM) * G };
}

function Head({ x, y, dx, dy, len, stroke, fill }) {
  if (len < 3) return null;
  const s = Math.min(10, len);
  const [bx, by] = [x + dx * (len - s), y + dy * (len - s)];
  return (
    <g>
      <line x1={x} y1={y} x2={bx} y2={by} strokeWidth="3" className={stroke} />
      <polygon points={`${x + dx * len},${y + dy * len} ${bx - dy * 5},${by + dx * 5} ${bx + dy * 5},${by - dx * 5}`} className={fill} />
    </g>
  );
}

function OneForce() {
  const [F, setF] = useState(20);
  const [r, setR] = useState(0.8);
  const [deg, setDeg] = useState(60);
  const s = useSmooth({ F, r, deg });
  const { arm, tau } = torque(F, r, deg);
  const d = s.r * 200;
  const [c, n] = [Math.cos(rad(s.deg)), Math.sin(rad(s.deg))];
  const [px, py, ax] = [54, 130, 54 + d];
  const foot = [ax - d * c * c, py + d * c * n];
  return (
    <>
      <svg viewBox="0 0 320 250" className="mx-auto block w-full max-w-lg" role="img" aria-label={`A ${F} newton force acts ${num(r)} meters from the pivot at ${deg} degrees. The lever arm is ${num(arm)} meters.`}>
        <line x1={ax - c * 400} y1={py + n * 400} x2={ax + c * 400} y2={py - n * 400} strokeWidth="1.5" strokeDasharray="5 5" className="stroke-content-muted" />
        <line x1={px} x2={px + 210} y1={py} y2={py} strokeWidth="10" strokeLinecap="round" opacity="0.45" className="stroke-content-muted" />
        <line x1={px} y1={py} x2={foot[0]} y2={foot[1]} strokeWidth="4" className="stroke-warning-400" />
        <Head x={ax} y={py} dx={c} dy={-n} len={s.F * 1.6} stroke="stroke-primary-400" fill="fill-primary-400" />
        <circle cx={px} cy={py} r="8" className="fill-content-primary" />
        <circle cx={ax} cy={py} r="4" className="fill-content-primary" />
        <text x={px} y={py + 26} textAnchor="middle" fontSize="13" className="fill-content-secondary">pivot</text>
      </svg>
      <Legend items={[['bg-primary-400', 'force'], ['bg-warning-400', 'lever arm'], ['bg-content-muted', 'line of action']]} />
      <Slider label="Force" value={F} text={`${F} N`} min={5} max={40} step={1} onChange={setF} />
      <Slider label="Distance from the pivot" value={r} text={`${num(r)} m`} min={0.1} max={1} step={0.05} onChange={setR} />
      <Slider label="Angle between force and bar" value={deg} text={`${deg}°`} min={0} max={180} step={5} onChange={setDeg} />
      <Readout rows={[['Lever arm, r sin θ', `${num(arm, 3)} m`], ['Torque, F × lever arm', `${num(tau, 1)} N·m`], ['Most possible, at 90°', `${num(F * r, 1)} N·m`]]}>
        <p>{Math.abs(tau) < 1e-9
          ? 'The force points along the bar, straight through the pivot. The lever arm is zero, so it can’t turn the bar.'
          : deg === 90
            ? 'The force is perpendicular to the bar, so the lever arm is the whole distance. This gives the greatest torque.'
            : 'Only the part of the force perpendicular to the bar turns it. The lever arm is shorter than the distance to the pivot.'}</p>
      </Readout>
    </>
  );
}

function Balance() {
  const [v, setV] = useState({ mL: 3, xL: 1, mR: 2, xR: 1 });
  const set = (k) => (x) => setV({ ...v, [k]: x });
  const b = balance(v);
  const { tilt, L, R } = useSmooth({ tilt: b.net === 0 ? 0 : -Math.sign(b.net) * Math.min(12, 3 + Math.abs(b.net) / 5), L: v.xL, R: v.xR });
  const X = 66; // px per meter
  const size = (m) => 12 + 4 * m;
  const box = (at, m, fill, name) => (
    <g>
      <rect x={at - size(m) / 2} y={-5 - size(m)} width={size(m)} height={size(m)} rx="2" className={fill} />
      <text x={at} y={-12 - size(m)} textAnchor="middle" fontSize="13" className="fill-content-primary">{name}</text>
    </g>
  );
  return (
    <>
      <svg viewBox="0 0 320 170" className="mx-auto block w-full max-w-lg" role="img" aria-label={`Beam ${b.net === 0 ? 'balanced' : b.net > 0 ? 'tips left' : 'tips right'}`}>
        <polygon points="160,103 142,140 178,140" className="fill-content-muted" />
        <line x1="20" x2="300" y1="141" y2="141" strokeWidth="2" className="stroke-content-muted" />
        <g transform={`translate(160 98) rotate(${tilt})`}>
          <rect x="-140" y="-5" width="280" height="10" rx="3" opacity="0.45" className="fill-content-muted" />
          {[-2, -1, 1, 2].map((m) => <line key={m} x1={m * X} x2={m * X} y1="-5" y2="5" strokeWidth="1.5" className="stroke-content-muted" />)}
          {box(-L * X, v.mL, 'fill-info-500', `${v.mL} kg`)}
          {box(R * X, v.mR, 'fill-warning-500', `${v.mR} kg`)}
        </g>
        <text x="160" y="160" textAnchor="middle" fontSize="12" className="fill-content-muted">marks are 1 m apart</text>
      </svg>
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Left mass" value={v.mL} text={`${v.mL} kg`} min={1} max={6} step={1} onChange={set('mL')} />
        <Slider label="Right mass" value={v.mR} text={`${v.mR} kg`} min={1} max={6} step={1} onChange={set('mR')} />
        <Slider label="Left distance" value={v.xL} text={`${num(v.xL)} m`} min={0.25} max={2} step={0.25} onChange={set('xL')} />
        <Slider label="Right distance" value={v.xR} text={`${num(v.xR)} m`} min={0.25} max={2} step={0.25} onChange={set('xR')} />
      </div>
      <Readout rows={[
        ['Counterclockwise torque (left)', `${num(b.left, 1)} N·m`],
        ['Clockwise torque (right)', `${num(b.right, 1)} N·m`],
        ['Net torque', b.net === 0 ? '0' : `${num(Math.abs(b.net), 1)} N·m ${b.net > 0 ? 'counterclockwise' : 'clockwise'}`],
        ['Upward force from the pivot', `${b.support} N`],
      ]}>
        <p>{b.net === 0
          ? 'The torques cancel, so the beam is in rotational equilibrium. A light object far out can balance a heavy one close in.'
          : `The ${b.net > 0 ? 'left' : 'right'} side has the greater torque, so the beam starts to turn that way. Change a mass or a distance to balance it.`}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The beam is uniform and has a mass of 2 kg. Its weight acts at the pivot, so it makes no torque. The pivot force shown is for a beam held still.</p>
    </>
  );
}

export default function TorqueLab({ preset = 'angle' }) {
  const [view, setView] = useState(VIEWS.some((v) => v.id === preset) ? preset : 'angle');
  return (
    <SimCard title="Torque">
      <Picker label="View" list={VIEWS} id={view} onPick={setView} />
      {view === 'angle' ? <OneForce /> : <Balance />}
    </SimCard>
  );
}
