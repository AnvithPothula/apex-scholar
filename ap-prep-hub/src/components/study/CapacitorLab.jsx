import React, { useState } from 'react';
import { Picker, SimCard, Slider, num } from './plot';

// A parallel-plate capacitor, with its battery connected (fixed V) or disconnected (fixed Q). AP Physics 2 and C: E&M. Original to Apex.
const E0 = 8.85e-12;
/** A in cm², d in mm. Give v (battery connected) or q (disconnected), SI. Returns SI values. Exported for tests. */
export function capacitor({ A, d, k, v, q }) {
  const C = (k * E0 * A * 1e-4) / (d * 1e-3);
  const V = q === undefined ? v : q / C;
  return { C, V, Q: C * V, E: V / (d * 1e-3), U: 0.5 * C * V * V };
}

const MODES = [{ id: 'on', label: 'Battery connected' }, { id: 'off', label: 'Battery disconnected' }];
const START = { A: 100, d: 2, k: 1, v: 12 };
const unit = (x, list) => { const [f, u] = list.find(([g]) => Math.abs(x) >= g) || list[list.length - 1]; const y = x / f; return `${num(y, y >= 100 ? 0 : y >= 10 ? 1 : 2)} ${u}`; };
const CX = 192; const T = 14; // middle of the plates, and their thickness
const count = (ratio) => Math.max(1, Math.min(14, Math.round(5 * ratio)));

export default function CapacitorLab({ preset }) {
  const [mode, setMode] = useState(preset === 'off' ? 'off' : 'on');
  const [set, setSet] = useState(START);
  const [ref, setRef] = useState(START); // the setting when the switch last moved
  const was = capacitor(ref);
  const now = capacitor(mode === 'on' ? set : { ...set, q: was.Q });
  const flip = (id) => {
    if (id === mode) return;
    // Reconnecting puts the battery's voltage back; disconnecting traps the charge that is there now.
    setRef(set);
    setMode(id);
  };
  const change = (key) => (value) => setSet({ ...set, [key]: value });
  const times = (key) => `× ${num(now[key] / was[key], now[key] < 0.01 * was[key] ? 4 : 2)}`;
  const w = 90 + set.A * 0.65; // 20 to 200 cm²
  const gap = 22 + set.d * 15;
  const [x0, y0] = [CX - w / 2, 96 - gap / 2];
  const nQ = count(now.Q / was.Q);
  const nE = count(now.E / was.E);
  const across = (n, i) => x0 + (w * (i + 0.5)) / n;
  const same = ['C', 'Q', 'V', 'E', 'U'].every((key) => Math.abs(now[key] / was[key] - 1) < 1e-9);
  return (
    <SimCard title="Parallel-plate capacitor">
      <Picker label="Battery" list={MODES} id={mode} onPick={flip} />
      <svg viewBox="0 0 320 192" className="w-full max-w-md mx-auto block mt-3 rounded bg-base-900" role="img"
        aria-label={`Capacitor with ${set.A} square centimeter plates ${num(set.d)} millimeters apart, dielectric constant ${num(set.k)}, battery ${mode === 'on' ? 'connected' : 'disconnected'}`}>
        <g className="stroke-content-muted" strokeWidth="2" fill="none">
          <path d={`M${CX} ${y0 - T}V8H22V82M${CX} ${y0 + gap + T}V184H22V${mode === 'on' ? 94 : 128}`} />
          <path d="M10 82H34M15 94H29" className="stroke-content-primary" strokeWidth="2.5" />
          {mode === 'off' && <path d="M22 94V104M22 128L34 107" />}
        </g>
        <text x="40" y="92" fontSize="12" className="fill-content-secondary">{set.v} V</text>
        {set.k > 1 && <rect x={x0} y={y0} width={w} height={gap} className="fill-warning-900" />}
        <rect x={x0} y={y0 - T} width={w} height={T} rx="2" className="fill-error-400" />
        <rect x={x0} y={y0 + gap} width={w} height={T} rx="2" className="fill-info-400" />
        {Array.from({ length: nE }, (_, i) => { const x = across(nE, i); return <path key={i} d={`M${x} ${y0 + 3}V${y0 + gap - 4}m-3.5 -6l3.5 6l3.5 -6`} fill="none" strokeWidth="1.5" className="stroke-primary-400" />; })}
        {Array.from({ length: nQ }, (_, i) => { const x = across(nQ, i); return <path key={i} d={`M${x - 3.5} ${y0 - T / 2}h7m-3.5 -3.5v7`} strokeWidth="2" className="stroke-base-950" />; })}
        {Array.from({ length: nQ }, (_, i) => { const x = across(nQ, i); return <path key={i} d={`M${x - 3.5} ${y0 + gap + T / 2}h7`} strokeWidth="2" className="stroke-base-950" />; })}
      </svg>
      <Slider label="Plate area" value={set.A} text={`${set.A} cm²`} onChange={change('A')} min={20} max={200} step={10} />
      <Slider label="Plate separation" value={set.d} text={`${num(set.d)} mm`} onChange={change('d')} min={0.5} max={4} step={0.5} />
      <Slider label="Dielectric constant" value={set.k} text={set.k === 1 ? '1 (empty)' : num(set.k)} onChange={change('k')} min={1} max={5} step={0.5} />
      {mode === 'on' && <Slider label="Battery voltage" value={set.v} text={`${set.v} V`} onChange={change('v')} min={1} max={24} step={1} />}
      <div className="rounded bg-base-800 p-3 mt-3">
        <table className="w-full text-body-sm" aria-live="polite">
          <thead><tr className="text-left text-content-muted"><th className="font-normal">Quantity</th><th className="font-normal text-right">Now</th><th className="font-normal text-right">Change</th></tr></thead>
          <tbody>
            {[['Capacitance, C', unit(now.C, [[1e-9, 'nF'], [1e-12, 'pF']]), 'C'], ['Charge, Q', unit(now.Q, [[1e-9, 'nC'], [1e-12, 'pC']]), 'Q'], ['Voltage, ΔV', unit(now.V, [[1000, 'kV'], [1, 'V']]), 'V'],
              ['Field, E', unit(now.E, [[1000, 'kV/m'], [1, 'V/m']]), 'E'], ['Energy, U', unit(now.U, [[1e-6, 'μJ'], [1e-9, 'nJ'], [1e-12, 'pJ']]), 'U']].map(([name, value, key]) => (
                <tr key={key}><td className="py-0.5 text-content-secondary">{name}</td><td className="text-right font-semibold text-content-primary">{value}</td><td className={`text-right ${Math.abs(now[key] / was[key] - 1) < 1e-9 ? 'text-content-muted' : 'font-semibold text-warning-400'}`}>{times(key)}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-body-sm text-content-secondary">{same ? 'Change one slider and see which quantities change with it.'
          : mode === 'on' ? 'The battery holds the voltage fixed. Charge flows on or off the plates to match the new capacitance.'
            : 'The charge is trapped, so it can’t change. The voltage has to change instead.'}</p>
      </div>
      <p className="mt-2 text-caption text-content-muted">“Change” compares with the setting when you last used the battery switch. More arrows mean a stronger field.</p>
    </SimCard>
  );
}
