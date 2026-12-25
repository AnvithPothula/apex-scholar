import React, { useState } from 'react';
import { SimCard, Slider, useSmooth } from './plot';

const SEGMENTS = 12;
const LEN = 14;
const TAILS = 5;

/**
 * Points along one fatty-acid tail. Each double bond bends the chain ~30°,
 * placed evenly down the tail and alternating direction (so the tail stays in
 * frame), so more double bonds = more kinks. `bend` (0–1) is how far the kinks
 * have turned, for drawing the change.
 */
export function tailPoints(doubleBonds, x0 = 0, bend = 1) {
  const kinkAt = new Set(Array.from({ length: doubleBonds }, (_, i) => Math.round(((i + 1) * SEGMENTS) / (doubleBonds + 1))));
  let x = x0;
  let y = 6;
  let angle = Math.PI / 2; // straight down
  const pts = [[x, y]];
  const doubles = [];
  for (let i = 0; i < SEGMENTS; i++) {
    if (kinkAt.has(i)) { angle += (doubles.length % 2 ? 0.52 : -0.52) * bend; doubles.push(i); }
    const zig = i % 2 ? 0.35 : -0.35; // the usual carbon zig-zag
    x += Math.cos(angle + zig) * LEN;
    y += Math.sin(angle + zig) * LEN;
    pts.push([x, y]);
  }
  return { pts, doubles };
}

// Melting points of the 18-carbon fatty acids: stearic, oleic, linoleic, α-linolenic.
const STATES = [
  { name: 'Saturated', acid: 'stearic acid', melts: 69, note: 'Only single bonds. The tails are straight and pack tightly, so the fat is solid at room temperature (like butter).' },
  { name: 'Monounsaturated', acid: 'oleic acid', melts: 13, note: 'One double bond puts one kink in each tail. They can\'t pack tightly, so the fat is liquid at room temperature (like olive oil).' },
  { name: 'Polyunsaturated', acid: 'linoleic acid', melts: -5, note: 'A second double bond adds a second kink. The tails pack even more loosely, so it stays liquid even in a refrigerator.' },
  { name: 'Polyunsaturated', acid: 'α-linolenic acid', melts: -11, note: 'Three double bonds, three kinks and the loosest packing here: the lowest melting point of the four.' },
];
const ROOM = 20;
const T_Y = (t) => 172 - ((t + 20) / 100) * 150; // −20 to 80 °C

/** Add double bonds and watch neighbouring tails stop packing together. */
export default function SaturationSlider() {
  const [db, setDb] = useState(0);
  const state = STATES[db];
  // Changing the count moves the kinks, so each new count bends out from straight.
  const s = useSmooth({ gap: 22 + db * 7, melts: state.melts, b1: db === 1 ? 1 : 0, b2: db === 2 ? 1 : 0, b3: db === 3 ? 1 : 0 }, 9);
  const bend = db ? s[`b${db}`] : 0;
  const solid = state.melts > ROOM;
  return (
    <SimCard title="saturated vs unsaturated">
      <svg viewBox="0 0 320 196" className="w-full max-w-md mx-auto block text-content-secondary" role="img"
        aria-label={`${TAILS} fatty acid tails with ${db} double bond${db === 1 ? '' : 's'} each; melts at ${state.melts} °C`}>
        {Array.from({ length: TAILS }, (_, t) => {
          const { pts, doubles } = tailPoints(db, 105 - (s.gap * (TAILS - 1)) / 2 + t * s.gap, bend);
          return (
            <g key={t}>
              {pts.slice(1).map(([x, y], i) => (
                <line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={x} y2={y} stroke="currentColor" strokeWidth={doubles.includes(i) ? 5 : 2.5}
                  className={doubles.includes(i) ? 'text-warning-400' : ''} strokeLinecap="round" />
              ))}
              <circle cx={pts[0][0]} cy={pts[0][1] + 3} r="7" className="fill-primary-500" />
            </g>
          );
        })}
        <line x1="262" x2="262" y1={T_Y(80)} y2={T_Y(-20)} strokeWidth="10" strokeLinecap="round" className="stroke-base-800" />
        <line x1="262" x2="262" y1={T_Y(s.melts)} y2={T_Y(-20)} strokeWidth="6" strokeLinecap="round" className={solid ? 'stroke-info-400' : 'stroke-warning-400'} />
        <line x1="250" x2="274" y1={T_Y(ROOM)} y2={T_Y(ROOM)} strokeDasharray="3 2" className="stroke-content-muted" />
        <text x="250" y={T_Y(ROOM) + 4} textAnchor="end" fontSize="11" className="fill-content-muted">room</text>
        <text x="274" y={T_Y(s.melts) + 4} fontSize="12" fontWeight="600" className="fill-content-primary">{String(state.melts).replace('-', '−')} °C</text>
        <text x="262" y="193" textAnchor="middle" fontSize="11" className="fill-content-muted">melts at</text>
      </svg>
      <Slider label="C=C double bonds per tail" value={db} text={db} min="0" max="3" step="1" onChange={setDb} />
      <p className="text-body-sm text-content-secondary mt-2" aria-live="polite">
        <strong className="text-content-primary">{state.name} ({state.acid}): {solid ? 'solid' : 'liquid'} at room temperature.</strong> {state.note}
      </p>
      <p className="text-caption text-content-muted mt-1">All four have 18 carbons. The double bonds are cis, as in most natural fats; trans double bonds barely bend the tail.</p>
    </SimCard>
  );
}
