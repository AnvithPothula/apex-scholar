import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, tex, useSmooth } from './plot';

// Two vectors: sum, dot product and angle, AP Precalculus 4.8. Original to
// Apex; McCreary's "Pre-Calculus" ch. 22 suggests a similar playground.

export const VIEWS = [{ id: 'sum', label: 'Add' }, { id: 'angle', label: 'Dot product and angle' }];

/** Sum, magnitudes, dot product and angle in degrees (null if either is the zero vector). Exported for tests. */
export function vectors([a, b], [c, d]) {
  const mu = Math.hypot(a, b);
  const mv = Math.hypot(c, d);
  const dot = a * c + b * d;
  return {
    sum: [a + c, b + d], mu, mv, msum: Math.hypot(a + c, b + d), dot,
    angle: mu && mv ? (Math.acos(Math.max(-1, Math.min(1, dot / (mu * mv)))) * 180) / Math.PI : null,
  };
}

/** An arrow from `from` to `to` in plot coordinates; nothing for a zero vector. */
export function Arrow({ p, from = [0, 0], to, stroke, fill, dash }) {
  const [x1, y1, x2, y2] = [p.X(from[0]), p.Y(from[1]), p.X(to[0]), p.Y(to[1])];
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
  const s = Math.min(10, len);
  const [bx, by] = [x2 - ux * s, y2 - uy * s];
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} strokeWidth="2.5" strokeDasharray={dash} className={stroke} />
      <polygon points={`${x2},${y2} ${bx - uy * 4.5},${by + ux * 4.5} ${bx + uy * 4.5},${by - ux * 4.5}`} className={fill} />
    </g>
  );
}

const p = makePlot([-10.5, 10.5], [-8.5, 8.5], 320, 259);
const pair = ([a, b]) => tex`\(\langle ${num(a)}, ${num(b)} \rangle\)`;

export default function VectorLab({ preset = 'sum' }) {
  const [view, setView] = useState(VIEWS.some((v) => v.id === preset) ? preset : 'sum');
  const [a, setA] = useState(4);
  const [b, setB] = useState(1);
  const [c, setC] = useState(-1);
  const [d, setD] = useState(3);
  const r = vectors([a, b], [c, d]);
  const s = useSmooth({ a, b, c, d });
  const [u, v] = [[s.a, s.b], [s.c, s.d]];
  const tip = [s.a + s.c, s.b + s.d];
  // The arc between the vectors, 2 units out.
  const [tu, tv] = [Math.atan2(s.b, s.a), Math.atan2(s.d, s.c)];
  const turn = ((tv - tu + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
  const arc = Array.from({ length: 31 }, (_, i) => tu + (turn * i) / 30).map((q, i) => `${i ? 'L' : 'M'}${p.X(1.8 * Math.cos(q)).toFixed(1)},${p.Y(1.8 * Math.sin(q)).toFixed(1)}`).join('');
  const zero = r.angle === null;
  return (
    <SimCard title="two vectors">
      <Picker label="View" list={VIEWS} id={view} onPick={setView} />
      <Plot p={p} size="max-w-lg" label={`u = ${pair([a, b])}, v = ${pair([c, d])}, ${view === 'sum' ? `sum ${pair(r.sum)}` : `dot product ${num(r.dot)}`}`}>
        {view === 'sum' && <>
          <Arrow p={p} from={u} to={tip} stroke="stroke-warning-400" fill="fill-warning-400" dash="4 3" />
          <Arrow p={p} to={tip} stroke="stroke-success-400" fill="fill-success-400" />
        </>}
        {view === 'angle' && !zero && <path d={arc} fill="none" strokeWidth="2" className="stroke-content-primary" />}
        <Arrow p={p} to={u} stroke="stroke-info-400" fill="fill-info-400" />
        <Arrow p={p} to={v} stroke="stroke-warning-400" fill="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-info-400', tex`\(\vec{u}\)`], ['bg-warning-400', view === 'sum' ? tex`\(\vec{v}\) (dashed: moved to the head of \(\vec{u}\))` : tex`\(\vec{v}\)`], ...(view === 'sum' ? [['bg-success-400', tex`\(\vec{u} + \vec{v}\)`]] : [])]} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label={tex`\(\vec{u}\): horizontal`} value={a} text={num(a)} min={-5} max={5} step={1} onChange={setA} />
        <Slider label={tex`\(\vec{u}\): vertical`} value={b} text={num(b)} min={-4} max={4} step={1} onChange={setB} />
        <Slider label={tex`\(\vec{v}\): horizontal`} value={c} text={num(c)} min={-5} max={5} step={1} onChange={setC} />
        <Slider label={tex`\(\vec{v}\): vertical`} value={d} text={num(d)} min={-4} max={4} step={1} onChange={setD} />
      </div>
      {view === 'sum' ? (
        <Readout rows={[[tex`\(\vec{u}\) and \(\vec{v}\)`, `${pair([a, b])}, ${pair([c, d])}`], [tex`\(\vec{u} + \vec{v}\)`, pair(r.sum)], [tex`Magnitudes of \(\vec{u}\) and \(\vec{v}\)`, `${num(r.mu)}, ${num(r.mv)}`], [tex`Magnitude of \(\vec{u} + \vec{v}\)`, num(r.msum)]]}>
          <p>{zero ? 'Adding the zero vector changes nothing.' : Math.abs(r.mu + r.mv - r.msum) < 1e-9 ? 'The vectors point the same way, so the magnitudes add.' : 'Add the components. The magnitudes don’t add, because the vectors point different ways.'}</p>
        </Readout>
      ) : (
        <Readout rows={[[tex`\(\vec{u} \cdot \vec{v}\)`, tex`\((${num(a)})(${num(c)}) + (${num(b)})(${num(d)}) = ${num(r.dot)}\)`], [tex`Magnitudes of \(\vec{u}\) and \(\vec{v}\)`, `${num(r.mu)}, ${num(r.mv)}`], ['Angle between them', zero ? 'undefined' : `${num(r.angle, 1)}°`]]}>
          <p>{zero ? 'The zero vector has no direction, so there is no angle.' : r.dot === 0 ? 'The dot product is 0, so the vectors are perpendicular.' : r.dot > 0 ? 'The dot product is positive, so the angle is less than 90°.' : 'The dot product is negative, so the angle is more than 90°.'}</p>
        </Readout>
      )}
    </SimCard>
  );
}
