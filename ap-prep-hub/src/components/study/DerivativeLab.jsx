import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * The derivative two ways (AP Calculus 2.1–2.4): shrink h and the secant line
 * through (a, f(a)) and (a + h, f(a + h)) turns into the tangent line; sweep a
 * and the tangent's slope draws the graph of f′ underneath. |x| and ∛x show a
 * corner and a vertical tangent, where f is continuous but f′ does not exist.
 */
export const FUNCS = [
  { id: 'cubic', label: tex`\(f(x) = \frac{x^3}{3} - x\)`, f: (x) => x ** 3 / 3 - x, fp: (x) => x * x - 1, win: [[-3, 3], [-4, 4]], pwin: [-2, 6], a: 2 },
  { id: 'sin', label: tex`\(f(x) = \sin x\)`, f: Math.sin, fp: Math.cos, win: [[-4, 4], [-2, 2]], pwin: [-1.5, 1.5], a: 0 },
  { id: 'exp', label: tex`\(f(x) = e^x\)`, f: Math.exp, fp: Math.exp, win: [[-3, 2.5], [-1, 7]], pwin: [-1, 7], a: 0 },
  { id: 'abs', label: tex`\(f(x) = |x|\)`, f: Math.abs, fp: (x) => (x === 0 ? NaN : Math.sign(x)), win: [[-3, 3], [-1, 3]], pwin: [-2, 2], a: 0, bad: 'corner' },
  { id: 'root', label: tex`\(f(x) = \sqrt[3]{x}\)`, f: Math.cbrt, fp: (x) => (x === 0 ? NaN : 1 / (3 * Math.cbrt(x) ** 2)), win: [[-3, 3], [-2, 2]], pwin: [-1, 4], a: 0, bad: 'vertical' },
];

export function slopesAt(id, a, h) {
  const k = FUNCS.find((q) => q.id === id);
  const fp = k.fp(a);
  return { fa: k.f(a), fah: k.f(a + h), secant: (k.f(a + h) - k.f(a)) / h, tangent: Number.isFinite(fp) ? fp : null };
}

const H0 = 2;
const gapAt = (s) => H0 * 0.005 ** s; // s = 0 → h = 2; s = 1 → h = 0.01

export default function DerivativeLab({ preset = 'cubic' }) {
  const first = FUNCS.find((q) => q.id === preset) || FUNCS[0];
  const [id, setId] = useState(first.id);
  const [a, setA] = useState(first.a);
  const [s, setS] = useState(0);
  const [side, setSide] = useState(1);
  const k = FUNCS.find((q) => q.id === id);
  const lo = k.win[0][0] + 0.5;
  const hi = k.win[0][1] - 0.5;
  const shrink = usePlay(s, setS, { min: 0, max: 1, seconds: 5 });
  const setPoint = (v) => setA(Math.round(v * 20) / 20 || 0); // never −0
  const sweep = usePlay(a, setPoint, { min: lo, max: hi, seconds: 7 });
  const h = side * gapAt(s);
  const { fa, fah, secant, tangent } = slopesAt(id, a, h);
  const p = makePlot(k.win[0], k.win[1], 320, 210);
  const q = makePlot(k.win[0], k.pwin, 320, 130);
  const line = (m) => ({ x1: p.X(p.x[0]), y1: p.Y(fa + m * (p.x[0] - a)), x2: p.X(p.x[1]), y2: p.Y(fa + m * (p.x[1] - a)) });
  const pick = (next) => { shrink.stop(); sweep.stop(); setId(next); setA(FUNCS.find((f) => f.id === next).a); setS(0); };
  // f′ is drawn in two parts where it breaks at 0, so a corner's jump isn't joined up.
  const prime = (to) => (k.bad ? curve(q, k.fp, [q.x[0], Math.min(to, -1e-6)]) + (to > 0 ? curve(q, k.fp, [1e-6, to]) : '') : curve(q, k.fp, [q.x[0], to]));

  let note;
  if (tangent === null && k.bad === 'corner') note = tex`From the right every secant has slope \(1\); from the left every secant has slope \(-1\). The two sides disagree, so \(f'(0)\) does not exist, although \(f\) is continuous at 0. Switch sides to check.`;
  else if (tangent === null) note = tex`The secant slope grows without bound as \(h\) shrinks: the tangent at 0 is vertical, so \(f'(0)\) does not exist, although \(f\) is continuous there.`;
  else if (Math.abs(h) < 0.02) note = tex`With \(h = ${num(h, 3)}\), the secant and the tangent are almost the same line. The limit of the secant slopes is \(f'(${num(a)}) = ${num(tangent, 3)}\).`;
  else note = tex`The secant slope is an average rate of change. Shrink \(h\) and it closes in on the tangent slope, the instantaneous rate.`;

  return (
    <SimCard title="from secant to tangent">
      <Picker label="Function f" list={FUNCS} id={id} onPick={pick} />
      <Plot p={p} label={`${k.label} with the secant line from x = ${num(a)} to x = ${num(a + h, 3)}, slope ${num(secant, 3)}`}>
        <path d={curve(p, k.f)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
        {tangent !== null && <line {...line(tangent)} strokeWidth="2" strokeDasharray="6 4" className="stroke-content-primary" />}
        <line {...line(secant)} strokeWidth="2" className="stroke-warning-400" />
        <circle cx={p.X(a + h)} cy={p.Y(fah)} r="4.5" className="fill-warning-400" />
        <circle cx={p.X(a)} cy={p.Y(fa)} r="5" className="fill-content-primary" />
      </Plot>
      <p className="text-caption text-content-muted text-center mt-3 mb-1">{rich(tex`Slope of the tangent at each \(x\): the graph of \(f'\)`)}</p>
      <Plot p={q} yName="f′" label={`Graph of f′, drawn up to x = ${num(a)}`}>
        <path d={prime(q.x[1])} fill="none" strokeWidth="1.5" opacity="0.6" className="stroke-content-muted" />
        <path d={prime(a)} fill="none" strokeWidth="2.5" className="stroke-accent-400" />
        <line x1={q.X(a)} x2={q.X(a)} y1="0" y2={q.h} strokeDasharray="3 3" className="stroke-content-muted" />
        {tangent !== null && <circle cx={q.X(a)} cy={q.Y(tangent)} r="5" className="fill-accent-400" />}
      </Plot>
      <Legend items={[['bg-primary-400', tex`\(f\)`], ['bg-warning-400', 'secant'], ['bg-content-primary', 'tangent (dashed)'], ['bg-accent-400', tex`\(f'\)`]]} />
      <Slider label={tex`Shrink \(h\)`} value={s} text={num(h, 3)} play={shrink} min="0" max="1" step="0.01" onChange={setS} />
      <Slider label={tex`Point \(a\)`} value={a} text={num(a)} play={sweep} min={lo} max={hi} step="0.05" onChange={setPoint} />
      <div className="flex flex-wrap gap-2 mt-3" role="radiogroup" aria-label="Second point">
        {[[1, 'Second point on the right'], [-1, 'On the left']].map(([v, t]) => <button key={v} type="button" role="radio" aria-checked={side === v} onClick={() => setSide(v)} className={btn(side === v)}>{t}</button>)}
      </div>
      <Readout playing={shrink.playing || sweep.playing} rows={[
        [tex`\((a, f(a))\)`, `(${num(a)}, ${num(fa, 3)})`],
        [tex`\((a + h, f(a + h))\)`, `(${num(a + h, 3)}, ${num(fah, 3)})`],
        [tex`Secant slope \(\dfrac{f(a + h) - f(a)}{h}\)`, num(secant, 3)],
        [tex`Tangent slope \(f'(a)\)`, tangent === null ? 'does not exist' : num(tangent, 3)],
      ]}><p>{rich(note)}</p></Readout>
    </SimCard>
  );
}
