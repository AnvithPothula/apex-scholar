import React, { useState } from 'react';

// The mitochondrial electron transport chain and ATP synthase under three
// classic experiments: remove O₂, add an uncoupler, block ATP synthase
// (AP Bio 3.5.A.3, 3.5.B.4–6). Levels are a teaching model (0–100), not data.

/**
 * Steady state of the inner mitochondrial membrane. Exported for tests.
 * flow: electron flow and O₂ use; gradient: H⁺ gradient; atp: ATP made as a
 * percent of normal (glycolysis alone is ~7%); heat.
 */
export function mitoState({ oxygen = true, uncoupler = false, blocked = false }) {
  const flow = !oxygen ? 0 : blocked && !uncoupler ? 10 : 100;
  const gradient = flow === 0 ? 5 : uncoupler ? 15 : blocked ? 100 : 70;
  const oxphos = !oxygen || blocked ? 0 : uncoupler ? 10 : 100;
  const atp = Math.round(7 + 0.93 * oxphos);
  const heat = uncoupler && flow > 0 ? 100 : 15;
  const notes = [];
  if (!oxygen) {
    notes.push('No O₂ to accept electrons at the end of the chain, so electron flow stops, no H⁺ is pumped and ATP synthase has no gradient to use.');
    notes.push('Only glycolysis makes ATP. Fermentation turns NADH back into NAD⁺ so glycolysis can keep going.');
    if (uncoupler) notes.push('The uncoupler has nothing to do: with no electron flow there is no gradient to leak.');
  } else if (uncoupler) {
    notes.push('The uncoupler lets H⁺ leak back across the membrane without going through ATP synthase.');
    notes.push('Electrons still flow and O₂ is still used, but the gradient\'s energy is released as heat instead of making ATP.');
    if (blocked) notes.push('Blocking ATP synthase changes little more: H⁺ already has another way back.');
  } else if (blocked) {
    notes.push('ATP synthase is blocked, so H⁺ can\'t flow back. The gradient builds until pumping more H⁺ against it is too hard.');
    notes.push('Electron flow and O₂ use nearly stop. The chain and ATP synthase only work together.');
  } else {
    notes.push('Electrons flow down the chain to O₂, pumping H⁺ into the intermembrane space.');
    notes.push('H⁺ flows back through ATP synthase (chemiosmosis), which makes most of the cell\'s ATP.');
  }
  return { flow, gradient, atp, heat, notes };
}

const BARS = [
  ['flow', 'Electron flow and O₂ use', 'bg-warning-500'],
  ['gradient', 'H⁺ gradient', 'bg-error-500'],
  ['atp', 'ATP made', 'bg-success-500'],
  ['heat', 'Heat released', 'bg-accent-500'],
];

const sw = (on) => `w-full text-left px-3 py-2 rounded-md text-body-sm border ${on ? 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold' : 'border-border-strong bg-base-800 text-content-secondary'}`;

export default function ChemiosmosisLab() {
  const [oxygen, setOxygen] = useState(true);
  const [uncoupler, setUncoupler] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const s = mitoState({ oxygen, uncoupler, blocked });
  const dots = Math.round(s.gradient / 8);

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · electron transport and chemiosmosis</p>
      <div className="grid gap-2 sm:grid-cols-3 mb-3">
        <button type="button" role="switch" aria-checked={oxygen} onClick={() => setOxygen(!oxygen)} className={sw(oxygen)}>{oxygen ? '✓ ' : ''}O₂ available</button>
        <button type="button" role="switch" aria-checked={uncoupler} onClick={() => setUncoupler(!uncoupler)} className={sw(uncoupler)}>{uncoupler ? '✓ ' : ''}Add an uncoupler</button>
        <button type="button" role="switch" aria-checked={blocked} onClick={() => setBlocked(!blocked)} className={sw(blocked)}>{blocked ? '✓ ' : ''}Block ATP synthase</button>
      </div>
      <svg viewBox="0 0 300 124" className="w-full max-w-md mx-auto block" role="img" aria-label={`H+ gradient ${s.gradient} of 100, ATP ${s.atp}% of normal`}>
        <text x="4" y="12" fontSize="11" fill="currentColor" className="text-content-muted">Intermembrane space</text>
        <text x="4" y="121" fontSize="11" fill="currentColor" className="text-content-muted">Matrix</text>
        <rect x="0" y="52" width="300" height="16" className="fill-current text-base-750" />
        <rect x="24" y="44" width="80" height="32" rx="4" className="fill-current text-accent-500" opacity="0.85" />
        <text x="64" y="64" textAnchor="middle" fontSize="12" fill="currentColor" className="text-base-950">ETC</text>
        <rect x="222" y="42" width="36" height="36" rx="6" className="fill-current text-success-500" opacity={blocked ? 0.3 : 0.85} />
        {s.atp > 50 && <path d="M240 26 V84 M235 78 L240 84 L245 78" stroke="currentColor" strokeWidth="2" fill="none" className="text-error-400" />}
        <text x="240" y="94" textAnchor="middle" fontSize="10" fill="currentColor" className="text-content-muted">ATP synthase{blocked ? ' (blocked)' : ''}</text>
        {s.atp > 50 && <text x="240" y="108" textAnchor="middle" fontSize="11" fill="currentColor" className="text-success-400">ADP + Pi → ATP</text>}
        {Array.from({ length: dots }, (_, i) => (
          <text key={i} x={14 + (i % 7) * 24} y={27 + Math.floor(i / 7) * 14} fontSize="11" fill="currentColor" className="text-error-400">H⁺</text>
        ))}
        {s.flow > 0 && <path d="M64 80 V100 M59 94 L64 100 L69 94" stroke="currentColor" strokeWidth="2" fill="none" className="text-warning-400" />}
        {s.flow > 0 && <text x="74" y="102" fontSize="10" fill="currentColor" className="text-warning-400">e⁻ to O₂ → H₂O</text>}
        {uncoupler && s.flow > 0 && <path d="M170 30 V84 M165 78 L170 84 L175 78" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="3 2" className="text-accent-400" />}
        {uncoupler && s.flow > 0 && <text x="170" y="116" textAnchor="middle" fontSize="10" fill="currentColor" className="text-accent-400">leak → heat</text>}
      </svg>
      <div className="rounded bg-base-800 p-3 mt-2" aria-live="polite">
        {BARS.map(([k, label, color]) => (
          <div key={k} className="mb-1.5">
            <div className="flex justify-between gap-3 text-body-sm text-content-secondary">
              <span>{label}</span>
              <span className="font-semibold text-content-primary whitespace-nowrap">{k === 'atp' ? `${s[k]}% of normal` : `${s[k]} / 100`}</span>
            </div>
            <div className="h-2 rounded bg-base-950 overflow-hidden" aria-hidden="true"><div className={`h-full ${color}`} style={{ width: `${s[k]}%` }} /></div>
          </div>
        ))}
        <ul className="list-disc pl-5 text-body-sm text-content-secondary space-y-0.5 mt-2">{s.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      </div>
    </div>
  );
}
