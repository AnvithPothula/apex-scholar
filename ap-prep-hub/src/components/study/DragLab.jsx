import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// Falling with F = −kv, AP Physics C: Mechanics 2.9. Original to Apex; g = 10 m/s², down is positive.

const G = 10;
const LIST = [{ id: 'v', label: 'Velocity' }, { id: 'a', label: 'Acceleration' }, { id: 'x', label: 'Distance' }];

/** v, a and distance fallen at time t. Exported for tests. */
export function drag({ m, k, v0, t }) {
  const vT = (m * G) / k;
  const tau = m / k;
  const e = Math.exp(-t / tau);
  return { vT, tau, v: vT + (v0 - vT) * e, a: (G - (k * v0) / m) * e, x: vT * t + (v0 - vT) * tau * (1 - e) };
}

const PLOTS = {
  v: { p: makePlot([-0.9, 8.6], [-6, 62], 320, 210), yName: 'v (m/s)' },
  a: { p: makePlot([-0.9, 8.6], [-22, 13], 320, 210), yName: 'a (m/s²)' },
  x: { p: makePlot([-0.9, 8.6], [-32, 355], 320, 210), yName: 'x (m)' },
};

export default function DragLab() {
  const [show, setShow] = useState('v');
  const [m, setM] = useState(2);
  const [k, setK] = useState(1);
  const [v0, setV0] = useState(0);
  const [t, setT] = useState(2);
  const play = usePlay(t, setT, { min: 0, max: 8, seconds: 6 });
  const r = drag({ m, k, v0, t });
  const { p, yName } = PLOTS[show];
  const no = { v: (s) => v0 + G * s, a: () => G, x: (s) => v0 * s + 5 * s * s }[show];
  const limit = { v: r.vT, a: 0 }[show];
  const fd = k * r.v;
  const len = (f) => Math.min(62, (f / (m * G)) * 30);
  return (
    <SimCard title="terminal velocity">
      <Picker label="Graph" list={LIST} id={show} onPick={setShow} />
      <div className="grid grid-cols-[1fr_64px] gap-2 items-center max-w-xl mx-auto">
        <Plot p={p} xName="t (s)" yName={yName} label={`${yName} against time; at ${num(t, 1)} seconds it is ${num(r[show], 1)}`}>
          {limit !== undefined && <line x1={p.X(0)} x2={p.X(8.5)} y1={p.Y(limit)} y2={p.Y(limit)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />}
          <path d={curve(p, no, [0, 8])} fill="none" strokeWidth="1.75" strokeDasharray="3 4" className="stroke-content-muted" />
          <path d={curve(p, (s) => drag({ m, k, v0, t: s })[show], [0, 8])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
          <circle cx={p.X(t)} cy={p.Y(r[show])} r="6" className="fill-content-primary" />
        </Plot>
        <svg viewBox="0 0 64 150" className="w-full" role="img" aria-label={`Weight ${num(m * G)} newtons down, drag ${num(fd, 1)} newtons up`}>
          <circle cx="32" cy="78" r="8" className="fill-content-secondary" />
          <path d="M32,78v30m-5,-6l5,6l5,-6" fill="none" strokeWidth="3" className="stroke-info-400" />
          {fd > 0.02 * m * G && <path d={`M32,78v${-len(fd)}m-5,6l5,-6l5,6`} fill="none" strokeWidth="3" className="stroke-error-400" />}
          <text x="32" y="126" textAnchor="middle" fontSize="13" className="fill-info-400">mg</text>
          <text x="32" y={Math.max(11, 78 - len(fd) - 6)} textAnchor="middle" fontSize="13" className="fill-error-400">kv</text>
        </svg>
      </div>
      <Legend items={[['bg-primary-400', 'with drag'], ['bg-content-muted', 'no drag'], ...(show === 'v' ? [['bg-warning-400', 'terminal velocity']] : [])]} />
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={8} step={0.1} onChange={setT} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label="Mass" value={m} text={`${num(m)} kg`} min={1} max={5} step={0.5} onChange={setM} />
        <Slider label="Drag constant k" value={k} text={`${num(k)} kg/s`} min={1} max={4} step={0.5} onChange={setK} />
        <Slider label="Starting speed, downward" value={v0} text={`${num(v0)} m/s`} min={0} max={30} step={5} onChange={setV0} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Velocity', `${num(r.v, 1)} m/s`],
        ['Acceleration', `${num(r.a, 1)} m/s²`],
        ['Terminal velocity, mg/k', `${num(r.vT, 1)} m/s`],
        ['Time constant, m/k', `${num(r.tau)} s`],
      ]}>
        <p>{Math.abs(r.a) < 0.05
          ? 'Drag now balances the weight. The net force is zero, so the velocity stops changing.'
          : r.a > 0
            ? 'The weight is greater than the drag, so it speeds up. Drag grows with speed, so the acceleration keeps shrinking.'
            : 'It started faster than terminal velocity. Drag is greater than the weight, so it slows down until the two balance.'}</p>
      </Readout>
    </SimCard>
  );
}
