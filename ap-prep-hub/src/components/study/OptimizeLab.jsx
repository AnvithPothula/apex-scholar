import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * Optimization (AP Calculus 5.10–5.11): change one length, watch the shape and
 * the quantity being optimized, and find where its derivative changes sign.
 * Modeled on the Fencing, Box Volume and Can Optimizer MicroSims in Dan
 * McCreary's "Calculus" (CC BY-NC-SA 4.0), rebuilt as an Apex component.
 */
export const GOALS = [
  {
    id: 'fence', label: 'Fence by a river', goal: 'max', v: 'x', name: 'A', noun: 'Area', slider: tex`Width \(x\)`, unit: 'ft', out: 'ft²',
    f: (x) => 400 * x - 2 * x * x, fp: (x) => 400 - 4 * x, dom: [0, 200], best: 100, step: 1, start: 30, y: [-1500, 22500],
    set: tex`400 ft of fence, none needed along the river: length \(= 400 - 2x\), so \(A(x) = x(400 - 2x)\).`,
  },
  {
    id: 'box', label: 'Open box', goal: 'max', v: 'x', name: 'V', noun: 'Volume', slider: tex`Corner cut \(x\)`, unit: 'in', out: 'in³',
    f: (x) => x * (12 - 2 * x) ** 2, fp: (x) => 12 * (x - 2) * (x - 6), dom: [0, 6], best: 2, step: 0.05, start: 0.8, y: [-10, 145],
    set: tex`A 12 in square sheet with a square of side \(x\) cut from each corner, then folded up: \(V(x) = x(12 - 2x)^2\).`,
  },
  {
    id: 'can', label: 'Can with least metal', goal: 'min', v: 'r', name: 'S', noun: 'Surface area', slider: tex`Radius \(r\)`, unit: 'cm', out: 'cm²',
    f: (r) => 2 * Math.PI * r * r + 2000 / r, fp: (r) => 4 * Math.PI * r - 2000 / (r * r), dom: [2, 11], best: Math.cbrt(500 / Math.PI), step: 0.05, start: 3, y: [-70, 1150],
    set: tex`A closed can must hold 1000 cm³: \(h = \frac{1000}{\pi r^2}\), so \(S(r) = 2\pi r^2 + \frac{2000}{r}\).`,
  },
];

export function optimum(id, x) {
  const k = GOALS.find((q) => q.id === id);
  const at = Math.abs(x - k.best) <= k.step / 2 + 1e-9 ? k.best : x;
  const slope = at === k.best ? 0 : k.fp(at);
  return { x: at, value: k.f(at), slope, done: at === k.best };
}

const cls = 'stroke-primary-400 fill-primary-500';
function Shape({ id, x }) {
  const text = { fontSize: 13, className: 'fill-content-primary' };
  if (id === 'fence') {
    const s = 0.65; const w = (400 - 2 * x) * s; const h = x * s;
    return (
      <g>
        <rect x="0" y="0" width="320" height="16" className="fill-info-500" opacity="0.5" /><text x="8" y="13" fontSize="12" className="fill-content-primary">river</text>
        <rect x={160 - w / 2} y="16" width={w} height={h} className="fill-primary-500" opacity="0.2" />
        <path d={`M${160 - w / 2},16 V${16 + h} H${160 + w / 2} V16`} fill="none" strokeWidth="3" className="stroke-primary-400" />
        <text x="160" y={16 + h + 16} textAnchor="middle" {...text}>{num(400 - 2 * x)} ft by {num(x)} ft</text>
      </g>
    );
  }
  if (id === 'box') {
    const s = 10; const L = 120; const c = x * s; const b = L - 2 * c;
    // Folded: a front face and two receding edges, drawn at the same scale.
    const d = b * 0.4; const ox = 232 - (b + d) / 2; const oy = 118;
    return (
      <g>
        <rect x="16" y="16" width={L} height={L} fill="none" strokeWidth="1.5" className="stroke-content-muted" />
        <rect x={16 + c} y={16 + c} width={b} height={b} strokeWidth="1" strokeDasharray="4 3" className={cls} fillOpacity="0.2" />
        {[[0, 0], [L - c, 0], [0, L - c], [L - c, L - c]].map(([i, j]) => <rect key={`${i}-${j}`} x={16 + i} y={16 + j} width={c} height={c} className="fill-error-500" opacity="0.45" />)}
        <g strokeWidth="1.5" className={cls} fillOpacity="0.2">
          <path d={`M${ox + d},${oy - d} h${b} v${-c} h${-b} Z`} />
          <path d={`M${ox},${oy} l${d},${-d} v${-c} l${-d},${d} Z`} />
          <path d={`M${ox + b},${oy} l${d},${-d} v${-c} l${-d},${d} Z`} />
          <path d={`M${ox},${oy} h${b} v${-c} h${-b} Z`} />
        </g>
        <text x="76" y="154" textAnchor="middle" {...text}>flat sheet</text>
        <text x="232" y="154" textAnchor="middle" {...text}>{num(12 - 2 * x)} × {num(12 - 2 * x)} × {num(x)} in</text>
      </g>
    );
  }
  const h = 1000 / (Math.PI * x * x); const s = Math.min(6.5, 118 / h); const R = x * s; const H = h * s; const e = R * 0.28;
  const top = 78 - H / 2;
  return (
    <g strokeWidth="2" className={cls} fillOpacity="0.2">
      <path d={`M${160 - R},${top} v${H} a${R},${e} 0 0 0 ${2 * R},0 v${-H}`} />
      <ellipse cx="160" cy={top} rx={R} ry={e} />
      <text x="160" y="172" textAnchor="middle" stroke="none" fillOpacity="1" {...text}>radius {num(x)} cm, height {num(h)} cm</text>
    </g>
  );
}

export default function OptimizeLab({ preset = 'fence' }) {
  const [id, setId] = useState(GOALS.some((q) => q.id === preset) ? preset : 'fence');
  const k = GOALS.find((q) => q.id === id);
  const [raw, setX] = useState(k.start);
  const play = usePlay(raw, setX, { min: k.dom[0], max: k.dom[1], seconds: 7 });
  const r = optimum(id, raw);
  const x = play.playing ? raw : r.x;
  const p = makePlot([k.dom[1] * -0.04, k.dom[1] * 1.04], k.y, 320, 200);
  const pick = (next) => { play.stop(); setId(next); setX(GOALS.find((q) => q.id === next).start); };
  const up = r.slope > 0;
  const good = up === (k.goal === 'max');
  const span = (k.dom[1] - k.dom[0]) * 0.18;

  return (
    <SimCard title="optimization">
      <Picker label="Problem" list={GOALS} id={id} onPick={pick} />
      <p className="text-body-sm text-content-secondary mb-2">{rich(k.set)}</p>
      <div className="grid wide:grid-cols-2 gap-3 items-center">
        <svg viewBox="0 0 320 180" className="w-full max-w-md mx-auto block" role="img" aria-label={`The shape at ${k.v} = ${num(x)} ${k.unit}`}><Shape id={id} x={x} /></svg>
        <Plot p={p} xName={k.v} yName={`${k.name} (${k.out})`} yFmt={(v) => num(v, 0)} label={`${k.noun} ${k.name} against ${k.v}; ${num(k.f(x), 1)} at ${num(x)}`}>
          <path d={curve(p, k.f, k.dom)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
          <line x1={p.X(x - span)} x2={p.X(x + span)} y1={p.Y(k.f(x) - k.fp(x) * span)} y2={p.Y(k.f(x) + k.fp(x) * span)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />
          <circle cx={p.X(x)} cy={p.Y(k.f(x))} r="5.5" className={r.done ? 'fill-success-400' : 'fill-content-primary'} />
        </Plot>
      </div>
      <Slider label={k.slider} value={raw} text={`${num(x)} ${k.unit}`} play={play} min={k.dom[0]} max={k.dom[1]} step={k.step} onChange={setX} />
      <Readout playing={play.playing} rows={[
        [tex`${k.noun} \(${k.name}(${k.v})\)`, `${num(r.value, 1)} ${k.out}`],
        [tex`\(${k.name}'(${k.v})\)`, num(r.slope, 1)],
      ]}>
        <p>{rich(r.done
          ? tex`\(${k.name}' = 0\) here and changes from ${k.goal === 'max' ? 'positive to negative' : 'negative to positive'}. It is the only critical point inside the domain, so this is the absolute ${k.goal === 'max' ? 'maximum' : 'minimum'}.`
          : r.slope === 0 ? tex`\(${k.name}' = 0\) here too, but this is the end of the domain and nothing is left: \(${k.name}\) is 0, the minimum. That is why \(${k.name}' = 0\) alone proves nothing.`
          : tex`\(${k.name}'\) is ${up ? 'positive' : 'negative'}, so \(${k.name}\) is ${up ? 'increasing' : 'decreasing'}. A ${good ? 'larger' : 'smaller'} \(${k.v}\) is better.`)}</p>
      </Readout>
    </SimCard>
  );
}
