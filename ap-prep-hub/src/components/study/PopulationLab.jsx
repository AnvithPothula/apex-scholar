import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// Exponential growth, logistic growth and overshoot, AP Environmental Science 3.4–3.5.
// Rebuilt from the Population Growth Simulator MicroSim in Dan McCreary's "Ecology" (CC BY-NC-SA 4.0);
// the delay that causes overshoot, and the damage to carrying capacity, are added.

export const YEARS = 60;
const STEPS = 4; // per year
const START = 20;

/**
 * Yearly population and carrying capacity. Growth responds to how crowded it was
 * `delay` years ago; every year above K uses up resources and lowers K for good.
 * An illustrative model, not data. Exported for tests.
 */
export function grow({ limited, rate, K, delay }) {
  const n = [START];
  const k = [K];
  for (let i = 0; i < YEARS * STEPS; i += 1) {
    const before = n[Math.max(0, i - delay * STEPS)];
    const now = n[i];
    n.push(Math.max(0, now + ((rate * now) / STEPS) * (limited ? 1 - before / k[i] : 1)));
    k.push(limited ? Math.max(K * 0.2, k[i] - (0.12 / STEPS) * Math.max(0, now - k[i])) : K);
  }
  const yearly = (list) => list.filter((_, i) => i % STEPS === 0);
  return { n: yearly(n), k: yearly(k) };
}

const TOP = 1500;
const p = makePlot([-5, 63], [-150, 1600], 320, 220);
const path = (list) => {
  const cut = list.findIndex((v) => v > TOP);
  return list.slice(0, cut < 0 ? undefined : cut).map((v, x) => `${x ? 'L' : 'M'}${p.X(x)} ${p.Y(v)}`).join('');
};

const MODES = [{ id: 'limited', label: 'Limited resources' }, { id: 'unlimited', label: 'Unlimited resources' }];

export default function PopulationLab() {
  const [mode, setMode] = useState('limited');
  const [rate, setRate] = useState(0.3);
  const [K, setK] = useState(600);
  const [delay, setDelay] = useState(0);
  const limited = mode === 'limited';
  const { n, k } = grow({ limited, rate, K, delay });
  const peak = Math.max(...n);
  const low = Math.min(...n.slice(n.indexOf(peak)));
  const over = limited && peak > K * 1.03;
  const pass = n.findIndex((v) => v > TOP);
  return (
    <SimCard title="population growth">
      <Picker label="Resources" list={MODES} id={mode} onPick={setMode} />
      <Plot p={p} xName="years" yName="population" label={limited ? `Peak of ${Math.round(peak)}, ending at ${Math.round(n[YEARS])}` : 'A curve that keeps getting steeper'}>
        {limited && <path d={path(k)} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-warning-400" />}
        <path d={path(n)} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'population'], ...(limited ? [['bg-warning-400', 'carrying capacity, K']] : [])]} />
      <Slider label="Growth rate" value={rate} text={`${Math.round(rate * 100)}% a year`} min={0.1} max={0.5} step={0.05} onChange={setRate} />
      {limited && <Slider label="Carrying capacity at the start" value={K} text={String(K)} min={200} max={800} step={50} onChange={setK} />}
      {limited && <Slider label="Years before shortages slow growth" value={delay} text={String(delay)} min={0} max={5} step={1} onChange={setDelay} />}
      <Readout rows={limited
        ? [['Highest population', String(Math.round(peak))], ['Lowest after the peak', over ? String(Math.round(low)) : 'no drop'], ['Carrying capacity at the end', String(Math.round(k[YEARS]))]]
        : [['Starting population', String(START)], ['Doubling time', `about 70 ÷ ${num(rate * 100, 0)} = ${num(70 / (rate * 100), 1)} years`], [`Passes ${TOP}`, pass < 0 ? 'after year 60' : `in year ${pass}`]]}>
        <p>{!limited
          ? 'With unlimited resources, growth keeps speeding up and makes a J shape. No real population can do this for long.'
          : over
            ? 'Overshoot: the population passes K before shortages slow it. It uses up resources, so K falls, and then the population dies back.'
            : 'Growth slows as the population nears K, then levels off. This makes an S shape.'}</p>
      </Readout>
    </SimCard>
  );
}
