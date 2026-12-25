import React, { useState } from 'react';
import { Battery, Flow, Zigzag } from './CircuitLab';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, useFrame, usePlay } from './plot';

// A capacitor in parallel with one resistor and in series with another: three currents, and a different time
// constant for charging and discharging. AP Physics C: E&M (11.8). Original to Apex.
const EMF = 12;
/** R in kΩ, C in μF, t in ms. Returns volts, mA and ms. `Ic` is positive while the capacitor charges. Exported for tests. */
export function branches({ mode, R1, R2, C, t }) {
  const full = (EMF * R2) / (R1 + R2);
  const closed = mode === 'close';
  const Req = closed ? (R1 * R2) / (R1 + R2) : R2;
  const tau = Req * C;
  const left = Math.exp(-t / tau);
  const V = full * (closed ? 1 - left : left);
  const I1 = closed ? (EMF - V) / R1 : 0;
  const I2 = V / R2;
  return { full, Req, tau, V, I1, I2, Ic: I1 - I2 };
}

const MODES = [{ id: 'close', label: 'Close the switch' }, { id: 'open', label: 'Open it again' }];
const SHOW = [{ id: 'I', label: 'Currents' }, { id: 'V', label: 'Capacitor voltage' }];
const LINES = [['I1', 'stroke-info-400', 'fill-info-400', 'bg-info-400', 'through R₁'], ['I2', 'stroke-warning-400', 'fill-warning-400', 'bg-warning-400', 'through R₂'], ['Ic', 'stroke-primary-500', 'fill-primary-500', 'bg-primary-500', 'to the capacitor']];
const TMAX = 1000;
const [T, B, N, CX] = [34, 150, 200, 286]; // top and bottom wires, the R₂ branch and the capacitor branch

export default function RCBranchLab() {
  const [mode, setMode] = useState('close');
  const [show, setShow] = useState('I');
  const [R1, setR1] = useState(2);
  const [R2, setR2] = useState(4);
  const [C, setC] = useState(100);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: 9 });
  const at = (x) => branches({ mode, R1, R2, C, t: x });
  const now = at(t);
  const closed = mode === 'close';
  const [phase, setPhase] = useState({ I1: 0, I2: 0, Ic: 0 });
  const moving = Math.max(now.I1, now.I2) > 0.02;
  const ref = useFrame((dt) => setPhase((p) => Object.fromEntries(Object.keys(p).map((k) => [k, (p[k] + dt * 12 * now[k]) % 20]))), moving);
  const top = closed ? EMF / R1 : now.full / R2;
  const p = makePlot([0, 1180], show === 'V' ? [-1.2, 13] : [(closed ? -0.12 : -1.15) * top, 1.15 * top], 320, 200);
  const flip = (id) => { play.stop(); setMode(id); setT(0); };
  const flows = [
    ['I1', [[N, B], [30, B], [30, T], [N, T]]],
    ['I2', [[N, T], [N, B]]],
    ['Ic', [[N, T], [CX, T], [CX, 82], [CX, 102], [CX, B], [N, B]]],
  ];
  return (
    <SimCard title="A capacitor beside a resistor">
      <Picker label="Switch" list={MODES} id={mode} onPick={flip} />
      <svg ref={ref} viewBox="0 0 320 172" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img" aria-label={`Switch ${closed ? 'closed' : 'open'}: ${num(now.I1)} milliamperes through R1, ${num(now.I2)} through R2 and ${num(now.Ic)} into the capacitor, which has ${num(now.V)} volts.`}>
        <path d={`M84 ${T}H${CX}V${B}H30V${T}H56M${N} ${T}V${B}`} fill="none" strokeWidth="2" className="stroke-content-muted" />
        <path d={closed ? `M84 ${T}H56` : `M84 ${T}L60 18`} strokeWidth="3" strokeLinecap="round" className="stroke-primary-500" />
        {flows.map(([k, pts]) => Math.abs(now[k]) > 0.02 && <Flow key={k} pts={pts} phase={phase[k]} />)}
        {[[56, T], [84, T], [N, T], [N, B]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" className="fill-content-primary" />)}
        <Battery x={30} y={92} /><text x="48" y="96" fontSize="12" className="fill-content-primary">{EMF} V</text>
        <Zigzag x={140} y={T} /><text x="140" y={T + 22} textAnchor="middle" fontSize="12" className="fill-content-primary">R₁ = {num(R1, 1)} kΩ</text>
        <Zigzag x={N} y={92} vertical /><text x={N - 14} y="96" textAnchor="end" fontSize="12" className="fill-content-primary">R₂ = {num(R2, 1)} kΩ</text>
        <rect x={CX - 24} y="83" width="48" height="18" className="fill-base-900" />
        <path d={`M${CX - 22} 82h44`} strokeWidth="4" className="stroke-error-400" /><path d={`M${CX - 22} 102h44`} strokeWidth="4" className="stroke-info-400" />
        {Array.from({ length: Math.round((now.V / EMF) * 7) }, (_, i) => <path key={i} d={`M${CX - 21 + i * 6.4} 74h5m-2.5 -2.5v5M${CX - 21 + i * 6.4} 110h5`} strokeWidth="1.5" className="stroke-content-primary" />)}
        <text x={CX - 28} y="130" fontSize="12" textAnchor="middle" className="fill-content-primary">{C} μF</text>
      </svg>
      <Slider label="Time since the switch moved" value={t} text={`${num(t, 0)} ms`} play={play} onChange={setT} min={0} max={TMAX} step={5} />
      <div className="mt-3"><Picker label="Graph" list={SHOW} id={show} onPick={setShow} /></div>
      <Plot p={p} label={`${show === 'V' ? 'Capacitor voltage' : 'The three currents'} against time, with time constant ${num(now.tau, 0)} milliseconds`} xName="t (ms)" yName={show === 'V' ? 'Voltage (V)' : 'Current (mA)'}>
        <path d={`M${p.X(now.tau)} ${p.Y(0)}V${p.Y(show === 'V' ? 12 : top)}`} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" fill="none" />
        {show === 'V'
          ? <><path d={curve(p, (x) => at(x).V, [0, TMAX])} fill="none" strokeWidth="2.5" className="stroke-primary-500" /><circle cx={p.X(t)} cy={p.Y(now.V)} r="5" className="fill-primary-500 stroke-base-900" strokeWidth="2" /></>
          : LINES.map(([k, stroke, fill]) => <g key={k}><path d={curve(p, (x) => at(x)[k], [0, TMAX])} fill="none" strokeWidth="2.5" className={stroke} /><circle cx={p.X(t)} cy={p.Y(now[k])} r="4.5" className={fill} /></g>)}
        <text x={p.X(now.tau) + 5} y={p.Y(show === 'V' ? 12 : top) + 9} fontSize="12" style={{ paintOrder: 'stroke', strokeWidth: 3 }} className="fill-content-primary stroke-base-850">τ</text>
      </Plot>
      {show === 'I' && <Legend items={LINES.map(([, , , bg, name]) => [bg, name])} />}
      <Slider label="R₁, in the battery’s branch" value={R1} text={`${num(R1, 1)} kΩ`} onChange={setR1} min={1} max={6} step={0.5} />
      <Slider label="R₂, beside the capacitor" value={R2} text={`${num(R2, 1)} kΩ`} onChange={setR2} min={1} max={8} step={0.5} />
      <Slider label="Capacitance C" value={C} text={`${C} μF`} onChange={setC} min={20} max={100} step={10} />
      <Readout playing={play.playing} rows={[
        ['Resistance the capacitor “sees”', closed ? `R₁ and R₂ in parallel: ${num(now.Req)} kΩ` : `R₂ alone: ${num(now.Req)} kΩ`],
        ['Time constant', `${num(now.tau, 0)} ms`],
        ['Capacitor voltage', `${num(now.V)} V`],
        ['Current through R₁', `${num(now.I1)} mA`],
        ['Current through R₂', `${num(now.I2)} mA`],
        ['Current to the capacitor', `${num(now.Ic)} mA`],
      ]}>
        <p>{closed
          ? (t === 0 ? 'The empty capacitor acts like a wire, so it shorts R₂. All of the current goes to the capacitor.' : t < 5 * now.tau ? 'As the capacitor’s voltage grows, R₂ gets more current and the capacitor gets less. At every moment the current through R₁ is the sum of the other two.' : `The capacitor is full and takes no current. Its voltage is that of R₂, ${num(now.full)} V, and not the battery’s 12 V.`)
          : (t === 0 ? 'The battery is cut off at once. The capacitor keeps its voltage for a moment, so the current through R₂ hasn’t changed yet.' : t < 5 * now.tau ? 'The capacitor now drives current through R₂. Its own current is negative, because charge is leaving the plate.' : 'The capacitor is empty, and all of its energy has become thermal energy in R₂.')}</p>
      </Readout>
    </SimCard>
  );
}
