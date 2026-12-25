import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot } from './plot';

// Survivorship curves on a log scale, AP Environmental Science 3.2–3.3.
// Rebuilt from the Survivorship Curve Explorer MicroSim in Dan McCreary's "Ecology" (CC BY-NC-SA 4.0).

const COHORT = 1000;
const SPECIES = [
  { id: 'elephant', label: 'Elephant', type: 'I', bend: 6, strategy: 'K-selected', young: 'one calf at a time, with years of care', note: 'Most live to old age. Then deaths rise fast.' },
  { id: 'robin', label: 'Robin', type: 'II', bend: 1, strategy: 'in between', young: 'a few eggs in a nest, with some care', note: 'The risk of dying is about the same at every age, so the line is straight on this scale.' },
  { id: 'oyster', label: 'Oyster', type: 'III', bend: 0.22, strategy: 'r-selected', young: 'millions of eggs, with no care', note: 'Nearly all die very young. The few that survive can live a long time.' },
];

/** Survivors out of 1,000 after a share of the longest life (0 to 1). Idealized shapes. Exported for tests. */
export const survivors = (id, age) => COHORT * 10 ** (-3 * age ** SPECIES.find((s) => s.id === id).bend);

const p = makePlot([-13, 106], [-0.35, 3.7], 320, 220);
const COLORS = { elephant: ['stroke-primary-400', 'bg-primary-400'], robin: ['stroke-warning-400', 'bg-warning-400'], oyster: ['stroke-error-400', 'bg-error-400'] };

export default function SurvivorshipLab() {
  const [id, setId] = useState('elephant');
  const [age, setAge] = useState(20);
  const s = SPECIES.find((x) => x.id === id);
  const alive = survivors(id, age / 100);
  return (
    <SimCard title="survivorship curves">
      <Picker label="Species" list={SPECIES} id={id} onPick={setId} />
      <Plot p={p} xName="" yName="survivors (log scale)" yFmt={(v) => (Number.isInteger(v) ? (10 ** v).toLocaleString('en-US') : '')} label={`Type ${s.type} curve. ${Math.round(alive)} of ${COHORT} are alive at ${age}% of the longest life.`}>
        {SPECIES.map((x) => <path key={x.id} d={curve(p, (v) => Math.log10(survivors(x.id, Math.max(0, v) / 100)), [0, 100])} fill="none" strokeWidth={x.id === id ? 3.25 : 1.75} opacity={x.id === id ? 1 : 0.45} className={COLORS[x.id][0]} />)}
        <circle cx={p.X(age)} cy={p.Y(Math.log10(alive))} r="6" className="fill-content-primary" />
      </Plot>
      <Legend items={SPECIES.map((x) => [COLORS[x.id][1], `Type ${x.type}`])} />
      <Slider label="Age, % of the longest life (across)" value={age} text={`${age}%`} min={0} max={100} step={5} onChange={setAge} />
      <Readout rows={[
        ['Curve', `Type ${s.type}`],
        ['Still alive', `${Math.round(alive)} of ${COHORT.toLocaleString('en-US')}`],
        ['Strategy', s.strategy],
        ['Offspring', s.young],
      ]}>
        <p>{s.note}</p>
      </Readout>
    </SimCard>
  );
}
