import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, rich, tex } from './plot';
import { normalCdf } from './PowerLab';

/**
 * Normal and binomial probabilities as shaded area (AP Statistics 2.10–2.12):
 * set the parameters and the two ends, and see the area, the z-scores and, for
 * a binomial, how close the normal curve comes.
 */
export const normalBetween = (mu, sigma, lo, hi) => normalCdf((hi - mu) / sigma) - normalCdf((lo - mu) / sigma);

/** P(X = 0), …, P(X = n). Built term to term, so nothing overflows at n = 60. */
export function binomial(n, p) {
  const out = [(1 - p) ** n];
  for (let k = 1; k <= n; k++) out.push((out[k - 1] * (n - k + 1) * p) / (k * (1 - p)));
  return out;
}
export const normalPdf = (x, mu, sigma) => Math.exp(-(((x - mu) / sigma) ** 2) / 2) / (sigma * Math.sqrt(2 * Math.PI));

const pct = (v) => (v > 0 && v < 0.0001 ? 'less than 0.0001' : v > 0.9999 && v < 1 ? 'more than 0.9999' : v.toFixed(4));
const hideY = () => '';

function Normal() {
  const [mu, setMu] = useState(64.5);
  const [sigma, setSigma] = useState(2.5);
  const [[lo, hi], setEnds] = useState([62, 67]);
  const p = makePlot([46, 83], [-0.026, 0.22], 320, 200);
  const f = (x) => normalPdf(x, mu, sigma);
  const area = normalBetween(mu, sigma, lo, hi);
  const [zl, zh] = [(lo - mu) / sigma, (hi - mu) / sigma];
  const within = [1, 2, 3].find((q) => Math.abs(zl + q) < 1e-9 && Math.abs(zh - q) < 1e-9);
  const width = (q) => setEnds([mu - q * sigma, mu + q * sigma]);
  return (
    <>
      <p className="text-body-sm text-content-secondary mb-2">Heights in inches. Shade the interval you want the proportion of.</p>
      <Plot p={p} xName="height" yName="" yFmt={hideY} label={`Normal curve, mean ${num(mu)}, standard deviation ${num(sigma)}; area from ${num(lo)} to ${num(hi)} is ${pct(area)}`}>
        {hi > lo && <path d={`${curve(p, f, [lo, hi], 120)} L${p.X(hi)},${p.Y(0)} L${p.X(lo)},${p.Y(0)} Z`} className="fill-primary-500/40" />}
        {[-3, -2, -1, 0, 1, 2, 3].map((z) => <line key={z} x1={p.X(mu + z * sigma)} x2={p.X(mu + z * sigma)} y1={p.Y(f(mu + z * sigma))} y2={p.Y(0)} strokeDasharray="3 3" className={z ? 'stroke-content-muted' : 'stroke-warning-400'} />)}
        <path d={curve(p, f)} fill="none" strokeWidth="2.5" className="stroke-primary-400" />
      </Plot>
      <p className="text-caption text-content-muted text-center mt-1">Dashed lines: the mean (in color) and 1, 2 and 3 standard deviations either side.</p>
      <div className="grid wide:grid-cols-2 gap-x-4">
        <Slider label={tex`Mean \(\mu\)`} value={mu} text={num(mu)} min="58" max="70" step="0.5" onChange={setMu} />
        <Slider label={tex`Standard deviation \(\sigma\)`} value={sigma} text={num(sigma)} min="2" max="4" step="0.5" onChange={setSigma} />
        <Slider label="From" value={lo} text={num(lo)} min="46" max="83" step="0.5" onChange={(v) => setEnds([v, Math.max(v, hi)])} />
        <Slider label="To" value={hi} text={num(hi)} min="46" max="83" step="0.5" onChange={(v) => setEnds([Math.min(v, lo), v])} />
      </div>
      <div className="flex flex-wrap gap-2 mt-3" role="group" aria-label="Within how many standard deviations">
        {[1, 2, 3].map((q) => <button key={q} type="button" aria-pressed={within === q} onClick={() => width(q)} className={btn(within === q)}>Within {q} SD</button>)}
      </div>
      <Readout rows={[
        [tex`\(z\) for ${num(lo)}: \(\frac{${num(lo)} - ${num(mu)}}{${num(sigma)}}\)`, num(zl)],
        [tex`\(z\) for ${num(hi)}: \(\frac{${num(hi)} - ${num(mu)}}{${num(sigma)}}\)`, num(zh)],
        ['Shaded proportion', pct(area)],
        [`Below ${num(hi)}`, pct(normalCdf(zh))],
        [`Above ${num(hi)}`, pct(1 - normalCdf(zh))],
      ]}>
        <p>{rich(within ? tex`This is the empirical rule: about ${['68%', '95%', '99.7%'][within - 1]} of a normal distribution lies within ${within} standard deviation${within > 1 ? 's' : ''} of the mean, whatever \(\mu\) and \(\sigma\) are.`
          : tex`Change \(\mu\) or \(\sigma\) and the \(z\)-scores move with them. Only the \(z\)-scores decide the area.`)}</p>
      </Readout>
    </>
  );
}

function Binomial() {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.7);
  const [[lo, hi], setEnds] = useState([8, 8]);
  const [bell, setBell] = useState(false);
  const probs = binomial(n, p);
  const mu = n * p;
  const sigma = Math.sqrt(n * p * (1 - p));
  const top = Math.max(...probs) * 1.2;
  const w = makePlot([-0.8, n + 0.8], [-0.12 * top, top], 320, 200);
  const total = probs.slice(lo, hi + 1).reduce((a, b) => a + b, 0);
  const bar = Math.max(1.5, w.X(1) - w.X(0) - (n > 30 ? 1 : 3));
  const setTrials = (v) => { setN(v); setEnds([Math.min(lo, v), Math.min(hi, v)]); };
  const large = mu >= 10 && n * (1 - p) >= 10;
  const event = lo === hi ? tex`\(P(X = ${lo})\)` : lo === 0 ? tex`\(P(X \le ${hi})\)` : hi === n ? tex`\(P(X \ge ${lo})\)` : tex`\(P(${lo} \le X \le ${hi})\)`;
  return (
    <>
      <p className="text-body-sm text-content-secondary mb-2">{rich(tex`\(X\) counts the successes in \(n\) independent trials, each with probability \(p\).`)}</p>
      <Plot p={w} xName="" yName="" yFmt={hideY} label={`Binomial distribution, n = ${n}, p = ${num(p)}; ${event} = ${pct(total)}`}>
        {probs.map((v, k) => <rect key={k} x={w.X(k) - bar / 2} width={bar} y={w.Y(v)} height={w.Y(0) - w.Y(v)} className={k >= lo && k <= hi ? 'fill-primary-500' : 'fill-content-muted/40'} />)}
        {bell && <path d={curve(w, (x) => normalPdf(x, mu, sigma))} fill="none" strokeWidth="2" className="stroke-warning-400" />}
        <line x1={w.X(mu)} x2={w.X(mu)} y1="0" y2={w.Y(0)} strokeDasharray="4 4" className="stroke-warning-400" />
      </Plot>
      <p className="text-caption text-content-muted text-center mt-1">Across: the number of successes. Teal bars: the outcomes you count. Dashed line: the mean.</p>
      <div className="grid wide:grid-cols-2 gap-x-4">
        <Slider label={tex`Trials \(n\)`} value={n} text={String(n)} min="1" max="60" step="1" onChange={setTrials} />
        <Slider label={tex`Probability of success \(p\)`} value={p} text={p.toFixed(2)} min="0.05" max="0.95" step="0.05" onChange={(v) => setP(Math.round(v * 100) / 100)} />
        <Slider label="From" value={lo} text={String(lo)} min="0" max={n} step="1" onChange={(v) => setEnds([v, Math.max(v, hi)])} />
        <Slider label="To" value={hi} text={String(hi)} min="0" max={n} step="1" onChange={(v) => setEnds([Math.min(v, lo), v])} />
      </div>
      <div className="mt-3"><button type="button" aria-pressed={bell} onClick={() => setBell(!bell)} className={btn(bell)}>Lay a normal curve over it</button></div>
      <Readout rows={[[tex`Mean \(\mu = np\)`, num(mu)], [tex`SD \(\sigma = \sqrt{np(1 - p)}\)`, num(sigma, 3)], [event, pct(total)], ['Everything else', pct(Math.max(0, 1 - total))]]}>
        <p>{lo === hi ? rich(tex`One bar: \(\binom{${n}}{${lo}}(${num(p)})^{${lo}}(${num(1 - p)})^{${n - lo}}\).`) : `Add the ${hi - lo + 1} teal bars. “At least” and “at most” questions are sums like this, or 1 minus the other bars.`}</p>
        <p className={large ? '' : 'text-warning-400'}>{rich(tex`\(np = ${num(mu)}\) and \(n(1 - p) = ${num(n * (1 - p))}\):`)} {large ? 'both are at least 10, so the shape is close to normal.' : 'they are not both at least 10, so don’t treat it as normal.'}</p>
      </Readout>
    </>
  );
}

export default function DistributionLab({ preset = 'normal' }) {
  const [mode, setMode] = useState(preset === 'binomial' ? 'binomial' : 'normal');
  return (
    <SimCard title="probability as area">
      <Picker label="Distribution" list={[{ id: 'normal', label: 'Normal' }, { id: 'binomial', label: 'Binomial' }]} id={mode} onPick={setMode} />
      {mode === 'normal' ? <Normal /> : <Binomial />}
    </SimCard>
  );
}
