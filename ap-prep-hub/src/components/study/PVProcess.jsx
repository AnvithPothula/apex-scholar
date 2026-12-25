import React, { useState } from 'react';
import { Picker, SimCard, Slider, Stats, usePlay, useSmooth } from './plot';

// Start state: 100 kPa and 2.0 L of an ideal monatomic gas. kPa × L = J, so
// every energy below is in joules without conversion factors.
const P1 = 100; const V1 = 2;
const GAMMA = 5 / 3;

const PROCESSES = {
  isobaric: { label: 'Isobaric', hint: 'constant pressure', vary: 'V' },
  isochoric: { label: 'Isovolumetric', hint: 'constant volume', vary: 'P' },
  isothermal: { label: 'Isothermal', hint: 'constant temperature', vary: 'V' },
  adiabatic: { label: 'Adiabatic', hint: 'no heat (Q = 0)', vary: 'V' },
};

/**
 * Final state and the first-law bookkeeping for one process starting at
 * (P1, V1). W is the work done ON the gas (W = −PΔV for constant pressure),
 * so ΔU = Q + W, as on the AP Physics 2 equation sheet. Energies in J.
 * `x` is the final volume (L) or, for the isovolumetric process, the final
 * pressure (kPa). Exported for tests.
 */
export function processStep(kind, x) {
  let P2; let V2; let W;
  if (kind === 'isobaric') { P2 = P1; V2 = x; W = -P1 * (V2 - V1); }
  else if (kind === 'isochoric') { P2 = x; V2 = V1; W = 0; }
  else if (kind === 'isothermal') { V2 = x; P2 = (P1 * V1) / V2; W = -P1 * V1 * Math.log(V2 / V1); }
  else { V2 = x; P2 = P1 * (V1 / V2) ** GAMMA; W = null; }
  const dU = 1.5 * (P2 * V2 - P1 * V1); // U = (3/2)nRT = (3/2)PV for a monatomic ideal gas
  if (kind === 'adiabatic') W = dU; // Q = 0, so all of ΔU came from work
  const Q = dU - W;
  return { P2, V2, W, dU, Q, Tratio: (P2 * V2) / (P1 * V1) };
}

/** Points along the process path, for drawing. */
function path(kind, x) {
  const pts = [];
  for (let i = 0; i <= 40; i += 1) {
    const t = i / 40;
    if (kind === 'isochoric') { pts.push([V1, P1 + (x - P1) * t]); continue; }
    const v = V1 + (x - V1) * t;
    const p = kind === 'isobaric' ? P1 : kind === 'isothermal' ? (P1 * V1) / v : P1 * (V1 / v) ** GAMMA;
    pts.push([v, p]);
  }
  return pts;
}

const W_ = 320; const H_ = 220; const L = 40; const B = 30;
const sx = (v) => L + (v / 4.5) * (W_ - L - 10);
const sy = (p) => H_ - B - (p / 350) * (H_ - B - 14);
const j = (n) => `${n > 0.5 ? '+' : n < -0.5 ? '−' : ''}${Math.abs(n) < 0.5 ? '0' : Math.round(Math.abs(n))} J`;
const xy = (list) => list.map(([v, p]) => `${sx(v).toFixed(1)},${sy(p).toFixed(1)}`).join(' ');
const T_START = 300; // K, for the label and the gas's color

/** The gas itself: the piston sits at V, the weight on it grows with P, and the color shows T. */
function Cylinder({ V, P, T }) {
  const y = 176 - (V / 4) * 130;
  const hot = Math.max(0, Math.min(1, (T - 150) / 450));
  const block = 6 + (P / 350) * 24;
  return (
    <svg viewBox="0 0 110 220" className="w-24 mx-auto block shrink-0" role="img" aria-label={`Gas at ${V.toFixed(1)} liters, ${Math.round(P)} kilopascals, ${Math.round(T)} kelvins`}>
      <rect x="22" y={y} width="66" height={176 - y} className="fill-info-500" opacity={0.65 * (1 - hot)} />
      <rect x="22" y={y} width="66" height={176 - y} className="fill-error-500" opacity={0.75 * hot} />
      <rect x="22" y={y - 7} width="66" height="7" rx="1.5" className="fill-content-secondary" />
      <rect x={55 - block * 0.9} y={y - 7 - block} width={block * 1.8} height={block} rx="2" className="fill-warning-400" />
      <path d="M20 10 V178 H90 V10" fill="none" strokeWidth="3.5" strokeLinejoin="round" className="stroke-content-muted" />
      <text x="55" y="198" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-content-primary">{Math.round(T)} K</text>
      <text x="55" y="214" textAnchor="middle" fontSize="12" className="fill-content-muted">{Math.round(P)} kPa</text>
    </svg>
  );
}

/**
 * Pick a process, change the volume (or pressure), and read W, Q and ΔU off
 * the first law. The shaded area under the path is |W|.
 */
export default function PVProcess() {
  const [kind, setKind] = useState('isobaric');
  const [x, setX] = useState(3);
  const meta = PROCESSES[kind];
  const r = processStep(kind, x);
  const at = useSmooth(x);
  const now = processStep(kind, at);
  const pts = path(kind, at);
  const play = usePlay(x, (v) => setX(meta.vary === 'P' ? Math.round(v) : Math.round(v * 20) / 20), { min: meta.vary === 'P' ? 100 : V1, max: meta.vary === 'P' ? 200 : 4, seconds: 3 });

  const choose = (k) => { play.stop(); setKind(k); setX(PROCESSES[k].vary === 'P' ? 200 : 3); };

  return (
    <SimCard title="PV diagram and the first law">
      <Picker label="Thermodynamic process" id={kind} onPick={choose} list={Object.entries(PROCESSES).map(([id, p]) => ({ id, label: p.label }))} />
      <div className="flex items-center gap-2 max-w-xl mx-auto">
        <svg viewBox={`0 0 ${W_} ${H_}`} className="flex-1 min-w-0 block" role="img"
          aria-label={`${meta.label} process from 100 kPa, 2.0 L to ${Math.round(r.P2)} kPa, ${r.V2.toFixed(1)} L`}>
          {[1, 2, 3, 4].map((v) => <line key={v} x1={sx(v)} x2={sx(v)} y1="8" y2={sy(0)} className="stroke-border-strong" opacity="0.45" />)}
          {[100, 200, 300].map((p) => <line key={p} x1={L} x2={W_ - 6} y1={sy(p)} y2={sy(p)} className="stroke-border-strong" opacity="0.45" />)}
          <path d={`M${L} 8 V${sy(0)} H${W_ - 6}`} fill="none" className="stroke-content-muted" />
          {[1, 2, 3, 4].map((v) => <text key={v} x={sx(v)} y={sy(0) + 14} fontSize="12" textAnchor="middle" className="fill-content-muted">{v}</text>)}
          {[100, 200, 300].map((p) => <text key={p} x={L - 5} y={sy(p) + 4} fontSize="12" textAnchor="end" className="fill-content-muted">{p}</text>)}
          <text x={W_ - 6} y={H_ - 3} fontSize="12" textAnchor="end" className="fill-content-secondary">V (L)</text>
          <text x={L + 5} y="16" fontSize="12" className="fill-content-secondary">P (kPa)</text>
          {kind !== 'isochoric' && <polygon points={`${sx(V1)},${sy(0)} ${xy(pts)} ${sx(now.V2)},${sy(0)}`} className="fill-primary-500" style={{ opacity: 0.22 }} />}
          <polyline points={xy(pts)} fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-primary-400" />
          <circle cx={sx(V1)} cy={sy(P1)} r="5" className="fill-content-muted" />
          <circle cx={sx(now.V2)} cy={sy(now.P2)} r="6" className="fill-warning-400" />
        </svg>
        <Cylinder V={now.V2} P={now.P2} T={T_START * now.Tratio} />
      </div>
      <p className="text-caption text-content-muted text-center">{meta.label}: {meta.hint}. The block on the piston grows with the pressure. Start: 300 K.</p>
      <Slider play={play} label={meta.vary === 'P' ? 'Final pressure' : 'Final volume'} value={x} text={meta.vary === 'P' ? `${x} kPa` : `${x.toFixed(1)} L`} onChange={setX}
        min={meta.vary === 'P' ? 50 : 1} max={meta.vary === 'P' ? 200 : 4} step={meta.vary === 'P' ? 10 : 0.1} />
      <Stats items={[['Work on gas, W', j(r.W)], ['Heat in, Q', j(r.Q)], ['ΔU = Q + W', j(r.dU)], ['Temperature', `×${r.Tratio.toFixed(2)}`]]} />
      <p className="text-body-sm text-content-secondary mt-3" aria-live="polite">
        {kind === 'isochoric' && 'No volume change, so no work: every joule of ΔU came from heating (or left by cooling).'}
        {kind === 'isobaric' && (r.V2 > V1
          ? 'The gas expands, so it does work and W on it is negative; the shaded area is |W|. Its temperature rises, so Q must cover both ΔU and the work.'
          : 'The gas is compressed: W on it is positive, yet its temperature falls, so it loses more energy by cooling than the work adds.')}
        {kind === 'isothermal' && 'Temperature is constant, so ΔU = 0 and Q = −W: the heat in equals the work the gas does.'}
        {kind === 'adiabatic' && 'No heat flows (Q = 0), so ΔU = W: compress it and it heats up; let it expand and it cools.'}
        {' '}Start state: 100 kPa, 2.0 L (gray dot).
      </p>
    </SimCard>
  );
}
