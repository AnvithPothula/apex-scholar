import React, { useState } from 'react';
import { Picker, SimCard, Slider, btn, num, useFrame, useSmooth } from './plot';

// Resistance of a wire: R = ρℓ/A, and what heating does to ρ. AP Physics 2 (11.3) and C: E&M (11.3). Original to Apex.
// Resistivities at 20 °C and temperature coefficients are common textbook values.
export const METALS = [
  { id: 'copper', label: 'Copper', rho: 1.7e-8, a: 0.0039 },
  { id: 'aluminum', label: 'Aluminum', rho: 2.8e-8, a: 0.0039 },
  { id: 'tungsten', label: 'Tungsten', rho: 5.6e-8, a: 0.0045 },
  { id: 'nichrome', label: 'Nichrome', rho: 1.1e-6, a: 0.0004 },
];
/** Length in m, diameter in mm, temperature in °C. Returns SI values. Exported for tests. */
export function wire({ metal, len, dia, temp = 20 }) {
  const m = METALS.find((x) => x.id === metal);
  const rho = m.rho * (1 + m.a * (temp - 20));
  const A = (Math.PI * (dia * 1e-3) ** 2) / 4;
  return { rho, A, R: (rho * len) / A };
}

const START = { metal: 'copper', len: 2, dia: 0.5, temp: 20 };
const sci = (v, d = 1) => { const e = Math.floor(Math.log10(v)); return <>{(v / 10 ** e).toFixed(d)} × 10<sup>{String(e).replace('-', '−')}</sup></>; };
const jitter = (n) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };

export default function WireLab() {
  const [set, setSet] = useState(START);
  const [ref, setRef] = useState(START);
  const now = wire(set);
  const was = wire(ref);
  const change = (key) => (value) => setSet((s) => ({ ...s, [key]: value }));
  const box = useSmooth({ w: 60 + set.len * 22, h: 10 + set.dia * 34 });
  // For a fixed voltage, the drift speed goes as 1/(ρℓ). The scale is only for show.
  const speed = Math.min(1.4, Math.max(0.03, (0.35 * METALS[0].rho * 2) / (now.rho * set.len)));
  const [t, setT] = useState(0.3);
  const frame = useFrame((dt) => setT((v) => v + dt * speed));
  const x0 = 160 - box.w / 2;
  const y0 = 62 - box.h / 2;
  const shake = 0.5 + set.temp / 90;
  const nx = Math.max(3, Math.round(box.w / 22));
  const ny = Math.max(1, Math.round(box.h / 18));
  const rows = [['Resistivity, ρ', <>{sci(now.rho)} Ω·m</>, now.rho / was.rho], ['Length, ℓ', `${num(set.len, 1)} m`, set.len / ref.len], ['Cross-section, A', <>{sci(now.A)} m<sup>2</sup></>, now.A / was.A], ['Resistance, R', now.R < 0.1 ? `${num(now.R * 1000, 1)} mΩ` : `${num(now.R, now.R < 10 ? 2 : 1)} Ω`, now.R / was.R]];
  return (
    <SimCard title="What gives a wire its resistance?">
      <Picker label="Metal" list={METALS} id={set.metal} onPick={change('metal')} />
      <svg ref={frame} viewBox="0 0 320 124" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img" aria-label={`${set.metal} wire, ${num(set.len, 1)} meters long and ${num(set.dia, 1)} millimeters across, resistance ${num(now.R, 3)} ohms`}>
        <rect x={x0} y={y0} width={box.w} height={box.h} rx="4" className="fill-base-750 stroke-content-muted" />
        {Array.from({ length: nx * ny }, (_, i) => (
          <circle key={i} cx={x0 + ((i % nx) + 0.5) * (box.w / nx) + shake * Math.sin(40 * t + i * 2.1)} cy={y0 + (Math.floor(i / nx) + 0.5) * (box.h / ny) + shake * Math.cos(37 * t + i)} r="3.6" className="fill-content-muted" />
        ))}
        {Array.from({ length: Math.round((box.w * box.h) / 420) + 3 }, (_, i) => (
          <circle key={i} cx={x0 + 3 + ((((jitter(i * 12.9) - t * 0.4) % 1) + 1) % 1) * (box.w - 6)} cy={y0 + 4 + jitter(i * 78.2) * (box.h - 8)} r="2.4" className="fill-info-400" />
        ))}
      </svg>
      <p className="mt-2 text-caption text-content-muted">Blue dots are electrons drifting past the metal’s ions, which shake more when hot. Nothing is to scale.</p>
      <Slider label="Length" value={set.len} text={`${num(set.len, 1)} m`} onChange={change('len')} min={0.5} max={10} step={0.5} />
      <Slider label="Diameter" value={set.dia} text={`${num(set.dia, 1)} mm`} onChange={change('dia')} min={0.1} max={2} step={0.1} />
      <Slider label="Temperature" value={set.temp} text={`${set.temp} °C`} onChange={change('temp')} min={20} max={220} step={10} />
      <div className="rounded bg-base-800 p-3 mt-3 text-body-sm">
        <table className="w-full" aria-live="polite">
          <thead><tr className="text-left text-content-muted"><th className="font-normal">Quantity</th><th className="font-normal text-right">Now</th><th className="font-normal text-right">Change</th></tr></thead>
          <tbody>
            {rows.map(([name, value, times]) => (
              <tr key={name}><td className="py-0.5 text-content-secondary">{name}</td><td className="text-right font-semibold text-content-primary">{value}</td><td className={`text-right ${Math.abs(times - 1) < 1e-9 ? 'text-content-muted' : 'font-semibold text-warning-400'}`}>× {num(times, times < 0.095 ? 4 : 2)}</td></tr>
            ))}
          </tbody>
        </table>
        <button type="button" onClick={() => setRef(set)} className={`${btn(false)} mt-3`}>Compare from this wire</button>
      </div>
    </SimCard>
  );
}
