import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, curve, makePlot, num } from './plot';
import { Arrow } from './VectorLab';

/**
 * The Biot–Savart law as a sum (AP Physics C: E&M 12.3): a straight wire cut into pieces, or the field on the axis of a
 * loop. Original to Apex. Lengths in cm, current in A, fields in µT.
 */
const K = 10; // μ₀/4π, in µT·cm/A
/** A wire from −L to L, at distance d from the middle, cut into n equal pieces. */
export function straight({ I, L, d, n }) {
  const dx = (2 * L) / n;
  const pieces = Array.from({ length: n }, (_, i) => { const x = -L + (i + 0.5) * dx; return { x, dB: (K * I * dx * d) / (x * x + d * d) ** 1.5 }; });
  return { dx, pieces, sum: pieces.reduce((a, q) => a + q.dB, 0), exact: (K * I * 2 * L) / (d * Math.hypot(L, d)), long: (2 * K * I) / d };
}
/** On the axis of a loop of radius R, at distance z from the center. */
export const onAxis = ({ I, R, z }) => (2 * Math.PI * K * I * R * R) / (R * R + z * z) ** 1.5;

const X = (x) => 160 + x * 7; // the wire picture: 7 px for each cm
const axis = makePlot([-5, 25], [-9, 9], 320, 192);

function Straight() {
  const [L, setL] = useState(10);
  const [d, setD] = useState(4);
  const [n, setN] = useState(5);
  const I = 10;
  const s = straight({ I, L, d, n });
  const h = (dB) => (90 * dB * d * d) / (K * I * s.dx); // height of the bar, 90 px for a piece right beside the point
  return (
    <SimCard title="Add up the pieces of a wire">
      <svg viewBox="0 0 320 262" className="mx-auto mt-2 block w-full max-w-md" role="img" aria-label={`A wire ${2 * L} centimeters long, cut into ${n} pieces. The pieces add up to ${num(s.sum, 1)} microtesla at a point ${d} centimeters away.`}>
        {s.pieces.map((q, i) => (
          <g key={i}>
            <line x1={X(q.x)} y1="24" x2="160" y2={24 + d * 7} strokeWidth="1" opacity="0.5" className="stroke-content-muted" />
            <rect x={X(q.x - s.dx / 2) + 0.6} y="19" width={Math.max(0.8, s.dx * 7 - 1.2)} height="10" className="fill-warning-500" />
            <rect x={X(q.x - s.dx / 2) + 0.6} y={236 - h(q.dB)} width={Math.max(0.8, s.dx * 7 - 1.2)} height={h(q.dB)} opacity="0.75" className="fill-primary-500" />
          </g>
        ))}
        <path d={`M${Array.from({ length: 81 }, (_, i) => { const x = -L + (i * 2 * L) / 80; return `${X(x).toFixed(1)} ${(236 - 90 * (d / Math.hypot(x, d)) ** 3).toFixed(1)}`; }).join('L')}`} fill="none" strokeWidth="2" className="stroke-content-primary" />
        <text x="8" y="12" fontSize="12" className="fill-content-secondary">wire, 10 A to the right</text>
        <circle cx="160" cy={24 + d * 7} r="5" className="fill-primary-400" />
        <text x="170" y={30 + d * 7} fontSize="13" strokeWidth="4" paintOrder="stroke" className="fill-content-primary stroke-base-850">P</text>
        <line x1="14" x2="306" y1="236" y2="236" strokeWidth="1" className="stroke-content-muted" />
        <text x="160" y="254" textAnchor="middle" fontSize="12" className="fill-content-secondary">field at P from each piece</text>
      </svg>
      <Slider label="Number of pieces" value={n} text={String(n)} min={1} max={40} step={1} onChange={setN} />
      <Slider label="Length of the wire" value={2 * L} text={`${2 * L} cm`} min={4} max={40} step={2} onChange={(v) => setL(v / 2)} />
      <Slider label="Distance to P" value={d} text={`${d} cm`} min={2} max={10} step={1} onChange={setD} />
      <Readout rows={[
        ['Sum of the pieces', `${num(s.sum, 1)} µT`], ['Exact integral', `${num(s.exact, 1)} µT`], ['Infinitely long wire', `${num(s.long, 1)} µT`],
      ]}>
        <p>{Math.abs(s.sum / s.exact - 1) > 0.02 ? 'The pieces are too long: all of a piece is treated as if it were at its middle. Use more pieces.'
          : s.exact / s.long > 0.95 ? 'The sum matches the integral. The wire is so long that the formula for an infinite wire is almost right too.'
            : 'The sum matches the integral. The wire is short, so the field is weaker than the infinite-wire formula says.'}
        {' '}The field points into the page. Pieces near P count most.</p>
      </Readout>
    </SimCard>
  );
}

function Loop() {
  const [R, setR] = useState(5);
  const [z, setZ] = useState(6);
  const [I, setI] = useState(10);
  const B = onAxis({ I, R, z });
  const center = onAxis({ I, R, z: 0 });
  const p = axis;
  const g = makePlot([-5, 25], [-0.22, 1.15], 320, 130);
  const s = Math.hypot(R, z);
  const [ux, uy] = [(3.6 * R) / s, (3.6 * z) / s]; // dB from the top piece leans up, from the bottom piece down
  return (
    <SimCard title="The field on the axis of a loop">
      <svg viewBox="0 0 320 192" className="mx-auto mt-2 block w-full max-w-md" role="img" aria-label={`A loop of radius ${R} centimeters seen from the side. On its axis, ${z} centimeters from the center, the field is ${num(B, 1)} microtesla along the axis.`}>
        <line x1={p.X(-4)} x2={p.X(24.5)} y1={p.Y(0)} y2={p.Y(0)} strokeWidth="1" strokeDasharray="4 4" className="stroke-content-muted" />
        <ellipse cx={p.X(0)} cy={p.Y(0)} rx="13" ry={p.Y(0) - p.Y(R)} fill="none" strokeWidth="4" className="stroke-warning-500" />
        {[1, -1].map((k) => (
          <g key={k}>
            <line x1={p.X(0)} y1={p.Y(k * R)} x2={p.X(z)} y2={p.Y(0)} strokeWidth="1.2" strokeDasharray="2 3" className="stroke-content-secondary" />
            <circle cx={p.X(0)} cy={p.Y(k * R)} r="5" className="fill-warning-400" />
            <Arrow p={p} from={[z, 0]} to={[z + ux, k * uy]} stroke="stroke-info-400" fill="fill-info-400" />
          </g>
        ))}
        <Arrow p={p} from={[z, 0]} to={[z + (6 * B) / center + 0.6, 0]} stroke="stroke-primary-400" fill="fill-primary-400" />
        <circle cx={p.X(z)} cy={p.Y(0)} r="4.5" className="fill-content-primary" />
        <text x="316" y="14" textAnchor="end" fontSize="12" className="fill-content-secondary">loop, seen from the side</text>
      </svg>
      <Legend items={[['bg-info-400', 'top and bottom pieces (direction)'], ['bg-primary-400', 'total field']]} />
      <svg viewBox="0 0 320 130" className="mx-auto mt-2 block w-full max-w-md" role="img" aria-label="Graph of the field against the distance along the axis. It is largest at the center of the loop.">
        <line x1={g.X(-4)} x2={g.X(24.5)} y1={g.Y(0)} y2={g.Y(0)} strokeWidth="1" className="stroke-content-muted" />
        <path d={curve(g, (t) => onAxis({ I, R, z: t }) / center, [-4, 24], 90)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        <line x1={g.X(z)} x2={g.X(z)} y1={g.Y(0)} y2={g.Y(B / center)} strokeWidth="1.5" strokeDasharray="3 3" className="stroke-content-muted" />
        <circle cx={g.X(z)} cy={g.Y(B / center)} r="5" className="fill-primary-400" />
        <text x={g.X(9)} y={g.Y(0.95)} fontSize="12" className="fill-content-secondary">field along the axis</text>
        <text x={g.X(0)} y={g.Y(0) + 15} textAnchor="middle" fontSize="12" className="fill-content-secondary">center</text>
      </svg>
      <Slider label="Distance from the center" value={z} text={`${z} cm`} min={0} max={16} step={1} onChange={setZ} />
      <Slider label="Radius of the loop" value={R} text={`${R} cm`} min={3} max={8} step={1} onChange={setR} />
      <Slider label="Current" value={I} text={`${I} A`} min={2} max={20} step={2} onChange={setI} />
      <Readout rows={[
        ['Field at the point', `${num(B, 1)} µT`], ['Field at the center', `${num(center, 1)} µT`], ['Distance to every piece', `${num(s, 1)} cm`],
      ]}>
        <p>{z === 0 ? 'At the center, the field from every piece points along the axis, so nothing cancels.'
          : 'Every piece is equally far away. The parts at right angles to the axis cancel in pairs, and only the parts along the axis add up.'}</p>
      </Readout>
    </SimCard>
  );
}

export default function BiotSavartLab({ preset }) {
  return preset === 'loop' ? <Loop /> : <Straight />;
}
