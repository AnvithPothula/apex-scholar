import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// The four-stage demographic transition model, AP Environmental Science 3.9 and AP Human Geography 2.5.
// Rebuilt from the Demographic Transition Model MicroSim in Dan McCreary's "Ecology" (CC BY-NC-SA 4.0).

const YEARS_PER_STAGE = 50;
const at = (points, x) => {
  const i = Math.min(3, Math.floor(x));
  const f = x - i;
  const s = f * f * (3 - 2 * f);
  return points[i] + (points[i + 1] - points[i]) * s;
};
const BIRTHS = [40, 40, 40, 14, 12];
const DEATHS = [38, 38, 14, 10, 10];

/** Rates per 1,000 people at `x` (0 to 4, one unit per stage) and population compared with the start. Illustrative. Exported for tests. */
export function transition(x) {
  let grown = 0;
  const h = x / 100;
  for (let i = 0; i < 100; i += 1) grown += ((at(BIRTHS, (i + 0.5) * h) - at(DEATHS, (i + 0.5) * h)) / 1000) * YEARS_PER_STAGE * h;
  const birth = at(BIRTHS, x);
  const death = at(DEATHS, x);
  return { stage: Math.min(4, Math.floor(x) + 1), birth, death, rni: (birth - death) / 10, population: Math.exp(grown) };
}

const NOTES = [
  'Births and deaths are both high, so the population hardly grows. This is a preindustrial society.',
  'Deaths fall first, thanks to better food, clean water and medicine. Births stay high, so the population grows fast.',
  'Births fall as people move to cities, girls stay in school and family planning spreads. Growth slows down.',
  'Births and deaths are both low. The population is large and nearly stable.',
];
const p = { ...makePlot([-0.4, 4.15], [-6, 58], 320, 210), xt: [1, 2, 3] };

export default function DemographicLab() {
  const [x, setX] = useState(1.5);
  const play = usePlay(x, setX, { min: 0, max: 4, seconds: 10 });
  const r = transition(x);
  return (
    <SimCard title="demographic transition">
      <Plot p={p} xName="" yName="per 1,000 people" xFmt={() => ''} label={`Stage ${r.stage}: birth rate ${Math.round(r.birth)}, death rate ${Math.round(r.death)}`}>
        {[1, 2, 3].map((v) => <line key={v} x1={p.X(v)} x2={p.X(v)} y1={p.Y(0)} y2={p.Y(47)} strokeDasharray="4 4" className="stroke-content-muted" />)}
        {[0, 1, 2, 3].map((v) => <text key={v} x={p.X(v + 0.5)} y={p.Y(-4.5)} textAnchor="middle" fontSize="12" className={v + 1 === r.stage ? 'fill-content-primary font-semibold' : 'fill-content-muted'}>stage {v + 1}</text>)}
        <path d={curve(p, (v) => transition(v).population * 8, [0, 4])} fill="none" strokeWidth="2.5" className="stroke-content-secondary" strokeDasharray="6 4" />
        <path d={curve(p, (v) => at(BIRTHS, v), [0, 4])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <path d={curve(p, (v) => at(DEATHS, v), [0, 4])} fill="none" strokeWidth="2.75" className="stroke-error-400" />
        <line x1={p.X(x)} x2={p.X(x)} y1={p.Y(r.birth)} y2={p.Y(r.death)} strokeWidth="3" className="stroke-warning-400" />
        <circle cx={p.X(x)} cy={p.Y(r.birth)} r="5" className="fill-primary-400" />
        <circle cx={p.X(x)} cy={p.Y(r.death)} r="5" className="fill-error-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'birth rate'], ['bg-error-400', 'death rate'], ['bg-content-secondary', 'population (own scale)']]} />
      <Slider label="Development" value={x} text={`stage ${r.stage}`} play={play} min={0} max={4} step={0.1} onChange={setX} />
      <Readout playing={play.playing} rows={[
        ['Birth rate and death rate', `${num(r.birth, 0)} and ${num(r.death, 0)} per 1,000`],
        ['Rate of natural increase', `${num(r.rni, 1)}% a year`],
        ['Doubling time', r.rni >= 0.05 ? `about ${num(70 / Number(r.rni.toFixed(1)), 0)} years` : 'not growing'],
        ['Population', `${num(r.population, 1)} times the start`],
      ]}>
        <p>{NOTES[r.stage - 1]}</p>
      </Readout>
    </SimCard>
  );
}
