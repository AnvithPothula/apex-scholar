import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, useFrame, usePlay } from './plot';
import { Battery, Flow, Zigzag } from './CircuitLab';

// Charging and discharging a capacitor through a resistor. AP Physics 2 (11.8) and C: E&M (11.8).
// Adapted from the Capacitor Charging MicroSim in Dan McCreary's Circuits 1 (CC BY-NC-SA 4.0).
const EMF = 10;
/** R in kΩ, C in mF, t in s, so τ is in s. Returns volts, mA, mC and mJ. Exported for tests. */
export function rc({ mode, R, C, t }) {
  const tau = R * C;
  const left = Math.exp(-t / tau);
  const V = EMF * (mode === 'charge' ? 1 - left : left);
  return { tau, V, I: (EMF * left) / R, Q: C * V, U: 0.5 * C * V * V };
}

const MODES = [{ id: 'charge', label: 'Charge' }, { id: 'discharge', label: 'Discharge' }];
const SHOW = [{ id: 'V', label: 'Voltage', unit: 'V', top: 12 }, { id: 'I', label: 'Current', unit: 'mA', top: 11 }, { id: 'U', label: 'Energy', unit: 'mJ', top: 55 }];
const TMAX = 20;
const T = 34; const B = 150;
const PATH = {
  charge: [[290, 104], [290, B], [40, B], [40, T], [136, T], [290, T], [290, 80]],
  discharge: [[290, 80], [290, T], [136, T], [112, 62], [112, B], [290, B], [290, 104]],
};

export default function RCLab({ preset }) {
  const [mode, setMode] = useState(preset === 'discharge' ? 'discharge' : 'charge');
  const [show, setShow] = useState('V');
  const [R, setR] = useState(4);
  const [C, setC] = useState(0.5);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: 10 });
  const now = rc({ mode, R, C, t });
  const q = SHOW.find((x) => x.id === show);
  const p = makePlot([0, TMAX], [-0.1 * q.top, q.top], 320, 200);
  const at = (x) => rc({ mode, R, C, t: x })[show];
  const full = { V: EMF, I: EMF / R, U: 0.5 * C * EMF * EMF }[show];
  const [phase, setPhase] = useState(5);
  const ref = useFrame((dt) => setPhase((v) => (v + dt * 14 * now.I) % 20), now.I > 0.02);
  const flip = (id) => { play.stop(); setMode(id); setT(0); };
  const signs = Math.round((now.V / EMF) * 8);
  const share = Math.round((100 * at(now.tau)) / full);
  return (
    <SimCard title="Charging and discharging a capacitor">
      <Picker label="Switch" list={MODES} id={mode} onPick={flip} />
      <svg ref={ref} viewBox="0 0 320 172" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img" aria-label={`${mode === 'charge' ? 'Charging' : 'Discharging'}: ${num(now.V, 1)} volts across the capacitor, current ${num(now.I)} milliamperes`}>
        <g fill="none" strokeWidth="2" className="stroke-content-muted">
          <path d={`M290 82V${T}H136M88 ${T}H40V${B}H290V102M112 ${B}V62`} />
        </g>
        <path d={mode === 'charge' ? `M136 ${T}L88 ${T}` : `M136 ${T}L112 62`} strokeWidth="3" strokeLinecap="round" className="stroke-primary-500" />
        {now.I > 0.02 && <Flow pts={PATH[mode]} phase={phase} />}
        {[[88, T], [112, 62], [136, T]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="fill-content-primary" />)}
        <Battery x={40} y={92} /><text x="58" y="96" fontSize="12" className="fill-content-primary">{EMF} V</text>
        <Zigzag x={210} y={T} /><text x="210" y={T + 22} textAnchor="middle" fontSize="12" className="fill-content-primary">{num(R, 1)} kΩ</text>
        <rect x="262" y="82" width="56" height="20" className="fill-base-900" />
        <path d="M264 82h52" strokeWidth="4" className="stroke-error-400" /><path d="M264 102h52" strokeWidth="4" className="stroke-info-400" />
        {Array.from({ length: signs }, (_, i) => <path key={i} d={`M${265 + i * 6.6} 74h5m-2.5 -2.5v5M${265 + i * 6.6} 110h5`} strokeWidth="1.5" className="stroke-content-primary" />)}
        <text x="254" y="96" textAnchor="end" fontSize="12" className="fill-content-primary">{num(C, 1)} mF</text>
      </svg>
      <Slider label="Time since the switch moved" value={t} text={`${num(t, 1)} s`} play={play} onChange={setT} min={0} max={TMAX} step={0.1} />
      <div className="mt-3"><Picker label="Graph" list={SHOW} id={show} onPick={setShow} /></div>
      <Plot p={p} label={`${q.label} against time, with time constant ${num(now.tau, 1)} seconds`} xName="t (s)" yName={`${q.label} (${q.unit})`}>
        <path d={`M${p.X(now.tau)} ${p.Y(0)}V${p.Y(at(now.tau))}`} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-warning-400" fill="none" />
        <path d={curve(p, at)} fill="none" strokeWidth="2.5" className="stroke-primary-500" />
        <circle cx={p.X(now.tau)} cy={p.Y(at(now.tau))} r="4" className="fill-warning-400" />
        <text x={p.X(now.tau) + 8} y={Math.min(p.Y(at(now.tau)) + (mode === 'charge' && show !== 'I' ? 14 : -6), p.Y(0) - 8)} fontSize="12" style={{ paintOrder: 'stroke', strokeWidth: 3 }} className="fill-warning-400 stroke-base-850">τ: {share}% of max</text>
        <circle cx={p.X(t)} cy={p.Y(now[show])} r="5" className="fill-primary-500 stroke-base-900" strokeWidth="2" />
      </Plot>
      <Slider label="Resistance R" value={R} text={`${num(R, 1)} kΩ`} onChange={setR} min={1} max={10} step={0.5} />
      <Slider label="Capacitance C" value={C} text={`${num(C, 1)} mF`} onChange={setC} min={0.1} max={1} step={0.1} />
      <Readout playing={play.playing} rows={[
        ['Time constant, τ = RC', `${num(now.tau)} s`],
        ['Voltage across the capacitor', `${num(now.V)} V`],
        ['Current', `${num(now.I)} mA`],
        ['Charge on each plate', `${num(now.Q)} mC`],
        ['Energy stored', `${num(now.U)} mJ`],
      ]}>
        <p>{t === 0
          ? (mode === 'charge' ? 'The capacitor is empty, so it acts like a plain wire. All 10 V are across the resistor, and the current is as large as it gets.' : 'The capacitor starts full, at 10 V. It pushes the current now, and the current is as large as it gets.')
          : t < 5 * now.tau
            ? (mode === 'charge' ? 'Charge builds up on the plates. That leaves less voltage for the resistor, so the current falls.' : 'Charge leaves the plates. The voltage falls, so the current falls too. It runs through the resistor the opposite way from charging.')
            : (mode === 'charge' ? 'The capacitor is almost full. It acts like an open switch: there is almost no current in its branch.' : 'The capacitor is almost empty. Its energy has become thermal energy in the resistor.')}</p>
      </Readout>
    </SimCard>
  );
}
