import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';
import { FORCES } from './WorkLab';

// Impulse as the integral of F(t), and force as the slope of p(t), AP Physics C:
// Mechanics 4.2. Rebuilt from the Force–Time Impulse MicroSim in Dan McCreary's
// Introduction to Physics (CC BY-NC-SA 4.0). The four forces are WorkLab's,
// read as functions of time instead of position.
const M = 2; // kg
const END = 5; // s

/** Force, impulse, momentum and velocity at time t. Exported for tests. */
export function impulse(id, t, v0) {
  const { F, W } = FORCES.find((f) => f.id === id);
  const p = M * v0 + W(t);
  return { F: F(t), J: W(t), p, v: p / M };
}

const f = makePlot([-0.6, 5.7], [-10, 28], 320, 190);
const g = makePlot([-0.6, 5.7], [-18, 66], 320, 190);

export default function ImpulseAreaLab() {
  const [id, setId] = useState('linear');
  const [t, setT] = useState(3);
  const [v0, setV0] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: END, seconds: END });
  const force = FORCES.find((x) => x.id === id);
  const name = force.name.replace('x', 't');
  const r = impulse(id, t, v0);
  const area = (keep) => {
    let d = `M${f.X(0)},${f.Y(0)}`;
    for (let i = 0; i <= 100; i += 1) d += `L${f.X((t * i) / 100).toFixed(1)},${f.Y(keep(force.F((t * i) / 100))).toFixed(1)}`;
    return `${d}L${f.X(t).toFixed(1)},${f.Y(0)}Z`;
  };
  const tangent = [Math.max(0, t - 0.8), Math.min(END, t + 0.8)];
  return (
    <SimCard title="Impulse from a changing force">
      <Picker label="Force" list={FORCES} id={id} onPick={(k) => { play.stop(); setId(k); }} />
      <Plot p={f} xName="t (s)" yName="F (N)" label={`${name}. After ${num(t)} seconds the impulse is ${num(r.J, 1)} newton seconds.`}>
        <path d={area((y) => Math.max(0, y))} className="fill-primary-500/40" />
        <path d={area((y) => Math.min(0, y))} className="fill-error-500/40" />
        <path d={curve(f, force.F, [0, END])} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
        <circle cx={f.X(t)} cy={f.Y(r.F)} r="4.5" className="fill-warning-400" />
      </Plot>
      <Plot p={g} xName="t (s)" yName="p (kg·m/s)" label={`Momentum is ${num(r.p, 1)} kilogram meters per second and its slope is ${num(r.F, 1)} newtons.`}>
        <path d={curve(g, (s) => impulse(id, s, v0).p, [0, END])} fill="none" strokeWidth="2.5" className="stroke-info-400" />
        <path d={curve(g, (s) => r.p + r.F * (s - t), tangent, 2)} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
        <circle cx={g.X(t)} cy={g.Y(r.p)} r="4.5" className="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'positive impulse'], ['bg-error-400', 'negative impulse'], ['bg-info-400', 'momentum'], ['bg-warning-400', 'slope = force now']]} />
      <Slider label="Time" value={t} text={`${num(t)} s`} play={play} min={0} max={END} step={0.05} onChange={setT} />
      <Slider label="Starting velocity" value={v0} text={`${num(v0)} m/s`} min={-6} max={6} step={1} onChange={setV0} />
      <Readout playing={play.playing} rows={[
        ['Force now (slope of p)', `${num(r.F)} N`],
        ['Impulse so far (area)', `${num(r.J)} N·s`],
        ['Momentum, p₀ + J', `${num(M * v0)} ${r.J < 0 ? '−' : '+'} ${num(Math.abs(r.J))} = ${num(r.p)} kg·m/s`],
        ['Velocity', `${num(r.v)} m/s`],
      ]}>
        <p>{r.F < -0.005
          ? 'The force is negative now, so momentum is falling. The new area counts against the old.'
          : id === 'falling' && r.F < 0.005
            ? 'The force is zero at this instant, so momentum is at its peak and its graph is flat.'
            : 'The area under the top graph is how much the bottom graph has risen. The height of the top graph is the slope of the bottom one.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">{name}, with t in seconds and F in newtons, acting on a {M} kg cart with no friction.</p>
    </SimCard>
  );
}
