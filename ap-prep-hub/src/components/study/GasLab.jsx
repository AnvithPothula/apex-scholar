import React, { useId, useState } from 'react';

// Ideal vs real gas (AP Chemistry 3.4–3.6). Modeled on the "Ideal Gas Law
// Interactive Simulator" MicroSim in Dan McCreary's Chemistry (CC BY-NC-SA
// 4.0), rebuilt as an Apex component with a real-gas readout. The real
// pressure uses van der Waals constants (textbook values, L·atm units); the
// AP exam never asks for that equation, only for the reasons gases deviate.
export const R = 0.08206; // L·atm/(mol·K), as on the AP equation sheet
export const GASES = [
  { id: 'He', label: 'He', M: 4.0, a: 0.0341, b: 0.0237 },
  { id: 'N2', label: 'N₂', M: 28.0, a: 1.39, b: 0.0391 },
  { id: 'CO2', label: 'CO₂', M: 44.0, a: 3.59, b: 0.0427 },
  { id: 'NH3', label: 'NH₃', M: 17.0, a: 4.17, b: 0.0371 },
];

/** Ideal and van der Waals pressure (atm) and the ratio PV/nRT, with the reasons. */
export function gasState({ gas = 'N2', n = 1, T = 300, V = 10 }) {
  const g = GASES.find((x) => x.id === gas);
  const ideal = (n * R * T) / V;
  const free = V - n * g.b; // the volume the molecules can actually move in
  const real = free > 0 ? (n * R * T) / free - (g.a * n * n) / (V * V) : Infinity;
  const z = real / ideal;
  const notes = [];
  if (z < 0.5) notes.push(`Far from ideal: attractions are so strong here that real ${g.label} would condense into a liquid.`);
  else if (z < 0.97) notes.push('Real pressure is LOWER than ideal: attractions pull molecules toward each other, so they hit the walls less often and less hard. This is worst at low temperature and high pressure, near condensation.');
  else if (z > 1.03) notes.push('Real pressure is HIGHER than ideal: the molecules themselves fill a real share of the container, so there is less empty space to move in. This takes very high pressure.');
  else notes.push('Close to ideal (within 3%): the molecules are far apart and moving fast, so their volume and attractions barely matter.');
  if (g.id === 'He' && Math.abs(z - 1) <= 0.03) notes.push('Helium is small with very weak dispersion forces, so it stays nearly ideal almost everywhere.');
  if ((g.id === 'NH3' || g.id === 'CO2') && z < 0.97) notes.push(g.id === 'NH3' ? 'NH₃ hydrogen-bonds, so its attractions are the strongest of these four.' : 'CO₂ has more electrons than N₂, so stronger dispersion forces.');
  return { ideal, real, z, notes };
}

/** Particle snapshot: count from n, spread over a box whose width tracks V, arrows whose length tracks speed (√(T/M)). */
export function particles({ n, V, T, M }, boxW, boxH) {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const count = Math.round(n * 10);
  const speed = 9 * Math.sqrt(T / M / (300 / 28)); // N₂ at 300 K draws 9 px arrows
  return Array.from({ length: count }, () => {
    const ang = rnd() * 2 * Math.PI;
    return { x: 6 + rnd() * (boxW - 12), y: 6 + rnd() * (boxH - 12), dx: Math.cos(ang) * speed, dy: Math.sin(ang) * speed };
  });
}

const fmt = (p) => (!Number.isFinite(p) ? '—' : p >= 100 ? p.toFixed(0) : p >= 10 ? p.toFixed(1) : p.toFixed(2));
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;
const W = 300, H = 120, MAXW = 260;

export default function GasLab() {
  const clip = `gas${useId().replace(/[^a-z0-9]/gi, '')}`;
  const [gas, setGas] = useState('N2');
  const [n, setN] = useState(1);
  const [T, setT] = useState(300);
  const [V, setV] = useState(10);
  const g = GASES.find((x) => x.id === gas);
  const s = gasState({ gas, n, T, V });
  const boxW = 30 + (MAXW - 30) * (V / 25);
  const dots = particles({ n, V, T, M: g.M }, boxW, H - 20);
  const slider = (label, value, set, min, max, step, unit) => (
    <label className="block text-body-sm text-content-secondary">
      <span className="flex justify-between"><span>{label}</span><span className="font-semibold text-content-primary">{value}{unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-primary-500" aria-label={label} />
    </label>
  );

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · ideal and real gases</p>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Gas">
        {GASES.map((x) => <button key={x.id} type="button" role="radio" aria-checked={gas === x.id} onClick={() => setGas(x.id)} className={btn(gas === x.id)}>{x.label}</button>)}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img" aria-label={`${Math.round(n * 10)} particles in ${V} L at ${T} K`}>
        <clipPath id={clip}><rect x="10" y="10" width={boxW} height={H - 20} /></clipPath>
        <rect x="10" y="10" width={boxW} height={H - 20} fill="none" stroke="currentColor" strokeWidth="2" className="text-content-muted" />
        <rect x={10 + boxW} y="6" width="6" height={H - 12} fill="currentColor" className="text-content-secondary" />
        <g clipPath={`url(#${clip})`}>{dots.map((d, i) => (
          <g key={i} transform="translate(10 10)">
            <line x1={d.x} y1={d.y} x2={d.x + d.dx} y2={d.y + d.dy} stroke="currentColor" strokeWidth="1" className="text-warning-400" />
            <circle cx={d.x} cy={d.y} r="3" fill="currentColor" className="text-primary-400" />
          </g>
        ))}</g>
      </svg>
      <p className="text-caption text-content-muted text-center mb-3">Each dot is 0.1 mol. The piston sits at the volume; arrow length shows average speed.</p>
      <div className="space-y-2 mb-3">
        {slider('Moles, n', n, setN, 0.5, 3, 0.5, ' mol')}
        {slider('Temperature, T', T, setT, 100, 600, 10, ' K')}
        {slider('Volume, V', V, setV, 0.2, 25, 0.2, ' L')}
      </div>
      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between gap-3 text-body-sm"><span className="text-content-secondary">Ideal pressure, nRT/V</span><span className="font-semibold text-content-primary whitespace-nowrap">{fmt(s.ideal)} atm</span></div>
        <div className="flex justify-between gap-3 text-body-sm"><span className="text-content-secondary">Real {g.label} pressure</span><span className="font-semibold text-content-primary whitespace-nowrap">{fmt(s.real)} atm</span></div>
        <div className="flex justify-between gap-3 text-body-sm mb-2"><span className="text-content-secondary">PV/nRT (1 = ideal)</span><span className="font-semibold text-content-primary whitespace-nowrap">{Number.isFinite(s.z) ? s.z.toFixed(2) : '—'}</span></div>
        <ul className="list-disc pl-5 text-body-sm text-content-secondary space-y-0.5">{s.notes.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  );
}
