import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, useSmooth } from './plot';

// Same impulse, different stopping time, AP Physics 1 4.2. Rebuilt from the
// "Force vs Time Impact Comparison" MicroSim in Dan McCreary's Introduction to
// Physics (CC BY-NC-SA 4.0), with a cart you can change instead of two fixed crashes.

const LIST = [{ id: 'stop', label: 'It stops' }, { id: 'bounce', label: 'It bounces back' }];
export const SHORT = 0.1; // s, the dashed hard stop

/** Sizes of the change in momentum and the forces that make it. Exported for tests. */
export function impulse({ m, v, dt, end }) {
  const dp = m * v * (end === 'bounce' ? 2 : 1);
  return { dp, avg: dp / dt, peak: (Math.PI / 2) * (dp / dt) };
}

/** Force at time t for a half-sine push whose area is dp. */
export const forceAt = (dp, dt, t) => (t < 0 || t > dt ? 0 : (Math.PI / 2) * (dp / dt) * Math.sin((Math.PI * t) / dt));

export default function ImpulseLab() {
  const [end, setEnd] = useState('stop');
  const [m, setM] = useState(2);
  const [v, setV] = useState(3);
  const [dt, setDt] = useState(0.3);
  const r = impulse({ m, v, dt, end });
  const top = impulse({ m, v, dt: SHORT, end }).peak;
  const s = useSmooth({ dp: r.dp, dt, top });
  const p = makePlot([-0.075, 0.66], [-0.12 * s.top, 1.15 * s.top], 320, 210);
  const f = (t) => forceAt(s.dp, s.dt, t);
  return (
    <SimCard title="soften the stop">
      <Picker label="What happens to the cart" list={LIST} id={end} onPick={setEnd} />
      <Plot p={p} size="max-w-lg" xName="time (s)" yName="force (N)" label={`Force against time: average ${num(r.avg, 0)} newtons for ${num(dt)} seconds`}>
        <path d={`${curve(p, f, [0, s.dt])}L${p.X(s.dt)},${p.Y(0)}L${p.X(0)},${p.Y(0)}Z`} className="fill-primary-500" opacity="0.25" />
        <path d={curve(p, (t) => forceAt(s.dp, SHORT, t), [0, SHORT])} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-error-400" />
        <path d={curve(p, f, [0, s.dt])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <line x1={p.X(0)} x2={p.X(s.dt)} y1={p.Y(s.dp / s.dt)} y2={p.Y(s.dp / s.dt)} strokeWidth="2" className="stroke-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'force on the cart'], ['bg-warning-400', 'average force'], ['bg-error-400', `hard stop (${SHORT} s)`]]} />
      <Slider label="Time in contact" value={dt} text={`${num(dt)} s`} min={SHORT} max={0.6} step={0.05} onChange={setDt} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Mass of the cart" value={m} text={`${num(m)} kg`} min={1} max={5} step={0.5} onChange={setM} />
        <Slider label="Speed when it hits" value={v} text={`${num(v)} m/s`} min={1} max={6} step={0.5} onChange={setV} />
      </div>
      <Readout rows={[
        ['Change in momentum (size)', `${num(r.dp)} kg·m/s`],
        ['Impulse, the shaded area', `${num(r.dp)} N·s`],
        ['Average force', `${num(r.avg, 1)} N`],
        [`Average force in a ${SHORT} s stop`, `${num(r.dp / SHORT, 1)} N`],
      ]}>
        <p>{end === 'bounce'
          ? 'Bouncing back at the same speed doubles the change in momentum: the cart has to stop and then be thrown the other way. Doubled impulse means doubled force in the same time.'
          : 'A longer stop spreads the same impulse over more time, so the force is smaller. The shaded area never changes. Airbags, helmets and bent knees all work this way.'}</p>
      </Readout>
    </SimCard>
  );
}
