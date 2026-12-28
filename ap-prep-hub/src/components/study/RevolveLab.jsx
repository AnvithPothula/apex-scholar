import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * Solids of revolution (AP Calculus 8.9–8.12): spin a region around a line and look at one disc or washer. Original to Apex.
 * `dir` is the direction of the axis and of the integral, `k` is where the axis is, `side` says on which side of it the region lies (+1 above
 * or right). R and r are the outer and inner radius, and `sq` is the exact integral of R² − r².
 */
const root = Math.sqrt;
export const SPINS = {
  under: {
    label: tex`Under \(y = \sqrt{x}\)`,
    axes: [
      { id: 'y0', label: tex`\(y = 0\)`, dir: 'x', k: 0, side: 1, to: 4, R: root, r: () => 0, Rt: '\\sqrt{x}', sq: (x) => x * x / 2, pi: '8\\pi' },
      { id: 'y-1', label: tex`\(y = -1\)`, dir: 'x', k: -1, side: 1, to: 4, R: (x) => root(x) + 1, r: () => 1, Rt: '\\sqrt{x} + 1', rt: '1', sq: (x) => x * x / 2 + (4 / 3) * x ** 1.5, pi: '\\frac{56\\pi}{3}' },
      { id: 'y3', label: tex`\(y = 3\)`, dir: 'x', k: 3, side: -1, to: 4, R: () => 3, r: (x) => 3 - root(x), Rt: '3', rt: '3 - \\sqrt{x}', sq: (x) => 4 * x ** 1.5 - x * x / 2, pi: '24\\pi' },
      { id: 'x0', label: tex`\(x = 0\)`, dir: 'y', k: 0, side: 1, to: 2, R: () => 4, r: (y) => y * y, Rt: '4', rt: 'y^2', sq: (y) => 16 * y - y ** 5 / 5, pi: '\\frac{128\\pi}{5}' },
      { id: 'x4', label: tex`\(x = 4\)`, dir: 'y', k: 4, side: -1, to: 2, R: (y) => 4 - y * y, r: () => 0, Rt: '4 - y^2', sq: (y) => 16 * y - (8 / 3) * y ** 3 + y ** 5 / 5, pi: '\\frac{256\\pi}{15}' },
    ],
  },
  above: {
    label: tex`Between \(y = \sqrt{x}\) and \(y = 2\)`,
    axes: [
      { id: 'y2', label: tex`\(y = 2\)`, dir: 'x', k: 2, side: -1, to: 4, R: (x) => 2 - root(x), r: () => 0, Rt: '2 - \\sqrt{x}', sq: (x) => 4 * x - (8 / 3) * x ** 1.5 + x * x / 2, pi: '\\frac{8\\pi}{3}' },
      { id: 'y0', label: tex`\(y = 0\)`, dir: 'x', k: 0, side: 1, to: 4, R: () => 2, r: root, Rt: '2', rt: '\\sqrt{x}', sq: (x) => 4 * x - x * x / 2, pi: '8\\pi' },
      { id: 'x0', label: tex`\(x = 0\)`, dir: 'y', k: 0, side: 1, to: 2, R: (y) => y * y, r: () => 0, Rt: 'y^2', sq: (y) => y ** 5 / 5, pi: '\\frac{32\\pi}{5}' },
    ],
  },
};
const PRESETS = { disc: ['under', 'y0'], other: ['above', 'y2'], washer: ['above', 'y0'], shifted: ['under', 'y-1'], vertical: ['above', 'x0'] };
const TILT = 0.26; // how much a circle seen from the side is squashed

export default function RevolveLab({ preset = 'disc' }) {
  const start = PRESETS[preset] || PRESETS.disc;
  const [regionId, setRegion] = useState(start[0]);
  const [axisId, setAxis] = useState(start[1]);
  const [turn, setTurn] = useState(360);
  const play = usePlay(turn, setTurn, { min: 0, max: 360, seconds: 4 });
  const region = SPINS[regionId];
  const c = region.axes.find((q) => q.id === axisId) || region.axes[0];
  const [part, setPart] = useState(0.6); // where the slice is, as a share of the interval
  const v = part * c.to;
  const washer = Boolean(c.rt);
  const [R, r] = [c.R(v), c.r(v)];

  const us = Array.from({ length: 49 }, (_, i) => (c.to * i) / 48);
  const wide = Math.max(...us.map(c.R));
  const across = [c.k - wide - 0.5, c.k + wide + 0.5];
  const along = c.dir === 'x' ? [-1.3, 5.4] : [-1.5, 3.4];
  const [wx, wy] = c.dir === 'x' ? [along, across] : [across, along];
  const p = makePlot(wx, wy, 320, (320 * (wy[1] - wy[0])) / (wx[1] - wx[0]));
  /** The point at u along the axis, rho away from it, after turning by phi degrees. */
  const at = (u, rho, phi) => {
    const a = (phi * Math.PI) / 180;
    const [far, shift] = [c.k + c.side * rho * Math.cos(a), TILT * rho * Math.sin(a)];
    const [x, y] = c.dir === 'x' ? [u + shift, far] : [far, u + shift];
    return `${p.X(x).toFixed(1)},${p.Y(y).toFixed(1)}`;
  };
  const line = (pts) => `M${pts.join('L')}`;
  const angles = (to) => { const n = Math.max(1, Math.ceil(to / 7.5)); return Array.from({ length: n + 1 }, (_, i) => (to * i) / n); };
  const ring = (u, rho) => line(angles(turn).map((phi) => at(u, rho, phi)));
  const sheet = (phi) => `${line([...us.map((u) => at(u, c.R(u), phi)), ...[...us].reverse().map((u) => at(u, c.r(u), phi))])}Z`;
  const slice = turn === 360 && r > 0
    ? `${ring(v, R)}Z ${ring(v, r)}Z`
    : `${line([...angles(turn).map((phi) => at(v, R, phi)), ...angles(turn).reverse().map((phi) => at(v, r, phi))])}Z`;
  const total = Math.PI * c.sq(c.to);
  const pick = (next) => { setRegion(next); setAxis(SPINS[next].axes[0].id); };
  const scale = 52 / wide;
  return (
    <SimCard title="spin a region">
      <p className="mb-2 text-body-sm text-content-secondary">{rich(tex`Region, from \(x = 0\) to \(x = 4\)`)}</p>
      <Picker label="Region" list={Object.entries(SPINS).map(([id, q]) => ({ id, label: q.label }))} id={regionId} onPick={pick} />
      <p className="mb-2 text-body-sm text-content-secondary">Spin it around the line</p>
      <Picker label="Axis" list={region.axes} id={c.id} onPick={setAxis} />
      <div className="grid gap-3 wide:grid-cols-[2fr_1fr] items-center">
        <Plot p={p} size="max-w-sm" label={`The region turned by ${num(turn, 0)} degrees around its axis. The slice at ${c.dir} = ${num(v)} is a ${washer ? 'washer' : 'disc'}`}>
          {us.filter((_, i) => i % 3 === 0).map((u) => (
            <g key={u} fill="none" strokeWidth="1">
              <path d={ring(u, c.R(u))} className="stroke-primary-400/50" />
              {washer && <path d={ring(u, c.r(u))} className="stroke-error-400/50" />}
            </g>
          ))}
          <path d={sheet(0)} className="fill-primary-500/40 stroke-primary-400" strokeWidth="2" />
          <path d={sheet(turn)} className="fill-primary-500/20 stroke-primary-400" strokeWidth="1.5" />
          <path d={slice} fillRule="evenodd" className="fill-warning-500/60 stroke-warning-400" strokeWidth="1.5" />
          {c.dir === 'x'
            ? <line x1="0" x2={p.w} y1={p.Y(c.k)} y2={p.Y(c.k)} strokeWidth="2" strokeDasharray="6 4" className="stroke-content-primary" />
            : <line y1="0" y2={p.h} x1={p.X(c.k)} x2={p.X(c.k)} strokeWidth="2" strokeDasharray="6 4" className="stroke-content-primary" />}
        </Plot>
        <svg viewBox="0 0 160 150" className="w-full max-w-[12rem] mx-auto block" role="img" aria-label={`The slice from the front: outer radius ${num(R)}${washer ? `, inner radius ${num(r)}` : ''}`}>
          <path d={[R, r].map((q) => `M${80 - q * scale},60a${q * scale},${q * scale} 0 1 0 ${2 * q * scale},0a${q * scale},${q * scale} 0 1 0 ${-2 * q * scale},0Z`).join('')} fillRule="evenodd" strokeWidth="1.5" className="fill-warning-500/40 stroke-warning-400" />
          <line x1="80" y1="60" x2={80 + R * scale * 0.866} y2={60 - R * scale * 0.5} strokeWidth="2" className="stroke-primary-400" />
          {washer && <line x1="80" y1="60" x2={80 - r * scale * 0.866} y2={60 - r * scale * 0.5} strokeWidth="2" className="stroke-error-400" />}
          <circle cx="80" cy="60" r="2.5" className="fill-content-primary" />
          <text x="80" y="140" fontSize="13" textAnchor="middle" className="fill-content-primary">R = {num(R)}{washer ? `, r = ${num(r)}` : ''}</text>
        </svg>
      </div>
      <Legend items={[['bg-primary-400', washer ? tex`outer radius \(R\)` : tex`radius \(R\)`], ...(washer ? [['bg-error-400', tex`inner radius \(r\)`]] : []), ['bg-warning-400', 'one slice']]} />
      <Slider label="Turn" value={turn} text={`${num(turn, 0)}°`} play={play} min="0" max="360" step="5" onChange={setTurn} />
      <Slider label={tex`Slice at \(${c.dir}\)`} value={v} text={num(v)} min="0" max={c.to} step={c.to / 80} onChange={(n) => setPart(n / c.to)} />
      <Readout playing={play.playing} rows={[
        [washer ? 'Outer radius' : 'Radius', tex`\(R = ${c.Rt}\)`],
        ...(washer ? [['Inner radius', tex`\(r = ${c.rt}\)`]] : []),
        ['Area of this slice', `${num(R * R - r * r)}π`],
        ['Set up', washer ? tex`\(\pi\int_0^${c.to} (R^2 - r^2)\,d${c.dir}\)` : tex`\(\pi\int_0^${c.to} R^2\,d${c.dir}\)`],
        ['Whole volume', tex`\(${c.pi} \approx ${num(total)}\)`],
      ]}>
        <p>{washer
          ? 'There is a gap between the region and the axis, so each slice has a hole. Square each radius first, then subtract.'
          : 'The region touches the axis along its whole length, so each slice is a full disc.'}</p>
        <p>{c.dir === 'x' ? rich(tex`The axis is horizontal, so the slices are upright and you integrate with \(dx\).`) : rich(tex`The axis is vertical, so the slices lie flat and you integrate with \(dy\). Write \(y = \sqrt{x}\) as \(x = y^2\).`)}</p>
      </Readout>
    </SimCard>
  );
}
