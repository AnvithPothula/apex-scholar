import React, { useState } from 'react';
import { Plot, Slider, btn, makePlot, rich, tex, usePlay, SimTitle } from './plot';

/**
 * Derivatives of inverse functions (AP Calculus 3.3–3.4): a point (a, f(a))
 * on f reflects to (f(a), a) on f⁻¹, and the tangent slopes there are
 * reciprocals: (f⁻¹)'(f(a)) = 1 / f'(a). Where f'(a) = 0 the inverse has a
 * vertical tangent. Idea from Dan McCreary's "Graphical Inverse Derivatives"
 * MicroSim (Calculus, CC BY-NC-SA 4.0), rebuilt here.
 */
export const FUNCS = [
  { id: 'cubic', label: tex`\(f(x) = x^3 + x\)`, inv: tex`\(f^{-1}\) (no simple formula)`, f: (x) => x ** 3 + x, fp: (x) => 3 * x * x + 1, range: [-1.2, 1.2], start: 1 },
  { id: 'exp', label: tex`\(f(x) = e^x\)`, inv: tex`\(f^{-1}(x) = \ln x\)`, f: Math.exp, fp: Math.exp, range: [-2, 1], start: 0 },
  { id: 'cube', label: tex`\(f(x) = x^3\)`, inv: tex`\(f^{-1}(x) = \sqrt[3]{x}\)`, f: (x) => x ** 3, fp: (x) => 3 * x * x, range: [-1.4, 1.4], start: 1 },
  { id: 'sin', label: tex`\(f(x) = \sin x\) from \(-\frac{\pi}{2}\) to \(\frac{\pi}{2}\)`, inv: tex`\(f^{-1}(x) = \arcsin x\)`, f: Math.sin, fp: Math.cos, range: [-1.5, 1.5], start: 0.5 },
];

export function inverseAt(id, a) {
  const k = FUNCS.find((q) => q.id === id);
  const fa = k.f(a), fpa = k.fp(a);
  return { fa, fpa, invSlope: Math.abs(fpa) < 1e-9 ? null : 1 / fpa };
}

const f2 = (v, d = 2) => { const r = Number(v.toFixed(d)); return (Object.is(r, -0) ? 0 : r).toFixed(d).replace('-', '−'); };
const W0 = -3.4, W1 = 3.4;
const PLOT = makePlot([W0, W1], [W0, W1], 280, 280);
const { X: sx, Y: sy } = PLOT;

// A tangent segment through (x, y) with slope m (null = vertical), 1.2 units each way.
const seg = (x, y, m) => {
  const [dx, dy] = m === null ? [0, 1.2] : [1.2 / Math.hypot(1, m), (1.2 * m) / Math.hypot(1, m)];
  return { x1: sx(x - dx), y1: sy(y - dy), x2: sx(x + dx), y2: sy(y + dy) };
};

export default function InverseLab() {
  const [id, setId] = useState('cubic');
  const k = FUNCS.find((q) => q.id === id);
  const [a, setA] = useState(k.start);
  const { fa, fpa, invSlope } = inverseAt(id, a);
  const play = usePlay(a, setA, { min: k.range[0], max: k.range[1], seconds: 7 });
  const pick = (next) => { play.stop(); setId(next); setA(FUNCS.find((q) => q.id === next).start); };

  const [r0, r1] = k.range;
  const ts = Array.from({ length: 161 }, (_, i) => r0 + ((r1 - r0) * i) / 160);
  const curve = (flip) => ts.map((t, i) => { const [x, y] = flip ? [k.f(t), t] : [t, k.f(t)]; return `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`; }).join(' ');

  let note;
  if (invSlope === null) note = tex`\(f'(${f2(a)}) = 0\), so \(\frac{1}{f'(a)}\) is undefined: \(f^{-1}\) has a vertical tangent at (${f2(fa)}, ${f2(a)}).`;
  else if (id === 'sin') note = tex`Check: \(\frac{d}{dx}\arcsin x = \frac{1}{\sqrt{1 - x^2}} =\) ${f2(1 / Math.sqrt(1 - fa * fa), 3)} at \(x =\) ${f2(fa)}.`;
  else if (id === 'exp') note = tex`Check: \(\frac{d}{dx}\ln x = \frac{1}{x} =\) ${f2(1 / fa, 3)} at \(x =\) ${f2(fa)}.`;
  else note = 'The slopes are reciprocals, so their product is always 1.';

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>inverse function slopes</SimTitle>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Function f">
        {FUNCS.map((q) => <button key={q.id} type="button" role="radio" aria-checked={id === q.id} onClick={() => pick(q.id)} className={btn(id === q.id)}>{rich(q.label)}</button>)}
      </div>
      <Plot p={PLOT} size="max-w-xs" label={`f and its inverse; slopes ${f2(fpa, 3)} and ${invSlope === null ? 'undefined' : f2(invSlope, 3)}`}>
          <line x1={sx(W0)} y1={sy(W0)} x2={sx(W1)} y2={sy(W1)} stroke="currentColor" strokeDasharray="4 4" className="text-content-muted" />
          <path d={curve(false)} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary-400" />
          <path d={curve(true)} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-accent-400" />
          <line {...seg(a, fa, fpa)} stroke="currentColor" strokeWidth="2" className="text-warning-400" />
          <line {...seg(fa, a, invSlope)} stroke="currentColor" strokeWidth="2" className="text-warning-400" />
          <line x1={sx(a)} y1={sy(fa)} x2={sx(fa)} y2={sy(a)} stroke="currentColor" strokeDasharray="2 3" className="text-content-muted" />
          <circle cx={sx(a)} cy={sy(fa)} r="5" fill="currentColor" className="text-primary-400" />
          <circle cx={sx(fa)} cy={sy(a)} r="5" fill="currentColor" className="text-accent-400" />
          <text x={sx(3.1)} y={sy(2.45)} textAnchor="middle" fontSize="12" className="fill-content-muted">y = x</text>
      </Plot>
      <p className="text-caption text-content-muted text-center mb-2">{rich(tex`Teal: \(f\). Blue: ${k.inv}. Amber: tangent lines.`)}</p>
      <Slider label={tex`Point \(a\)`} value={a} text={f2(a)} play={play} min={r0} max={r1} step="0.05" onChange={setA} />
      <div className="rounded bg-base-800 p-3 mt-3" aria-live={play.playing ? 'off' : 'polite'}>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2 text-body-sm mb-2">
          <span className="text-content-secondary">{rich(tex`On \(f\): \((a, f(a))\)`)}</span>
          <span className="font-semibold text-content-primary text-right">({f2(a)}, {f2(fa)})</span>
          <span className="text-content-secondary">{rich(tex`Slope \(f'(a)\)`)}</span>
          <span className="font-semibold text-content-primary text-right">{f2(fpa, 3)}</span>
          <span className="text-content-secondary">{rich(tex`On \(f^{-1}\): \((f(a), a)\)`)}</span>
          <span className="font-semibold text-content-primary text-right">({f2(fa)}, {f2(a)})</span>
          <span className="text-content-secondary">{rich(tex`Slope \((f^{-1})'(f(a)) = \dfrac{1}{f'(a)}\)`)}</span>
          <span className="font-semibold text-content-primary text-right">{invSlope === null ? 'undefined' : f2(invSlope, 3)}</span>
        </div>
        <p className="text-body-sm text-content-secondary">{rich(note)}</p>
      </div>
    </div>
  );
}
