import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, useFrame, useSmooth } from './plot';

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

/** Typical speed in the drawing (px/s): √(T/M), so N₂ at 300 K crosses the full box in about 3 s. */
export const drawSpeed = (T, M) => 90 * Math.sqrt(T / M / (300 / 28));

/** Move one particle for dt seconds inside a w × h box, bouncing off the walls. Positions are 0–1 of the box, so the piston can move freely. */
export function bounce(d, dt, speed, w, h) {
  const go = (pos, dir, size) => {
    let p = pos + (dir * speed * dt) / size;
    let v = dir;
    if (p < 0) { p = Math.min(1, -p); v = Math.abs(v); }
    if (p > 1) { p = Math.max(0, 2 - p); v = -Math.abs(v); }
    return [p, v];
  };
  const [x, vx] = go(d.x, d.vx, w);
  const [y, vy] = go(d.y, d.vy, h);
  return { ...d, x, y, vx, vy };
}

const MAX_DOTS = 30; // 3 mol, 0.1 mol each
const START = Array.from({ length: MAX_DOTS }, (_, i) => {
  const a = i * 2.39996;
  const k = 0.6 + 0.8 * ((i * 0.7548777) % 1); // molecules at one temperature have a spread of speeds
  return { x: (i * 0.618034 + 0.1) % 1, y: (i * 0.7548777 + 0.3) % 1, vx: Math.cos(a) * k, vy: Math.sin(a) * k };
});

const fmt = (p) => (!Number.isFinite(p) ? '—' : p >= 100 ? p.toFixed(0) : p >= 10 ? p.toFixed(1) : p.toFixed(2));
const W = 320, H = 150, PAD = 8, R_DOT = 4, MAXW = W - 2 * PAD - 60;

export default function GasLab() {
  const [gas, setGas] = useState('N2');
  const [n, setN] = useState(1);
  const [T, setT] = useState(300);
  const [V, setV] = useState(10);
  const [dots, setDots] = useState(START);
  const g = GASES.find((x) => x.id === gas);
  const s = gasState({ gas, n, T, V });
  const d = useSmooth({ w: 34 + (MAXW - 34) * (V / 25), heat: (T - 100) / 500 });
  const inner = [d.w - 2 * R_DOT, H - 2 * PAD - 2 * R_DOT];
  const ref = useFrame((dt) => setDots((all) => all.map((x) => bounce(x, dt, drawSpeed(T, g.M), ...inner))));
  const count = Math.round(n * 10);
  const hot = d.heat;

  return (
    <SimCard title="ideal and real gases">
      <Picker label="Gas" list={GASES} id={gas} onPick={setGas} />
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full max-w-lg mx-auto block" role="img" aria-label={`${count} particles in ${V} L at ${T} K`}>
        <rect x={PAD} y={PAD} width={d.w} height={H - 2 * PAD} className="fill-info-900" opacity={1 - hot} />
        <rect x={PAD} y={PAD} width={d.w} height={H - 2 * PAD} className="fill-error-900" opacity={hot} />
        {dots.slice(0, count).map((x, i) => (
          <circle key={i} cx={PAD + R_DOT + x.x * inner[0]} cy={PAD + R_DOT + x.y * inner[1]} r={R_DOT} className="fill-primary-400" />
        ))}
        <path d={`M${W - PAD} ${PAD} H${PAD} V${H - PAD} H${W - PAD}`} fill="none" strokeWidth="3" strokeLinejoin="round" className="stroke-content-muted" />
        <rect x={PAD + d.w} y={PAD + 1.5} width="9" height={H - 2 * PAD - 3} rx="2" className="fill-content-secondary" />
        <rect x={PAD + d.w + 9} y={H / 2 - 4} width={Math.max(0, W - PAD - d.w - 9)} height="8" className="fill-border-strong" />
      </svg>
      <p className="text-caption text-content-muted text-center">Each dot is 0.1 mol. Heavier molecules move more slowly at the same temperature.</p>
      <Slider label="Moles, n" value={n} text={`${n} mol`} min="0.5" max="3" step="0.5" onChange={setN} />
      <Slider label="Temperature, T" value={T} text={`${T} K`} min="100" max="600" step="10" onChange={setT} />
      <Slider label="Volume, V" value={V} text={`${V} L`} min="0.2" max="25" step="0.2" onChange={setV} />
      <Readout rows={[['Ideal pressure, nRT/V', `${fmt(s.ideal)} atm`], [`Real ${g.label} pressure`, `${fmt(s.real)} atm`], ['PV/nRT (1 = ideal)', Number.isFinite(s.z) ? s.z.toFixed(2) : '—']]}>
        <ul className="list-disc pl-5 space-y-0.5">{s.notes.map((t) => <li key={t}>{t}</li>)}</ul>
      </Readout>
    </SimCard>
  );
}
