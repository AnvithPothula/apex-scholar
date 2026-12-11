import React, { useState } from 'react';

// Enzyme activity vs temperature, pH, substrate and inhibitors (AP Bio 3.1–3.2).
// Modeled on the "Enzyme Kinetics Explorer" and "Temperature and pH Effects on
// Enzyme Activity" MicroSims in Dan McCreary's Biology (CC BY-NC-SA 4.0),
// rebuilt as one Apex component. Rates are a teaching model, not real data.
export const ENZYMES = [
  { id: 'amylase', label: 'Amylase (saliva)', optT: 37, optPH: 7 },
  { id: 'pepsin', label: 'Pepsin (stomach)', optT: 37, optPH: 2 },
];
const KM = 2; // substrate level at half the maximum rate
export const S_MAX = 40;

/** Fraction of peak activity at a temperature: rises below the optimum, falls fast above it (denaturation). */
export function tempFactor(t, opt = 37) {
  return t <= opt ? 2 ** ((t - opt) / 10) : Math.exp(-(((t - opt) / 8) ** 2));
}

/** Fraction of peak activity at a pH. */
export function phFactor(ph, opt) {
  return Math.exp(-(((ph - opt) / 1.5) ** 2));
}

/**
 * Reaction rate as a percent of the enzyme's maximum, with the reasons.
 * Competitive inhibitors raise the substrate needed (more substrate wins);
 * noncompetitive inhibitors lower the maximum (more substrate can't fix it).
 */
export function enzymeRate({ enzyme = 'amylase', temp = 37, ph, substrate = 10, inhibitor = 'none' }) {
  const e = ENZYMES.find((x) => x.id === enzyme);
  const p = ph ?? e.optPH;
  const fT = tempFactor(temp, e.optT);
  const fPH = phFactor(p, e.optPH);
  const km = inhibitor === 'competitive' ? KM * 4 : KM;
  const vmax = inhibitor === 'noncompetitive' ? 0.4 : 1;
  const sat = substrate / (km + substrate);
  const rate = Math.round(100 * fT * fPH * vmax * sat);
  const notes = [];
  if (fT < 0.05 && temp > e.optT) notes.push('Denatured by heat: hydrogen bonds broke and the active site lost its shape.');
  else if (temp > e.optT + 2) notes.push('Above the optimum: heat is breaking hydrogen bonds, so the active site is changing shape.');
  else if (temp < e.optT - 2) notes.push('Below the optimum: molecules move more slowly, so enzyme and substrate collide less often.');
  else notes.push(`Near the optimum temperature (${e.optT} °C).`);
  if (fPH < 0.05) notes.push(`Denatured by pH: far from its optimum (pH ${e.optPH}), the charges that hold its shape change.`);
  else if (Math.abs(p - e.optPH) > 0.5) notes.push(`Away from its optimum pH (${e.optPH}): changed charges distort the active site.`);
  else notes.push(`At its optimum pH (${e.optPH}).`);
  const denatured = (fT < 0.05 && temp > e.optT) || fPH < 0.05;
  if (substrate === 0) notes.push('No substrate, no reaction.');
  else if (denatured) notes.push('Adding substrate can\'t help: there are no working active sites.');
  else if (sat >= 0.9) notes.push('Saturated: nearly every active site is busy, so more substrate barely helps.');
  else notes.push('More substrate means more collisions with free active sites.');
  if (inhibitor === 'competitive') notes.push('A competitive inhibitor sits in the active site. Enough substrate outcompetes it.');
  if (inhibitor === 'noncompetitive') notes.push('A noncompetitive inhibitor binds an allosteric site and changes the active site. More substrate can\'t undo that.');
  return { rate, fT, fPH, notes };
}

const W = 300, H = 150, PAD = 28;
const px = (s) => PAD + (s / S_MAX) * (W - PAD - 8);
const py = (r) => H - PAD + 4 - (r / 100) * (H - PAD - 12);
const curve = (opts) => Array.from({ length: S_MAX + 1 }, (_, s) => `${px(s).toFixed(1)},${py(enzymeRate({ ...opts, substrate: s }).rate).toFixed(1)}`).join(' ');

const btn = (on) => `px-3 py-1.5 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

export default function EnzymeLab() {
  const [enzyme, setEnzyme] = useState('amylase');
  const [temp, setTemp] = useState(37);
  const [ph, setPh] = useState(7);
  const [substrate, setSubstrate] = useState(10);
  const [inhibitor, setInhibitor] = useState('none');
  const opts = { enzyme, temp, ph, inhibitor };
  const r = enzymeRate({ ...opts, substrate });
  const pick = (id) => { setEnzyme(id); setPh(ENZYMES.find((e) => e.id === id).optPH); };
  const slider = (label, value, set, min, max, step, unit) => (
    <label className="block text-body-sm text-content-secondary">
      <span className="flex justify-between"><span>{label}</span><span className="font-semibold text-content-primary">{value}{unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-primary-500" aria-label={label} />
    </label>
  );

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · enzyme activity</p>
      <div className="flex flex-wrap gap-2 mb-2" role="radiogroup" aria-label="Enzyme">
        {ENZYMES.map((e) => <button key={e.id} type="button" role="radio" aria-checked={enzyme === e.id} onClick={() => pick(e.id)} className={btn(enzyme === e.id)}>{e.label}</button>)}
      </div>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Inhibitor">
        {['none', 'competitive', 'noncompetitive'].map((k) => (
          <button key={k} type="button" role="radio" aria-checked={inhibitor === k} onClick={() => setInhibitor(k)} className={btn(inhibitor === k)}>
            {k === 'none' ? 'No inhibitor' : k === 'competitive' ? 'Competitive' : 'Noncompetitive'}
          </button>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img" aria-label={`Rate ${r.rate}% of maximum at substrate ${substrate}`}>
        <line x1={PAD} y1={py(0)} x2={W - 6} y2={py(0)} stroke="currentColor" className="text-content-muted" />
        <line x1={PAD} y1={py(0)} x2={PAD} y2={8} stroke="currentColor" className="text-content-muted" />
        <text x={(W + PAD) / 2} y={H - 4} textAnchor="middle" fontSize="10" fill="currentColor" className="text-content-muted">Substrate concentration →</text>
        <text x={10} y={py(50)} textAnchor="middle" fontSize="10" fill="currentColor" className="text-content-muted" transform={`rotate(-90 10 ${py(50)})`}>Rate</text>
        <polyline points={curve({ enzyme, temp: 37, ph: ENZYMES.find((e) => e.id === enzyme).optPH })} fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" className="text-content-muted" />
        <polyline points={curve(opts)} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary-400" />
        <circle cx={px(substrate)} cy={py(r.rate)} r="5" fill="currentColor" className="text-warning-400" />
      </svg>
      <p className="text-caption text-content-muted text-center mb-3">Dashed: best conditions, no inhibitor. Solid: your conditions.</p>
      <div className="space-y-2 mb-3">
        {slider('Temperature', temp, setTemp, 0, 70, 1, ' °C')}
        {slider('pH', ph, setPh, 0, 14, 0.5, '')}
        {slider('Substrate', substrate, setSubstrate, 0, S_MAX, 1, '')}
      </div>
      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between gap-3 text-body-sm mb-1">
          <span className="text-content-secondary">Reaction rate</span>
          <span className="font-semibold text-content-primary whitespace-nowrap">{r.rate}% of maximum</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true"><div className="h-full bg-primary-500" style={{ width: `${r.rate}%` }} /></div>
        <ul className="list-disc pl-5 text-body-sm text-content-secondary space-y-0.5">{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      </div>
    </div>
  );
}
