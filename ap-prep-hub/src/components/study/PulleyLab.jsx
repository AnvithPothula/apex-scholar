import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, usePlay } from './plot';

/** Blocks on a string over a disk that has mass (AP Physics C: Mechanics 5.6, Physics 1 5.6). Original to Apex. */
const G = 10;
export const R = 0.2; // m
const DROP = 0.8; // m of travel shown
export const PULLEYS = [{ id: 'one', label: 'One block' }, { id: 'two', label: 'Two blocks' }];

/** m2 hangs on the right and m1 on the left; the pulley is a uniform disk of mass M. */
export function pulley({ m1, m2, M }) {
  const I = 0.5 * M * R * R;
  const a = ((m2 - m1) * G) / (m1 + m2 + I / (R * R));
  return { I, a, alpha: a / R, T1: m1 * (G + a), T2: m2 * (G - a) };
}

function Up({ x, y, len, stroke, fill }) {
  if (len < 3) return null;
  return (
    <g>
      <line x1={x} x2={x} y1={y} y2={y - Math.max(0, len - 7)} strokeWidth="3" className={stroke} />
      <polygon points={`${x},${y - len} ${x - 5},${y - len + 8} ${x + 5},${y - len + 8}`} className={fill} />
    </g>
  );
}

export default function PulleyLab({ preset }) {
  const [view, setView] = useState(PULLEYS.some((v) => v.id === preset) ? preset : 'two');
  const [left, setLeft] = useState(2);
  const [m2, setM2] = useState(3);
  const [M, setM] = useState(2);
  const [t, setT] = useState(0);
  const m1 = view === 'one' ? 0 : left;
  const s = pulley({ m1, m2, M });
  const free = view === 'one' && M === 0;
  const end = s.a ? Math.min(2, Math.sqrt((2 * DROP) / Math.abs(s.a))) : 2;
  const play = usePlay(t, setT, { min: 0, max: end, seconds: end });
  const edit = (set) => (v) => { play.stop(); setT(0); set(v); };
  const now = Math.min(t, end);
  const x = 0.5 * s.a * now * now;
  const [cx, cy, pr] = [160, 48, 30];
  const y2 = 150 + x * 80;
  const y1 = 150 - x * 80;
  const side = (m) => 20 + m * 2.5;
  const block = (bx, y, m) => (
    <g>
      <line x1={bx} x2={bx} y1={cy} y2={y} strokeWidth="1.5" className="stroke-content-muted" />
      <rect x={bx - side(m) / 2} y={y} width={side(m)} height={side(m)} rx="3" className="fill-info-500" />
      <text x={bx} y={y + side(m) / 2 + 4} textAnchor="middle" fontSize="12" className="fill-base-950 font-semibold">{num(m)}</text>
    </g>
  );
  const say = () => {
    if (free) return 'With no mass, the pulley can’t hold the string back, so the block is in free fall.';
    if (s.a === 0) return 'The torques cancel, so the pulley doesn’t start to turn.';
    if (M === 0) return 'A pulley with no mass needs no net torque, so both tensions are equal.';
    if (view === 'one') return 'The tension turns the pulley. It is less than the weight, because the block accelerates down.';
    return 'The tensions differ. Their difference is what gives the pulley its angular acceleration.';
  };
  return (
    <SimCard title="A pulley with mass">
      <Picker label="Blocks" list={PULLEYS} id={view} onPick={edit(setView)} />
      <svg viewBox="0 0 320 262" className="mx-auto block w-full max-w-md" role="img" aria-label={`Pulley of ${num(M)} kilograms. The acceleration is ${num(s.a)} meters per second squared.`}>
        <line x1={cx} x2={cx} y1="0" y2={cy} strokeWidth="4" className="stroke-content-muted" />
        {view === 'two' && block(cx - pr, y1, m1)}
        {block(cx + pr, y2, m2)}
        <g transform={`rotate(${((x / R) * 180) / Math.PI} ${cx} ${cy})`}>
          <circle cx={cx} cy={cy} r={pr} className="fill-base-750 stroke-content-secondary" strokeWidth="2" />
          <path d={`M${cx},${cy}V${cy - pr + 4}M${cx},${cy}l${(pr - 4) * 0.87},${(pr - 4) / 2}M${cx},${cy}l${-(pr - 4) * 0.87},${(pr - 4) / 2}`} strokeWidth="2" className="stroke-content-muted" />
        </g>
        <circle cx={cx} cy={cy} r="4" className="fill-content-primary" />
        {view === 'two' && <Up x={cx - pr - 26} y={y1 + 6} len={s.T1 * 1.5} stroke="stroke-warning-400" fill="fill-warning-400" />}
        {view === 'two' && <text x={cx - pr - 36} y={y1 - 6} textAnchor="end" fontSize="13" className="fill-warning-400">{num(s.T1, 1)} N</text>}
        <Up x={cx + pr + 26} y={y2 + 6} len={s.T2 * 1.5} stroke="stroke-primary-400" fill="fill-primary-400" />
        <text x={cx + pr + 36} y={y2 - 6} fontSize="13" className="fill-primary-400">{num(s.T2, 1)} N</text>
      </svg>
      <Legend items={[...(view === 'two' ? [['bg-warning-400', 'left tension']] : []), ['bg-primary-400', view === 'two' ? 'right tension' : 'tension'], ['bg-info-500', 'blocks (kg)']]} />
      <Slider label="Time" value={now} text={`${num(now)} s`} play={play} min={0} max={end} step={0.01} onChange={setT} />
      <Slider label="Mass of the pulley" value={M} text={`${num(M)} kg`} min={0} max={8} step={0.5} onChange={edit(setM)} />
      <div className="grid gap-x-6 wide:grid-cols-2">
        {view === 'two' && <Slider label="Left block" value={left} text={`${num(left)} kg`} min={1} max={5} step={0.5} onChange={edit(setLeft)} />}
        <Slider label={view === 'two' ? 'Right block' : 'Block'} value={m2} text={`${num(m2)} kg`} min={1} max={5} step={0.5} onChange={edit(setM2)} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Acceleration of the blocks', `${num(Math.abs(s.a))} m/s²`],
        ['Angular acceleration', `${num(Math.abs(s.alpha), 1)} rad/s²`],
        ['Net torque, tension × R', `${num(Math.abs(s.T2 - s.T1) * R)} N·m`],
        ['Iα', `${num(s.I * Math.abs(s.alpha))} N·m`],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
