import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// Work as the area under a force–position graph, AP Physics C: Mechanics 3.2 and 3.5.
// Rebuilt from the Variable Force Work Calculation MicroSim in Dan McCreary's
// Introduction to Physics (CC BY-NC-SA 4.0), with a cart whose speed follows from the work.
export const FORCES = [
  { id: 'constant', label: 'Constant', name: 'F = 8', F: () => 8, W: (x) => 8 * x },
  { id: 'linear', label: 'Grows', name: 'F = 4x', F: (x) => 4 * x, W: (x) => 2 * x * x },
  { id: 'square', label: 'Grows faster', name: 'F = x²', F: (x) => x * x, W: (x) => (x * x * x) / 3 },
  { id: 'falling', label: 'Changes sign', name: 'F = 12 − 4x', F: (x) => 12 - 4 * x, W: (x) => 12 * x - 2 * x * x },
];
const END = 5;

/** Work, speed and power after a cart starts at rest and moves x meters. Exported for tests. */
export function work(id, x, m) {
  const { F, W } = FORCES.find((f) => f.id === id);
  const v = Math.sqrt((2 * W(x)) / m);
  return { F: F(x), W: W(x), v, P: F(x) * v };
}

const p = makePlot([-0.6, 5.7], [-10, 28], 320, 230);

export default function WorkLab() {
  const [id, setId] = useState('linear');
  const [x, setX] = useState(3);
  const [m, setM] = useState(2);
  const play = usePlay(x, setX, { min: 0, max: END, seconds: 4 });
  const { F, name } = FORCES.find((f) => f.id === id);
  const r = work(id, x, m);
  const area = (keep) => {
    const n = 100;
    let d = `M${p.X(0)},${p.Y(0)}`;
    for (let i = 0; i <= n; i += 1) d += `L${p.X((x * i) / n).toFixed(1)},${p.Y(keep(F((x * i) / n))).toFixed(1)}`;
    return `${d}L${p.X(x).toFixed(1)},${p.Y(0)}Z`;
  };
  const cx = p.X(x);
  const len = r.F * 2.2;
  return (
    <SimCard title="Work by a changing force">
      <Picker label="Force" list={FORCES} id={id} onPick={(k) => { play.stop(); setId(k); }} />
      <Plot p={p} xName="x (m)" yName="F (N)" label={`${name}. After ${num(x)} meters the work is ${num(r.W, 1)} joules.`}>
        <path d={area((y) => Math.max(0, y))} className="fill-primary-500/40" />
        <path d={area((y) => Math.min(0, y))} className="fill-error-500/40" />
        <path d={curve(p, F, [0, END])} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
        <line x1={cx} x2={cx} y1={p.Y(0)} y2={p.Y(r.F)} strokeWidth="1.5" strokeDasharray="4 3" className="stroke-warning-400" />
        <circle cx={cx} cy={p.Y(r.F)} r="4.5" className="fill-warning-400" />
      </Plot>
      <svg viewBox="0 0 320 44" className="mx-auto block w-full max-w-md" aria-hidden="true">
        <line x1="0" x2="320" y1="38" y2="38" strokeWidth="2" className="stroke-content-muted" />
        <rect x={cx - 13} y="16" width="26" height="16" rx="2" className="fill-info-500" />
        <circle cx={cx - 7} cy="34" r="4" className="fill-content-secondary" />
        <circle cx={cx + 7} cy="34" r="4" className="fill-content-secondary" />
        {Math.abs(len) > 2 && <path d={`M${cx},8h${len}m${-Math.sign(len) * 5},-4l${Math.sign(len) * 5},4l${-Math.sign(len) * 5},4`} strokeWidth="2.5" fill="none" className="stroke-warning-400" />}
      </svg>
      <Legend items={[['bg-primary-400', 'positive work'], ['bg-error-400', 'negative work'], ['bg-warning-400', 'force now']]} />
      <Slider label="Position of the cart" value={x} text={`${num(x)} m`} play={play} min={0} max={END} step={0.05} onChange={setX} />
      <Slider label="Mass of the cart" value={m} text={`${m} kg`} min={1} max={5} step={1} onChange={setM} />
      <Readout playing={play.playing} rows={[
        ['Force now', `${num(r.F)} N`],
        ['Work so far (area)', `${num(r.W)} J`],
        ['Kinetic energy', `${num(r.W)} J`],
        ['Speed', `${num(r.v)} m/s`],
        ['Power now, Fv', `${num(r.P)} W`],
      ]}>
        <p>{x === 0
          ? 'The cart starts at rest. Press play to push it.'
          : r.F < 0
            ? 'The force now points backward, so it does negative work. The cart is still moving forward, but it’s slowing down.'
            : id === 'constant'
              ? 'The force never changes, so the area is a rectangle: force times distance.'
              : 'The force changes, so force times distance doesn’t work. Add up the area, which is the integral.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">{name}, with x in meters and F in newtons. The cart starts at rest at x = 0, and there’s no friction. Mass changes the speed but not the work.</p>
    </SimCard>
  );
}
