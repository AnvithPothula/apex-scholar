import React, { useState } from 'react';
import { Legend, SimTitle, Slider, rich, tex } from './plot';

/** Standard normal CDF (Abramowitz–Stegun 7.1.26, error < 1e-7). Exported for tests. */
export function normalCdf(z) {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2));
  const erf = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))))
    * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}

/** Critical values: one tail, and two tails with α/2 in each. */
export const Z_ALPHA = { 0.01: 2.326, 0.05: 1.645, 0.1: 1.282 };
const Z_TWO = { 0.01: 2.576, 0.05: 1.96, 0.1: 1.645 };

/**
 * Rejection cutoffs, power and P(Type II) for a one-sample z-test of H0: p = p0
 * against Ha: p > p0 ('right'), p < p0 ('left') or p ≠ p0 ('two'). Exported for tests.
 */
export function powerCalc({ p0, pa, n, alpha, tail = 'right' }) {
  const se0 = Math.sqrt((p0 * (1 - p0)) / n);
  const z = (tail === 'two' ? Z_TWO : Z_ALPHA)[alpha];
  const hi = tail === 'left' ? Infinity : p0 + z * se0;
  const lo = tail === 'right' ? -Infinity : p0 - z * se0;
  const sea = Math.sqrt((pa * (1 - pa)) / n);
  const power = 1 - normalCdf((hi - pa) / sea) + normalCdf((lo - pa) / sea);
  return { se0, sea, lo, hi, cutoff: tail === 'left' ? lo : hi, power, beta: 1 - power };
}

const P0 = 0.5;
const W = 300;
const H = 140;
const X0 = 0;
const X1 = 1;
const sx = (v) => 10 + ((v - X0) / (X1 - X0)) * (W - 20);
const dens = (x, m, s) => Math.exp(-(((x - m) / s) ** 2) / 2) / s;
const BASE = H - 20;

/** SVG path for the region under a normal curve between a and b (scaled so `top` is the tallest point drawn). */
const area = (m, s, a, b, top) => {
  const lo = Math.max(X0, a);
  const hi = Math.min(X1, b);
  if (hi <= lo) return '';
  const pts = [];
  for (let i = 0; i <= 60; i++) {
    const x = lo + ((hi - lo) * i) / 60;
    pts.push(`${sx(x).toFixed(1)},${(BASE - (dens(x, m, s) / top) * (BASE - 8)).toFixed(1)}`);
  }
  return `M${sx(lo).toFixed(1)},${BASE} L${pts.join(' L')} L${sx(hi).toFixed(1)},${BASE} Z`;
};

/**
 * Type I and Type II errors and power for a one-sample z-test of
 * H0: p = 0.50, one- or two-sided. Sliders set the sample size and the true
 * proportion; buttons set α. Modeled on the Type I and Type II error
 * visualizer MicroSim in Dan McCreary's "Statistics" (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component with the sampling distributions drawn.
 */
export default function PowerLab() {
  const [n, setN] = useState(100);
  const [pa, setPa] = useState(0.6);
  const [alpha, setAlpha] = useState(0.05);
  const [tail, setTail] = useState('right');
  const { se0, sea, lo, hi, power, beta } = powerCalc({ p0: P0, pa, n, alpha, tail });
  const ends = [lo, hi].filter(Number.isFinite);
  const rule = { right: `≥ ${hi.toFixed(3)}`, left: `≤ ${lo.toFixed(3)}`, two: `≤ ${lo.toFixed(3)} or ≥ ${hi.toFixed(3)}` }[tail];
  // A one-sided test asks about one side of 0.50, so keep the true p on that side.
  const pickTail = (t) => { setTail(t); if (t === 'right') setPa(Math.max(pa, 1 - pa)); if (t === 'left') setPa(Math.min(pa, 1 - pa)); };
  const top = Math.max(1 / se0, 1 / sea);
  const nullTrue = Math.abs(pa - P0) < 1e-9;
  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary'}`;
  const slider = (label, value, shown, min, max, step, set) => <Slider key={label} label={label} value={value} text={shown} min={min} max={max} step={step} onChange={set} />;

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>errors and power</SimTitle>
      <p className="text-body-sm text-content-secondary mb-2">{rich(tex`Test \(H_0\): \(p = 0.50\) against:`)}</p>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Alternative hypothesis">
        {[['right', tex`\(H_a\): \(p > 0.50\)`], ['left', tex`\(H_a\): \(p < 0.50\)`], ['two', tex`\(H_a\): \(p \ne 0.50\)`]].map(([t, label]) => (
          <button key={t} type="button" role="radio" aria-checked={tail === t} onClick={() => pickTail(t)} className={btn(tail === t)}>{rich(label)}</button>
        ))}
      </div>
      {slider(tex`Sample size, \(n\)`, n, n, 20, 500, 10, setN)}
      {slider(tex`True proportion, \(p\)`, pa, pa.toFixed(2), tail === 'right' ? 0.5 : 0.2, tail === 'left' ? 0.5 : 0.8, 0.01, setPa)}
      <div className="mt-2">
        <p className="text-caption text-content-muted mb-1">{rich(tex`Significance level \(\alpha\)`)}</p>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Significance level">
          {[0.01, 0.05, 0.1].map((a) => (
            <button key={a} type="button" role="radio" aria-checked={alpha === a} onClick={() => setAlpha(a)} className={btn(alpha === a)}>{a.toFixed(2)}</button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H + 9}`} className="w-full max-w-md mx-auto block mt-3" role="img"
        aria-label={`Sampling distributions of p-hat if H0 is true and at p = ${pa.toFixed(2)}; reject when p-hat is ${rule}; power ${power.toFixed(2)}`}>
        {!nullTrue && <path d={area(pa, sea, lo, hi, top)} className="fill-warning-400" opacity="0.35" />}
        {!nullTrue && <path d={`${area(pa, sea, hi, X1, top)} ${area(pa, sea, X0, lo, top)}`} className="fill-primary-500" opacity="0.45" />}
        <path d={`${area(P0, se0, hi, X1, top)} ${area(P0, se0, X0, lo, top)}`} className="fill-error-400" opacity="0.7" />
        <path d={area(P0, se0, X0, X1, top)} fill="none" strokeWidth="1.5" className="stroke-content-secondary" />
        {!nullTrue && <path d={area(pa, sea, X0, X1, top)} fill="none" strokeWidth="1.5" className="stroke-primary-400" />}
        {ends.map((c) => <line key={c} x1={sx(c)} x2={sx(c)} y1="4" y2={BASE} strokeDasharray="3 2" className="stroke-content-primary" />)}
        <line x1="10" x2={W - 10} y1={BASE} y2={BASE} className="stroke-border-strong" />
        {[0.2, 0.4, 0.6, 0.8].map((t) => <text key={t} x={sx(t)} y={H - 8} fontSize="11" textAnchor="middle" className="fill-content-muted">{t.toFixed(1)}</text>)}
        <text x={W - 10} y={H + 5} fontSize="11" textAnchor="end" className="fill-content-muted">sample proportion</text>
      </svg>
      <Legend items={[['bg-content-secondary', tex`if \(H_0\) is true`], ['bg-error-400', tex`\(\alpha\)`], ...(nullTrue ? [] : [['bg-primary-400', tex`at the true \(p\)`], ['bg-primary-500/45', 'power'], ['bg-warning-400/35', tex`\(\beta\)`]])]} />
      <p className="mt-1 text-caption text-content-muted text-center">Dashed: the cutoff{tail === 'two' ? 's' : ''}.</p>

      <dl className="mt-3 p-3 rounded-md bg-base-900 text-body-sm grid grid-cols-[1fr_auto] gap-x-4 gap-y-1" aria-live="polite">
        <dt className="text-content-secondary">{rich(tex`Reject \(H_0\) when the sample proportion is`)}</dt><dd className="text-content-primary font-medium text-right">{rule}</dd>
        <dt className="text-content-secondary">{rich(tex`\(P(\text{Type I error}) = \alpha\)`)}</dt><dd className="text-content-primary font-medium text-right">{alpha.toFixed(2)}</dd>
        <dt className="text-content-secondary">{rich(tex`\(P(\text{Type II error}) = \beta\)`)}</dt><dd className="text-content-primary font-medium text-right">{nullTrue ? rich(tex`none: \(H_0\) is true`) : beta.toFixed(3)}</dd>
        <dt className="text-content-secondary">{rich(tex`Power \(= 1 - \beta\)`)}</dt><dd className="text-content-primary font-medium text-right">{nullTrue ? 'n/a' : power.toFixed(3)}</dd>
      </dl>
      <ul className="mt-2 space-y-1 text-body-sm text-content-secondary list-disc pl-5">
        {nullTrue
          ? <li>{rich(tex`Here \(p\) really is 0.50, so \(H_0\) is true. The only possible mistake is a Type I error (rejecting a true \(H_0\)), and it happens with probability \(\alpha\).`)}</li>
          : <li>{rich(tex`\(p\) is really ${pa.toFixed(2)}, so \(H_0\) is false. A Type II error (failing to reject) happens with probability ${beta.toFixed(3)}; the test catches the difference with probability ${power.toFixed(3)}.`)}</li>}
        {!nullTrue && power < 0.8 && <li className="text-warning-400">{rich(tex`Power is under 0.80, the usual target. Raise \(n\), raise \(\alpha\), or study a bigger effect.`)}</li>}
        {tail === 'two' && <li>A two-sided test splits {rich(tex`\(\alpha\)`)} between the tails, so each cutoff sits farther out and power is a little lower than for the matching one-sided test.</li>}
        <li>{rich(tex`Power rises when \(n\) grows, when the true \(p\) moves farther from 0.50, or when \(\alpha\) rises. A larger \(\alpha\) buys power at the price of more Type I errors.`)}</li>
      </ul>
    </div>
  );
}
