import React, { useState } from 'react';

// Spectrophotometry and A = εbc (AP Chemistry 3.11–3.13). Modeled on the
// "Beer-Lambert Law Calibration Curve Builder" MicroSim in Dan McCreary's
// Chemistry (CC BY-NC-SA 4.0), rebuilt as an Apex component with wavelength
// choice, photon energy and the lab errors the exam asks about. Peak molar
// absorptivities are close to published values for the two food dyes; the
// band shape is a teaching model.
export const DYES = [
  { id: 'blue', label: 'Blue 1 dye', peak: 630, eps: 130000, color: '#2563eb', looks: 'blue', absorbs: 'orange-red' },
  { id: 'red', label: 'Red 40 dye', peak: 504, eps: 25000, color: '#dc2626', looks: 'red', absorbs: 'blue-green' },
];
export const ERRORS = [
  { id: 'prints', label: 'Fingerprints on the cuvette', dA: 0.08, why: 'Smudges absorb and scatter light, so A reads HIGH and the concentration you report is too high.' },
  { id: 'water', label: 'Cuvette left wet with water', factor: 0.9, why: 'Leftover water dilutes the sample, so A reads LOW and the concentration you report is too low.' },
  { id: 'bubble', label: 'Air bubble in the light path', dA: 0.05, why: 'A bubble scatters light away from the detector, so A reads HIGH.' },
];
const H_PLANCK = 6.626e-34, C_LIGHT = 2.998e8, AVOGADRO = 6.022e23;

/** Molar absorptivity (L/(mol·cm)) of a dye at a wavelength: a band centred on its peak. */
export const epsAt = (dye, nm) => dye.eps * Math.exp(-(((nm - dye.peak) / 45) ** 2));

/** Photon energy at a wavelength: J per photon (E = hc/λ) and kJ per mole of photons. */
export function photon(nm) {
  const J = (H_PLANCK * C_LIGHT) / (nm * 1e-9);
  return { J, kJmol: (J * AVOGADRO) / 1000, freq: C_LIGHT / (nm * 1e-9) };
}

/**
 * A reading and the concentration a student would report from a calibration
 * line made correctly at the same wavelength and path length.
 * c in µmol/L, b in cm.
 */
export function absorbance({ dye = 'blue', c = 5, b = 1, nm, errors = [] }) {
  const d = DYES.find((x) => x.id === dye);
  const lam = nm ?? d.peak;
  const slope = epsAt(d, lam) * b * 1e-6; // absorbance per µM
  const trueA = slope * c;
  let A = trueA;
  for (const e of ERRORS) if (errors.includes(e.id)) A = (e.factor ? A * e.factor : A) + (e.dA || 0);
  const reported = slope > 1e-9 ? A / slope : null;
  return { A, trueA, T: 100 * 10 ** -A, slope, reported, atPeak: Math.abs(lam - d.peak) <= 10 };
}

const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
/** 3.15e-19 → "3.15 × 10⁻¹⁹" */
export const sci = (x) => { const [m, e] = x.toExponential(2).split('e'); return `${m} × 10${String(Number(e)).replace(/./g, (ch) => SUP[ch])}`; };
const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;
const SW = 300, SH = 90, L0 = 400, L1 = 700;
const sx = (nm) => 24 + ((nm - L0) / (L1 - L0)) * (SW - 32);

export default function BeerLambertLab() {
  const [dye, setDye] = useState('blue');
  const [c, setC] = useState(5);
  const [b, setB] = useState(1);
  const [nm, setNm] = useState(630);
  const [errors, setErrors] = useState([]);
  const d = DYES.find((x) => x.id === dye);
  const r = absorbance({ dye, c, b, nm, errors });
  const p = photon(nm);
  const pick = (id) => { setDye(id); setNm(DYES.find((x) => x.id === id).peak); };
  const toggle = (id) => setErrors((es) => (es.includes(id) ? es.filter((x) => x !== id) : [...es, id]));
  const spectrum = Array.from({ length: 61 }, (_, i) => L0 + i * 5).map((l) => `${sx(l).toFixed(1)},${(SH - 18 - (epsAt(d, l) / d.eps) * (SH - 30)).toFixed(1)}`).join(' ');
  const off = r.reported != null && r.trueA > 0.001 ? Math.round(100 * (r.reported / c - 1)) : 0;

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · spectrophotometer</p>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Solution">
        {DYES.map((x) => <button key={x.id} type="button" role="radio" aria-checked={dye === x.id} onClick={() => pick(x.id)} className={btn(dye === x.id)}>{x.label}</button>)}
      </div>
      <svg viewBox={`0 0 ${SW} 70`} className="w-full max-w-md mx-auto block" role="img" aria-label={`Light passing through a ${b} cm cuvette; ${r.T.toFixed(0)}% transmitted`}>
        <rect x="20" y="31" width="90" height="8" fill="currentColor" className="text-warning-400" />
        <rect x={120} y="10" width={30 * b} height="50" rx="3" fill={d.color} fillOpacity={Math.min(0.9, 0.08 + c * 0.08)} stroke="currentColor" className="text-content-muted" />
        <rect x={130 + 30 * b} y="31" width="80" height="8" fill="currentColor" className="text-warning-400" fillOpacity={Math.max(0.05, r.T / 100)} />
        <rect x="272" y="22" width="20" height="26" rx="3" fill="currentColor" className="text-content-secondary" />
        <text x="65" y="24" textAnchor="middle" fontSize="9" fill="currentColor" className="text-content-muted">{nm} nm in</text>
        <text x={170 + 30 * b} y="24" textAnchor="middle" fontSize="9" fill="currentColor" className="text-content-muted">{r.T.toFixed(0)}% out</text>
        <text x="282" y="62" textAnchor="middle" fontSize="9" fill="currentColor" className="text-content-muted">detector</text>
      </svg>
      <svg viewBox={`0 0 ${SW} ${SH}`} className="w-full max-w-md mx-auto block mt-1" role="img" aria-label={`Absorption spectrum of ${d.label}, peak at ${d.peak} nm`}>
        <line x1="24" y1={SH - 18} x2={SW - 8} y2={SH - 18} stroke="currentColor" className="text-content-muted" />
        <polyline points={spectrum} fill="none" stroke={d.color} strokeWidth="2" />
        <line x1={sx(nm)} y1="8" x2={sx(nm)} y2={SH - 18} stroke="currentColor" strokeDasharray="3 2" className="text-warning-400" />
        <text x={sx(L0)} y={SH - 5} fontSize="9" fill="currentColor" className="text-content-muted">400 nm</text>
        <text x={sx(L1)} y={SH - 5} textAnchor="end" fontSize="9" fill="currentColor" className="text-content-muted">700 nm</text>
        <text x={(SW + 16) / 2} y={SH - 5} textAnchor="middle" fontSize="9" fill="currentColor" className="text-content-muted">ε vs wavelength</text>
      </svg>
      <div className="space-y-2 my-3">
        {[['Concentration, c', c, setC, 0, 10, 0.5, ' µM'], ['Wavelength, λ', nm, setNm, 400, 700, 5, ' nm']].map(([label, value, set, min, max, step, unit]) => (
          <label key={label} className="block text-body-sm text-content-secondary">
            <span className="flex justify-between"><span>{label}</span><span className="font-semibold text-content-primary">{value}{unit}</span></span>
            <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-primary-500" aria-label={label} />
          </label>
        ))}
        <div className="flex flex-wrap items-center gap-2 text-body-sm text-content-secondary" role="radiogroup" aria-label="Path length">
          <span>Path length, b:</span>
          {[0.5, 1, 2].map((x) => <button key={x} type="button" role="radio" aria-checked={b === x} onClick={() => setB(x)} className={btn(b === x)}>{x} cm</button>)}
        </div>
        <fieldset className="text-body-sm text-content-secondary">
          <legend className="mb-1">Lab mistakes:</legend>
          {ERRORS.map((e) => (
            <label key={e.id} className="flex items-center gap-2 py-0.5">
              <input type="checkbox" checked={errors.includes(e.id)} onChange={() => toggle(e.id)} className="accent-primary-500" />{e.label}
            </label>
          ))}
        </fieldset>
      </div>
      <div className="rounded bg-base-800 p-3 text-body-sm" aria-live="polite">
        {[
          ['Absorbance, A', r.A.toFixed(3)],
          ['Transmitted', `${r.T.toFixed(1)}%`],
          ['ε at this λ', `${Math.round(epsAt(d, nm)).toLocaleString('en-US')} L/(mol·cm)`],
          ['Concentration you would report', r.reported == null || r.slope * 10 < 0.01 ? 'can’t tell (no absorbance)' : `${r.reported.toFixed(2)} µM`],
          ['Photon energy', `${sci(p.J)} J (${p.kJmol.toFixed(0)} kJ/mol)`],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-3"><span className="text-content-secondary">{k}</span><span className="font-semibold text-content-primary text-right">{v}</span></div>
        ))}
        <ul className="list-disc pl-5 mt-2 text-content-secondary space-y-0.5">
          <li>{d.label} looks {d.looks} because it absorbs {d.absorbs} light; visible light excites electrons to higher energy levels.</li>
          {r.atPeak
            ? <li>At λmax ({d.peak} nm), ε is largest, so A changes most per µM: the most sensitive setting.</li>
            : <li>Off the peak, ε is smaller: the same solution absorbs less, so readings are less sensitive. Set the wavelength to λmax ({d.peak} nm).</li>}
          {ERRORS.filter((e) => errors.includes(e.id)).map((e) => <li key={e.id}>{e.why}</li>)}
          {errors.length > 0 && r.trueA > 0.001 && r.slope * 10 >= 0.01 && <li>Net effect here: the reported concentration is {off > 0 ? `${off}% too high` : off < 0 ? `${-off}% too low` : 'about right'}.</li>}
          {r.A > 1.5 && <li>A above about 1.5 lets through under 3% of the light, too little to measure well: dilute the sample.</li>}
        </ul>
      </div>
    </div>
  );
}
