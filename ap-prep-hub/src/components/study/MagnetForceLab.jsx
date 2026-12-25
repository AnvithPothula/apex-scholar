import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, btn, makePlot, num, usePlay } from './plot';
import { Arrow } from './VectorLab';

// A charge moving in a uniform magnetic field, with or without an electric field. AP Physics 2 (12.2) and Physics C: E&M (12.1). Original to Apex.
const BOX = { x: [0, 20], y: [-6, 6] }; // cm
/**
 * Position (cm), speed and velocity (10⁵ m/s) after t µs, starting from the origin moving right. q in e, m in proton masses, v in 10⁵ m/s,
 * B in T (+ is out of the page), E in kV/m (+ is up). Exact: a circle plus a steady drift. Exported for tests.
 */
export function at({ q, m, v, B, E = 0 }, t) {
  const v0 = 10 * v; // cm/µs
  const w = (95.8 * q * B) / m; // rad/µs
  if (Math.abs(w) < 1e-9) {
    const a = (9.58 * q * E) / m;
    return [v0 * t, 0.5 * a * t * t, Math.hypot(v0, a * t) / 10, v, (a * t) / 10];
  }
  const u = (0.1 * E) / B;
  const [vx, vy] = [u + (v0 - u) * Math.cos(w * t), -(v0 - u) * Math.sin(w * t)];
  return [u * t + ((v0 - u) / w) * Math.sin(w * t), -((v0 - u) / w) * (1 - Math.cos(w * t)), Math.hypot(vx, vy) / 10, vx / 10, vy / 10];
}
/** Do the two forces cancel, point the same way, or oppose each other? Exported for tests. */
export const compare = ({ v, B, E }) => (Math.abs(v * B - E / 100) < 1e-6 ? 'cancel' : v * B * E < 0 ? 'same' : 'oppose');
/** Radius in cm and time for one circle in µs. Exported for tests. */
export const orbit = ({ m, v, B }) => ({ r: (0.1044 * m * v) / Math.abs(B), T: (2 * Math.PI * m) / (95.8 * Math.abs(B)) });

const p = makePlot(BOX.x, BOX.y, 320, 192);
const marks = [2, 5, 8, 11, 14, 17].flatMap((x) => [-4.5, -1.5, 1.5, 4.5].map((y) => [p.X(x + 0.5), p.Y(y)]));

export default function MagnetForceLab({ preset }) {
  const both = preset === 'both';
  const [q, setQ] = useState(1);
  const [m, setM] = useState(1);
  const [v, setV] = useState(3);
  const [B, setB] = useState(-0.1);
  const [E, setE] = useState(both ? -10 : 0);
  const [f, setF] = useState(0.15);
  const s = { q, m, v, B, E };
  const o = orbit(s);
  // Start where the whole circle fits, if it can.
  const curls = Math.sign(-q * B);
  const start = both ? [0, 0] : [10, -5 * curls];
  const inside = ([x, y]) => x >= 0 && x <= 20 && Math.abs(y) <= 6;
  const place = (t) => { const a = at(s, t); return [a[0] + start[0], a[1] + start[1], ...a.slice(2)]; };
  let end = 0;
  while (end < (both || B === 0 ? 4 : Math.min(4, o.T)) && inside(place(end + 0.01))) end += 0.01;
  const closed = !both && B !== 0 && end >= o.T;
  const play = usePlay(f, setF, { min: 0, max: 1, seconds: 4 });
  const now = place(f * end);
  const [x, y, speed, vx, vy] = now;
  const line = (to) => Array.from({ length: 121 }, (_, i) => place((to * i) / 120)).map(([a, b], i) => `${i ? 'L' : 'M'}${p.X(a).toFixed(1)},${p.Y(b).toFixed(1)}`).join('');
  const tip = (dx, dy) => [x + dx, y + dy];
  const [FB, FE] = [v * Math.abs(B), Math.abs(E) / 100]; // at the start, both in 1.6 × 10⁻¹⁴ N
  const k = Math.min(9, 4.5 / Math.max(0.01, speed * Math.abs(B), FE)); // cm of arrow for each unit of force
  const straight = both && B !== 0 && compare(s) === 'cancel';
  const side = (n) => (n > 0 ? 'up' : 'down');
  const N = (f0) => `${num(16.02 * f0, 1)} × 10⁻¹⁵ N`;
  return (
    <SimCard title={both ? 'Electric and magnetic fields together' : 'A charge in a magnetic field'}>
      <svg viewBox="0 0 320 192" className="mx-auto block w-full max-w-md rounded bg-base-900" role="img"
        aria-label={`A ${q > 0 ? 'positive' : 'negative'} charge in a magnetic field ${B ? (B > 0 ? 'out of' : 'into') : 'of zero, no arrows into'} the page${closed ? `, moving in a circle of radius ${num(o.r, 1)} centimeters` : ''}`}>
        {B !== 0 && marks.map(([a, b]) => (B > 0
          ? <circle key={`${a},${b}`} cx={a} cy={b} r="2.2" className="fill-content-muted" opacity="0.6" />
          : <path key={`${a},${b}`} d={`M${a - 3.5} ${b - 3.5}l7 7m0 -7l-7 7`} strokeWidth="1.3" className="stroke-content-muted" opacity="0.6" />))}
        {both && E !== 0 && [-1, 1].map((n) => <text key={n} x="160" y={n > 0 ? 13 : 187} textAnchor="middle" fontSize="15" fontWeight="700" className={n * E < 0 ? 'fill-error-400' : 'fill-info-400'}>{(n * E < 0 ? '+ ' : '− ').repeat(9).trim()}</text>)}
        <path d={line(end)} fill="none" strokeWidth="1.5" strokeDasharray="3 4" className="stroke-content-muted" />
        <path d={line(f * end)} fill="none" strokeWidth="2.5" className="stroke-primary-500" />
        <Arrow p={p} from={[x, y]} to={tip(vx * 0.8, vy * 0.8)} stroke="stroke-content-primary" fill="fill-content-primary" />
        <Arrow p={p} from={[x, y]} to={tip(vy * q * B * k, -vx * q * B * k)} stroke="stroke-primary-400" fill="fill-primary-400" />
        {both && <Arrow p={p} from={[x, y]} to={tip(0, (q * E * k) / 100)} stroke="stroke-warning-400" fill="fill-warning-400" />}
        <circle cx={p.X(x)} cy={p.Y(y)} r="8" className={q > 0 ? 'fill-error-500' : 'fill-info-500'} />
        <path d={`M${p.X(x) - 4} ${p.Y(y)}h8${q > 0 ? 'm-4 -4v8' : ''}`} strokeWidth="2" className="stroke-base-950" />
      </svg>
      <Legend items={[['bg-content-primary', 'velocity'], ['bg-primary-400', 'magnetic force'], ...(both ? [['bg-warning-400', 'electric force']] : [])]} />
      <p className="mt-2 text-center text-caption text-content-muted">× is a field into the page. • is a field out of the page.</p>
      <Slider label="Time" value={f} text={`${num(f * end, 2)} µs`} play={play} onChange={setF} min={0} max={1} step={0.005} />
      <Slider label="Magnetic field" value={B} text={B ? `${num(Math.abs(B), 2)} T ${B > 0 ? 'out of' : 'into'} the page` : 'none'} onChange={setB} min={-0.2} max={0.2} step={0.02} />
      {both && <Slider label="Electric field" value={E} text={E ? `${num(Math.abs(E), 0)} kV/m ${side(E)}` : 'none'} onChange={setE} min={-60} max={60} step={2} />}
      <Slider label={both ? 'Starting speed' : 'Speed'} value={v} text={`${num(v, 1)} × 10⁵ m/s`} onChange={setV} min={1} max={5} step={0.5} />
      <Slider label="Mass" value={m} text={`${m} proton mass${m > 1 ? 'es' : ''}`} onChange={setM} min={1} max={4} step={1} />
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Charge">
        {[[1, 'Charge +e'], [-1, 'Charge −e']].map(([k, t]) => <button key={k} type="button" role="radio" aria-checked={q === k} onClick={() => setQ(k)} className={btn(q === k)}>{t}</button>)}
      </div>
      <Readout playing={play.playing} rows={both ? [
        ['Magnetic force at the start', B ? `${N(FB)} ${side(-q * B)}` : '0'],
        ['Electric force at the start', E ? `${N(FE)} ${side(q * E)}` : '0'],
        ['E ÷ B', B ? `${num(Math.abs(E / B) / 100, 1)} × 10⁵ m/s` : 'no magnetic field'],
        ['Speed now', `${num(speed, 1)} × 10⁵ m/s`],
      ] : [
        ['Magnetic force', B ? N(FB) : '0'],
        ['Radius of the circle', B ? `${num(o.r, 1)} cm` : 'straight line'],
        ['Time for one circle', B ? `${num(o.T, 2)} µs` : 'none'],
        ['Speed now', `${num(speed, 1)} × 10⁵ m/s`],
      ]}>
        <p>{both
          ? straight ? 'The two forces are equal and opposite, so the charge goes straight. This happens only when v = E ÷ B. Try another mass or the other charge: it still goes straight.'
            : !B || !E ? 'Only one field is on. Turn on both and find the values that let the charge go straight.'
              : compare(s) === 'same' ? 'Both forces point the same way. Reverse one of the fields so that they can cancel.'
                : `The ${FB > FE ? 'magnetic' : 'electric'} force is larger at the start, so the charge curves ${side(FB > FE ? -q * B : q * E)}.`
          : !B ? 'With no magnetic field there is no force, so the charge moves in a straight line.'
            : `The force is always perpendicular to the velocity. It turns the charge but does no work, so the speed never changes.${closed ? '' : ' This circle is too large for the box, so you see only part of it.'}`}</p>
      </Readout>
    </SimCard>
  );
}
