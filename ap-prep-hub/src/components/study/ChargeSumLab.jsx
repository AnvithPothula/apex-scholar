import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

// Potential or field of a charged ring, arc or rod, added up piece by piece. AP Physics C: E&M.
const kQ = 45; // k × 5 nC, in V·m
const R = 0.1; // ring radius, m
const L = 0.2; // rod length, m

/**
 * The four shapes the exam integrates. `pieces(n, d)` gives each piece's offset [x, y] from P plus its real distance;
 * `V` and `E` are the exact integrals.
 */
const SHAPES = {
  ring: {
    label: 'Ring, on its axis', dist: 'Distance from the center to P',
    // One flat view of a tilted ring: z only changes where the dot is drawn, and it always cancels.
    pieces: (n, d) => Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + (2 * Math.PI * i) / n; return { x: -d, y: R * Math.sin(a), z: R * Math.cos(a) }; }),
    V: (d) => kQ / Math.hypot(d, R), E: (d) => (kQ * d) / Math.hypot(d, R) ** 3,
    note: { V: 'Every piece is the same distance from P, so even one piece gives the exact answer.', E: 'The sideways parts cancel in pairs. Only the parts along the axis are left.' },
  },
  arc: {
    label: 'Half circle, at its center', dist: 'Radius',
    pieces: (n, d) => Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + (Math.PI * (i + 0.5)) / n; return { x: d * Math.cos(a), y: d * Math.sin(a), z: 0 }; }),
    V: (d) => kQ / d, E: (d) => (2 * kQ) / (Math.PI * d * d),
    note: { V: 'Every piece is one radius from P, so even one piece gives the exact answer.', E: 'The up and down parts cancel. Only the parts pointing away from the arc are left.' },
  },
  end: {
    label: 'Rod, past its end', dist: 'Distance from the end to P',
    pieces: (n, d) => Array.from({ length: n }, (_, i) => ({ x: -(d + (L * (i + 0.5)) / n), y: 0, z: 0 })),
    V: (d) => (kQ / L) * Math.log((d + L) / d), E: (d) => kQ / (d * (d + L)),
    note: { V: 'The pieces are at different distances, so you need many small pieces.', E: 'All the pieces push the same way, but the near ones push harder.' },
  },
  middle: {
    label: 'Rod, beside its middle', dist: 'Distance from the rod to P',
    pieces: (n, d) => Array.from({ length: n }, (_, i) => ({ x: -d, y: L * ((i + 0.5) / n - 0.5), z: 0 })),
    V: (d) => ((2 * kQ) / L) * Math.asinh(L / (2 * d)), E: (d) => kQ / (d * Math.hypot(d, L / 2)),
    note: { V: 'The pieces are at different distances, so you need many small pieces.', E: 'The up and down parts cancel. Only the parts pointing away from the rod are left.' },
  },
};

/** The sum over n equal pieces and the exact integral, at distance d in m. Exported for tests. */
export function chargeSum(shape, n, d) {
  const s = SHAPES[shape];
  const pieces = s.pieces(n, d).map((q) => ({ ...q, r: Math.hypot(q.x, q.y, q.z) }));
  const dq = kQ / n;
  const Ex = pieces.reduce((t, q) => t - (dq * q.x) / q.r ** 3, 0);
  const Ey = pieces.reduce((t, q) => t - (dq * q.y) / q.r ** 3, 0);
  return { pieces, V: pieces.reduce((t, q) => t + dq / q.r, 0), Ex, Ey, exactV: s.V(d), exactE: s.E(d) };
}

const VIEWS = [{ id: 'V', label: 'Potential' }, { id: 'E', label: 'Field' }];
const LIST = Object.entries(SHAPES).map(([id, { label }]) => ({ id, label }));
// Pixels per meter, and where P sits, for each drawing.
const VIEW = {
  ring: (d) => [660, 74 + d * 660], arc: () => [240, 165], end: (d) => [520, 14 + (L + d) * 520], middle: (d) => [660, 50 + d * 660],
};

export default function ChargeSumLab({ preset }) {
  const [view, setView] = useState(preset === 'field' ? 'E' : 'V');
  const [shape, setShape] = useState('ring');
  const [n, setN] = useState(4);
  const [d, setD] = useState(0.15);
  const s = chargeSum(shape, n, d);
  const [scale, px] = VIEW[shape](d);
  const at = (q) => [px + q.x * scale + (q.z / R) * 13, 85 - q.y * scale];
  const field = view === 'E';
  const sum = field ? Math.hypot(s.Ex, s.Ey) : s.V;
  const exact = field ? s.exactE : s.exactV;
  const off = exact ? Math.abs(sum / exact - 1) * 100 : 0;
  const near = Math.min(...s.pieces.map((q) => q.r));
  const far = Math.max(...s.pieces.map((q) => q.r));
  const cm = (v) => `${num(v * 100, 1)} cm`;
  const unit = field ? 'V/m' : 'V';
  const len = sum > 1e-6 ? 12 + 22 * Math.min(1, Math.sqrt(sum / 6000)) : 0; // square-root scale
  const angle = (-Math.atan2(s.Ey, s.Ex) * 180) / Math.PI;
  return (
    <SimCard title="Add up a charged object">
      <Picker label="What to add up" list={VIEWS} id={view} onPick={setView} />
      <div className="mt-2"><Picker label="Shape" list={LIST} id={shape} onPick={setShape} /></div>
      <svg viewBox="0 0 320 170" className="w-full max-w-md mx-auto block mt-3 rounded bg-base-900" role="img"
        aria-label={`${SHAPES[shape].label}, split into ${n} ${n === 1 ? 'piece' : 'pieces'}, with point P ${cm(d)} away`}>
        {shape === 'ring' && <ellipse cx={px - d * scale} cy="85" rx="13" ry={R * scale} fill="none" strokeWidth="5" className="stroke-base-750" />}
        {shape === 'arc' && <path d={`M${px} ${85 - d * scale} A${d * scale} ${d * scale} 0 0 0 ${px} ${85 + d * scale}`} fill="none" strokeWidth="5" className="stroke-base-750" />}
        {shape === 'end' && <path d={`M14 85h${L * scale}`} strokeWidth="6" className="stroke-base-750" />}
        {shape === 'middle' && <path d={`M50 ${85 - (L / 2) * scale}v${L * scale}`} strokeWidth="6" className="stroke-base-750" />}
        {s.pieces.map((q, i) => { const [x, y] = at(q); return <line key={`l${i}`} x1={x} y1={y} x2={px} y2="85" strokeWidth="1" opacity={n > 12 ? 0.35 : 0.8} className="stroke-content-muted" />; })}
        {s.pieces.map((q, i) => { const [x, y] = at(q); return <circle key={`c${i}`} cx={x} cy={y} r={n > 16 ? 3 : 5} className="fill-error-400" />; })}
        {field && len > 0 && (
          <path d={`M0 0h${len}m-6 -5l6 5l-6 5`} transform={`translate(${px} 85) rotate(${angle})`} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
        )}
        <circle cx={px} cy="85" r="4.5" className="fill-primary-400" />
        <text x={px} y="107" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-content-primary">P</text>
      </svg>
      <p className="mt-2 text-center text-caption text-content-muted">Total charge 5 nC. {shape === 'ring' ? 'Ring radius 10 cm, seen at an angle.' : shape === 'arc' ? 'P is at the center.' : 'Rod length 20 cm.'}{field ? ' The arrow is the field at P.' : ''}</p>
      <Slider label="Number of pieces" value={n} text={String(n)} onChange={setN} min={1} max={40} step={1} />
      <Slider label={SHAPES[shape].dist} value={d} text={cm(d)} onChange={setD} min={0.05} max={0.3} step={0.01} />
      <Readout rows={[
        ['Charge of each piece', `${num(5 / n, 2)} nC`],
        ['Distance from the pieces to P', far - near < 1e-6 ? cm(near) : `${cm(near)} to ${cm(far)}`],
        ['Sum of the pieces', `${num(sum, 0)} ${unit}`],
        ['Exact integral', `${num(exact, 0)} ${unit}`],
        ['Sum is off by', `${num(off, 1)}%`],
      ]}>
        <p>{SHAPES[shape].note[view]} {field ? 'Field is a vector, so directions matter.' : 'Potential is a scalar, so there are no directions to track.'}</p>
      </Readout>
    </SimCard>
  );
}
