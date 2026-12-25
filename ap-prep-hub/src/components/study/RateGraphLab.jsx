import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Integrated rate laws, AP Chemistry 5.3. Rebuilt from Dan McCreary's "Integrated Rate Law Grapher"
// MicroSim (CC BY-NC-SA 4.0): one graph at a time instead of three, plus half-lives.
const ORDERS = [{ id: 0, label: 'Zero order' }, { id: 1, label: 'First order' }, { id: 2, label: 'Second order' }];
const GRAPHS = [
  { id: 0, label: '[A]', y: [-0.3, 2.3], f: (a) => a, slope: '−k' },
  { id: 1, label: 'ln [A]', y: [-5.6, 1.6], f: Math.log, slope: '−k' },
  { id: 2, label: '1/[A]', y: [-1.6, 12], f: (a) => 1 / a, slope: 'k' },
];
const UNITS = ['M/s', 's⁻¹', 'M⁻¹ s⁻¹'];
const END = 100;

/** Concentration at time t. Exported for tests. */
export const concentration = (order, k, a0, t) => (order === 0 ? Math.max(0, a0 - k * t) : order === 1 ? a0 * Math.exp(-k * t) : 1 / (1 / a0 + k * t));
/** Half-life that starts from concentration a. Exported for tests. */
export const halfLife = (order, k, a) => (order === 0 ? a / (2 * k) : order === 1 ? Math.LN2 / k : 1 / (k * a));

export default function RateGraphLab() {
  const [order, setOrder] = useState(1);
  const [graph, setGraph] = useState(0);
  const [k, setK] = useState(0.03);
  const [a0, setA0] = useState(1);
  const g = GRAPHS[graph];
  const p = makePlot([-11, 106], g.y, 320, 210);
  const straight = order === graph;
  const t1 = halfLife(order, k, a0);
  const t2 = halfLife(order, k, a0 / 2);
  const stop = order === 0 ? Math.min(END, a0 / k) : END;
  const dots = [[t1, a0 / 2], [t1 + t2, a0 / 4]].filter(([t]) => t <= END);
  return (
    <SimCard title="which graph is straight?">
      <Picker label="Order of the reaction" list={ORDERS} id={order} onPick={setOrder} />
      <Picker label="Graph" list={GRAPHS} id={graph} onPick={setGraph} />
      <Plot p={p} xName="" yName={g.label} label={`${g.label} against time is ${straight ? 'a straight line' : 'curved'}`}>
        <path d={curve(p, (t) => g.f(concentration(order, k, a0, t)), [0, stop - 1e-6])} fill="none" strokeWidth="2.75" className={straight ? 'stroke-success-400' : 'stroke-primary-400'} />
        {dots.map(([t, a]) => <circle key={t} cx={p.X(t)} cy={p.Y(g.f(a))} r="5" className="fill-warning-400" />)}
      </Plot>
      <Legend items={[[straight ? 'bg-success-400' : 'bg-primary-400', straight ? 'straight line' : 'curve'], ['bg-warning-400', '1/2 left, then 1/4 left']]} />
      <p className="mt-1 text-center text-caption text-content-muted">Time in seconds (across)</p>
      <Slider label="Rate constant k" value={k} text={`${num(k, 3)} ${UNITS[order]}`} min={0.01} max={0.05} step={0.005} onChange={setK} />
      <Slider label="Starting [A]" value={a0} text={`${a0.toFixed(1)} M`} min={0.5} max={2} step={0.5} onChange={setA0} />
      <Readout rows={[
        ['This graph is', straight ? `straight, slope = ${g.slope}` : 'curved'],
        ['First half-life', `${num(t1, 1)} s`],
        ['Second half-life', `${num(t2, 1)} s`],
      ]}>
        <p>{straight ? `A straight ${g.label} graph tells you that the reaction is ${ORDERS[order].label.toLowerCase()}.` : 'This graph is curved, so it doesn’t show the order. Try the other graphs.'}</p>
        <p>{order === 1 ? 'Every half-life is the same. That happens only in a first-order reaction.' : order === 0 ? 'Each half-life is half as long as the one before.' : 'Each half-life is twice as long as the one before.'}</p>
      </Readout>
    </SimCard>
  );
}
