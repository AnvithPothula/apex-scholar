import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, useFrame, usePlay } from './plot';
import { Flow } from './CircuitLab';
import { Coil } from './LRLab';

/** A charged capacitor connected to an inductor (AP Physics C: E&M 13.6). Original to Apex. */
const V0 = 10; // V on the capacitor at the start
/** C in μF, L in mH, t in ms. w in rad/s, T in ms, q in μC, I in A (+ leaving the top plate), energies in mJ. */
export function lc({ C, L, t }) {
  const w = 1 / Math.sqrt(C * 1e-6 * L * 1e-3);
  const Q = C * V0;
  const a = (w * t) / 1000;
  const [q, I] = [Q * Math.cos(a), w * Q * 1e-6 * Math.sin(a)];
  return { w, T: (2000 * Math.PI) / w, Q, q, I, peak: w * Q * 1e-6, UC: (q * q) / (2 * C) / 1000, UL: 0.5 * L * I * I, U: (Q * Q) / (2 * C) / 1000 };
}

const SHOW = [{ id: 'q', label: 'Charge', unit: 'mC' }, { id: 'I', label: 'Current', unit: 'A' }, { id: 'E', label: 'Energy', unit: 'mJ' }];
const TMAX = 13; // ms
const T = 24; const B = 138;
const LOOP = [[60, 71], [60, T], [260, T], [260, B], [60, B], [60, 91]];

export default function LCLab() {
  const [show, setShow] = useState('q');
  const [C, setC] = useState(100);
  const [L, setL] = useState(10);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: 13 });
  const now = lc({ C, L, t });
  const [phase, setPhase] = useState(5);
  const ref = useFrame((dt) => setPhase((v) => (v + dt * 45 * now.I) % 20), Math.abs(now.I) > 0.03 && play.playing);
  const p = makePlot([0, TMAX], { q: [-2.3, 2.3], I: [-2.3, 2.3], E: [-1, 11.5] }[show], 320, 180);
  const unit = SHOW.find((x) => x.id === show);
  const at = (key, k = 1) => (x) => lc({ C, L, t: x })[key] * k;
  const signs = Math.round((8 * now.q) / now.Q);
  const loops = Math.round((3 * Math.abs(now.I)) / now.peak);
  const row = (x0, y, plus) => Array.from({ length: Math.abs(signs) }, (_, i) => <path key={`${y}${i}`} d={`M${x0 + i * 6.6} ${y}h5${plus ? 'm-2.5 -2.5v5' : ''}`} strokeWidth="1.5" className="stroke-content-primary" />);
  const share = now.UC / now.U;
  const v = show === 'q' ? now.q / 1000 : now.I;
  return (
    <SimCard title="Energy that sloshes back and forth">
      <svg ref={ref} viewBox="0 0 320 160" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`The capacitor holds ${num(now.q / 1000, 2)} millicoulombs and the current is ${num(now.I, 2)} amperes`}>
        <path d={`M60 71V${T}H260V${B}H60V91`} fill="none" strokeWidth="2" className="stroke-content-muted" />
        {Math.abs(now.I) > 0.03 && <Flow pts={LOOP} phase={phase} />}
        <path d="M34 71h52M34 91h52" strokeWidth="4" className="stroke-content-secondary" />
        {row(35, 62, signs > 0)}{row(35, 101, signs < 0)}
        <text x="96" y="86" fontSize="12" className="fill-content-primary">{`${C} μF`}</text>
        <Coil x={260} y={81} />
        {Array.from({ length: loops }, (_, i) => <ellipse key={i} cx="260" cy="81" rx={13 + i * 6} ry={27 + i * 5} fill="none" strokeWidth="1.5" strokeDasharray="4 3" className="stroke-info-400" />)}
        <text x="226" y="86" textAnchor="end" fontSize="12" className="fill-content-primary">{`${L} mH`}</text>
      </svg>
      <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-base-800" aria-hidden="true"><div className="bg-warning-400" style={{ width: `${100 * share}%` }} /><div className="flex-1 bg-info-400" /></div>
      <Legend items={[['bg-warning-400', 'energy in the capacitor'], ['bg-info-400', 'energy in the inductor']]} />
      <Slider label="Time" value={t} text={`${num(t, 2)} ms`} play={play} onChange={setT} min={0} max={TMAX} step={0.05} />
      <div className="mt-3"><Picker label="Graph" list={SHOW} id={show} onPick={setShow} /></div>
      <Plot p={p} xName="t (ms)" yName={`${unit.label} (${unit.unit})`} label={`${unit.label} against time. One cycle takes ${num(now.T, 2)} milliseconds.`}>
        {show === 'E' ? (
          <>
            <path d={curve(p, at('UC'))} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
            <path d={curve(p, at('UL'))} fill="none" strokeWidth="2.5" className="stroke-info-400" />
            <path d={`M0,${p.Y(now.U)}H320`} strokeWidth="1.5" strokeDasharray="5 4" className="stroke-content-secondary" />
            <circle cx={p.X(t)} cy={p.Y(now.UC)} r="5" className="fill-warning-400" /><circle cx={p.X(t)} cy={p.Y(now.UL)} r="5" className="fill-info-400" />
          </>
        ) : (
          <>
            <path d={curve(p, show === 'q' ? at('q', 0.001) : at('I'))} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
            <circle cx={p.X(t)} cy={p.Y(v)} r="5" className="fill-primary-400" />
          </>
        )}
      </Plot>
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Capacitance C" value={C} text={`${C} μF`} onChange={setC} min={50} max={200} step={10} />
        <Slider label="Inductance L" value={L} text={`${L} mH`} onChange={setL} min={5} max={20} step={1} />
      </div>
      <Readout playing={play.playing} rows={[
        ['Angular frequency, \\(1/\\sqrt{LC}\\)', `${num(now.w, 0)} rad/s`], ['Time for one cycle', `${num(now.T, 2)} ms`],
        ['Charge now', `${num(now.q / 1000, 2)} mC`], ['Current now', `${num(now.I, 2)} A`], ['Largest current, \\(\\omega Q\\)', `${num(now.peak, 2)} A`],
      ]}>
        <p>{share > 0.97 ? 'The capacitor is full, and the current is zero. All the energy is in the electric field.'
          : share < 0.03 ? 'The capacitor is empty, but the current is at its largest. All the energy is in the magnetic field, and the inductor keeps the current going.'
            : now.q * now.I > 0 ? 'The capacitor is emptying, and the current is growing. Energy moves to the inductor.' : 'The capacitor is charging, and the current is getting smaller. Energy moves back to the capacitor.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The capacitor starts at 10 V. The wires have no resistance, so the total energy never changes.</p>
    </SimCard>
  );
}
