import React, { useState } from 'react';
import { Picker, SimCard, Slider, btn, num, useFrame, useSmooth } from './plot';

// Three bulbs on a battery in series, in parallel or mixed: unscrew one, short one, or give the battery some
// internal resistance. AP Physics 2 Unit 11 and C: E&M Unit 11. Original to Apex.
const parallel = (...rs) => (rs.includes(0) ? 0 : 1 / rs.reduce((s, r) => s + 1 / r, 0));
const drop = (I, R) => (R === 0 ? 0 : I * R);

/**
 * `state[i]` is 'in', 'out' (unscrewed) or 'short' (a wire across it). A voltage is null when the circuit has
 * two gaps in one path, so nothing fixes it. I is Infinity when an ideal battery is shorted. Exported for tests.
 */
export function solve({ layout, R, state = ['in', 'in', 'in'], emf, r = 0 }) {
  const eff = R.map((v, i) => (state[i] === 'out' ? Infinity : state[i] === 'short' ? 0 : v));
  const [a, b, c] = eff;
  const side = parallel(b, c);
  const Req = layout === 'series' ? a + b + c : layout === 'parallel' ? parallel(a, b, c) : a + side;
  const I = Req + r === 0 ? Infinity : emf / (Req + r);
  const V = Req + r === 0 ? 0 : emf - drop(I, r);
  const group = { series: [], parallel: [0, 1, 2], mixed: [1, 2] }[layout]; // the bulbs side by side
  const shorts = group.filter((i) => eff[i] === 0).length;
  let across = V;
  if (layout === 'mixed') across = a === Infinity ? (side === Infinity ? null : 0) : V - drop(I, a);
  const gaps = eff.filter((x) => x === Infinity).length;
  const bulbs = eff.map((x, i) => {
    let current = I;
    let volts;
    if (group.includes(i)) {
      volts = shorts ? 0 : across;
      current = shorts ? (x === 0 ? I / shorts : 0) : (across || 0) / x;
    } else if (x === Infinity) volts = (layout === 'series' ? gaps === 1 : side !== Infinity) ? V : null;
    else volts = drop(I, x);
    return { I: current, V: volts, P: state[i] === 'in' && Number.isFinite(current) ? current * volts : 0 };
  });
  return { Req, I, V, bulbs };
}

/** Dots moving along a polyline, `phase` units into their spacing. */
export function Flow({ pts, phase, gap = 20, className = 'fill-warning-400' }) {
  const legs = pts.slice(1).map(([x, y], i) => ({ x0: pts[i][0], y0: pts[i][1], dx: x - pts[i][0], dy: y - pts[i][1], len: Math.hypot(x - pts[i][0], y - pts[i][1]) }));
  const total = legs.reduce((s, l) => s + l.len, 0);
  const dots = [];
  for (let s = ((phase % gap) + gap) % gap; s < total; s += gap) {
    let left = s;
    const leg = legs.find((l) => { if (left <= l.len) return true; left -= l.len; return false; });
    if (leg) dots.push([leg.x0 + (leg.dx * left) / leg.len, leg.y0 + (leg.dy * left) / leg.len]);
  }
  return dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" className={className} />);
}

/** A battery standing on a vertical wire at (x, y): long plate on top is positive. */
export function Battery({ x, y, flip = false }) {
  return (
    <g>
      <rect x={x - 14} y={y - 5} width="28" height="10" className="fill-base-900" />
      <path d={`M${x - (flip ? 7 : 13)} ${y - 4}h${flip ? 14 : 26}M${x - (flip ? 13 : 7)} ${y + 4}h${flip ? 26 : 14}`} strokeWidth="2.5" className="stroke-content-primary" />
    </g>
  );
}
/** A resistor's zigzag centred on (x, y). */
export function Zigzag({ x, y, vertical = false, className = 'stroke-content-primary' }) {
  return (
    <g transform={`translate(${x} ${y})${vertical ? ' rotate(90)' : ''}`}>
      <rect x="-20" y="-8" width="40" height="16" className="fill-base-900" />
      <path d="M-20 0h3l3 -7l6 14l6 -14l6 14l6 -14l5 14l2 -7h3" fill="none" strokeWidth="2" strokeLinejoin="round" className={className} />
    </g>
  );
}

const LAYOUTS = [{ id: 'series', label: 'Series' }, { id: 'parallel', label: 'Parallel' }, { id: 'mixed', label: 'Mixed' }];
const STATES = [{ id: 'in', label: 'In place' }, { id: 'out', label: 'Unscrewed' }, { id: 'short', label: 'Shorted by a wire' }];
const T = 36; const B = 158; const L = 36; // the top rail, the bottom rail and the battery's wire
const AT = {
  series: [[162, T], [286, 97], [162, B]],
  parallel: [[126, 97], [206, 97], [286, 97]],
  mixed: [[118, T], [202, 97], [286, 97]],
};
/** Each stretch of wire and the bulbs whose currents it carries. */
const WIRES = {
  series: [{ pts: [[L, B], [L, T], [286, T], [286, B], [L, B]], of: [0] }],
  parallel: [
    { pts: [[126, B], [L, B], [L, T], [126, T]], of: [0, 1, 2] }, { pts: [[126, T], [206, T]], of: [1, 2] }, { pts: [[206, B], [126, B]], of: [1, 2] },
    { pts: [[206, T], [286, T], [286, B], [206, B]], of: [2] }, { pts: [[126, T], [126, B]], of: [0] }, { pts: [[206, T], [206, B]], of: [1] },
  ],
  mixed: [{ pts: [[202, B], [L, B], [L, T], [202, T]], of: [0] }, { pts: [[202, T], [286, T], [286, B], [202, B]], of: [2] }, { pts: [[202, T], [202, B]], of: [1] }],
};
const amps = (x) => (x === Infinity ? 'huge' : num(x));
const list = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : names[0]);

function note({ layout, state, now, before, r }) {
  if (now.I === Infinity) return 'This is a short circuit. Charges can go around without passing any resistance, so an ideal battery would push a current without limit. A real battery and its wires get dangerously hot.';
  if (state.every((s) => s === 'in')) {
    return { series: 'There is one path, so every bulb has the same current. The bulb with the most resistance gets the most voltage and is brightest.',
      parallel: 'Every bulb connects straight to the battery, so each has the same voltage. The bulb with the least resistance gets the most current and is brightest.',
      mixed: 'All the current goes through bulb 1. Then it splits between bulbs 2 and 3, which share the same voltage.' }[layout];
  }
  if (now.I === 0) return 'There is a gap in the only way back to the battery. With no complete loop there is no current anywhere.';
  const groups = { brighter: [], dimmer: [], 'just as bright': [], off: [] };
  state.forEach((s, i) => {
    if (s !== 'in') return;
    const [p, q] = [now.bulbs[i].P, before.bulbs[i].P];
    groups[p < 1e-9 ? 'off' : Math.abs(p - q) < 1e-6 ? 'just as bright' : p > q ? 'brighter' : 'dimmer'].push(i + 1);
  });
  const said = Object.entries(groups).filter(([, g]) => g.length).map(([how, g]) => `bulb${g.length > 1 ? 's' : ''} ${list(g)} ${g.length > 1 ? 'are' : 'is'} ${how}`);
  const why = now.Req < before.Req ? 'The total resistance went down, so the battery’s current went up.' : now.Req > before.Req ? 'The total resistance went up, so the battery’s current went down.' : '';
  return `Compared with all three in place, ${said.length ? list(said) : 'nothing is left to light'}. ${why}${layout === 'parallel' && r > 0 && now.V > before.V ? ' Less voltage is lost inside the battery.' : ''}`;
}

export default function CircuitLab({ preset }) {
  const [layout, setLayout] = useState(LAYOUTS.some((l) => l.id === preset) ? preset : 'series');
  const [R, setR] = useState([4, 6, 12]);
  const [state, setState] = useState(['in', 'in', 'in']);
  const [emf, setEmf] = useState(12);
  const [r, setInner] = useState(preset === 'battery' ? 1 : 0);
  const [pick, setPick] = useState(preset === 'battery' ? 3 : 0); // a bulb, or 3 for the battery
  const now = solve({ layout, R, state, emf, r });
  const before = solve({ layout, R, emf, r });
  const glow = useSmooth(Object.fromEntries(now.bulbs.map((b, i) => [i, 1 - Math.exp(-b.P / 7)])));
  const wires = WIRES[layout].map((w) => ({ ...w, I: Math.min(6, w.of.reduce((sum, i) => sum + now.bulbs[i].I, 0)) }));
  const [phase, setPhase] = useState([5, 5, 5, 5, 5, 5]);
  const ref = useFrame((dt) => setPhase((p) => p.map((v, i) => (wires[i] ? (v + dt * 26 * wires[i].I) % 20 : v))), now.I > 0);
  const setBulb = (id) => setState((s) => s.map((x, i) => (i === pick ? id : x)));
  return (
    <SimCard title="Three bulbs and a battery">
      <Picker label="Circuit" list={LAYOUTS} id={layout} onPick={setLayout} />
      <svg ref={ref} viewBox="0 0 320 196" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img"
        aria-label={`${layout} circuit. ${now.bulbs.map((b, i) => `Bulb ${i + 1} ${state[i] === 'in' ? `${num(b.P)} watts` : STATES.find((s) => s.id === state[i]).label.toLowerCase()}`).join(', ')}`}>
        {wires.map((w, i) => <polyline key={`${layout}${i}`} points={w.pts.map((p) => p.join(',')).join(' ')} fill="none" strokeWidth="2" className="stroke-content-muted" />)}
        {wires.map((w, i) => w.I > 1e-9 && <Flow key={`${layout}${i}`} pts={w.pts} phase={phase[i]} />)}
        <g onClick={() => setPick(3)} className="cursor-pointer">
          <rect x={L - 24} y="66" width="66" height={r > 0 ? 80 : 44} rx="6" className={`fill-transparent ${pick === 3 ? 'stroke-primary-500' : 'stroke-transparent'}`} />
          <Battery x={L} y={88} />
          <text x={L + 18} y="92" fontSize="12" className="fill-content-primary">{emf} V</text>
          {r > 0 && <><Zigzag x={L} y={124} vertical /><text x={L + 13} y="128" fontSize="12" className="fill-content-secondary">{num(r)} Ω</text></>}
        </g>
        {AT[layout].map(([x, y], i) => {
          const flat = y === T || y === B;
          const s = state[i];
          return (
            <g key={i} onClick={() => setPick(i)} className="cursor-pointer">
              <circle cx={x} cy={y} r="17" className="fill-base-900" />
              {s === 'in' && <circle cx={x} cy={y} r={15 + 13 * glow[i]} opacity={0.4 * glow[i]} className="fill-warning-400" />}
              {s !== 'out' && <circle cx={x} cy={y} r="14" className="fill-base-900" />}
              {s === 'in' && <circle cx={x} cy={y} r="14" opacity={glow[i]} className="fill-warning-400" />}
              <circle cx={x} cy={y} r="14" fill="none" strokeWidth={pick === i ? 2.5 : 1.5} strokeDasharray={s === 'out' ? '3 4' : undefined} className={pick === i ? 'stroke-primary-500' : 'stroke-content-primary'} />
              {s !== 'out' && <path d={`M${x - 9.9} ${y - 9.9}l19.8 19.8m0 -19.8l-19.8 19.8`} strokeWidth="1.5" className={glow[i] > 0.5 ? 'stroke-base-950' : 'stroke-content-primary'} />}
              {s === 'short' && <path d={flat ? `M${x - 22} ${y}V${y + (y === T ? 24 : -24)}H${x + 22}V${y}` : `M${x} ${y - 22}H${x - 24}V${y + 22}H${x}`} fill="none" strokeWidth="2.5" className="stroke-error-400" />}
              <text x={flat ? x : x + 19} y={flat ? (y === T ? y - 20 : y + 31) : y + 26} textAnchor="middle" fontSize="13" fontWeight="600" className="fill-content-primary">{i + 1}</text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 mb-3 text-caption text-content-muted">The dots show conventional current. They move faster where the current is larger.</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Part to change">
        {['Bulb 1', 'Bulb 2', 'Bulb 3', 'Battery'].map((name, i) => <button key={name} type="button" role="radio" aria-checked={pick === i} onClick={() => setPick(i)} className={btn(pick === i)}>{name}</button>)}
      </div>
      {pick < 3 ? (
        <>
          <Slider label={`Resistance of bulb ${pick + 1}`} value={R[pick]} text={`${R[pick]} Ω`} onChange={(v) => setR((old) => old.map((x, i) => (i === pick ? v : x)))} min={2} max={24} step={1} />
          <div className="mt-2"><Picker label={`Bulb ${pick + 1}`} list={STATES} id={state[pick]} onPick={setBulb} /></div>
        </>
      ) : (
        <>
          <Slider label="Battery emf" value={emf} text={`${emf} V`} onChange={setEmf} min={3} max={24} step={1} />
          <Slider label="Internal resistance" value={r} text={r ? `${num(r)} Ω` : '0 (ideal)'} onChange={setInner} min={0} max={4} step={0.5} />
        </>
      )}
      <div className="rounded bg-base-800 p-3 mt-3 text-body-sm">
        <table className="w-full tabular-nums" aria-live="polite">
          <thead><tr className="text-content-muted text-right"><th className="font-normal text-left">Part</th><th className="font-normal">R (Ω)</th><th className="font-normal">I (A)</th><th className="font-normal">ΔV (V)</th><th className="font-normal">P (W)</th></tr></thead>
          <tbody className="text-right text-content-primary">
            {now.bulbs.map((b, i) => (
              <tr key={i}><td className="text-left text-content-secondary py-0.5">Bulb {i + 1}</td><td>{state[i] === 'out' ? 'gap' : state[i] === 'short' ? 0 : R[i]}</td><td>{amps(b.I)}</td><td>{b.V === null ? '–' : num(b.V)}</td><td className="font-semibold">{num(b.P)}</td></tr>
            ))}
            <tr className="border-t border-border-strong"><td className="text-left text-content-secondary pt-1">Battery</td><td className="pt-1">{now.Req === Infinity ? 'gap' : num(now.Req)}</td><td className="pt-1">{amps(now.I)}</td><td className="pt-1">{num(now.V)}</td><td className="pt-1 font-semibold">{now.I === Infinity ? '–' : num(now.I * now.V)}</td></tr>
          </tbody>
        </table>
        <p className="mt-2 text-content-secondary">{note({ layout, state, now, before, r })}</p>
      </div>
      <p className="mt-2 text-caption text-content-muted">The battery’s row shows the equivalent resistance of the bulbs, the total current, the voltage across the terminals and the power it delivers.</p>
    </SimCard>
  );
}
