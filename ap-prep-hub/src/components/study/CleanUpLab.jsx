import React, { useState } from 'react';
import { Picker, SimCard, btn } from './plot';

// What does each device take out of the exhaust, and what gets through? AP Environmental Science 7.6. Original to Apex.
// `cut` = share of each pollutant that is left: 0.05 almost all removed, 0.5 some removed. Rounded on purpose.
export const SOURCES = [
  {
    id: 'coal', label: 'Coal power plant', out: ['Particulates', 'Sulfur dioxide', 'Nitrogen oxides', 'Carbon dioxide'],
    tools: [
      { id: 'esp', label: 'Electrostatic precipitator', cut: { Particulates: 0.05 }, how: 'Gives ash an electric charge, and charged plates pull it out. The ash still has to go somewhere, often a landfill.' },
      { id: 'scrub', label: 'Wet scrubber', cut: { 'Sulfur dioxide': 0.05, Particulates: 0.5 }, how: 'Sprays the smoke with a wet mix that often contains crushed limestone. It reacts with sulfur dioxide and catches some particles.' },
      { id: 'less', label: 'Use half the electricity', all: 0.5, how: 'Conservation. Less coal is burned, so every pollutant falls, carbon dioxide too.' },
    ],
  },
  {
    id: 'car', label: 'Car', out: ['Carbon monoxide', 'Nitrogen oxides', 'Hydrocarbons', 'Carbon dioxide'],
    tools: [
      { id: 'cat', label: 'Catalytic converter', cut: { 'Carbon monoxide': 0.05, 'Nitrogen oxides': 0.05, Hydrocarbons: 0.05 }, how: 'Turns CO, NOx and hydrocarbons into carbon dioxide, nitrogen, oxygen and water. Carbon dioxide still comes out.' },
      { id: 'less', label: 'Drive half as much', all: 0.5, how: 'Conservation. Less fuel is burned, so every pollutant falls.' },
      { id: 'ev', label: 'Switch to an electric car', all: 0, how: 'An alternative fuel. Nothing leaves the tailpipe, but the power plant that charges it may still pollute.' },
    ],
  },
  {
    id: 'pump', label: 'Gas pump', out: ['Fuel vapor (VOCs)'],
    tools: [
      { id: 'nozzle', label: 'Vapor recovery nozzle', cut: { 'Fuel vapor (VOCs)': 0.05 }, how: 'Pulls the vapor from the car’s tank back into the station’s tank, so it can’t help make smog.' },
      { id: 'less', label: 'Drive half as much', all: 0.5, how: 'Conservation. Fewer fill-ups, less vapor.' },
    ],
  },
];
/** Percent of each pollutant that still reaches the air: { name: 0–100 }. */
export const left = (source, on) => Object.fromEntries(source.out.map((p) => [p, Math.round(source.tools
  .filter((t) => on.includes(t.id)).reduce((x, t) => x * (t.all ?? t.cut[p] ?? 1), 100))]));

export default function CleanUpLab() {
  const [id, setId] = useState('coal');
  const [on, setOn] = useState([]);
  const source = SOURCES.find((s) => s.id === id);
  const rest = left(source, on);
  const used = source.tools.filter((t) => on.includes(t.id));
  const co2 = rest['Carbon dioxide'];
  return (
    <SimCard title="Clean up the exhaust">
      <Picker label="Source" list={SOURCES} id={id} onPick={(x) => { setId(x); setOn([]); }} />
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Ways to cut pollution">
        {source.tools.map((t) => (
          <button key={t.id} type="button" aria-pressed={on.includes(t.id)} className={btn(on.includes(t.id))}
            onClick={() => setOn(on.includes(t.id) ? on.filter((x) => x !== t.id) : [...on, t.id])}>{on.includes(t.id) ? '✓ ' : '+ '}{t.label}</button>
        ))}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">Still reaching the air</p>
      <ul className="space-y-2">
        {source.out.map((p) => (
          <li key={p}>
            <span className="flex justify-between gap-2 text-body-sm"><span className="text-content-primary">{p}</span><span className="font-semibold text-content-primary">{rest[p] === 100 ? 'all of it' : rest[p] === 0 ? 'none' : `about ${rest[p]}%`}</span></span>
            <span className="mt-1 block h-2.5 rounded-full bg-base-750"><span className={`block h-full rounded-full transition-all duration-300 ${rest[p] > 60 ? 'bg-error-500' : rest[p] > 20 ? 'bg-warning-500' : 'bg-success-500'}`} style={{ width: `${rest[p]}%` }} /></span>
          </li>
        ))}
      </ul>
      <div className="mt-3 space-y-1 rounded bg-base-800 p-3 text-body-sm text-content-secondary" aria-live="polite">
        {used.length === 0 && <p>Nothing is cleaned yet. Add something above.</p>}
        {used.map((t) => <p key={t.id}><b className="text-content-primary">{t.label}:</b> {t.how}</p>)}
        {used.length > 0 && co2 === 100 && <p>Carbon dioxide is untouched. To cut it, burn less fuel.</p>}
      </div>
      <p className="mt-3 text-caption text-content-muted">Rounded amounts. Real devices vary.</p>
    </SimCard>
  );
}
