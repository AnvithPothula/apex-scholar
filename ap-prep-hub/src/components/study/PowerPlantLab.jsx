import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn, useFrame } from './plot';

// What turns the generator? The same chain with different starts. AP Environmental Science Unit 6. Original to Apex.
// `chain` = which steps this source uses. `power` = units of electricity from 100 units of heat (US averages, rounded).
export const PLANTS = [
  { id: 'coal', label: 'Coal', chain: ['heat', 'steam', 'turbine', 'generator'], start: 'Burn coal', renewable: false, power: 33, out: 'Carbon dioxide, sulfur dioxide, mercury, ash', catch: 'The most carbon dioxide for each unit of electricity.' },
  { id: 'gas', label: 'Natural gas', chain: ['heat', 'steam', 'turbine', 'generator'], start: 'Burn gas', renewable: false, power: 45, out: 'Carbon dioxide, about half as much as coal', catch: 'The cleanest fossil fuel to burn, but still a fossil fuel. Fracking can pollute groundwater.' },
  { id: 'nuclear', label: 'Nuclear', chain: ['heat', 'steam', 'turbine', 'generator'], start: 'Split uranium', renewable: false, power: 33, out: 'No air pollutants, but thermal pollution', catch: 'The waste stays radioactive for a very long time.' },
  { id: 'biomass', label: 'Biomass', chain: ['heat', 'steam', 'turbine', 'generator'], start: 'Burn wood', renewable: true, power: 25, out: 'Carbon dioxide, carbon monoxide, nitrogen oxides, particulates', catch: 'Cheap, but cutting too many trees causes deforestation.' },
  { id: 'geo', label: 'Geothermal', chain: ['heat', 'steam', 'turbine', 'generator'], start: 'Heat in rock', renewable: true, out: 'Some hydrogen sulfide', catch: 'Only some places have hot rock close enough to reach.' },
  { id: 'hydro', label: 'Hydro', chain: ['turbine', 'generator'], start: 'Falling water', renewable: true, out: 'No air pollution or waste', catch: 'Dams are expensive and change habitats.' },
  { id: 'wind', label: 'Wind', chain: ['turbine', 'generator'], start: 'Moving air', renewable: true, out: 'No air pollution or waste', catch: 'Blades can kill birds and bats.' },
  { id: 'solar', label: 'Solar cell', chain: [], start: 'Sunlight', renewable: true, out: 'No air pollution or waste', catch: 'Works only in daylight. Large farms can harm desert ecosystems.' },
];
const USED = 75; // of 100 units, when waste heat is piped to buildings
/** Where 100 units of a fuel's energy go. */
export const split = ({ power }, cogen) => ({ power, heat: cogen ? USED - power : 0, lost: 100 - (cogen ? USED : power) });
export const canShare = (p) => ['coal', 'gas', 'biomass'].includes(p.id);

const STEPS = [['heat', 'Heat'], ['steam', 'Steam'], ['turbine', 'Turbine'], ['generator', 'Generator']];

export default function PowerPlantLab({ preset = 'coal' }) {
  const [id, setId] = useState(preset);
  const [cogen, setCogen] = useState(false);
  const [angle, setAngle] = useState(0);
  const plant = PLANTS.find((x) => x.id === id);
  const on = (s) => plant.chain.includes(s);
  const ref = useFrame((dt) => setAngle((a) => (a + dt * 150) % 360), on('turbine'));
  const share = cogen && canShare(plant);
  const e = plant.power && split(plant, share);
  const first = plant.chain[0];
  const entry = first ? 20 + STEPS.findIndex(([s]) => s === first) * 80 + 20 : 300;
  return (
    <SimCard title="What turns the generator?">
      <Picker label="Energy source" list={PLANTS} id={id} onPick={setId} />
      <svg ref={ref} viewBox="0 0 320 176" className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`${plant.start}: ${plant.chain.length ? plant.chain.join(', then ') : 'straight to electricity, with no turbine and no generator'}`}>
        <rect x="1" y="4" width="108" height="26" rx="6" className="fill-warning-500" />
        <text x="55" y="21" textAnchor="middle" fontSize="13" fontWeight="600" className="fill-base-950">{plant.start}</text>
        <path d={first === 'heat' ? 'M40,30V54' : `M109,17H${first ? entry : 295}V${first ? 54 : 136}`} fill="none" strokeWidth="2.5" className="stroke-warning-500" />
        <path d={first ? `M${entry - 5},52h10l-5,8z` : 'M290,134h10l-5,8z'} className="fill-warning-500" />
        {STEPS.map(([s, name], i) => {
          const x = 4 + i * 80;
          return (
            <g key={s} opacity={on(s) ? 1 : 0.35}>
              <rect x={x} y="62" width="72" height="62" rx="8" className={on(s) ? 'fill-base-800 stroke-primary-500' : 'fill-base-850 stroke-border-strong'} strokeWidth="1.5" strokeDasharray={on(s) ? undefined : '4 4'} />
              {i < 3 && on(s) && <path d={`M${x + 72},93h8`} strokeWidth="2.5" className="stroke-primary-500" />}
              <text x={x + 36} y="116" textAnchor="middle" fontSize="12" className="fill-content-primary">{name}</text>
              {s === 'heat' && <path d={`M${x + 36},70c10,10 10,16 6,24a10,10 0 0 1 -14,-2c-3,-6 2,-9 3,-13c1,3 3,4 4,3c1,-3 0,-8 1,-12z`} className="fill-error-500" />}
              {s === 'steam' && [24, 36, 48].map((dx) => <path key={dx} d={`M${x + dx},98c-6,-6 6,-10 0,-16s4,-8 0,-12`} fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-info-400" />)}
              {s === 'turbine' && <g transform={`translate(${x + 36} 84) rotate(${on(s) ? angle : 0})`}>{[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="0" cy="-9" rx="3.4" ry="7.5" transform={`rotate(${a})`} className="fill-primary-500" />)}<circle r="3" className="fill-content-primary" /></g>}
              {s === 'generator' && <path d={`M${x + 40},68l-12,18h8l-4,14l13,-19h-8z`} className="fill-warning-500" />}
            </g>
          );
        })}
        {first && <path d="M280,124v14M275,134h10l-5,8z" strokeWidth="2.5" className="stroke-warning-500 fill-warning-500" />}
        <text x="316" y="160" textAnchor="end" fontSize="13" fontWeight="600" className="fill-content-primary">Electricity</text>
      </svg>
      {e && (
        <div className="mt-2">
          <p className="mb-1 text-body-sm text-content-secondary">Where 100 units of heat go (typical plant)</p>
          <div className="flex h-7 overflow-hidden rounded-md text-caption font-semibold" aria-hidden="true">
            {[['power', 'bg-warning-500 text-base-950'], ['heat', 'bg-success-500 text-base-950'], ['lost', 'bg-base-750 text-content-secondary']].map(([k, c]) => (
              <div key={k} className={`flex items-center justify-center transition-all duration-300 ${c}`} style={{ width: `${e[k]}%` }}>{e[k] > 0 && e[k]}</div>
            ))}
          </div>
          <p className="mt-1 text-body-sm text-content-secondary">{e.power} become electricity, {e.heat > 0 && `${e.heat} warm buildings, `}{e.lost} are lost as waste heat.</p>
          {canShare(plant) && <button type="button" aria-pressed={cogen} onClick={() => setCogen(!cogen)} className={`${btn(cogen)} mt-2`}>Cogeneration: use the waste heat</button>}
        </div>
      )}
      <Readout rows={[['Renewable?', plant.renewable ? 'Yes' : 'No'], ['Steps before electricity', plant.chain.length || 'None']]}>
        <p><strong className="text-content-primary">While running:</strong> {plant.out}.</p>
        <p><strong className="text-content-primary">Drawback:</strong> {plant.catch}</p>
      </Readout>
    </SimCard>
  );
}
