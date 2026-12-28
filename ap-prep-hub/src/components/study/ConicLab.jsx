import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex, useSmooth } from './plot';

// Conic sections in standard form, AP Precalculus 4.6. The course leaves out
// foci, so the sim does too. Original to Apex.

export const CONICS = [
  { id: 'ellipse', label: 'Ellipse' },
  { id: 'hyperbola-x', label: 'Hyperbola, left and right' },
  { id: 'hyperbola-y', label: 'Hyperbola, up and down' },
  { id: 'parabola-y', label: 'Parabola, up or down' },
  { id: 'parabola-x', label: 'Parabola, left or right' },
];

const minus = (v, h) => (h === 0 ? v : `(${v} ${h > 0 ? '−' : '+'} ${num(Math.abs(h))})`);
const sq = (v, h) => `${minus(v, h)}^2`;
const line = (m, h, k) => tex`y ${k === 0 ? '' : `${k > 0 ? '−' : '+'} ${num(Math.abs(k))} `}= \pm{}${num(m)}${h === 0 ? 'x' : minus('x', h)}`;

/** Equation and key features. Exported for tests. */
export function conic({ kind, h, k, a, b }) {
  const over = (v, o, r) => (r === 1 ? sq(v, o) : tex`\dfrac{${sq(v, o)}}{${num(r * r)}}`);
  const X = over('x', h, a);
  const Y = over('y', k, b);
  const at = `(${num(h)}, ${num(k)})`;
  const pair = (p, q) => `(${num(p[0])}, ${num(p[1])}) and (${num(q[0])}, ${num(q[1])})`;
  if (kind === 'ellipse') return { eq: tex`\(${X} + ${Y} = 1\)`, rows: [['Center', at], [tex`Horizontal radius \(a\)`, num(a)], [tex`Vertical radius \(b\)`, num(b)]], note: a === b ? tex`\(a = b\), so this ellipse is a circle.` : tex`It is wider ${a > b ? 'left to right' : 'top to bottom'} because \(${a > b ? 'a' : 'b'}\) is larger.` };
  if (kind === 'hyperbola-x') return { eq: tex`\(${X} − ${Y} = 1\)`, rows: [['Center', at], ['Vertices', pair([h - a, k], [h + a, k])], ['Asymptotes', tex`\(${line(b / a, h, k)}\)`]], note: tex`The \(x\) term is positive, so the branches open left and right.` };
  if (kind === 'hyperbola-y') return { eq: tex`\(${Y} − ${X} = 1\)`, rows: [['Center', at], ['Vertices', pair([h, k - b], [h, k + b])], ['Asymptotes', tex`\(${line(b / a, h, k)}\)`]], note: tex`The \(y\) term is positive, so the branches open up and down.` };
  const c = `${a < 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : num(Math.abs(a))}`;
  const lhs = (v, o) => (o === 0 ? v : `${v} ${o > 0 ? '−' : '+'} ${num(Math.abs(o))}`);
  return kind === 'parabola-y'
    ? { eq: tex`\(${lhs('y', k)} = ${c}${sq('x', h)}\)`, rows: [['Vertex', at], ['Opens', a > 0 ? 'up' : 'down'], ['Line of symmetry', tex`\(x = ${num(h)}\)`]], note: tex`\(x\) is squared, so it opens up or down.` }
    : { eq: tex`\(${lhs('x', h)} = ${c}${sq('y', k)}\)`, rows: [['Vertex', at], ['Opens', a > 0 ? 'right' : 'left'], ['Line of symmetry', tex`\(y = ${num(k)}\)`]], note: tex`\(y\) is squared, so it opens left or right. It fails the vertical line test.` };
}

const p = makePlot([-10.5, 10.5], [-8.5, 8.5], 320, 259);
const flip = { X: (v) => p.Y(v), Y: (v) => p.X(v), x: p.y, y: p.x }; // draws x as a function of y
const swap = (d) => d.replace(/([ML])([-\d.]+),([-\d.]+)/g, '$1$3,$2');

export default function ConicLab({ preset = 'ellipse' }) {
  const [kind, setKind] = useState(CONICS.some((c) => c.id === preset) ? preset : 'ellipse');
  const [h, setH] = useState(1);
  const [k, setK] = useState(-1);
  const [a, setA] = useState(4);
  const [b, setB] = useState(2);
  const [c, setC] = useState(0.5);
  const parabola = kind.startsWith('parabola');
  const info = conic({ kind, h, k, a: parabola ? c : a, b });
  const s = useSmooth({ h, k, a, b, c });
  const root = (v) => (v < 0 ? NaN : Math.sqrt(v));
  let paths = [];
  if (kind === 'hyperbola-x') paths = [1, -1].map((o) => swap(curve(flip, (y) => s.h + o * s.a * Math.sqrt(1 + ((y - s.k) / s.b) ** 2))));
  if (kind === 'hyperbola-y') paths = [1, -1].map((o) => curve(p, (x) => s.k + o * s.b * root(1 + ((x - s.h) / s.a) ** 2)));
  if (kind === 'parabola-y') paths = [curve(p, (x) => s.k + s.c * (x - s.h) ** 2)];
  if (kind === 'parabola-x') paths = [swap(curve(flip, (y) => s.h + s.c * (y - s.k) ** 2))];
  const hyper = kind.startsWith('hyperbola');
  return (
    <SimCard title="conic sections">
      <Picker label="Conic" list={CONICS} id={kind} onPick={setKind} />
      <p className="text-body text-content-primary font-semibold text-center mb-2">{rich(info.eq)}</p>
      <Plot p={p} size="max-w-lg" label={`${CONICS.find((q) => q.id === kind).label}: ${info.eq}`}>
        {(kind === 'ellipse' || hyper) && <rect x={p.X(s.h - s.a)} width={p.X(s.a) - p.X(-s.a)} y={p.Y(s.k + s.b)} height={p.Y(-s.b) - p.Y(s.b)} fill="none" strokeDasharray="3 3" className="stroke-content-muted" />}
        {hyper && [1, -1].map((o) => <path key={o} d={curve(p, (x) => s.k + o * (s.b / s.a) * (x - s.h))} fill="none" strokeWidth="1.5" strokeDasharray="6 4" className="stroke-warning-400" />)}
        {kind === 'ellipse' && <ellipse cx={p.X(s.h)} cy={p.Y(s.k)} rx={p.X(s.a) - p.X(0)} ry={p.Y(0) - p.Y(s.b)} fill="none" strokeWidth="3" className="stroke-primary-400" />}
        {paths.map((d, i) => <path key={i} d={d} fill="none" strokeWidth="3" className="stroke-primary-400" />)}
        <circle cx={p.X(s.h)} cy={p.Y(s.k)} r="4.5" className="fill-content-primary" />
      </Plot>
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label={tex`\(h\)`} value={h} text={num(h)} min={-4} max={4} step={1} onChange={setH} />
        <Slider label={tex`\(k\)`} value={k} text={num(k)} min={-4} max={4} step={1} onChange={setK} />
        {parabola ? <Slider label={tex`\(a\)`} value={c} text={num(c)} min={-2} max={2} step={0.5} onChange={(v) => setC(v === 0 ? (c > 0 ? -0.5 : 0.5) : v)} /> : <>
          <Slider label={tex`\(a\)`} value={a} text={num(a)} min={1} max={5} step={1} onChange={setA} />
          <Slider label={tex`\(b\)`} value={b} text={num(b)} min={1} max={5} step={1} onChange={setB} />
        </>}
      </div>
      <Readout rows={info.rows}><p>{rich(info.note)}</p></Readout>
    </SimCard>
  );
}
