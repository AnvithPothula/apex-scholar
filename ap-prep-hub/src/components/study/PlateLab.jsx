import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num, usePlay } from './plot';

// A charge sped up by one voltage, then deflected between two plates by another. AP Physics 2 and C: E&M. Original to Apex.
export const PARTICLES = [
  { id: 'electron', label: 'Electron', q: -1.6e-19, m: 9.11e-31 },
  { id: 'proton', label: 'Proton', q: 1.6e-19, m: 1.67e-27 },
  { id: 'alpha', label: 'Alpha particle', q: 3.2e-19, m: 6.64e-27 },
];
const L = 0.1; const D = 0.04; // plate length and separation, m

/**
 * Gun voltage Va > 0 and plate voltage V (top plate positive when V > 0). y is up from the middle.
 * `end` is where the charge leaves the plates or hits one. Exported for tests.
 */
export function flight(id, Va, V) {
  const { q, m } = PARTICLES.find((p) => p.id === id);
  const v = Math.sqrt((2 * Math.abs(q) * Va) / m);
  const E = Math.abs(V) / D;
  const a = (q * -V) / D / m; // the field points down when the top plate is positive
  const y = (x) => 0.5 * a * (x / v) ** 2;
  const hits = Math.abs(y(L)) >= D / 2;
  const end = hits ? v * Math.sqrt(D / Math.abs(a)) : L;
  return { v, E, a, y, hits, end, K: (x) => 0.5 * m * (v * v + (a * (x / v)) ** 2) };
}

const sci = (x) => { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9); return `${num(x / 10 ** e, 1)} × 10${String(e).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] || '⁻').join('')}`; };
const X0 = 84; const PX = 1900; const Y0 = 90; // px per meter

export default function PlateLab({ preset }) {
  const [id, setId] = useState(PARTICLES.some((p) => p.id === preset) ? preset : 'electron');
  const [Va, setVa] = useState(500);
  const [V, setV] = useState(100);
  const [t, setT] = useState(1);
  const play = usePlay(t, setT, { min: 0, max: 1, seconds: 3 });
  const f = flight(id, Va, V);
  const { q } = PARTICLES.find((p) => p.id === id);
  // t runs along the gun (first fifth), then along the plates.
  const x = Math.max(0, (t - 0.2) / 0.8) * f.end;
  const px = t < 0.2 ? 22 + (t / 0.2) * (X0 - 22) : X0 + x * PX;
  const py = Y0 - f.y(x) * PX;
  const speed = t < 0.2 ? f.v * Math.sqrt(t / 0.2) : Math.sqrt(f.v ** 2 + (f.a * (x / f.v)) ** 2);
  const pts = Array.from({ length: 41 }, (_, i) => { const u = (f.end * i) / 40; return `${X0 + u * PX} ${Y0 - f.y(u) * PX}`; });
  // After the plates there is no force, so it goes straight.
  const slope = (f.a * L) / f.v ** 2;
  const out = f.hits ? '' : ` L${X0 + L * PX + 34} ${Y0 - (f.y(L) + slope * (34 / PX)) * PX}`;
  const top = V > 0 ? '+' : V < 0 ? '−' : '';
  const low = V > 0 ? '−' : V < 0 ? '+' : '';
  const signs = (s, y) => s && [0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={X0 + 16 + i * 31.5} y={y} textAnchor="middle" fontSize="14" fontWeight="700" className={s === '+' ? 'fill-error-400' : 'fill-info-400'}>{s}</text>);
  return (
    <SimCard title="Firing a charge between two plates">
      <Picker label="Particle" list={PARTICLES} id={id} onPick={setId} />
      <svg viewBox="0 0 320 180" className="w-full max-w-md mx-auto block mt-3 rounded bg-base-900" role="img"
        aria-label={`${id} fired between plates. It ${f.hits ? 'hits a plate' : `leaves ${num(Math.abs(f.y(L)) * 100, 2)} centimeters from the middle`}.`}>
        <rect x="14" y="66" width={X0 - 26} height="48" rx="4" className="fill-base-800 stroke-border-strong" />
        <text x={14 + (X0 - 26) / 2} y="60" textAnchor="middle" fontSize="12" className="fill-content-secondary">gun</text>
        <text x={14 + (X0 - 26) / 2} y="130" textAnchor="middle" fontSize="12" className="fill-content-secondary">{Va} V</text>
        <rect x={X0} y={Y0 - (D / 2) * PX - 6} width={L * PX} height="6" className="fill-content-muted" />
        <rect x={X0} y={Y0 + (D / 2) * PX} width={L * PX} height="6" className="fill-content-muted" />
        {signs(top, 40)}
        {signs(low, 150)}
        {V !== 0 && [0, 1, 2, 3, 4].map((i) => {
          const u = X0 + 32 + i * 31.5; const s = Math.sign(V);
          return <path key={i} d={`M${u} ${Y0 - s * 33}V${Y0 + s * 33}m-4 ${-s * 7}l4 ${s * 7}l4 ${-s * 7}`} fill="none" strokeWidth="1.2" className="stroke-content-disabled" />;
        })}
        <path d={`M22 ${Y0}H${X0}`} className="stroke-warning-400" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d={`M${pts.join(' L')}${out}`} fill="none" className="stroke-warning-400" strokeWidth="2" />
        <circle cx={px} cy={py} r="7" className={q > 0 ? 'fill-error-400' : 'fill-info-400'} />
        <path d={q > 0 ? `M${px - 3.5} ${py}h7m-3.5 -3.5v7` : `M${px - 3.5} ${py}h7`} strokeWidth="1.8" className="stroke-base-950" />
      </svg>
      <p className="mt-1 text-center text-caption text-content-muted">Gray arrows show the field. The plates are 10 cm long and 4 cm apart.</p>
      <Slider label="Gun voltage" value={Va} text={`${Va} V`} onChange={setVa} min={200} max={2000} step={100} />
      <Slider label="Voltage of the top plate above the bottom" value={V} text={`${num(V)} V`} onChange={setV} min={-200} max={200} step={20} />
      <Slider label="Follow the particle" value={t} text={t < 0.2 ? 'in the gun' : t < 1 ? 'between the plates' : f.hits ? 'at the plate' : 'leaving'} play={play} onChange={setT} min={0} max={1} step={0.01} />
      <Readout playing={play.playing} rows={[
        ['Speed now', `${sci(speed)} m/s`],
        ['Speed leaving the gun', `${sci(f.v)} m/s`],
        ['Field between the plates', `${num(f.E)} V/m`],
        ['Acceleration between the plates', `${sci(Math.abs(f.a))} m/s²`],
        ['Result', f.hits ? `hits the ${f.a > 0 ? 'top' : 'bottom'} plate` : V === 0 ? 'goes straight' : `moves ${num(Math.abs(f.y(L)) * 100, 2)} cm ${f.a > 0 ? 'up' : 'down'}`],
      ]}>
        <p>{V === 0 ? 'With no voltage across the plates there is no field, so the path is straight.'
          : `The path is a parabola, like a ball thrown sideways. The ${id === 'alpha' ? 'alpha particle' : id} bends toward the ${q > 0 ? 'negative' : 'positive'} plate.`}</p>
        <p>The gun’s voltage is set up to speed up the particle you chose. Try all three particles with the same voltages.</p>
      </Readout>
    </SimCard>
  );
}
