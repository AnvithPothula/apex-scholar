import React, { useMemo, useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, num, tex, usePlay } from './plot';

/** 200 nuclei that decay at random, against N = N₀e^(−λt) (AP Physics 2 15.7). Original to Apex. */
export const N0 = 200;
const TMAX = 20; // s

/** When each nucleus decays, in units of 1/λ. The same seed gives the same sample. */
export function sample(seed) {
  let s = seed * 7919 + 17;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < 5; i += 1) rnd();
  return Array.from({ length: N0 }, () => -Math.log(1 - rnd()));
}
export const leftAt = (times, k, t) => times.filter((x) => x > k * t).length;
export const half = (k) => Math.LN2 / k;

export default function DecayLab() {
  const [k, setK] = useState(0.15);
  const [t, setT] = useState(0);
  const [seed, setSeed] = useState(1);
  const [graph, setGraph] = useState('n');
  const play = usePlay(t, setT, { min: 0, max: TMAX, seconds: 10 });
  const times = useMemo(() => sample(seed), [seed]);
  const now = leftAt(times, k, t);
  const ln = graph === 'ln';
  const p = ln ? makePlot([0, TMAX], [-0.7, 6.2], 320, 190) : makePlot([0, TMAX], [-24, 215], 320, 190);
  const f = (n) => (ln ? (n > 0 ? Math.log(n) : NaN) : n);
  const h = half(k);
  return (
    <SimCard title="200 nuclei, one rule">
      <svg viewBox="0 0 320 132" className="mx-auto block w-full max-w-md" role="img" aria-label={`${now} of 200 nuclei have not decayed`}>
        {times.map((x, i) => <circle key={i} cx={13 + (i % 20) * 15.5} cy={9 + Math.floor(i / 20) * 12.6} r="4.8" className={x > k * t ? 'fill-primary-500' : 'fill-base-750'} />)}
      </svg>
      <Slider label="Time" value={t} text={`${num(t, 1)} s`} play={play} min={0} max={TMAX} step={0.1} onChange={setT} />
      <Slider label="Decay constant, λ" value={k} text={`${num(k)} per second`} min={0.05} max={0.5} step={0.05} onChange={setK} />
      <div className="mt-3 flex flex-wrap items-start justify-between gap-x-4">
        <Picker label="Graph" list={[{ id: 'n', label: 'N and time' }, { id: 'ln', label: 'ln N and time' }]} id={graph} onPick={setGraph} />
        <button type="button" onClick={() => { play.stop(); setT(0); setSeed(seed + 1); }} className={`${btn(false)} mb-3`}>New sample</button>
      </div>
      <Plot p={p} xName="t (s)" yName={ln ? 'ln N' : 'N'} label={`Nuclei left against time. The half-life is ${num(h, 1)} seconds.`}>
        {!ln && <path d={`M0,${p.Y(N0 / 2)}H${p.X(h)}V${p.Y(0)}`} fill="none" strokeDasharray="4 4" strokeWidth="1.5" className="stroke-content-muted" />}
        <path d={curve(p, (x) => f(N0 * Math.exp(-k * x)))} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-content-secondary" />
        <path d={curve(p, (x) => f(leftAt(times, k, x)), [0, Math.max(t, 0.01)])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        {now > 0 && <circle cx={p.X(t)} cy={p.Y(f(now))} r="5" className="fill-primary-400" />}
      </Plot>
      <Legend items={[['bg-primary-400', 'this sample'], ['bg-content-secondary', ln ? tex`\(\ln N_0 - \lambda t\)` : tex`\(N_0e^{-\lambda t}\)`]]} />
      <Readout playing={play.playing} rows={[
        [tex`Half-life, \(\ln 2/\lambda\)`, `${num(h, 1)} s`], ['Half-lives gone by', num(t / h, 1)], ['Nuclei left', `${now}`], ['The formula says', num(N0 * Math.exp(-k * t), 1)],
      ]}>
        <p>{ln ? 'On this graph the formula is a straight line. Its slope is −λ, so you can read the decay constant off measured data.'
          : t === 0 ? 'Press play. You can’t tell which nucleus will decay next, but the total follows the curve closely.'
            : now < 20 ? 'With only a few nuclei left, chance matters more, so the sample can stray from the curve.' : 'Nobody can say when a certain nucleus will decay. In every half-life, about half of those that are left do.'}</p>
      </Readout>
    </SimCard>
  );
}
