import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Maxwell-Boltzmann energy distribution and activation energy, AP Chemistry 5.5.
const R = 0.008314; // kJ/(mol K)
const ROOM = 300;

/** Share of molecules per kJ/mol at energy E (kJ/mol) and temperature T (K). Exported for tests. */
export const share = (E, T) => (E < 0 ? 0 : (2 / Math.sqrt(Math.PI)) * (R * T) ** -1.5 * Math.sqrt(E) * Math.exp(-E / (R * T)));

/** Fraction of molecules with at least energy Ea. Midpoint rule on E = u², which is smooth at 0. Exported for tests. */
export function fractionAbove(Ea, T) {
  const lo = Math.sqrt(Ea);
  const hi = Math.sqrt(Ea + 40 * R * T);
  const n = 2000;
  const du = (hi - lo) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const u = lo + (i + 0.5) * du;
    sum += share(u * u, T) * 2 * u * du;
  }
  return sum;
}

const p = makePlot([-1.5, 31.5], [-0.04, 0.34], 320, 210);
const percent = (f) => (f < 1e-4 ? 'less than 0.01%' : `${num(100 * f, f < 0.01 ? 2 : 1)}%`);

export default function BoltzmannLab() {
  const [T, setT] = useState(300);
  const [Ea, setEa] = useState(12);
  const f = fractionAbove(Ea, T);
  const times = f / fractionAbove(Ea, ROOM);
  return (
    <SimCard title="who has enough energy?">
      <Plot p={p} xName="" yName="share of molecules" yFmt={() => ''} label={`At ${T} K, ${percent(f)} of molecules have at least ${Ea} kilojoules per mole`}>
        <path d={`${curve(p, (E) => share(E, T), [Ea, 31.5])} L${p.X(31.5)} ${p.Y(0)} L${p.X(Ea)} ${p.Y(0)} Z`} className="fill-warning-500/50" />
        {T !== ROOM && <path d={curve(p, (E) => share(E, ROOM), [0, 31.5])} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-content-muted" />}
        <path d={curve(p, (E) => share(E, T), [0, 31.5])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <line x1={p.X(Ea)} x2={p.X(Ea)} y1={p.Y(0)} y2={p.Y(0.2)} strokeWidth="2" strokeDasharray="4 3" className="stroke-warning-400" />
        <text x={p.X(Ea)} y={p.Y(0.21)} textAnchor="middle" fontSize="12" className="fill-warning-400">activation energy</text>
      </Plot>
      <Legend items={[['bg-primary-400', `${T} K`], ...(T !== ROOM ? [['bg-content-muted', '300 K']] : []), ['bg-warning-500', 'enough energy']]} />
      <Slider label="Temperature" value={T} text={`${T} K`} min={200} max={600} step={25} onChange={setT} />
      <Slider label="Activation energy (across)" value={Ea} text={`${Ea} kJ/mol`} min={5} max={25} step={1} onChange={setEa} />
      <Readout rows={[['Molecules with enough energy', percent(f)], ...(T !== ROOM ? [['Compared with 300 K', `${num(times, times < 1 ? 2 : 1)} times as many`]] : [])]}>
        <p>{T === ROOM ? 'Raise the temperature and watch the shaded part.' : T > ROOM ? 'The peak is lower and further right, and more molecules pass the line. The total area is the same.' : 'The peak is higher and further left, and fewer molecules pass the line.'}</p>
        <p>These collisions also need the right orientation. Many real activation energies are higher than the ones here.</p>
      </Readout>
    </SimCard>
  );
}
