import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num, rich, tex, usePlay } from './plot';

/**
 * Solids with known cross sections (AP Calculus 8.7–8.8): slices stand on a flat base, perpendicular to the x-axis. Original to Apex.
 * `s` is the length of a slice's base and `sq` is the exact integral of s² from the start to x, so the volume is k · sq.
 */
export const BASES = [
  { id: 'root', label: tex`Under \(y = \sqrt{x}\)`, from: 0, to: 4, lo: () => 0, s: Math.sqrt, sq: (x) => x * x / 2, side: tex`\(s = \sqrt{x}\)`, box: [0, 4, 0, 2] },
  { id: 'between', label: tex`Between \(y = 4x - x^2\) and \(y = x\)`, from: 0, to: 3, lo: (x) => x, s: (x) => 3 * x - x * x, sq: (x) => 3 * x ** 3 - 1.5 * x ** 4 + x ** 5 / 5, side: tex`\(s = 3x - x^2\)`, box: [0, 3, 0, 4] },
  { id: 'circle', label: tex`Circle \(x^2 + y^2 = 4\)`, from: -2, to: 2, lo: (x) => -Math.sqrt(Math.max(0, 4 - x * x)), s: (x) => 2 * Math.sqrt(Math.max(0, 4 - x * x)), sq: (x) => 16 * x - (4 / 3) * x ** 3 + 64 / 3, side: tex`\(s = 2\sqrt{4 - x^2}\)`, box: [-2, 2, -2, 2] },
];
const arc = Array.from({ length: 19 }, (_, i) => [0.5 + 0.5 * Math.cos((Math.PI * i) / 18), 0.5 * Math.sin((Math.PI * i) / 18)]);
// Outlines for a base of length 1, from (0, 0) to (1, 0). The area is k · s².
export const SHAPES = [
  { id: 'square', label: 'Square', k: 1, area: tex`\(A = s^2\)`, pts: [[0, 0], [1, 0], [1, 1], [0, 1]], say: 'A square’s height is the same as its base.' },
  { id: 'rectangle', label: 'Rectangle, half as tall', k: 0.5, area: tex`\(A = s \cdot \frac{s}{2}\)`, pts: [[0, 0], [1, 0], [1, 0.5], [0, 0.5]], say: 'The problem has to give you the height. Here it is half of the base.' },
  { id: 'equilateral', label: 'Equilateral triangle', k: Math.sqrt(3) / 4, area: tex`\(A = \frac{\sqrt{3}}{4}s^2\)`, pts: [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]], say: tex`The height is \(\frac{\sqrt{3}}{2}s\), and half of base times height gives this formula.` },
  { id: 'leg', label: 'Right triangle, leg on the base', k: 0.5, area: tex`\(A = \frac{1}{2}s^2\)`, pts: [[0, 0], [1, 0], [0, 1]], say: 'This is an isosceles right triangle. Both legs have length s.' },
  { id: 'hyp', label: 'Right triangle, hypotenuse on the base', k: 0.25, area: tex`\(A = \frac{1}{4}s^2\)`, pts: [[0, 0], [1, 0], [0.5, 0.5]], say: 'This is an isosceles right triangle with its longest side down. Its height is only half of s.' },
  { id: 'semicircle', label: 'Semicircle', k: Math.PI / 8, area: tex`\(A = \frac{\pi}{8}s^2\)`, pts: arc, say: tex`\(s\) is the diameter, so the radius is \(\frac{s}{2}\). Then \(\frac{1}{2}\pi\left(\frac{s}{2}\right)^2\) gives this formula.` },
];
export const volume = (base, shape, x = base.to) => shape.k * (base.sq(x) - base.sq(base.from));

// x runs down to the right, y runs up to the right, z is up. A slice with a bigger x is in front.
const [CA, SA, CB, SB] = [0.9, 0.36, 0.52, 0.42];
const flat = ([x, y, z]) => [x * CA + y * CB, x * SA - y * SB - z];

export default function CrossSectionLab({ preset = 'square' }) {
  const [baseId, setBase] = useState('root');
  const [shapeId, setShape] = useState(SHAPES.some((q) => q.id === preset) ? preset : 'square');
  const base = BASES.find((q) => q.id === baseId);
  const shape = SHAPES.find((q) => q.id === shapeId);
  const [x, setX] = useState(3);
  const play = usePlay(x, setX, { min: base.from, max: base.to, seconds: 6 });
  const pickBase = (id) => { const b = BASES.find((q) => q.id === id); play.stop(); setBase(id); setX(b.from + (b.to - b.from) * 0.7); };

  const tall = Math.max(...shape.pts.map((q) => q[1]));
  const steps = Array.from({ length: 61 }, (_, i) => base.from + ((base.to - base.from) * i) / 60);
  const face = (u) => shape.pts.map(([t, z]) => flat([u, base.lo(u) + t * base.s(u), z * base.s(u)]));
  const floor = [...steps.map((u) => flat([u, base.lo(u), 0])), ...[...steps].reverse().map((u) => flat([u, base.lo(u) + base.s(u), 0]))];
  const [x0, x1, y0, y1] = base.box;
  const xAxis = [flat([x0 - 0.3, 0, 0]), flat([x1 + 0.7, 0, 0])];
  const yAxis = [flat([0, y0 - 0.3, 0]), flat([0, y1 + 0.7, 0])];
  // Fit the whole solid (at its square-sided tallest for this shape) in the drawing.
  const all = [...floor, ...xAxis, ...yAxis, ...steps.flatMap((u) => face(u))];
  const [l, rr] = [Math.min(...all.map((q) => q[0])), Math.max(...all.map((q) => q[0]))];
  const [t, bb] = [Math.min(...all.map((q) => q[1])), Math.max(...all.map((q) => q[1]))];
  const k = Math.min(290 / (rr - l), 210 / (bb - t));
  const S = ([a, b]) => [(160 + (a - (l + rr) / 2) * k).toFixed(1), (120 + (b - (t + bb) / 2) * k).toFixed(1)];
  const poly = (pts) => pts.map((q) => S(q).join(',')).join(' ');
  const built = steps.filter((u) => u < x - 1e-9);
  const s = base.s(x);
  const u = 110; // the face-on drawing's base, for the longest slice
  const longest = Math.max(...steps.map(base.s));
  const w = (s / longest) * u;
  const end = (pt, name, dx, dy) => <text x={Number(S(pt)[0]) + dx} y={Number(S(pt)[1]) + dy} fontSize="13" fontStyle="italic" className="fill-content-muted">{name}</text>;
  return (
    <SimCard title="stand slices on a base">
      <p className="mb-2 text-body-sm text-content-secondary">Base of the solid</p>
      <Picker label="Base of the solid" list={BASES} id={baseId} onPick={pickBase} />
      <p className="mb-2 text-body-sm text-content-secondary">Shape of each slice</p>
      <Picker label="Shape of each slice" list={SHAPES} id={shapeId} onPick={setShape} />
      <div className="grid gap-3 wide:grid-cols-[2fr_1fr] items-end">
        <svg viewBox="0 0 320 240" className="w-full max-w-md mx-auto block" role="img" aria-label={`The solid built from ${num(base.from)} to ${num(x)} with ${shape.label.toLowerCase()} slices`}>
          <polygon points={poly(floor)} className="fill-content-muted/20 stroke-content-secondary" strokeWidth="1.5" />
          {[xAxis, yAxis].map(([a, b], i) => <line key={i} x1={S(a)[0]} y1={S(a)[1]} x2={S(b)[0]} y2={S(b)[1]} className="stroke-content-muted" />)}
          {built.map((v) => <polygon key={v} points={poly(face(v))} strokeWidth="0.75" className="fill-base-800 stroke-primary-400" />)}
          <polygon points={poly(face(x))} strokeWidth="2" className="fill-warning-500/60 stroke-warning-400" />
          {end(xAxis[1], 'x', 3, 8)}{end(yAxis[1], 'y', 2, -3)}
        </svg>
        <svg viewBox="0 0 160 150" className="w-full max-w-[12rem] mx-auto block" role="img" aria-label={`One slice seen from the front, ${num(s)} wide`}>
          <polygon points={shape.pts.map(([a, b]) => `${80 - w / 2 + a * w},${125 - b * w}`).join(' ')} strokeWidth="2" className="fill-warning-500/40 stroke-warning-400" />
          <text x="80" y="143" fontSize="13" textAnchor="middle" className="fill-content-primary">s = {num(s)}</text>
          {tall * u < 100 && <text x="80" y="14" fontSize="12" textAnchor="middle" className="fill-content-muted">one slice</text>}
        </svg>
      </div>
      <Slider label={tex`Slice at \(x\)`} value={x} text={num(x)} play={play} min={base.from} max={base.to} step="0.05" onChange={setX} />
      <Readout playing={play.playing} rows={[
        ['Base of the slice', base.side], ['Area of a slice', shape.area], ['Area of this slice', num(shape.k * s * s)],
        ['Volume so far', num(volume(base, shape, x))], ['Whole volume', num(volume(base, shape))],
      ]}><p>{rich(shape.say)}</p></Readout>
    </SimCard>
  );
}
