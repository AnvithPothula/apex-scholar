import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex, useSmooth } from './plot';
import { normalPdf } from './DistributionLab';

// t-distributions, AP Statistics 4.2 and 4.5: how the critical value depends on
// degrees of freedom, and how a one-sample t-test turns data into a p-value.

const lnGamma = (x) => {
  let [c, z] = [0, x];
  while (z < 10) { c -= Math.log(z); z += 1; }
  return c + (z - 0.5) * Math.log(z) - z + 0.5 * Math.log(2 * Math.PI) + 1 / (12 * z) - 1 / (360 * z ** 3);
};
export const tPdf = (x, df) => Math.exp(lnGamma((df + 1) / 2) - lnGamma(df / 2) - ((df + 1) / 2) * Math.log(1 + (x * x) / df)) / Math.sqrt(df * Math.PI);

/** P(T ≤ t), by Simpson's rule from 0. With x = √df·tan θ the range is finite, so big t is safe. */
export function tCdf(t, df) {
  const end = Math.atan(Math.abs(t) / Math.sqrt(df));
  const f = (a) => Math.cos(a) ** (df - 1);
  const [n, h] = [400, end / 400];
  let sum = f(0) + f(end);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * f(i * h);
  const half = (sum * h * tPdf(0, df) * Math.sqrt(df)) / 3;
  return t >= 0 ? 0.5 + half : 0.5 - half;
}

/** Critical value for the middle `conf` percent. */
export function tStar(conf, df) {
  let [lo, hi] = [0, 700];
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (2 * tCdf(mid, df) - 1 < conf / 100) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** One-sample t-test. tail: 'less' | 'greater' | 'two'. */
export function tTest({ mean, mu0, s, n, tail }) {
  const se = s / Math.sqrt(n);
  const t = (mean - mu0) / se;
  const below = tCdf(t, n - 1);
  const pv = tail === 'less' ? below : tail === 'greater' ? 1 - below : 2 * Math.min(below, 1 - below);
  return { se, t, df: n - 1, p: Math.max(0, pv) };
}

export const pText = (v) => (v < 0.0001 ? 'less than 0.0001' : v.toFixed(4));
const Z = { 90: 1.645, 95: 1.96, 99: 2.576 };
const MODES = [{ id: 'critical', label: tex`Critical value \(t^*\)` }, { id: 'test', label: tex`\(p\)-value` }];
const TAILS = [{ id: 'less', label: tex`\(H_a\): \(\mu < 8\)` }, { id: 'greater', label: tex`\(H_a\): \(\mu > 8\)` }, { id: 'two', label: tex`\(H_a\): \(\mu \ne 8\)` }];
const p = makePlot([-5.2, 5.2], [-0.055, 0.44], 320, 190);
const hide = () => '';
const area = (f, a, b) => {
  const [lo, hi] = [Math.max(-5.2, a), Math.min(5.2, b)];
  return hi > lo ? `${curve(p, f, [lo, hi])}L${p.X(hi)},${p.Y(0)}L${p.X(lo)},${p.Y(0)}Z` : '';
};

function Critical() {
  const [df, setDf] = useState(4);
  const [conf, setConf] = useState(95);
  const star = tStar(conf, df);
  const s = useSmooth({ df, star });
  const f = (x) => tPdf(x, s.df);
  return (
    <>
      <Plot p={p} xName="t" yName="" yFmt={hide} label={`t-distribution with ${df} degrees of freedom. The middle ${conf} percent lies between plus and minus ${num(star, 3)}`}>
        <path d={area(f, -s.star, s.star)} className="fill-primary-500" opacity="0.3" />
        <path d={curve(p, (x) => normalPdf(x, 0, 1))} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-warning-400" />
        <path d={curve(p, f)} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
      </Plot>
      <Legend items={[['bg-primary-400', tex`\(t\)-distribution`], ['bg-warning-400', 'standard normal']]} />
      <div className="flex flex-wrap gap-2 mt-2" role="group" aria-label="Confidence level">
        {[90, 95, 99].map((c) => <button key={c} type="button" aria-pressed={conf === c} onClick={() => setConf(c)} className={btn(conf === c)}>{c}%</button>)}
      </div>
      <Slider label={tex`Degrees of freedom, \(n - 1\)`} value={df} text={String(df)} min={2} max={60} step={1} onChange={setDf} />
      <Readout rows={[
        [tex`\(t^*\) for the middle ${conf}%`, num(star, 3)],
        [tex`\(z^*\) for the middle ${conf}%`, num(Z[conf], 3)],
        [tex`A \(t\)-interval is wider by`, `${num((star / Z[conf] - 1) * 100, 0)}%`],
      ]}>
        <p>{rich(df < 10 ? tex`With few degrees of freedom, the peak is lower and the tails are fatter. You must go farther out to hold the same area, so \(t^*\) is much larger than \(z^*\).`
          : df < 30 ? tex`The tails are thinning, but \(t^*\) is still larger than \(z^*\).`
            : tex`The two curves are now almost the same, and \(t^*\) is close to \(z^*\).`)}</p>
      </Readout>
    </>
  );
}

function Test() {
  const [tail, setTail] = useState('less');
  const [mean, setMean] = useState(7.5);
  const [sd, setSd] = useState(1.2);
  const [n, setN] = useState(16);
  const r = tTest({ mean, mu0: 8, s: sd, n, tail });
  const s = useSmooth({ t: Math.max(-5.2, Math.min(5.2, r.t)), df: r.df });
  const f = (x) => tPdf(x, s.df);
  const a = Math.abs(s.t);
  const off = Math.abs(r.t) > 5.2;
  return (
    <>
      <p className="text-body-sm text-content-secondary mb-2">{rich(tex`Do students at a school average 8 hours of sleep? \(H_0\): \(\mu = 8\).`)}</p>
      <Picker label="Alternative hypothesis" list={TAILS} id={tail} onPick={setTail} />
      <Plot p={p} xName="t" yName="" yFmt={hide} label={`t is ${num(r.t)}; the p-value is ${pText(r.p)}`}>
        {(tail === 'less' || tail === 'two') && <path d={area(f, -9, tail === 'two' ? -a : s.t)} className="fill-error-500" opacity="0.5" />}
        {(tail === 'greater' || tail === 'two') && <path d={area(f, tail === 'two' ? a : s.t, 9)} className="fill-error-500" opacity="0.5" />}
        <path d={curve(p, f)} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <line x1={p.X(s.t)} x2={p.X(s.t)} y1={p.Y(0.42)} y2={p.Y(0)} strokeWidth="2" className="stroke-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', tex`\(t\) if \(H_0\) is true`], ['bg-warning-400', off ? tex`your \(t\) (off the graph)` : tex`your \(t\)`], ['bg-error-500', tex`\(p\)-value`]]} />
      <Slider label={tex`Sample mean, \(\bar{x}\)`} value={mean} text={`${num(mean, 1)} h`} min={6.5} max={9.5} step={0.1} onChange={setMean} />
      <div className="grid wide:grid-cols-2 gap-x-6">
        <Slider label={tex`Sample SD, \(s\)`} value={sd} text={`${num(sd, 1)} h`} min={0.5} max={2} step={0.1} onChange={setSd} />
        <Slider label={tex`Sample size, \(n\)`} value={n} text={String(n)} min={5} max={100} step={1} onChange={setN} />
      </div>
      <Readout rows={[
        [tex`Standard error, \(\frac{s}{\sqrt{n}}\)`, num(r.se, 3)],
        [tex`\(t = \frac{${num(mean, 1)} - 8}{${num(r.se, 3)}}\)`, num(r.t)],
        ['Degrees of freedom', String(r.df)],
        [tex`\(p\)-value`, pText(r.p)],
      ]}>
        <p>{rich(r.p <= 0.05 ? tex`The \(p\)-value is at most 0.05, so reject \(H_0\). There is convincing evidence for \(H_a\).` : tex`The \(p\)-value is greater than 0.05, so fail to reject \(H_0\). There is not convincing evidence for \(H_a\). That does not prove the mean is 8.`)}
          {n < 30 && rich(tex` With \(n\) below 30, the sample must also show no strong skew or outliers.`)}</p>
      </Readout>
    </>
  );
}

export default function TLab({ preset = 'critical' }) {
  const [mode, setMode] = useState(preset === 'test' ? 'test' : 'critical');
  return (
    <SimCard title="the t-distribution at work">
      <Picker label="What to find" list={MODES} id={mode} onPick={setMode} />
      {mode === 'test' ? <Test /> : <Critical />}
    </SimCard>
  );
}
