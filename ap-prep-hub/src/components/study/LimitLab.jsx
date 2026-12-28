import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, rich, tex, usePlay } from './plot';

/**
 * One- and two-sided limits (AP Calculus 1.3–1.4, 1.10–1.14): two points close
 * in on x = c, one from each side, beside the same numbers in a table. L and R
 * are the one-sided limits (null when there is none), value is f(c).
 */
export const LIMITS = [
  { id: 'hole', label: 'Hole', eq: tex`\(f(x) = \dfrac{x^2 - 4}{x - 2}\)`, c: 2, f: (x) => x + 2, L: 4, R: 4, value: null, win: [[-1, 5], [-1, 7]] },
  { id: 'moved', label: 'Misplaced point', eq: tex`\(f(x) = \dfrac{x^2 - 4}{x - 2}\) for \(x \ne 2\), and \(f(2) = 1\)`, c: 2, f: (x) => x + 2, L: 4, R: 4, value: 1, win: [[-1, 5], [-1, 7]] },
  { id: 'jump', label: 'Jump', eq: tex`\(f(x) = x + 2\) for \(x < 1\), and \(2 - x\) for \(x \ge 1\)`, c: 1, f: (x) => (x < 1 ? x + 2 : 2 - x), L: 3, R: 1, value: 1, win: [[-3, 5], [-3, 5]] },
  { id: 'infinite', label: 'Vertical asymptote', eq: tex`\(f(x) = \dfrac{1}{x - 2}\)`, c: 2, f: (x) => 1 / (x - 2), L: -Infinity, R: Infinity, value: null, win: [[-1, 5], [-8, 8]] },
  { id: 'wild', label: 'Oscillation', eq: tex`\(f(x) = \sin\left(\dfrac{1}{x}\right)\)`, c: 0, f: (x) => Math.sin(1 / x), L: null, R: null, value: null, win: [[-1.2, 1.2], [-1.5, 1.5]] },
  { id: 'smooth', label: 'Continuous', eq: tex`\(f(x) = \dfrac{x^2}{2} + 1\)`, c: 1, f: (x) => (x * x) / 2 + 1, L: 1.5, R: 1.5, value: 1.5, win: [[-3, 4], [-1, 6]] },
];

/** What the one-sided limits and f(c) add up to. */
export function classify({ L, R, value }) {
  if (L === null || R === null) return { limit: null, kind: 'oscillating' };
  if (!Number.isFinite(L) || !Number.isFinite(R)) return { limit: null, kind: 'infinite' };
  if (L !== R) return { limit: null, kind: 'jump' };
  return { limit: L, kind: value === L ? 'continuous' : 'removable' };
}

const WHY = {
  removable: (k) => (k.value === null
    ? tex`Both sides head to ${num(k.L)}, so the limit is ${num(k.L)} even though \(f(${k.c})\) is undefined. The hole is removable: define \(f(${k.c}) = ${num(k.L)}\).`
    : tex`Both sides head to ${num(k.L)}, so the limit is ${num(k.L)}. But \(f(${k.c}) = ${num(k.value)}\), so \(f\) is not continuous there. The limit never looks at \(f(${k.c})\) itself.`),
  jump: (k) => `The left side heads to ${num(k.L)} and the right side to ${num(k.R)}. They disagree, so the two-sided limit does not exist.`,
  infinite: (k) => tex`The values grow without bound on both sides of \(x = ${k.c}\): there is a vertical asymptote and no finite limit. The one-sided limits are \(-\infty\) and \(\infty\), so the two-sided limit does not exist.`,
  oscillating: () => 'The values keep swinging between −1 and 1 however close you get, so they never settle and the limit does not exist.',
  continuous: (k) => tex`The left limit, the right limit and \(f(${k.c})\) are all ${num(k.L)}, so \(f\) is continuous at \(x = ${k.c}\).`,
};
const inf = (v) => (v === null ? 'none' : v === Infinity ? tex`\(\infty\)` : v === -Infinity ? tex`\(-\infty\)` : num(v));
const long = (v) => (Math.abs(v) >= 100 ? num(v, 0) : num(v, 4));

export default function LimitLab({ preset = 'hole' }) {
  const [id, setId] = useState(LIMITS.some((q) => q.id === preset) ? preset : 'hole');
  const [e, setE] = useState(0); // distance from c is 10^−e
  const play = usePlay(e, setE, { min: 0, max: 3, seconds: 7 });
  const k = LIMITS.find((q) => q.id === id);
  const p = makePlot(...k.win);
  const d = 10 ** -e;
  const sides = [['stroke-primary-400', 'fill-primary-400', k.c - d], ['stroke-warning-400', 'fill-warning-400', k.c + d]];
  const { limit, kind } = classify(k);
  const gap = 1e-6;
  const pick = (next) => { play.stop(); setId(next); setE(0); };
  const open = [...new Set([k.L, k.R])].filter((v) => Number.isFinite(v) && v !== null && v !== k.value);

  return (
    <SimCard title="closing in on a limit">
      <Picker label="Function" list={LIMITS} id={id} onPick={pick} />
      <p className="text-body-sm text-content-primary font-semibold text-center mb-2">{rich(k.eq)}</p>
      <Plot p={p} label={`${k.eq}, with points at x = ${num(k.c - d, 3)} and x = ${num(k.c + d, 3)}`}>
        <path d={curve(p, k.f, [p.x[0], k.c - gap], id === 'wild' ? 1500 : 280)} fill="none" strokeWidth={id === 'wild' ? 1 : 2.5} className="stroke-content-secondary" />
        <path d={curve(p, k.f, [k.c + gap, p.x[1]], id === 'wild' ? 1500 : 280)} fill="none" strokeWidth={id === 'wild' ? 1 : 2.5} className="stroke-content-secondary" />
        <line x1={p.X(k.c)} x2={p.X(k.c)} y1="0" y2={p.h} strokeDasharray="4 4" className="stroke-content-muted" />
        {sides.map(([s, , x]) => (
          <path key={s} d={`M${p.X(x)},${p.Y(0)} V${p.Y(k.f(x))} H${p.X(0)}`} fill="none" strokeWidth="1.5" strokeDasharray="3 3" className={s} />
        ))}
        {open.map((v) => <circle key={v} cx={p.X(k.c)} cy={p.Y(v)} r="5" strokeWidth="2" className="fill-base-850 stroke-content-secondary" />)}
        {k.value !== null && <circle cx={p.X(k.c)} cy={p.Y(k.value)} r="5" className="fill-content-primary" />}
        {sides.map(([, fill, x]) => <circle key={fill} cx={p.X(x)} cy={p.Y(k.f(x))} r="4.5" className={fill} />)}
      </Plot>
      <Legend items={[['bg-primary-400', 'from the left'], ['bg-warning-400', 'from the right']]} />
      <Slider label={tex`Distance from \(x = ${k.c}\)`} value={e} text={num(d, 3)} play={play} min="0" max="3" step="0.05" onChange={setE} />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-body-sm text-right tabular-nums">
          <caption className="sr-only">Values of f(x) approaching x = {k.c}</caption>
          <thead><tr className="text-content-muted">
            <th scope="col" className="font-medium text-left py-1">{rich(tex`Distance \(d\)`)}</th>
            <th scope="col" className="font-medium text-primary-400">{rich(tex`Left: \(f(${k.c} - d)\)`)}</th>
            <th scope="col" className="font-medium text-warning-400">{rich(tex`Right: \(f(${k.c} + d)\)`)}</th>
          </tr></thead>
          <tbody>{[1, 0.1, 0.01, 0.001].map((s) => (
            <tr key={s} className={`border-t border-border-subtle ${d <= s * 1.0001 ? 'text-content-primary' : 'text-content-disabled'}`}>
              <th scope="row" className="text-left font-normal py-1">{s}</th>
              <td>{d <= s * 1.0001 ? long(k.f(k.c - s)) : '·'}</td>
              <td>{d <= s * 1.0001 ? long(k.f(k.c + s)) : '·'}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <Readout playing={play.playing} rows={[
        [tex`Left: \(\lim\limits_{x \to ${k.c}^-} f(x)\)`, inf(k.L)], [tex`Right: \(\lim\limits_{x \to ${k.c}^+} f(x)\)`, inf(k.R)],
        [tex`Both sides: \(\lim\limits_{x \to ${k.c}} f(x)\)`, limit === null ? 'does not exist' : num(limit)],
        [tex`\(f(${k.c})\)`, k.value === null ? 'undefined' : num(k.value)],
      ]}><p>{rich(WHY[kind](k))}</p></Readout>
    </SimCard>
  );
}
