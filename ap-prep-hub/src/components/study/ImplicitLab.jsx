import React, { useState } from 'react';
import { Plot, Slider, btn, makePlot, rich, tex, usePlay, SimTitle } from './plot';

/**
 * Implicit differentiation (AP Calculus 3.2): move a point around an implicit
 * curve and watch dy/dx = N/D and the tangent line. D = 0 is a vertical
 * tangent, N = 0 a horizontal one. Idea from Dan McCreary's "Implicit Tangent
 * Line Explorer" MicroSim (Calculus, CC BY-NC-SA 4.0), rebuilt here.
 */
const R3 = Math.sqrt(14 / 3), R14 = Math.sqrt(14), S2 = Math.SQRT2;
const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

export const CURVES = [
  {
    id: 'circle', label: tex`\(x^2 + y^2 = 25\)`, dydx: tex`\(-\dfrac{x}{y}\)`, win: [-6.5, 6.5], range: [0, 360],
    at: (s) => [5 * Math.cos(rad(s)), 5 * Math.sin(rad(s))],
    sFor: (x, y) => (deg(Math.atan2(y, x)) + 360) % 360,
    nd: (x, y) => [-x, y],
    picks: [['(3, 4)', 3, 4], ['(0, 5)', 0, 5], ['(5, 0)', 5, 0]],
  },
  {
    // x² + xy + y² = 7: in u = (x + y)/√2, v = (x − y)/√2 it is 1.5u² + 0.5v² = 7.
    id: 'tilted', label: tex`\(x^2 + xy + y^2 = 7\)`, dydx: tex`\(-\dfrac{2x + y}{x + 2y}\)`, win: [-5, 5], range: [0, 360],
    at: (s) => { const u = R3 * Math.cos(rad(s)), v = R14 * Math.sin(rad(s)); return [(u + v) / S2, (u - v) / S2]; },
    sFor: (x, y) => (deg(Math.atan2((x - y) / S2 / R14, (x + y) / S2 / R3)) + 360) % 360,
    nd: (x, y) => [-(2 * x + y), x + 2 * y],
    picks: [['(1, 2)', 1, 2], ['(−1, 3)', -1, 3], ['Top', -Math.sqrt(7 / 3), 2 * Math.sqrt(7 / 3)]],
  },
  {
    // Folium of Descartes x³ + y³ = 6xy, loop: x = 6t/(1 + t³), y = 6t²/(1 + t³), t = tan(s).
    id: 'folium', label: tex`\(x^3 + y^3 = 6xy\)`, dydx: tex`\(\dfrac{2y - x^2}{y^2 - 2x}\)`, win: [-1, 5], range: [3, 87],
    at: (s) => { const t = Math.tan(rad(s)), d = 1 + t ** 3; return [(6 * t) / d, (6 * t * t) / d]; },
    sFor: (x, y) => deg(Math.atan(y / x)),
    nd: (x, y) => [2 * y - x * x, y * y - 2 * x],
    // Top: t = ∛2 gives (2∛2, 2∛4); rightmost: t = ∛½ gives (2∛4, 2∛2).
    picks: [['(3, 3)', 3, 3], ['Top', 2 * 2 ** (1 / 3), 2 * 2 ** (2 / 3)], ['Rightmost', 2 * 2 ** (2 / 3), 2 * 2 ** (1 / 3)]],
  },
];

const EPS = 1e-6;

export function implicitAt(id, s) {
  const c = CURVES.find((k) => k.id === id);
  const [x, y] = c.at(s);
  const [num, den] = c.nd(x, y);
  if (Math.abs(den) < EPS) return { x, y, num, den, slope: null, kind: 'vertical' };
  if (Math.abs(num) < EPS) return { x, y, num, den, slope: 0, kind: 'horizontal' };
  return { x, y, num, den, slope: num / den, kind: 'slope' };
}

const f2 = (v, d = 2) => { const r = Number(v.toFixed(d)); return (Object.is(r, -0) ? 0 : r).toFixed(d).replace('-', '−'); };

export default function ImplicitLab({ preset = 'circle' }) {
  const [id, setId] = useState(CURVES.some((k) => k.id === preset) ? preset : 'circle');
  const c = CURVES.find((k) => k.id === id);
  const [s, setS] = useState(c.sFor(c.picks[0][1], c.picks[0][2]));
  const p = implicitAt(id, s);
  const [w0, w1] = c.win;
  const plot = makePlot(c.win, c.win, 280, 280);
  const { X: sx, Y: sy } = plot;
  const play = usePlay(s, setS, { min: c.range[0], max: c.range[1], seconds: 12 });

  const pick = (next) => { play.stop(); const k = CURVES.find((q) => q.id === next); setId(next); setS(k.sFor(k.picks[0][1], k.picks[0][2])); };
  const [r0, r1] = c.range;
  const path = Array.from({ length: 241 }, (_, i) => c.at(r0 + ((r1 - r0) * i) / 240))
    .map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(' ') + (id === 'folium' ? ` L${sx(0)},${sy(0)} Z` : ' Z');
  const L = (w1 - w0) * 0.3;
  const [dx, dy] = p.slope === null ? [0, L] : [L / Math.hypot(1, p.slope), (L * p.slope) / Math.hypot(1, p.slope)];

  let note;
  if (p.kind === 'vertical') note = tex`The denominator is 0, so \(\frac{dy}{dx}\) is undefined: a vertical tangent at (${f2(p.x)}, ${f2(p.y)}).`;
  else if (p.kind === 'horizontal') note = tex`The numerator is 0, so \(\frac{dy}{dx} = 0\): a horizontal tangent.`;
  else if (Math.abs(p.slope) > 25) note = 'Nearly vertical: the denominator is close to 0.';
  else note = tex`Substitute both \(x\) and \(y\). An implicit derivative usually depends on \(y\) as well as \(x\).`;

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>implicit tangent lines</SimTitle>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Curve">
        {CURVES.map((k) => <button key={k.id} type="button" role="radio" aria-checked={id === k.id} onClick={() => pick(k.id)} className={btn(id === k.id)}>{rich(k.label)}</button>)}
      </div>
      <Plot p={plot} size="max-w-xs" label={`${c.label} with the tangent line at (${f2(p.x)}, ${f2(p.y)})`}>
          <path d={path} fill="none" stroke="currentColor" strokeWidth="2.5" className="text-primary-400" />
          <line x1={sx(p.x - dx)} y1={sy(p.y - dy)} x2={sx(p.x + dx)} y2={sy(p.y + dy)} stroke="currentColor" strokeWidth="2" className="text-warning-400" />
          <circle cx={sx(p.x)} cy={sy(p.y)} r="5" fill="currentColor" className="text-content-primary" />
      </Plot>
      <Slider label="Move the point" value={s} text={`(${f2(p.x)}, ${f2(p.y)})`} play={play} min={r0} max={r1} step="0.5" onChange={setS} />
      <div className="flex flex-wrap gap-2 my-3">
        {c.picks.map(([label, x, y]) => <button key={label} type="button" onClick={() => { play.stop(); setS(c.sFor(x, y)); }} className={btn(false)}>{label}</button>)}
      </div>
      <div className="rounded bg-base-800 p-3" aria-live={play.playing ? 'off' : 'polite'}>
        <div className="grid grid-cols-[auto_1fr] items-center gap-2 text-body-sm mb-2">
          <span className="text-content-secondary">{rich(tex`\(\dfrac{dy}{dx}\)`)}</span>
          <span className="font-semibold text-content-primary text-right">{rich(c.dydx)}</span>
          <span className="text-content-secondary">At this point</span>
          <span className="font-semibold text-content-primary text-right">{rich(p.slope === null ? `${f2(p.num)} ÷ ${f2(p.den)} is undefined` : `${f2(p.num)} ÷ ${f2(p.den)} = ${f2(p.slope, 3)}`)}</span>
          <span className="text-content-secondary">Tangent line</span>
          <span className="font-semibold text-content-primary text-right">{rich(p.slope === null ? tex`\(x =\) ${f2(p.x)}` : p.kind === 'horizontal' ? tex`\(y =\) ${f2(p.y)}` : tex`\(y =\) ${f2(p.y)} ${p.slope < 0 ? '−' : '+'} ${f2(Math.abs(p.slope), 3)}(\(x\) ${p.x < 0 ? '+' : '−'} ${f2(Math.abs(p.x))})`)}</span>
        </div>
        <p className="text-body-sm text-content-secondary">{rich(note)}</p>
      </div>
    </div>
  );
}
