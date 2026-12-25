import React, { useState } from 'react';
import { Legend, SimCard, useFrame, useSmooth } from './plot';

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

const sw = (on) => `text-left px-3 py-2 rounded-md text-body-sm border flex items-center gap-2 ${on ? 'border-primary-500 bg-base-800 text-content-primary' : 'border-border-strong text-content-secondary'}`;

function Switch({ on, onClick, children }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onClick} className={sw(on)}>
      <span className={`w-8 h-5 rounded-full p-0.5 shrink-0 transition-colors ${on ? 'bg-primary-500' : 'bg-border-strong'}`} aria-hidden="true">
        <span className={`block w-4 h-4 rounded-full bg-base-850 transition-transform ${on ? 'translate-x-3' : ''}`} />
      </span>
      {children}
    </button>
  );
}

// A steady random-looking scatter for the waiting H⁺.
const spread = (n) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };
const PUMPS = [46, 92, 138]; // x of the three proton pumps
const SYNTHASE = 262;
const LEAK = 200;
const TOP = 74; // membrane's upper edge
const BOTTOM = 96;

export default function ChemiosmosisLab() {
  const [oxygen, setOxygen] = useState(true);
  const [uncoupler, setUncoupler] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const s = mitoState({ oxygen, uncoupler, blocked });
  const { gradient } = useSmooth({ gradient: s.gradient }, 3);
  const [t, setT] = useState(0.4);
  // Everything that moves runs on one clock, at the rate of electron flow.
  const speed = s.flow / 100;
  const ref = useFrame((dt) => setT((v) => v + dt * Math.max(speed, 0.08)));
  const through = !blocked && s.atp > 50;
  const leaking = uncoupler && s.flow > 0;
  const fade = (f) => Math.min(1, 5 * Math.min(f, 1 - f));

  return (
    <SimCard title="electron transport and chemiosmosis">
      <div className="grid gap-2 wide:grid-cols-3 mb-3">
        <Switch on={oxygen} onClick={() => setOxygen(!oxygen)}>O₂ available</Switch>
        <Switch on={uncoupler} onClick={() => setUncoupler(!uncoupler)}>Add an uncoupler</Switch>
        <Switch on={blocked} onClick={() => setBlocked(!blocked)}>Block ATP synthase</Switch>
      </div>
      <svg ref={ref} viewBox="0 0 320 180" className="w-full max-w-lg mx-auto block rounded-lg" role="img" aria-label={`H+ gradient ${s.gradient} of 100, ATP ${s.atp}% of normal`}>
        <rect width="320" height={TOP} className="fill-error-900" opacity={0.25 + (gradient / 100) * 0.75} />
        <rect y={BOTTOM} width="320" height={180 - BOTTOM} className="fill-base-800" />
        <rect y={TOP} width="320" height={BOTTOM - TOP} className="fill-border-strong" />
        <text x="8" y="16" fontSize="12" className="fill-content-secondary">Intermembrane space</text>
        <text x="8" y="172" fontSize="12" className="fill-content-secondary">Matrix</text>
        {/* H⁺ waiting above the membrane: more of them, a steeper gradient */}
        {Array.from({ length: Math.round(gradient / 3) }, (_, i) => (
          <circle key={i} cx={10 + spread(i * 12.9898) * 300 + 2 * Math.sin(3 * t + i)} cy={26 + spread(i * 78.233) * 38 + 2 * Math.cos(4 * t + 2 * i)} r="3.2" className="fill-error-400" />
        ))}
        {PUMPS.map((x) => <rect key={x} x={x - 14} y={TOP - 8} width="28" height={BOTTOM - TOP + 16} rx="8" className="fill-accent-500" />)}
        <path d={`M${PUMPS[0]} 85 Q69 100 ${PUMPS[1]} 85 T${PUMPS[2]} 85`} fill="none" strokeWidth="1.5" strokeDasharray="3 3" className="stroke-base-950" />
        {s.flow > 0 && [0, 0.33, 0.66].map((o) => {
          const f = (t * 0.45 + o) % 1; // electrons run along the chain, then down to O₂
          const [x, y] = f < 0.8 ? [PUMPS[0] + (f / 0.8) * (PUMPS[2] - PUMPS[0]), 85 + 4 * Math.sin((f / 0.8) * 2 * Math.PI)] : [PUMPS[2], 85 + ((f - 0.8) / 0.2) * 42];
          return <circle key={o} cx={x} cy={y} r="3.6" className="fill-warning-400" />;
        })}
        {s.flow > 0 && PUMPS.map((x, i) => {
          const f = (t * 0.7 + i / 3) % 1;
          return <circle key={x} cx={x} cy={124 - f * 76} r="3.2" opacity={fade(f)} className="fill-error-400" />;
        })}
        <text x="92" y="142" textAnchor="middle" fontSize="12" className="fill-content-primary">electron transport chain</text>
        <text x="152" y="160" textAnchor="middle" fontSize="12" className={s.flow ? 'fill-warning-400' : 'fill-content-muted'}>{oxygen ? 'e⁻ + O₂ → H₂O' : 'no O₂: electrons stop'}</text>
        {/* ATP synthase: a stalk through the membrane and a head that turns */}
        <g opacity={blocked ? 0.45 : 1}>
          <rect x={SYNTHASE - 13} y={TOP - 6} width="26" height={BOTTOM - TOP + 10} rx="5" className="fill-success-500" />
          <circle cx={SYNTHASE} cy="118" r="17" className="fill-success-500" />
          <g transform={`rotate(${through ? t * 160 : 0} ${SYNTHASE} 118)`}>
            {[0, 120, 240].map((a) => <line key={a} x1={SYNTHASE} y1="118" x2={SYNTHASE} y2="104" transform={`rotate(${a} ${SYNTHASE} 118)`} strokeWidth="2.5" className="stroke-base-950" />)}
          </g>
        </g>
        {blocked && <path d={`M${SYNTHASE - 9} ${TOP - 16} l18 12 m0 -12 l-18 12`} strokeWidth="3" strokeLinecap="round" className="stroke-error-400" />}
        {through && [0, 0.25, 0.5, 0.75].map((o) => {
          const f = (t * 0.8 + o) % 1;
          return <circle key={o} cx={SYNTHASE} cy={48 + f * 78} r="3.2" opacity={fade(f)} className="fill-error-400" />;
        })}
        {through && [0].map((o) => {
          const f = (t * 0.5 + o) % 1;
          return <text key={o} x={SYNTHASE + 19 + f * 10} y={114 + f * 20} fontSize="12" fontWeight="700" opacity={fade(f)} className="fill-success-400">ATP</text>;
        })}
        <text x={SYNTHASE} y="152" textAnchor="middle" fontSize="12" className="fill-content-primary">ATP synthase</text>
        {leaking && [0, 0.33, 0.66].map((o) => {
          const f = (t * 0.8 + o) % 1;
          return <circle key={o} cx={LEAK} cy={48 + f * 76} r="3.2" opacity={fade(f)} className="fill-error-400" />;
        })}
        {leaking && <><rect x={LEAK - 8} y={TOP} width="16" height={BOTTOM - TOP} className="fill-error-900" /><text x={LEAK} y="124" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-error-400">leak → heat</text></>}
      </svg>
      <Legend items={[['bg-error-400', 'H⁺'], ['bg-warning-400', 'electrons']]} />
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
    </SimCard>
  );
}
