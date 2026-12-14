import React, { useState } from 'react';

/** Standard normal CDF (Abramowitz–Stegun 7.1.26, error < 1e-7). Exported for tests. */
export function normalCdf(z) {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2));
  const erf = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))))
    * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2;
}

/** One-sided critical values for Ha: p > p0. */
export const Z_ALPHA = { 0.01: 2.326, 0.05: 1.645, 0.1: 1.282 };

/** Rejection cutoff, power and P(Type II) for a one-sample z-test of H0: p = p0 vs Ha: p > p0. Exported for tests. */
export function powerCalc({ p0, pa, n, alpha }) {
  const se0 = Math.sqrt((p0 * (1 - p0)) / n);
  const cutoff = p0 + Z_ALPHA[alpha] * se0;
  const sea = Math.sqrt((pa * (1 - pa)) / n);
  const power = 1 - normalCdf((cutoff - pa) / sea);
  return { se0, sea, cutoff, power, beta: 1 - power };
}

const P0 = 0.5;
const W = 300;
const H = 140;
const X0 = 0.15;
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
 * H0: p = 0.50 vs Ha: p > 0.50. Sliders set the sample size and the true
 * proportion; buttons set α. Modeled on the Type I and Type II error
 * visualizer MicroSim in Dan McCreary's "Statistics" (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component with the sampling distributions drawn.
 */
export default function PowerLab() {
  const [n, setN] = useState(100);
  const [pa, setPa] = useState(0.6);
  const [alpha, setAlpha] = useState(0.05);
  const { se0, sea, cutoff, power, beta } = powerCalc({ p0: P0, pa, n, alpha });
  const top = Math.max(1 / se0, 1 / sea);
  const nullTrue = pa === P0;
  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary'}`;
  const slider = (label, value, shown, min, max, step, set) => (
    <label className="block text-body-sm text-content-secondary mt-2">
      <span className="flex justify-between"><span>{label}</span><span className="text-content-primary font-medium">{shown}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        onChange={(e) => set(Number(e.target.value))} className="w-full accent-primary-500" />
    </label>
  );

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-1">Simulation · errors and power</p>
      <p className="text-body-sm text-content-secondary mb-2">Test H₀: p = 0.50 against Hₐ: p &gt; 0.50.</p>
      {slider('Sample size, n', n, n, 20, 500, 10, setN)}
      {slider('True proportion, p', pa, pa.toFixed(2), 0.5, 0.8, 0.01, setPa)}
      <div className="mt-2">
        <p className="text-caption text-content-muted mb-1">Significance level α</p>
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Significance level">
          {[0.01, 0.05, 0.1].map((a) => (
            <button key={a} type="button" role="radio" aria-checked={alpha === a} onClick={() => setAlpha(a)} className={btn(alpha === a)}>{a.toFixed(2)}</button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H + 3}`} className="w-full max-w-md mx-auto block mt-3" role="img"
        aria-label={`Sampling distributions of p-hat if H0 is true and at p = ${pa.toFixed(2)}; reject when p-hat is at least ${cutoff.toFixed(3)}; power ${power.toFixed(2)}`}>
        {!nullTrue && <path d={area(pa, sea, X0, cutoff, top)} className="fill-warning-400" opacity="0.35" />}
        {!nullTrue && <path d={area(pa, sea, cutoff, X1, top)} className="fill-primary-500" opacity="0.45" />}
        <path d={area(P0, se0, cutoff, X1, top)} className="fill-error-400" opacity="0.7" />
        <path d={area(P0, se0, X0, X1, top)} fill="none" strokeWidth="1.5" className="stroke-content-secondary" />
        {!nullTrue && <path d={area(pa, sea, X0, X1, top)} fill="none" strokeWidth="1.5" className="stroke-primary-400" />}
        <line x1={sx(cutoff)} x2={sx(cutoff)} y1="4" y2={BASE} strokeDasharray="3 2" className="stroke-content-primary" />
        <line x1="10" x2={W - 10} y1={BASE} y2={BASE} className="stroke-border-strong" />
        {[0.2, 0.4, 0.6, 0.8, 1].map((t) => <text key={t} x={sx(t)} y={H - 8} fontSize="9" textAnchor="middle" className="fill-content-muted">{t.toFixed(1)}</text>)}
        <text x={W - 10} y={H - 0.5} fontSize="8" textAnchor="end" className="fill-content-muted">sample proportion</text>
      </svg>
      <p className="text-caption text-content-muted text-center">
        Gray: sample proportions if H₀ is true (red tail = α). {nullTrue ? '' : 'Teal: sample proportions at the true p (amber = β, teal fill = power).'} Dashed: the cutoff.
      </p>

      <dl className="mt-3 p-3 rounded-md bg-base-900 text-body-sm grid grid-cols-[1fr_auto] gap-x-4 gap-y-1" aria-live="polite">
        <dt className="text-content-secondary">Reject H₀ when the sample proportion is at least</dt><dd className="text-content-primary font-medium text-right">{cutoff.toFixed(3)}</dd>
        <dt className="text-content-secondary">P(Type I error) = α</dt><dd className="text-content-primary font-medium text-right">{alpha.toFixed(2)}</dd>
        <dt className="text-content-secondary">P(Type II error) = β</dt><dd className="text-content-primary font-medium text-right">{nullTrue ? 'none: H₀ is true' : beta.toFixed(3)}</dd>
        <dt className="text-content-secondary">Power = 1 − β</dt><dd className="text-content-primary font-medium text-right">{nullTrue ? 'n/a' : power.toFixed(3)}</dd>
      </dl>
      <ul className="mt-2 space-y-1 text-body-sm text-content-secondary list-disc pl-5">
        {nullTrue
          ? <li>Here p really is 0.50, so H₀ is true. The only possible mistake is a Type I error (rejecting a true H₀), and it happens with probability α.</li>
          : <li>p is really {pa.toFixed(2)}, so H₀ is false. A Type II error (failing to reject) happens with probability {beta.toFixed(3)}; the test catches the difference with probability {power.toFixed(3)}.</li>}
        {!nullTrue && power < 0.8 && <li className="text-warning-400">Power is under 0.80, the usual target. Raise n, raise α, or study a bigger effect.</li>}
        <li>Power rises when n grows, when the true p moves farther from 0.50, or when α rises. A larger α buys power at the price of more Type I errors.</li>
      </ul>
    </div>
  );
}
