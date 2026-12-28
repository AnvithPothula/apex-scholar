import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * Area between two curves, one slice at a time (AP Calculus 8.4–8.6). Original to Apex.
 * A cut is one way to slice: `hi` and `lo` are the ends of the slice at v, `area` is the exact area from the start to v, and `signed`
 * is what you get without an absolute value. dir 'x' = upright slices (dx), 'y' = sideways slices (dy).
 */
export const REGIONS = {
  x: {
    label: 'Top and bottom', curves: tex`\(y = 4x - x^2\) and \(y = x\)`, x: [-0.6, 4.6], y: [-0.7, 4.7],
    lines: [[(t) => [t, 4 * t - t * t], -0.2, 4.2], [(t) => [t, t], -0.5, 4.5]],
    cuts: [{ dir: 'x', from: 0, to: 3, hi: (x) => 4 * x - x * x, lo: (x) => x, area: (x) => 1.5 * x * x - x ** 3 / 3, set: () => tex`\(\int_0^3 \left[(4x - x^2) - x\right]dx\)`, say: () => 'Each slice runs from the line up to the parabola. Its length is top minus bottom.' }],
  },
  y: {
    label: 'Right and left', curves: tex`\(x = y^2\) and \(x = y + 2\)`, x: [-0.8, 5], y: [-1.9, 2.9],
    lines: [[(t) => [t * t, t], -1.7, 2.2], [(t) => [t + 2, t], -1.8, 2.8]],
    cuts: [
      { dir: 'y', name: 'Sideways slices (dy)', from: -1, to: 2, hi: (y) => y + 2, lo: (y) => y * y, area: (y) => y * y / 2 + 2 * y - y ** 3 / 3 + 7 / 6, set: () => tex`\(\int_{-1}^2 \left[(y + 2) - y^2\right]dy\)`, say: () => 'Every sideways slice runs from the parabola to the line. Right minus left works for the whole region, so one integral is enough.' },
      {
        dir: 'x', name: 'Upright slices (dx)', from: 0, to: 4, hi: Math.sqrt, lo: (x) => (x < 1 ? -Math.sqrt(x) : x - 2),
        area: (x) => (x < 1 ? (4 / 3) * x ** 1.5 : (2 / 3) * x ** 1.5 - x * x / 2 + 2 * x - 5 / 6),
        set: (x) => (x < 1 ? tex`\(\int_0^1 \left[\sqrt{x} - (-\sqrt{x})\right]dx\)` : tex`\(\int_1^4 \left[\sqrt{x} - (x - 2)\right]dx\)`),
        say: (x) => (x < 1 ? 'Here both ends of the slice are on the parabola. The bottom changes at x = 1, so you need two integrals.' : 'Now the bottom of the slice is the line. You need this second integral, because the bottom changed at x = 1.'),
      },
    ],
  },
  cross: {
    label: 'Curves that cross', curves: tex`\(y = x^3 - 3x\) and \(y = x\)`, x: [-2.7, 2.7], y: [-3, 3],
    lines: [[(t) => [t, t ** 3 - 3 * t], -2.2, 2.2], [(t) => [t, t], -2.6, 2.6]],
    cuts: [{
      dir: 'x', from: -2, to: 2, hi: (x) => (x < 0 ? x ** 3 - 3 * x : x), lo: (x) => (x < 0 ? x : x ** 3 - 3 * x),
      signed: (x) => x ** 4 / 4 - 2 * x * x + 4, area: (x) => { const s = x ** 4 / 4 - 2 * x * x + 4; return x < 0 ? s : 8 - s; },
      set: (x) => (x < 0 ? tex`\(\int_{-2}^0 \left[(x^3 - 3x) - x\right]dx\)` : tex`\(\int_0^2 \left[x - (x^3 - 3x)\right]dx\)`),
      say: (x) => (x < 0 ? 'On the left, the cubic is on top.' : 'The curves crossed at x = 0, so now the line is on top. If you keep the old order, this half subtracts, and the total is 0.'),
    }],
  },
};

export default function AreaBetweenLab({ preset = 'x' }) {
  const [id, setId] = useState(REGIONS[preset] ? preset : 'x');
  const [way, setWay] = useState(0);
  const r = REGIONS[id];
  const cut = r.cuts[way];
  const [v, setV] = useState(cut.from + (cut.to - cut.from) * 0.4);
  const play = usePlay(v, setV, { min: cut.from, max: cut.to, seconds: 6 });
  const go = (next, w) => { const c = REGIONS[next].cuts[w]; play.stop(); setId(next); setWay(w); setV(c.from + (c.to - c.from) * 0.4); };
  const p = makePlot(r.x, r.y, 320, 266);
  const path = (list) => list.map(([x, y], i) => `${i ? 'L' : 'M'}${p.X(x).toFixed(1)},${p.Y(y).toFixed(1)}`).join('');
  const at = (u, w) => (cut.dir === 'x' ? [u, w] : [w, u]);
  const region = (from, to) => {
    const us = Array.from({ length: 121 }, (_, i) => from + ((to - from) * i) / 120);
    return `${path([...us.map((u) => at(u, cut.hi(u))), ...us.reverse().map((u) => at(u, cut.lo(u)))])}Z`;
  };
  const [hi, lo] = [cut.hi(v), cut.lo(v)];
  const [a, b] = [at(v, lo), at(v, hi)];
  const ends = cut.dir === 'x' ? ['Top', 'Bottom'] : ['Right', 'Left'];
  return (
    <SimCard title="area between curves">
      <Picker label="Region" list={Object.entries(REGIONS).map(([k, q]) => ({ id: k, label: q.label }))} id={id} onPick={(k) => go(k, 0)} />
      {r.cuts.length > 1 && <Picker label="Direction of the slices" list={r.cuts.map((c, i) => ({ id: i, label: c.name }))} id={way} onPick={(i) => go(id, i)} />}
      <p className="mb-2 text-body-sm text-content-secondary">{rich(r.curves)}</p>
      <Plot p={p} label={`The region between the curves, shaded up to ${cut.dir} = ${num(v)}. The slice there is ${num(hi - lo)} long`}>
        <path d={region(cut.from, cut.to)} className="fill-primary-500/15" />
        <path d={region(cut.from, v)} className="fill-primary-500/40" />
        {r.lines.map(([f, s, e], i) => <path key={i} d={path(Array.from({ length: 141 }, (_, j) => f(s + ((e - s) * j) / 140)))} fill="none" strokeWidth="2.5" className={i ? 'stroke-accent-400' : 'stroke-content-primary'} />)}
        <line x1={p.X(a[0])} y1={p.Y(a[1])} x2={p.X(b[0])} y2={p.Y(b[1])} strokeWidth="5" className="stroke-warning-400" />
      </Plot>
      <Legend items={[['bg-content-primary', r.curves.split(' and ')[0]], ['bg-accent-400', r.curves.split(' and ')[1]], ['bg-warning-400', 'one slice']]} />
      <Slider label={tex`Slice at \(${cut.dir}\)`} value={v} text={num(v)} play={play} min={cut.from} max={cut.to} step="0.05" onChange={setV} />
      <Readout playing={play.playing} rows={[
        [`${ends[0]} minus ${ends[1].toLowerCase()}`, `${num(hi)} − ${lo < 0 ? `(${num(lo)})` : num(lo)} = ${num(hi - lo)}`],
        ['Set up here', cut.set(v)],
        ['Area so far', num(cut.area(v))],
        ...(cut.signed ? [['Same order all the way', num(cut.signed(v))]] : []),
        ['Whole area', num(cut.area(cut.to))],
      ]}><p>{cut.say(v)}</p></Readout>
    </SimCard>
  );
}
