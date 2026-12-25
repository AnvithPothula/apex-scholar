import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn, num } from './plot';

// Charging a metal sphere by contact or by induction, and polarizing an insulator, one step at a time. AP Physics 2 and C: E&M.
// Stepping through induction follows Dan McCreary's "Charging by Induction" MicroSim (CC BY-NC-SA 4.0); this version uses a ground wire.
const METHODS = [{ id: 'contact', label: 'Contact' }, { id: 'induction', label: 'Induction' }, { id: 'insulator', label: 'Neutral insulator' }];
const RODS = [{ id: -1, label: 'Negative rod' }, { id: 1, label: 'Positive rod' }];
const ROD = 6; // units of charge on the rod at the start
const MOVED = 3; // units that move

/**
 * One step: net charges in units (rod + ball + earth never changes), where the ball's electrons sit
 * ('even', 'near', 'far'), the rod's place and whether the ground wire is on. `s` is the rod's sign. Exported for tests.
 */
export function stage(method, s, step) {
  const away = s < 0 ? 'far' : 'near'; // electrons run from a negative rod, toward a positive one
  const base = { rod: s * ROD, ball: 0, earth: 0, side: 'even', at: 'away', ground: false };
  const all = {
    contact: [
      { ...base, text: 'The metal sphere is neutral. It has equal amounts of positive and negative charge.' },
      { ...base, at: 'near', side: away, text: s < 0 ? 'The rod repels electrons to the far side. The sphere is polarized, but it is still neutral.' : 'The rod attracts electrons to the near side. The sphere is polarized, but it is still neutral.' },
      { ...base, at: 'touch', rod: s * (ROD - MOVED), ball: s * MOVED, text: s < 0 ? 'They touch. Electrons flow from the rod to the sphere.' : 'They touch. Electrons flow from the sphere to the rod.' },
      { ...base, rod: s * (ROD - MOVED), ball: s * MOVED, text: 'The rod leaves. The sphere now has the same sign of charge as the rod.' },
    ],
    induction: [
      { ...base, text: 'The metal sphere is neutral. The rod will never touch it.' },
      { ...base, at: 'near', side: away, text: s < 0 ? 'The rod repels electrons to the far side. The sphere is still neutral.' : 'The rod attracts electrons to the near side. The sphere is still neutral.' },
      { ...base, at: 'near', side: away, ball: -s * MOVED, earth: s * MOVED, ground: true, text: s < 0 ? 'A wire to the ground lets electrons escape to Earth.' : 'A wire to the ground lets electrons come up from Earth.' },
      { ...base, at: 'near', side: away, ball: -s * MOVED, earth: s * MOVED, text: 'Remove the wire first, while the rod is still there. The charge is trapped.' },
      { ...base, ball: -s * MOVED, earth: s * MOVED, text: 'Remove the rod. The charge spreads out, and it is opposite to the rod’s charge.' },
    ],
    insulator: [
      { ...base, text: 'This plastic ball is neutral. Its electrons can’t leave their atoms.' },
      { ...base, at: 'near', side: away, text: `The electrons shift slightly ${s < 0 ? 'away from' : 'toward'} the rod. The closer charge is the opposite sign, so the ball is attracted.` },
      { ...base, text: 'The rod leaves, and the electrons shift back. No charge was transferred.' },
    ],
  }[method];
  const now = all[Math.min(step, all.length - 1)];
  // Opposite signs attract, and so does a polarized neutral object.
  const force = now.at === 'away' ? 'too far to matter' : now.ball * now.rod > 0 ? 'repel' : 'attract';
  return { ...now, force, last: all.length - 1 };
}

const signed = (n) => (n > 0 ? `+${n}` : num(n));
const CX = 205; const CY = 92; const RAD = 48;
const at = (deg, r) => [CX + r * Math.cos((deg * Math.PI) / 180), CY + r * Math.sin((deg * Math.PI) / 180)];
const ATOMS = [[CX, CY], ...[0, 60, 120, 180, 240, 300].map((a) => at(a, 29))];
const Mark = ({ x, y, plus }) => (
  <g style={{ transform: `translate(${x}px, ${y}px)`, transition: 'transform 600ms ease' }}>
    <circle r="6" className={plus ? 'fill-error-400' : 'fill-info-400'} />
    <path d={plus ? 'M-3 0H3M0-3V3' : 'M-3 0H3'} strokeWidth="1.8" className="stroke-base-950" />
  </g>
);

export default function ChargingLab({ preset }) {
  const [method, setMethod] = useState(METHODS.some((m) => m.id === preset) ? preset : 'contact');
  const [s, setS] = useState(-1);
  const [step, setStep] = useState(0);
  const now = stage(method, s, step);
  const rodX = { away: 0, near: 78, touch: 101 }[now.at];
  const rodMarks = Array.from({ length: Math.abs(now.rod) }, (_, i) => i);
  const electrons = 8 - now.ball;
  const insulator = method === 'insulator';
  const spot = (i) => {
    if (now.side === 'even') return at((i * 360) / electrons, 41);
    const spread = (i - (electrons - 1) / 2) * 24;
    return at(now.side === 'far' ? spread : 180 + spread, 41);
  };
  const reset = (f) => (v) => { f(v); setStep(0); };
  return (
    <SimCard title="Charging an object">
      <Picker label="Method" list={METHODS} id={method} onPick={reset(setMethod)} />
      <div className="mt-2"><Picker label="Rod" list={RODS} id={s} onPick={reset(setS)} /></div>
      <svg viewBox="0 0 320 190" className="w-full max-w-md mx-auto block mt-3 rounded bg-base-900" role="img"
        aria-label={`Step ${step + 1}. ${now.text} Net charge of the ${insulator ? 'ball' : 'sphere'}: ${signed(now.ball)}.`}>
        <g style={{ transform: `translateX(${rodX}px)`, transition: 'transform 600ms ease' }}>
          <rect x="-90" y={CY - 13} width="146" height="26" rx="13" className="fill-base-750 stroke-border-strong" />
          {rodMarks.map((i) => <Mark key={i} x={44 - i * 15} y={CY} plus={s > 0} />)}
        </g>
        <path d={`M${CX} ${CY + RAD}V176`} strokeWidth="5" className="stroke-content-disabled" />
        <circle cx={CX} cy={CY} r={RAD} className={`stroke-content-muted ${insulator ? 'fill-base-850' : 'fill-base-800'}`} strokeWidth="1.5" strokeDasharray={insulator ? '4 3' : undefined} />
        {insulator ? ATOMS.map(([x, y], i) => (
          <g key={`a${i}`}>
            <circle cx={x} cy={y} r="12" className="fill-info-400" style={{ opacity: 0.5, transform: `translateX(${{ even: 0, near: -5, far: 5 }[now.side]}px)`, transition: 'transform 600ms ease' }} />
            <Mark x={x} y={y} plus />
          </g>
        )) : (
          <>
            {Array.from({ length: 8 }, (_, i) => { const [x, y] = at(i * 45, 24); return <Mark key={`p${i}`} x={x} y={y} plus />; })}
            {Array.from({ length: electrons }, (_, i) => { const [x, y] = spot(i); return <Mark key={`e${i}`} x={x} y={y} />; })}
          </>
        )}
        {now.ground && (
          <g className="stroke-warning-400" fill="none" strokeWidth="2">
            <path d={`M${CX + RAD} ${CY}H285V158M271 158H299M276 164H294M281 170H289`} />
          </g>
        )}
        {now.ground && <text x="285" y="184" textAnchor="middle" fontSize="12" className="fill-content-secondary">Earth</text>}
      </svg>
      <p className="mt-3 min-h-[4.5em] text-body-sm text-content-primary" aria-live="polite"><strong>Step {step + 1} of {now.last + 1}.</strong> {now.text}</p>
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={() => setStep(step - 1)} disabled={step === 0} className={`${btn(false)} disabled:opacity-40`}>Back</button>
        <button type="button" onClick={() => setStep(step === now.last ? 0 : step + 1)} className={btn(true)}>{step === now.last ? 'Start over' : 'Next step'}</button>
      </div>
      <Readout rows={[
        ['Rod', signed(now.rod)],
        [insulator ? 'Ball' : 'Sphere', signed(now.ball)],
        ...(method === 'induction' ? [['Earth', signed(now.earth)]] : []),
        ['Total', signed(now.rod + now.ball + now.earth)],
        [`Rod and ${insulator ? 'ball' : 'sphere'}`, now.force],
      ]}>
        <p>{insulator ? 'Each blue cloud is an atom’s electrons. They shift a little but stay with their atom.' : 'The total never changes. Only electrons move, and the positive charges stay where they are.'}</p>
      </Readout>
    </SimCard>
  );
}
