import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, plain, rich, tex } from './plot';

/**
 * Polynomials and rational functions from their factors (AP Precalculus
 * 1.4–1.10): pick the factors of the top and bottom and read off zeros and
 * their multiplicity, holes, vertical asymptotes and end behavior.
 */
const count = (list) => list.reduce((m, v) => m.set(v, (m.get(v) || 0) + 1), new Map());

/** Coefficients, highest power first, of a·(x − r₁)(x − r₂)… */
const expand = (a, roots) => roots.reduce((c, r) => [...c, 0].map((v, i) => v - (i ? r * c[i - 1] : 0)), [a]);

export function analyze(a, tops, bottoms) {
  const t = count(tops);
  const b = count(bottoms);
  const at = (x) => (a * tops.reduce((m, z) => m * (x - z), 1)) / bottoms.reduce((m, z) => m * (x - z), 1);
  const zeros = [];
  const holes = [];
  const poles = [];
  t.forEach((m, z) => { if (!b.has(z)) zeros.push({ x: z, mult: m }); });
  b.forEach((m, z) => {
    const left = m - (t.get(z) || 0);
    if (left > 0) { poles.push({ x: z, mult: left }); return; }
    // Everything cancels: the hole's height is the value of what's left.
    const rest = (list, k) => { const out = [...list]; for (let i = 0; i < k; i++) out.splice(out.indexOf(z), 1); return out; };
    const up = rest(tops, m).reduce((p, q) => p * (z - q), a);
    const down = rest(bottoms, m).reduce((p, q) => p * (z - q), 1);
    holes.push({ x: z, y: up / down });
  });
  const by = (p, q) => p.x - q.x;
  const n = tops.length;
  const d = bottoms.length;
  let end;
  if (n < d) end = { type: 'zero', y: 0 };
  else if (n === d) end = { type: d ? 'horizontal' : 'constant', y: a };
  else if (n === d + 1 && d) {
    // The quotient's first two coefficients: a·x + (next − a·(bottom's second)).
    const p = expand(a, tops);
    const q = expand(1, bottoms);
    end = { type: 'slant', m: a, b: p[1] - a * q[1] };
  } else end = { type: 'power', a, n: n - d };
  return { at, zeros: zeros.sort(by), holes: holes.sort(by), poles: poles.sort(by), end, polynomial: !d };
}

/** Half the window's height: a polynomial's turning points, or some of every branch between asymptotes. */
export function windowFor(r, tops, cuts) {
  const sample = (lo, hi) => Array.from({ length: 200 }, (_, i) => Math.abs(r.at(lo + ((hi - lo) * (i + 0.5)) / 200)));
  if (r.polynomial && tops.length < 2) return 10;
  const need = r.polynomial
    ? Math.max(...sample(Math.min(...tops), Math.max(...tops))) * 1.3
    : Math.max(10, ...cuts.slice(1).map((c, i) => Math.min(...sample(cuts[i], c)) * 1.6));
  return [5, 10, 20, 50, 100, 200].find((v) => v >= need) || 500;
}

const factor = (z) => (z === 0 ? 'x' : `(x ${z > 0 ? '−' : '+'} ${Math.abs(z)})`);
const product = (list) => [...count(list)].sort((p, q) => p[0] - q[0]).map(([z, m]) => factor(z) + (m > 1 ? `^${m}` : '')).join('');
const lead = (a, rest) => (!rest ? num(a) : a === 1 ? rest : a === -1 ? `−${rest}` : `${num(a)}${rest}`);
const powerText = ({ a, n }) => lead(a, n > 1 ? `x^${n}` : 'x');
const PRESETS = [
  { id: 'cubic', label: 'Cross and touch', a: 0.5, top: [-2, 1, 1], bottom: ['', '', ''] },
  { id: 'hole', label: 'Hole and asymptote', a: 1, top: [2, -2, ''], bottom: [2, -1, ''] },
  { id: 'slant', label: 'Slant asymptote', a: 1, top: [-2, 1, ''], bottom: [2, '', ''] },
  { id: 'even', label: 'Same sign both sides', a: 4, top: ['', '', ''], bottom: [1, 1, ''] },
];
const CHOICES = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

export default function RationalLab({ preset = 'hole' }) {
  const first = PRESETS.find((q) => q.id === preset) || PRESETS[1];
  const [s, setS] = useState(first);
  const tops = s.top.filter((v) => v !== '');
  const bottoms = s.bottom.filter((v) => v !== '');
  const r = analyze(s.a, tops, bottoms);
  const cuts = [-6, ...r.poles.map((q) => q.x), 6];
  const tall = windowFor(r, tops, cuts);
  const p = makePlot([-6, 6], [-tall, tall], 320, 280);
  const setFactor = (row, i, v) => setS({ ...s, id: null, [row]: s[row].map((q, j) => (j === i ? v : q)) });
  const bottomText = product(bottoms);
  const topText = lead(s.a, product(tops));
  const name = r.polynomial ? 'p' : 'r';
  const formula = tex`\(${name}(x) = ${bottomText ? tex`\dfrac{${topText}}{${bottomText}}` : topText}\)`;
  const { end } = r;
  const endText = {
    zero: () => tex`\(y \to 0\) on both ends: the bottom has the higher degree, so \(y = 0\) is a horizontal asymptote.`,
    horizontal: () => tex`\(y \to ${num(end.y ?? 0)}\) on both ends: the degrees match, so the horizontal asymptote is the ratio of leading coefficients.`,
    constant: () => 'The function is constant.',
    slant: () => tex`The top's degree is one more than the bottom's, so the graph follows the slant asymptote \(y = ${lead(end.m, 'x')}${end.b ? ` ${end.b > 0 ? '+' : '−'} ${num(Math.abs(end.b))}` : ''}\).`,
    power: () => tex`Far from 0 the graph behaves like \(y = ${end.n ? powerText(end) : ''}\): ${end.n % 2 ? `the ends go opposite ways (${end.a > 0 ? 'down on the left, up on the right' : 'up on the left, down on the right'})` : `both ends go ${end.a > 0 ? 'up' : 'down'}`}.`,
  }[end.type]();
  const list = (items, f) => (items.length ? items.map(f).join('; ') : 'none');

  const row = (key, label) => (
    <div className="mt-2">
      <p className="text-body-sm text-content-secondary mb-1">{label}</p>
      <div className="grid grid-cols-3 gap-2">
        {s[key].map((v, i) => (
          <select key={i} value={v} aria-label={`${label}, factor ${i + 1}`} onChange={(e) => setFactor(key, i, e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full min-w-0 rounded-md border border-border-strong bg-base-800 text-content-primary text-body-sm px-2 py-2">
            <option value="">no factor</option>
            {CHOICES.map((c) => <option key={c} value={c}>{factor(c)}</option>)}
          </select>
        ))}
      </div>
    </div>
  );

  return (
    <SimCard title="build a rational function">
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Examples">
        {PRESETS.map((q) => <button key={q.id} type="button" aria-pressed={s.id === q.id} onClick={() => setS(q)} className={btn(s.id === q.id)}>{q.label}</button>)}
      </div>
      <p className="text-body text-content-primary font-semibold text-center mb-2 break-words">{rich(formula)}</p>
      <Plot p={p} label={plain(tex`Graph of \(${name}(x) = ${topText}\)${bottomText && tex` over \(${bottomText}\)`}`)}>
        {(end.type === 'zero' || end.type === 'horizontal') && <line x1="0" x2={p.w} y1={p.Y(end.y)} y2={p.Y(end.y)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />}
        {end.type === 'slant' && <line x1={p.X(-6)} x2={p.X(6)} y1={p.Y(end.b - 6 * end.m)} y2={p.Y(end.b + 6 * end.m)} strokeWidth="2" strokeDasharray="6 4" className="stroke-warning-400" />}
        {r.poles.map((q) => <line key={q.x} x1={p.X(q.x)} x2={p.X(q.x)} y1="0" y2={p.h} strokeWidth="2" strokeDasharray="6 4" className="stroke-error-400" />)}
        {/* r.at is 0/0 exactly at a hole, so that one sample lifts the pen; the open circle covers the gap */}
        {cuts.slice(1).map((c, i) => <path key={c} d={curve(p, r.at, [cuts[i] + 1e-3, c - 1e-3])} fill="none" strokeWidth="2.5" className="stroke-primary-400" />)}
        {r.zeros.map((q) => <circle key={q.x} cx={p.X(q.x)} cy={p.Y(0)} r="4.5" className="fill-content-primary" />)}
        {r.holes.map((q) => <circle key={q.x} cx={p.X(q.x)} cy={p.Y(q.y)} r="5" strokeWidth="2" className="fill-base-850 stroke-primary-400" />)}
      </Plot>
      <Legend items={[['bg-content-primary', 'zero'], ['bg-error-400', 'vertical asymptote'], ['bg-warning-400', 'end behavior asymptote']]} />
      {row('top', 'Factors on top')}
      {row('bottom', 'Factors on the bottom')}
      <Slider label={tex`Leading coefficient \(a\)`} value={s.a} text={num(s.a)} min="-4" max="4" step="0.5" onChange={(v) => setS({ ...s, id: null, a: v || 0.5 })} />
      <Readout rows={[
        ['Zeros', list(r.zeros, (q) => tex`\(x = ${num(q.x)}\) (${q.mult % 2 ? 'crosses' : 'touches'}${q.mult > 1 ? `, multiplicity ${q.mult}` : ''})`)],
        ['Holes', list(r.holes, (q) => `(${num(q.x)}, ${num(q.y)})`)],
        ['Vertical asymptotes', list(r.poles, (q) => tex`\(x = ${num(q.x)}\)`)],
        [tex`\(y\)-intercept`, Number.isFinite(r.at(0)) ? `(0, ${num(r.at(0))})` : bottoms.includes(0) ? 'none' : num(r.at(0))],
      ]}>
        <p>{rich(endText)}</p>
        {r.holes.length > 0 && <p>A factor on both top and bottom cancels. If none of it is left on the bottom, the graph has a hole there, not an asymptote.</p>}
        {r.poles.length > 0 && <p>{rich(r.poles.map((q) => tex`At \(x = ${num(q.x)}\) the two sides go ${q.mult % 2 ? 'opposite ways' : 'the same way'}, because the factor left on the bottom has ${q.mult % 2 ? 'an odd' : 'an even'} power.`).join(' '))}</p>}
      </Readout>
    </SimCard>
  );
}
