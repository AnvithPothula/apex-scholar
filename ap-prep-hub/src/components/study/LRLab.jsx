import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, useFrame, usePlay } from './plot';
import { Battery, Flow, Zigzag } from './CircuitLab';

/** Current in a circuit with a resistor and an inductor (AP Physics C: E&M 13.5). Built from RCLab, so also adapted from the Capacitor Charging MicroSim in Dan McCreary's Circuits 1 (CC BY-NC-SA 4.0). */
const EMF = 12;
/** R in Ω, L in H, t in s. V is the inductor's voltage, L dI/dt; U in J. */
export function lr({ mode, R, L, t }) {
  const tau = L / R;
  const left = Math.exp(-t / tau);
  const on = mode === 'on';
  const I = (EMF / R) * (on ? 1 - left : left);
  return { tau, I, V: (on ? 1 : -1) * EMF * left, VR: I * R, U: 0.5 * L * I * I };
}
/** A coil standing up at (x, y), 40 units tall. */
export const Coil = ({ x, y }) => (
  <g>
    <rect x={x - 12} y={y - 20} width="24" height="40" className="fill-base-900" />
    <path d={`M${x},${y - 20}${'a7,5 0 0 1 0,10'.repeat(4)}`} fill="none" strokeWidth="2.5" className="stroke-content-primary" />
  </g>
);

const MODES = [{ id: 'on', label: 'Battery on' }, { id: 'off', label: 'Battery removed' }];
const SHOW = [{ id: 'I', label: 'Current', unit: 'A' }, { id: 'V', label: 'Inductor voltage', unit: 'V' }, { id: 'U', label: 'Energy', unit: 'J' }];
const TMAX = 4;
const T = 34; const B = 150;
const PATH = {
  on: [[290, 112], [290, B], [40, B], [40, T], [136, T], [290, T], [290, 72]],
  off: [[290, 112], [290, B], [112, B], [112, 62], [136, T], [290, T], [290, 72]],
};

export default function LRLab({ preset }) {
  const [mode, setMode] = useState(preset === 'off' ? 'off' : 'on');
  const [show, setShow] = useState('I');
  const [R, setR] = useState(4);
  const [L, setL] = useState(2);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: 9 });
  const now = lr({ mode, R, L, t });
  const range = { I: [-0.3, 3.4], V: mode === 'on' ? [-1.5, 13.5] : [-13.5, 1.5], U: [-1.8, 20] }[show];
  const p = makePlot([0, TMAX], range, 320, 180);
  const q = SHOW.find((x) => x.id === show);
  const at = (x) => lr({ mode, R, L, t: x })[show];
  const [phase, setPhase] = useState(5);
  const ref = useFrame((dt) => setPhase((v) => (v + dt * 14 * now.I) % 20), now.I > 0.03);
  const flip = (id) => { play.stop(); setMode(id); setT(0); };
  const on = mode === 'on';
  const I0 = EMF / R;
  const turns = Math.round((now.I / 3) * 3); // field loops drawn beside the coil
  return (
    <SimCard title="A resistor and an inductor">
      <Picker label="Switch" list={MODES} id={mode} onPick={flip} />
      <svg ref={ref} viewBox="0 0 320 172" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`${on ? 'Battery connected' : 'Battery removed'}. Current ${num(now.I, 2)} amperes, ${num(Math.abs(now.V), 1)} volts across the inductor`}>
        <path d={`M290 72V${T}H136M88 ${T}H40V${B}H290V112M112 ${B}V62`} fill="none" strokeWidth="2" className="stroke-content-muted" />
        <path d={on ? `M136 ${T}L88 ${T}` : `M136 ${T}L112 62`} strokeWidth="3" strokeLinecap="round" className="stroke-primary-500" />
        {now.I > 0.03 && <Flow pts={PATH[mode]} phase={phase} />}
        {[[88, T], [112, 62], [136, T]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="fill-content-primary" />)}
        <Battery x={40} y={92} /><text x="58" y="96" fontSize="12" className="fill-content-primary">{EMF} V</text>
        <Zigzag x={210} y={T} /><text x="210" y={T + 24} textAnchor="middle" fontSize="12" className="fill-content-primary">{num(R, 0)} Ω</text>
        <Coil x={290} y={92} />
        {Array.from({ length: turns }, (_, i) => <ellipse key={i} cx="290" cy="92" rx={13 + i * 5} ry={27 + i * 5} fill="none" strokeWidth="1.5" strokeDasharray="4 3" className="stroke-info-400" />)}
        <text x="258" y="96" textAnchor="end" fontSize="12" className="fill-content-primary">{num(L, 1)} H</text>
      </svg>
      <Slider label="Time since the switch moved" value={t} text={`${num(t, 2)} s`} play={play} onChange={setT} min={0} max={TMAX} step={0.02} />
      <div className="mt-3"><Picker label="Graph" list={SHOW} id={show} onPick={setShow} /></div>
      <Plot p={p} label={`${q.label} against time, with time constant ${num(now.tau, 2)} seconds`} xName="t (s)" yName={`${q.label} (${q.unit})`}>
        {show === 'I' && <path d={`M${p.X(0)},${p.Y(on ? 0 : I0)}L${p.X(now.tau)},${p.Y(on ? I0 : 0)}${on ? `H${p.X(TMAX)}` : ''}`} fill="none" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />}
        <path d={`M${p.X(now.tau)} ${p.Y(0)}V${p.Y(at(now.tau))}`} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-warning-400" fill="none" />
        <path d={curve(p, at)} fill="none" strokeWidth="2.5" className="stroke-primary-500" />
        <circle cx={p.X(now.tau)} cy={p.Y(at(now.tau))} r="4" className="fill-warning-400" />
        <text x={p.X(now.tau) + 8} y={p.Y(at(now.tau)) + (at(TMAX) > at(0) ? 16 : -6)} fontSize="12" style={{ paintOrder: 'stroke', strokeWidth: 3 }} className="fill-warning-400 stroke-base-850">one τ</text>
        <circle cx={p.X(t)} cy={p.Y(now[show])} r="5" className="fill-primary-500 stroke-base-900" strokeWidth="2" />
      </Plot>
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Resistance R" value={R} text={`${num(R, 0)} Ω`} onChange={setR} min={4} max={12} step={1} />
        <Slider label="Inductance L" value={L} text={`${num(L, 1)} H`} onChange={setL} min={0.5} max={4} step={0.5} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Time constant, \\(L/R\\)', `${num(now.tau, 2)} s`], ['Current', `${num(now.I, 2)} A`],
        ['Voltage across the resistor', `${num(now.VR, 1)} V`], ['Voltage across the inductor', `${num(now.V, 1)} V`], ['Energy in the inductor', `${num(now.U, 2)} J`],
      ]}>
        <p>{t === 0
          ? on ? 'The current can’t jump, so it starts at zero. The inductor has all 12 V and acts like a break in the wire.' : 'The current can’t jump, so it is the same as before the switch moved. The inductor now pushes it around the loop.'
          : t < 5 * now.tau
            ? on ? 'The current grows, so the resistor takes more of the 12 V. That leaves less for the inductor, and the current grows more slowly.' : 'The resistor turns the energy of the inductor into thermal energy, and the current falls. It still flows the same way.'
            : on ? 'The current is almost steady. The inductor has almost no voltage and acts like a plain wire.' : 'Almost all the energy is gone, and so is the current.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The gray dashed line shows a current that keeps its first rate of change. It reaches its final value after one time constant.</p>
    </SimCard>
  );
}
