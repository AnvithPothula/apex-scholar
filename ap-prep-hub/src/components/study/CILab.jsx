import React, { useState } from 'react';
import { SimTitle, rich, tex } from './plot';

export const Z_STAR = { 90: 1.645, 95: 1.96, 99: 2.576 };

/** One-sample z-interval for a proportion from x successes in n. Exported for tests. */
export function propInterval(x, n, conf) {
  const phat = x / n;
  const se = Math.sqrt((phat * (1 - phat)) / n);
  const me = Z_STAR[conf] * se;
  return { phat, se, me, lo: phat - me, hi: phat + me };
}

/** `reps` random samples of size n from a population with proportion p, each turned into an interval. */
export function drawIntervals({ p, n, conf, reps }, rng = Math.random) {
  return Array.from({ length: reps }, () => {
    let x = 0;
    for (let i = 0; i < n; i++) if (rng() < p) x += 1;
    const ci = propInterval(x, n, conf);
    return { ...ci, x, hit: ci.lo <= p && p <= ci.hi };
  });
}

const REPS = 50;
const SIZES = [15, 50, 100, 400];
const W = 300;
const ROW = 3.4;
const H = REPS * ROW + 24;
const sx = (v) => 10 + Math.min(1, Math.max(0, v)) * (W - 20);

/**
 * Confidence intervals by simulation: set the true proportion, the sample
 * size and the confidence level, draw 50 random samples, and see which of the
 * 50 intervals capture p. Modeled on the confidence-level simulator and CI
 * construction MicroSims in Dan McCreary's "Statistics" (CC BY-NC-SA 4.0),
 * rebuilt as an Apex component.
 */
export default function CILab() {
  const [p, setP] = useState(0.4);
  const [n, setN] = useState(50);
  const [conf, setConf] = useState(95);
  // A change of setting starts a new tally; "Draw 50 more" adds to it.
  const batch = (s, prev) => {
    const cis = drawIntervals({ ...s, reps: REPS });
    const hits = cis.filter((c) => c.hit).length;
    return { cis, hits, allHits: (prev ? prev.allHits : 0) + hits, allTotal: (prev ? prev.allTotal : 0) + REPS };
  };
  const [run, setRun] = useState(() => batch({ p: 0.4, n: 50, conf: 95 }));
  const redraw = (next) => setRun((prev) => batch({ p, n, conf, ...next }, next ? null : prev));
  const { cis, hits, allHits, allTotal } = run;
  const avgWidth = cis.reduce((a, c) => a + (c.hi - c.lo), 0) / REPS;
  const small = n * p < 10 || n * (1 - p) < 10;
  const btn = (on) => `px-2.5 py-1 rounded border text-body-sm ${on ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong text-content-secondary'}`;

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>confidence intervals</SimTitle>
      <label className="block text-body-sm text-content-secondary">
        <span className="flex justify-between"><span>{rich(tex`True proportion, \(p\)`)}</span><span className="text-content-primary font-medium">{p.toFixed(2)}</span></span>
        <input type="range" min="0.05" max="0.95" step="0.05" value={p} aria-label="True proportion, p"
          onChange={(e) => { const v = Number(e.target.value); setP(v); redraw({ p: v }); }} className="w-full accent-primary-500" />
      </label>
      <div className="flex flex-wrap gap-x-6 gap-y-3 mt-2">
        <div>
          <p className="text-caption text-content-muted mb-1">{rich(tex`Sample size \(n\)`)}</p>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Sample size">
            {SIZES.map((s) => (
              <button key={s} type="button" role="radio" aria-checked={n === s} onClick={() => { setN(s); redraw({ n: s }); }} className={btn(n === s)}>{s}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-caption text-content-muted mb-1">Confidence level</p>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Confidence level">
            {[90, 95, 99].map((c) => (
              <button key={c} type="button" role="radio" aria-checked={conf === c} onClick={() => { setConf(c); redraw({ conf: c }); }} className={btn(conf === c)}>{c}%</button>
            ))}
          </div>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto block mt-3" role="img"
        aria-label={`${REPS} ${conf}% confidence intervals from samples of ${n}; ${hits} capture p = ${p.toFixed(2)}`}>
        {cis.map((c, i) => (
          <g key={i}>
            <line x1={sx(c.lo)} x2={sx(c.hi)} y1={4 + i * ROW} y2={4 + i * ROW} strokeWidth="2" className={c.hit ? 'stroke-primary-500' : 'stroke-error-400'} />
            <circle cx={sx(c.phat)} cy={4 + i * ROW} r="1.2" className="fill-content-primary" />
          </g>
        ))}
        <line x1={sx(p)} x2={sx(p)} y1="0" y2={H - 18} strokeDasharray="3 2" className="stroke-warning-400" />
        <line x1="10" x2={W - 10} y1={H - 18} y2={H - 18} className="stroke-border-strong" />
        {[0, 0.25, 0.5, 0.75, 1].map((t) => <text key={t} x={sx(t)} y={H - 6} fontSize="11" textAnchor="middle" className="fill-content-muted">{t}</text>)}
      </svg>
      <p className="text-caption text-content-muted text-center">Each line is one sample's interval (dot = its sample proportion). {rich(tex`Teal captures \(p\); red misses. Dashed line: the true \(p\).`)}</p>

      <div className="flex flex-wrap items-center gap-3 mt-3">
        <button type="button" onClick={() => redraw()} className="px-3 py-1.5 rounded-md bg-primary-500 text-base-950 font-medium text-body-sm">Draw 50 more</button>
      </div>
      <dl className="mt-3 p-3 rounded-md bg-base-900 text-body-sm grid grid-cols-[1fr_auto] gap-x-4 gap-y-1" aria-live="polite">
        <dt className="text-content-secondary">{rich(tex`These 50 intervals capture \(p\)`)}</dt><dd className="text-content-primary font-medium text-right">{hits} of {REPS}</dd>
        <dt className="text-content-secondary">All intervals at this setting</dt><dd className="text-content-primary font-medium text-right">{allHits} of {allTotal} ({((100 * allHits) / allTotal).toFixed(0)}%)</dd>
        <dt className="text-content-secondary">{rich(tex`Critical value \(z^*\)`)}</dt><dd className="text-content-primary font-medium text-right">{Z_STAR[conf]}</dd>
        <dt className="text-content-secondary">Average width</dt><dd className="text-content-primary font-medium text-right">{avgWidth.toFixed(3)}</dd>
      </dl>
      <ul className="mt-2 space-y-1 text-body-sm text-content-secondary list-disc pl-5">
        <li>The confidence level is a long-run capture rate: over many samples, about {conf}% of intervals built this way capture {rich(tex`\(p\)`)}. Any one interval either does or doesn't.</li>
        {small
          ? <li className="text-warning-400">{rich(tex`\(np = ${(n * p).toFixed(1)}\) and \(n(1 - p) = ${(n * (1 - p)).toFixed(1)}\):`)} one is under 10, so the sample proportion isn't close to normal and the capture rate can fall below {conf}%. Keep drawing and watch.</li>
          : <li>{rich(tex`\(np = ${(n * p).toFixed(0)}\) and \(n(1 - p) = ${(n * (1 - p)).toFixed(0)}\)`)} are both at least 10, so the normal model fits.</li>}
        <li>Raise the confidence level and the intervals widen; multiply {rich(tex`\(n\)`)} by 4 and they get about half as wide.</li>
      </ul>
    </div>
  );
}
