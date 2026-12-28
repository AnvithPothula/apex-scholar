import React, { useState } from 'react';
import { curve, makePlot, rich, tex, SimTitle } from './plot';

// Populations of the values 0–9 (say, minutes waited), as relative weights.
export const POPULATIONS = {
  'Right-skewed': [30, 22, 15, 10, 8, 6, 4, 3, 1, 1],
  Uniform: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  Bimodal: [10, 8, 3, 1, 0.5, 0.5, 1, 3, 8, 10],
};

/** Mean and standard deviation of a population of 0–9 with these weights. Exported for tests. */
export function popStats(weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  const mu = weights.reduce((a, w, x) => a + x * w, 0) / total;
  const sigma = Math.sqrt(weights.reduce((a, w, x) => a + (x - mu) ** 2 * w, 0) / total);
  return { mu, sigma };
}

/** Means of `reps` random samples of size n drawn from the population. Exported for tests. */
export function sampleMeans(weights, n, reps, rng = Math.random) {
  const total = weights.reduce((a, b) => a + b, 0);
  const cum = [];
  weights.reduce((a, w, i) => (cum[i] = a + w / total), 0);
  const draw = () => { const u = rng(); const i = cum.findIndex((c) => u < c); return i < 0 ? 9 : i; };
  return Array.from({ length: reps }, () => {
    let s = 0;
    for (let k = 0; k < n; k++) s += draw();
    return s / n;
  });
}

const meanSd = (v) => {
  const m = v.reduce((a, b) => a + b, 0) / v.length;
  return { m, sd: Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)) };
};

const SIZES = [1, 2, 5, 10, 30];
const REPS = 1000;
const BINS = 30; // width 0.3 across 0–9
const W = 300;
const H = 130;
const sx = (v) => 10 + (v / 9) * (W - 20);

/**
 * The central limit theorem by simulation: pick a population shape and a
 * sample size, draw 1,000 random samples, and see the shape of the sample
 * means. Modeled on the CLT demonstration MicroSim in Dan McCreary's
 * "Statistics" (CC BY-NC-SA 4.0), rebuilt as an Apex component.
 */
export default function CLTLab() {
  const [pop, setPop] = useState('Right-skewed');
  const [n, setN] = useState(1);
  const [means, setMeans] = useState(() => sampleMeans(POPULATIONS['Right-skewed'], 1, REPS));
  const weights = POPULATIONS[pop];
  const { mu, sigma } = popStats(weights);
  const redraw = (p, size) => setMeans(sampleMeans(POPULATIONS[p], size, REPS));
  const choosePop = (p) => { setPop(p); redraw(p, n); };
  const chooseN = (size) => { setN(size); redraw(pop, size); };

  const counts = Array(BINS).fill(0);
  means.forEach((m) => { counts[Math.min(BINS - 1, Math.floor((m / 9) * BINS))] += 1; });
  const peak = Math.max(...counts);
  const { m, sd } = meanSd(means);
  // The normal curve the theorem predicts, in the histogram's units (counts per bin).
  const se = sigma / Math.sqrt(n);
  const bell = (v) => (REPS * (9 / BINS) * Math.exp(-(((v - mu) / se) ** 2) / 2)) / (se * Math.sqrt(2 * Math.PI));
  const tall = Math.max(peak, bell(mu));
  const plot = makePlot([0, 9], [0, (tall * (H - 18)) / (H - 26)], W - 20, H - 18);
  const maxW = Math.max(...weights);
  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary'}`;

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>central limit theorem</SimTitle>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <div>
          <p className="text-caption text-content-muted mb-1">Population</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Population shape">
            {Object.keys(POPULATIONS).map((p) => (
              <button key={p} type="button" aria-pressed={pop === p} onClick={() => choosePop(p)} className={btn(pop === p)}>{p}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-caption text-content-muted mb-1">{rich(tex`Sample size \(n\)`)}</p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sample size">
            {SIZES.map((s) => (
              <button key={s} type="button" aria-pressed={n === s} onClick={() => chooseN(s)} className={btn(n === s)}>{s}</button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-caption text-content-muted mt-4">{rich(tex`Population (values 0–9): \(\mu = ${mu.toFixed(2)}\), \(\sigma = ${sigma.toFixed(2)}\)`)}</p>
      <svg viewBox={`0 0 ${W} 50`} className="w-full max-w-md mx-auto block" role="img" aria-label={`${pop} population`}>
        {weights.map((w, x) => (
          <rect key={x} x={sx(x) - 10} y={46 - (w / maxW) * 40} width="20" height={(w / maxW) * 40} className="fill-accent-500" opacity="0.6" />
        ))}
        <line x1="10" x2={W - 10} y1="46" y2="46" className="stroke-border-strong" />
      </svg>

      <p className="text-caption text-content-muted mt-3">Means of {REPS.toLocaleString()} random samples of size {n}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block" role="img"
        aria-label={`Histogram of ${REPS} sample means for n = ${n}: centered at ${m.toFixed(2)} with standard deviation ${sd.toFixed(2)}`}>
        {counts.map((c, i) => (
          <rect key={i} x={10 + (i / BINS) * (W - 20)} y={H - 18 - (c / tall) * (H - 26)} width={(W - 20) / BINS - 1} height={(c / tall) * (H - 26)} className="fill-primary-500" />
        ))}
        <path d={curve(plot, bell)} transform="translate(10 0)" fill="none" strokeWidth="2" className="stroke-warning-400" />
        <line x1="10" x2={W - 10} y1={H - 18} y2={H - 18} className="stroke-border-strong" />
        <line x1={sx(mu)} x2={sx(mu)} y1="4" y2={H - 18} strokeDasharray="3 3" className="stroke-warning-400" />
        {[0, 3, 6, 9].map((t) => <text key={t} x={sx(t)} y={H - 5} fontSize="11" textAnchor="middle" className="fill-content-muted">{t}</text>)}
      </svg>
      <div className="flex flex-wrap items-center gap-3 mt-2">
        <button type="button" onClick={() => redraw(pop, n)} className="px-3 py-1.5 rounded-md bg-primary-500 text-base-950 font-medium text-body-sm">Draw new samples</button>
      </div>
      <dl className="mt-3 p-3 rounded-md bg-base-900 text-body-sm grid grid-cols-[1fr_auto_auto] gap-x-4 gap-y-1" aria-live="polite">
        <dt className="text-content-muted">Sample means</dt><dd className="text-content-muted text-right">simulated</dd><dd className="text-content-muted text-right">predicted</dd>
        <dt className="text-content-secondary">Center</dt><dd className="text-content-primary font-medium text-right">{m.toFixed(2)}</dd><dd className="text-content-primary font-medium text-right">{rich(tex`\(\mu = ${mu.toFixed(2)}\)`)}</dd>
        <dt className="text-content-secondary">Spread (SD)</dt><dd className="text-content-primary font-medium text-right">{sd.toFixed(2)}</dd><dd className="text-content-primary font-medium text-right">{rich(tex`\(\frac{\sigma}{\sqrt{n}} = ${se.toFixed(2)}\)`)}</dd>
      </dl>
      <p className="text-caption text-content-muted mt-2">
        {rich(tex`With \(n = 1\) the means just copy the population. As \(n\) grows, the means pile up around \(\mu\) in a more and more normal, bell shape, and their spread shrinks, whatever the population looks like. The amber curve is the normal curve with mean \(\mu\) and standard deviation \(\frac{\sigma}{\sqrt{n}}\): a poor fit at \(n = 1\), a close one by \(n = 30\).`)}
      </p>
    </div>
  );
}
