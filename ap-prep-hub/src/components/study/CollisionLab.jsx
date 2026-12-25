import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, usePlay, useSmooth } from './plot';

// Two carts on a level, frictionless track, AP Physics 1 4.1–4.4. Original to Apex.

export const KINDS = [
  { id: 'elastic', label: 'Elastic', e: 1 },
  { id: 'inelastic', label: 'Inelastic', e: 0.5 },
  { id: 'stick', label: 'Stick together', e: 0 },
  { id: 'explode', label: 'Push apart' },
];

/** Velocities after, from the center-of-mass velocity and the speed at which the carts separate. Exported for tests. */
export function collide({ kind, mA, mB, vA, vB, push }) {
  const apart = kind === 'explode';
  const vb = apart ? vA : vB;
  const M = mA + mB;
  const vcm = (mA * vA + mB * vb) / M;
  const u = apart ? push : KINDS.find((k) => k.id === kind).e * (vA - vb);
  const ke = (a, b) => 0.5 * mA * a * a + 0.5 * mB * b * b;
  const after = { a: vcm - (mB / M) * u, b: vcm + (mA / M) * u };
  return { meets: apart || vA > vb, vB: vb, vcm, after, p: M * vcm, K0: ke(vA, vb), K1: ke(after.a, after.b) };
}

const W = 320;
const T = 1.5; // s until they touch; each run lasts 2T
const PX = 16; // px per metre
const side = (m) => 18 + 5 * m;

export default function CollisionLab({ preset = 'elastic' }) {
  const [kind, setKind] = useState(KINDS.some((k) => k.id === preset) ? preset : 'elastic');
  const [mA, setMA] = useState(2);
  const [mB, setMB] = useState(1);
  const [vA, setVA] = useState(3);
  const [vB, setVB] = useState(0);
  const [push, setPush] = useState(3);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: 2 * T, seconds: 3 });
  const r = collide({ kind, mA, mB, vA, vB, push });
  const done = r.meets && t > T;
  const now = done ? r.after : { a: vA, b: r.vB };
  const x = (before, after) => W / 2 + PX * (t <= T || !r.meets ? before * (t - T) : after * (t - T));
  const pA = mA * now.a;
  const pB = mB * now.b;
  const most = Math.max(1, ...[mA * vA, mB * r.vB, mA * r.after.a, mB * r.after.b, r.p].map(Math.abs));
  const bar = useSmooth({ A: (pA / most) * 100, B: (pB / most) * 100, total: (r.p / most) * 100 });
  const edit = (set) => (v) => { play.stop(); setT(0); set(v); };
  const carts = [['A', x(vA, r.after.a) - side(mA), mA, now.a, 'fill-info-500', 'stroke-info-400'], ['B', x(r.vB, r.after.b), mB, now.b, 'fill-warning-500', 'stroke-warning-400']];
  const bars = [['A', bar.A, pA, 'fill-info-400'], ['B', bar.B, pB, 'fill-warning-400'], ['Total', bar.total, r.p, 'fill-primary-400']];
  return (
    <SimCard title="colliding carts">
      <Picker label="Kind of collision" list={KINDS} id={kind} onPick={edit(setKind)} />
      <svg viewBox={`0 0 ${W} 196`} className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`Cart A moves at ${num(now.a)} m/s and cart B at ${num(now.b)} m/s. Total momentum ${num(r.p)} kg·m/s.`}>
        <line x1="0" x2={W} y1="84" y2="84" strokeWidth="2" className="stroke-content-muted" />
        {carts.map(([name, left, m, v, fill, line]) => {
          const s = side(m);
          const cx = left + s / 2;
          const y = 78 - s;
          return (
            <g key={name}>
              <rect x={left} y={y} width={s} height={s} rx="3" className={fill} />
              <circle cx={left + 6} cy="80" r="4" className="fill-content-secondary" />
              <circle cx={left + s - 6} cy="80" r="4" className="fill-content-secondary" />
              <text x={cx} y={y + s / 2 + 5} textAnchor="middle" fontSize="13" fontWeight="600" className="fill-base-950">{name}</text>
              {Math.abs(v) > 0.05 && (
                <g className={line} strokeWidth="2.5" fill="none">
                  <path d={`M${cx},${y - 9}h${v * 6}m${-Math.sign(v) * 5},-4l${Math.sign(v) * 5},4l${-Math.sign(v) * 5},4`} />
                </g>
              )}
            </g>
          );
        })}
        <line x1={W / 2 + 10} x2={W / 2 + 10} y1="104" y2="194" className="stroke-content-muted" />
        {bars.map(([name, len, p, fill], i) => (
          <g key={name}>
            <text x="4" y={122 + i * 30} fontSize="12" className="fill-content-secondary">{name}</text>
            <rect x={W / 2 + 10 + Math.min(0, len)} y={110 + i * 30} width={Math.abs(len)} height="16" rx="2" className={fill} />
            <text x={p < 0 ? W / 2 + 16 : W / 2 + 4} y={122 + i * 30} textAnchor={p < 0 ? 'start' : 'end'} fontSize="12" className="fill-content-primary">{num(p, 1)}</text>
          </g>
        ))}
      </svg>
      <Legend items={[['bg-info-400', 'momentum of A'], ['bg-warning-400', 'momentum of B'], ['bg-primary-400', 'total (kg·m/s)']]} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={2 * T} step={0.01} onChange={setT} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Mass of A" value={mA} text={`${mA} kg`} min={1} max={5} step={1} onChange={edit(setMA)} />
        <Slider label="Mass of B" value={mB} text={`${mB} kg`} min={1} max={5} step={1} onChange={edit(setMB)} />
        <Slider label={kind === 'explode' ? 'Velocity of both before' : 'Velocity of A before'} value={vA} text={`${num(vA)} m/s`} min={0} max={5} step={0.5} onChange={edit(setVA)} />
        {kind === 'explode'
          ? <Slider label="Speed they separate" value={push} text={`${num(push)} m/s`} min={1} max={6} step={0.5} onChange={edit(setPush)} />
          : <Slider label="Velocity of B before" value={vB} text={`${num(vB)} m/s`} min={-5} max={4} step={0.5} onChange={edit(setVB)} />}
      </div>
      {r.meets ? (
        <Readout playing={play.playing} rows={[
          ['A: before → after', `${num(vA)} → ${num(r.after.a)} m/s`],
          ['B: before → after', `${num(r.vB)} → ${num(r.after.b)} m/s`],
          ['Total momentum', `${num(r.p)} → ${num(r.p)} kg·m/s`],
          ['Total kinetic energy', `${num(r.K0)} → ${num(r.K1)} J`],
          ['Center-of-mass velocity', `${num(r.vcm)} m/s, before and after`],
        ]}>
          <p>{{
            elastic: 'Momentum and kinetic energy both stay the same. The carts separate as fast as they came together.',
            inelastic: 'Momentum stays the same, but some kinetic energy turns into heat, sound and bent metal.',
            stick: 'Momentum stays the same. The carts move together afterward, which loses the most kinetic energy possible.',
            explode: 'A spring between the carts pushes them apart. The pushes are equal and opposite, so the total momentum doesn’t change. The spring’s stored energy becomes kinetic energy.',
          }[kind]}</p>
        </Readout>
      ) : (
        <Readout rows={[['Do they collide?', 'No']]}><p>A never catches B. Give A the greater velocity, counting left as negative.</p></Readout>
      )}
    </SimCard>
  );
}
