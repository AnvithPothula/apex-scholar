import React, { useMemo, useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// An energy diagram: release an object and watch U, K and the force, AP Physics C: Mechanics 3.3–3.4.
// Rebuilt from the Energy Diagram Explorer MicroSim in Dan McCreary's Introduction to Physics (CC BY-NC-SA 4.0).
export const WELLS = [
  { id: 'spring', label: 'One valley', name: 'U = 2x²', U: (x) => 2 * x * x, F: (x) => -4 * x },
  { id: 'double', label: 'Two valleys', name: 'U = ½(x² − 3)²', U: (x) => 0.5 * (x * x - 3) ** 2, F: (x) => -2 * x * (x * x - 3) },
];
const M = 1; // kg
const END = 6; // s
const DT = 0.002;

/** Positions every DT seconds after release from rest at x0 (velocity Verlet). Exported for tests. */
export function release(id, x0) {
  const { F } = WELLS.find((w) => w.id === id);
  const xs = [x0];
  let [x, v, a] = [x0, 0, F(x0) / M];
  for (let i = 1; i <= END / DT; i += 1) {
    x += v * DT + 0.5 * a * DT * DT;
    const next = F(x) / M;
    v += 0.5 * (a + next) * DT;
    a = next;
    xs.push(x);
  }
  return xs;
}

/** Where the object turns around, for release from rest at x0. Exported for tests. */
export function turning(id, x0) {
  const { U, F } = WELLS.find((w) => w.id === id);
  if (F(x0) === 0) return [x0, x0];
  if (id === 'spring') return [-Math.abs(x0), Math.abs(x0)];
  const s = Math.sqrt(2 * U(x0));
  const far = Math.sqrt(3 + s);
  if (s >= 3) return [-far, far];
  const near = Math.sqrt(3 - s);
  return x0 > 0 ? [near, far] : [-far, -near];
}

const p = makePlot([-3.6, 3.6], [-3.5, 20], 320, 250);

export default function WellLab({ preset = 'spring' }) {
  const [id, setId] = useState(WELLS.some((w) => w.id === preset) ? preset : 'spring');
  const [x0, setX0] = useState(2.5);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: END });
  const well = WELLS.find((w) => w.id === id);
  const path = useMemo(() => release(id, x0), [id, x0]);
  const x = path[Math.round(t / DT)];
  const E = well.U(x0);
  const U = well.U(x);
  const K = Math.max(0, E - U);
  const F = well.F(x);
  const [lo, hi] = turning(id, x0);
  const still = well.F(x0) === 0;
  const edit = (set) => (v) => { play.stop(); setT(0); set(v); };
  const [bx, len] = [p.X(x), F * 2.4];
  return (
    <SimCard title="Ball in an energy valley">
      <Picker label="Shape" list={WELLS} id={id} onPick={edit(setId)} />
      <Plot p={p} xName="x (m)" yName="energy (J)" label={`${well.name}. Total energy ${num(E)} joules. The object is at ${num(x)} meters with ${num(K)} joules of kinetic energy.`}>
        <path d={curve(p, well.U)} fill="none" strokeWidth="2.5" className="stroke-info-400" />
        <line x1={p.X(p.x[0])} x2={p.X(p.x[1])} y1={p.Y(E)} y2={p.Y(E)} strokeWidth="2" strokeDasharray="6 4" className="stroke-content-secondary" />
        {!still && [lo, hi].map((v) => <line key={v} x1={p.X(v)} x2={p.X(v)} y1={p.Y(E)} y2={p.Y(0)} strokeWidth="1" strokeDasharray="3 3" className="stroke-content-muted" />)}
        <line x1={bx} x2={bx} y1={p.Y(U)} y2={p.Y(E)} strokeWidth="6" className="stroke-warning-400" />
        <circle cx={bx} cy={p.Y(U)} r="7" className="fill-primary-500" />
        {Math.abs(len) > 3 && <path d={`M${bx},${p.Y(-2.4)}h${len}m${-Math.sign(len) * 5},-4l${Math.sign(len) * 5},4l${-Math.sign(len) * 5},4`} strokeWidth="2.5" fill="none" className="stroke-error-400" />}
      </Plot>
      <Legend items={[['bg-info-400', 'potential energy U'], ['bg-content-secondary', 'total energy E'], ['bg-warning-400', 'kinetic energy K'], ['bg-error-400', 'force']]} />
      <Slider label="Release point" value={x0} text={`${num(x0, 1)} m`} min={-3} max={3} step={0.1} onChange={edit(setX0)} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={END} step={0.02} onChange={setT} />
      <Readout playing={play.playing} rows={[
        ['Position', `${num(x)} m`],
        ['U + K = E', `${num(U)} + ${num(K)} = ${num(E)} J`],
        ['Speed', `${num(Math.sqrt((2 * K) / M))} m/s`],
        ['Force, −dU/dx', `${num(F)} N`],
        ['Turns around at', still ? 'doesn’t move' : `${num(lo)} m and ${num(hi)} m`],
      ]}>
        <p>{still
          ? id === 'double'
            ? 'This is the top of the hill. The slope is zero, so there’s no force, but a tiny nudge would send it away. The equilibrium is unstable.'
            : 'This is the bottom of the valley. The slope is zero, so there’s no force, and a nudge would bring it back. The equilibrium is stable.'
          : id === 'double' && E < well.U(0)
            ? 'It has less energy than the 4.5 J hill in the middle, so it’s stuck in one valley.'
            : id === 'double'
              ? 'It has more energy than the 4.5 J hill in the middle, so it crosses between the valleys.'
              : 'The force always points downhill on the U graph. It’s largest where the graph is steepest.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">{well.name}, with x in meters and U in joules. The object has a mass of 1 kg, is released from rest and feels no friction. It moves along x only. The curve is its energy, not a hill you could see.</p>
    </SimCard>
  );
}
