import React, { useState } from 'react';
import { Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';
import { Battery, Zigzag } from './CircuitLab';

// Kirchhoff's loop rule as a walk: the potential rises and falls around one loop and comes back to where it began.
// AP Physics 2 (11.6) and C: E&M (11.6). Original to Apex.
/** The current (clockwise is positive) and each part's change in potential, walking clockwise. Exported for tests. */
export function walk({ e1, e2 = 0, r = 0, R1, R2 }) {
  const I = (e1 + e2) / (r + R1 + R2);
  return { I, changes: { e1, r: -I * r, R1: -I * R1, e2, R2: -I * R2 } };
}

const [X0, X1, Y0, Y1] = [40, 280, 26, 146];
const [W, H] = [X1 - X0, Y1 - Y0];
const END = 2 * (W + H);
/** Where each part starts and stops, in units along the wire from the bottom-left corner. */
const PARTS = [['e1', 18, 42], ['r', 64, 104], ['R1', H + W / 2 - 20, H + W / 2 + 20], ['e2', H + W + H / 2 - 12, H + W + H / 2 + 12], ['R2', END - W / 2 - 20, END - W / 2 + 20]];
/** The potential s units along the walk. Exported for tests. */
export function potential(changes, s) {
  return PARTS.reduce((V, [id, a, b]) => V + changes[id] * Math.min(1, Math.max(0, (s - a) / (b - a))), 0);
}
const spot = (s) => (s <= H ? [X0, Y1 - s] : s <= H + W ? [X0 + s - H, Y0] : s <= 2 * H + W ? [X1, Y0 + s - H - W] : [X1 - (s - 2 * H - W), Y1]);
const signed = (v) => `${v < -0.005 ? '−' : '+'} ${num(Math.abs(v))}`;

export default function VoltageLoopLab({ preset }) {
  const two = preset === 'two';
  const [e1, setE1] = useState(12);
  const [e2, setE2] = useState(two ? -6 : 0);
  const [r, setInner] = useState(two ? 0 : 1);
  const [R1, setR1] = useState(two ? 4 : 3);
  const [R2, setR2] = useState(8);
  const [s, setS] = useState(0);
  const play = usePlay(s, setS, { min: 0, max: END, seconds: 9 });
  const { I, changes } = walk({ e1, e2, r, R1, R2 });
  const here = potential(changes, s);
  const stops = [0, ...PARTS.flatMap(([, a, b]) => [a, b]), END];
  const levels = stops.map((x) => potential(changes, x));
  const p = makePlot([-75, END], [Math.floor((Math.min(...levels) - 0.5) / 6) * 6, Math.ceil((Math.max(...levels) + 0.5) / 6) * 6], 320, 190);
  const names = { e1: 'Battery 1', r: 'r', R1: 'R₁', e2: e2 ? 'Battery 2' : '', R2: 'R₂' };
  const [mx, my] = spot(s);
  const passing = PARTS.find(([id, a, b]) => s > a && s < b && names[id]);
  const terms = PARTS.filter(([id]) => (id !== 'e2' || e2) && (id !== 'r' || r));
  return (
    <SimCard title="Walk around the loop">
      <svg viewBox="0 0 320 172" className="w-full max-w-md mx-auto block rounded bg-base-900" role="img" aria-label={`One loop with ${e2 ? 'two batteries' : 'one battery'} and two resistors. The current is ${num(Math.abs(I))} amperes ${I < 0 ? 'counterclockwise' : 'clockwise'}.`}>
        <rect x={X0} y={Y0} width={W} height={H} fill="none" strokeWidth="2" className="stroke-content-muted" />
        <Battery x={X0} y={Y1 - 30} /><text x={X0 + 18} y={Y1 - 26} fontSize="12" className="fill-content-primary">{e1} V</text>
        {r > 0 && <><Zigzag x={X0} y={Y1 - 84} vertical /><text x={X0 + 14} y={Y1 - 80} fontSize="12" className="fill-content-primary">r = {num(r)} Ω</text></>}
        <Zigzag x={X0 + W / 2} y={Y0} /><text x={X0 + W / 2} y={Y0 + 22} textAnchor="middle" fontSize="12" className="fill-content-primary">R₁ = {R1} Ω</text>
        <Zigzag x={X0 + W / 2} y={Y1} /><text x={X0 + W / 2} y={Y1 - 13} textAnchor="middle" fontSize="12" className="fill-content-primary">R₂ = {R2} Ω</text>
        {/* walking down this side, a positive e2 is met at its short (negative) plate first */}
        {e2 !== 0 && <><Battery x={X1} y={Y0 + H / 2} flip={e2 > 0} /><text x={X1 - 18} y={Y0 + H / 2 + 4} textAnchor="end" fontSize="12" className="fill-content-primary">{Math.abs(e2)} V</text></>}
        {Math.abs(I) > 0.005 && <g><path d={I > 0 ? 'M135 86h50m-7 -6l8 6l-8 6' : 'M185 86h-50m7 -6l-8 6l8 6'} fill="none" strokeWidth="2" className="stroke-warning-400" /><text x="160" y="78" textAnchor="middle" fontSize="12" className="fill-warning-400">I on top: {num(Math.abs(I))} A</text></g>}
        <circle cx={X0} cy={Y1} r="3.5" className="fill-content-primary" /><text x={X0 - 6} y={Y1 + 15} textAnchor="end" fontSize="12" className="fill-content-secondary">start</text>
        <circle cx={mx} cy={my} r="7" className="fill-primary-500 stroke-base-900" strokeWidth="2" />
      </svg>
      <Slider label="Position on a clockwise walk" value={s} text={passing ? names[passing[0]] : s >= END ? 'back at the start' : s === 0 ? 'start' : 'wire'} play={play} onChange={setS} min={0} max={END} step={1} />
      <div className="mt-3">
        <Plot p={p} label={`Electric potential around the loop: ${levels.map((v) => num(v, 1)).join(', ')} volts`} xName="" yName="V (volts)" xFmt={() => ''}>
          {terms.map(([id, a, b]) => <rect key={id} x={p.X(a)} y="0" width={p.X(b) - p.X(a)} height={p.h} className={id[0] === 'e' ? 'fill-success-900' : 'fill-warning-900'} opacity="0.8" />)}
          <polyline points={stops.map((x, i) => `${p.X(x)},${p.Y(levels[i])}`).join(' ')} fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-primary-500" />
          <circle cx={p.X(s)} cy={p.Y(here)} r="5" className="fill-primary-500 stroke-base-900" strokeWidth="2" />
        </Plot>
        <p className="mt-1 text-center text-caption text-content-muted">Potential at each point of the walk. Green bands are batteries. The other bands are resistors. The start is set to 0 V.</p>
      </div>
      <Slider label="Battery 1" value={e1} text={`${e1} V`} onChange={setE1} min={1} max={12} step={1} />
      <Slider label="Battery 2" value={e2} text={e2 === 0 ? 'none' : `${Math.abs(e2)} V, ${e2 > 0 ? 'same way' : 'opposing'}`} onChange={setE2} min={-12} max={12} step={1} />
      <Slider label="Internal resistance r" value={r} text={`${num(r)} Ω`} onChange={setInner} min={0} max={3} step={0.5} />
      <Slider label="R₁" value={R1} text={`${R1} Ω`} onChange={setR1} min={1} max={12} step={1} />
      <Slider label="R₂" value={R2} text={`${R2} Ω`} onChange={setR2} min={1} max={12} step={1} />
      <Readout playing={play.playing} rows={[
        ['Potential here', `${num(here, 1)} V`],
        ['Current', Math.abs(I) < 0.005 ? '0' : `${num(Math.abs(I))} A ${I > 0 ? 'clockwise' : 'counterclockwise'}`],
        ['Terminal voltage of battery 1', `${num(e1 - I * r, 1)} V`],
      ]}>
        <p className="tabular-nums">{terms.map(([id], i) => (i ? signed(changes[id]) : num(changes[id]))).join(' ')} = 0</p>
        <p>{Math.abs(I) < 0.005 ? 'The batteries balance, so there is no current and no drop across any resistor.'
          : I < 0 ? 'Battery 2 wins, so the current runs against your walk. You go up in potential at each resistor, because you are walking against the current.'
            : e2 < 0 ? 'You walk into battery 2 at its positive side, so the potential falls there.'
              : 'The battery lifts the potential, and each resistor lowers it by IR. You end where you began.'}</p>
      </Readout>
    </SimCard>
  );
}
