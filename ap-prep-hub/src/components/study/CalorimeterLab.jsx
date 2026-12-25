import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// Heat transfer and calorimetry, AP Chemistry 6.3–6.4 and 6.6. Original to Apex. An ideal
// calorimeter: no heat reaches the cup or the air.
export const VIEWS = [{ id: 'metal', label: 'Hot metal in water' }, { id: 'dissolve', label: 'Dissolve a salt' }];
export const C_WATER = 4.18; // J/(g·°C)
export const START = 20; // °C
export const METALS = [
  { id: 'al', label: 'Aluminum', c: 0.897 },
  { id: 'fe', label: 'Iron', c: 0.449 },
  { id: 'cu', label: 'Copper', c: 0.385 },
  { id: 'pb', label: 'Lead', c: 0.129 },
];
// Molar mass in g/mol and molar enthalpy of solution in kJ/mol.
export const SALTS = [
  { id: 'cacl2', label: 'CaCl₂', M: 110.98, dH: -81.3, use: ' Some hand warmers work this way.' },
  { id: 'naoh', label: 'NaOH', M: 40.0, dH: -44.5 },
  { id: 'nacl', label: 'NaCl', M: 58.44, dH: 3.9 },
  { id: 'nh4no3', label: 'NH₄NO₃', M: 80.04, dH: 25.7, use: ' Many instant cold packs work this way.' },
];
const WATER = 100; // g

/** Final temperature and heats (J) for hot metal in 100 g of water. Exported for tests. */
export function mix(c, mass, hot) {
  const [a, b] = [mass * c, WATER * C_WATER];
  const end = (a * hot + b * START) / (a + b);
  return { end, metal: a * (end - hot), water: b * (end - START) };
}
/** Temperature change of the solution when a salt dissolves in 100 g of water. Exported for tests. */
export function dissolve({ M, dH }, grams) {
  const mol = grams / M;
  const q = -mol * dH; // kJ gained by the solution
  return { mol, q, dT: (q * 1000) / ((WATER + grams) * C_WATER) };
}
const kJ = (v) => `${v > 0 ? '+' : ''}${num(v)} kJ`;
const deg = (v) => `${num(v, 1)} °C`;
const TIME = 60;
const approach = (from, to, t) => (t >= TIME ? to : to + (from - to) * Math.exp(-t / 11));

function Metal() {
  const [id, setId] = useState('al');
  const [mass, setMass] = useState(50);
  const [hot, setHot] = useState(90);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: TIME, seconds: 5 });
  const metal = METALS.find((m) => m.id === id);
  const r = mix(metal.c, mass, hot);
  const p = makePlot([-5, TIME + 2], [10, 108], 320, 200);
  const done = t >= TIME;
  const reset = (set) => (v) => { play.stop(); setT(0); set(v); };
  const now = [approach(hot, r.end, t), approach(START, r.end, t)];
  return (
    <>
      <Picker label="Metal" list={METALS} id={id} onPick={reset(setId)} />
      <Plot p={p} xName="time (s)" yName="temperature (°C)" label={`After ${num(t, 0)} seconds the metal is at ${deg(now[0])} and the water is at ${deg(now[1])}`}>
        {t > 0 && <path d={curve(p, (x) => approach(hot, r.end, x), [0, t])} fill="none" strokeWidth="2.75" className="stroke-warning-400" />}
        {t > 0 && <path d={curve(p, (x) => approach(START, r.end, x), [0, t])} fill="none" strokeWidth="2.75" className="stroke-info-400" />}
        <circle cx={p.X(t)} cy={p.Y(now[0])} r="5" className="fill-warning-400" />
        <circle cx={p.X(t)} cy={p.Y(now[1])} r="5" className="fill-info-400" />
      </Plot>
      <Legend items={[['bg-warning-400', 'metal'], ['bg-info-400', 'water']]} />
      <Slider label="Time in the water" value={t} text={`${num(t, 0)} s`} play={play} min={0} max={TIME} step={1} onChange={setT} />
      <Slider label="Mass of metal" value={mass} text={`${mass} g`} min={10} max={200} step={10} onChange={reset(setMass)} />
      <Slider label="Starting temperature of metal" value={hot} text={`${hot} °C`} min={20} max={100} step={5} onChange={reset(setHot)} />
      <Readout playing={play.playing} rows={[
        ['Specific heat of metal', `${metal.c} J/(g·°C)`],
        ['Temperatures now', `${deg(now[0])}, ${deg(now[1])}`],
        ['Heat, metal', kJ((mass * metal.c * (now[0] - hot)) / 1000)],
        ['Heat, water', kJ((WATER * C_WATER * (now[1] - START)) / 1000)],
      ]}>
        <p>{hot === START
          ? 'Both start at the same temperature, so no heat flows overall.'
          : !done
            ? 'Heat flows from the metal to the water until their temperatures are equal. Press play.'
            : 'Thermal equilibrium. The metal lost exactly as much heat as the water gained, but the water’s temperature changed less, because it takes more energy to warm it.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">100 g of water starts at 20 °C. The heats are found from q = mcΔT. The time scale is only an example.</p>
    </>
  );
}

function Dissolve() {
  const [id, setId] = useState('cacl2');
  const [grams, setGrams] = useState(10);
  const salt = SALTS.find((s) => s.id === id);
  const r = dissolve(salt, grams);
  const end = START + r.dT;
  const w = (v) => `${Math.min(100, Math.max(0, v))}%`;
  return (
    <>
      <Picker label="Salt" list={SALTS} id={id} onPick={setId} />
      <div className="my-3 space-y-2" role="img" aria-label={`The temperature goes from 20 to ${deg(end)}`}>
        {[['Before', START, 'bg-content-muted'], ['After', end, r.dT > 0 ? 'bg-warning-400' : 'bg-info-400']].map(([name, v, tone]) => (
          <div key={name} className="flex items-center gap-2 text-body-sm">
            <span className="w-14 text-content-secondary">{name}</span>
            <span className="flex-1 h-5 rounded bg-base-900 border border-border overflow-hidden"><span className={`block h-full ${tone} transition-[width] duration-300`} style={{ width: w((v / 70) * 100) }} /></span>
            <span className="w-16 text-right font-semibold text-content-primary">{deg(v)}</span>
          </div>
        ))}
      </div>
      <Slider label="Mass of salt" value={grams} text={`${grams} g`} min={1} max={20} step={1} onChange={setGrams} />
      <Readout rows={[
        ['Amount of salt', `${r.mol.toFixed(3)} mol`],
        ['ΔT of the solution', `${r.dT > 0 ? '+' : ''}${deg(r.dT)}`],
        ['q of the solution', kJ(r.q)],
        ['ΔH per mole', `${kJ(salt.dH)}/mol`],
      ]}>
        <p>{r.dT > 0
          ? 'The solution gets warmer, so dissolving releases heat. It’s exothermic, and ΔH is negative.'
          : 'The solution gets colder, so dissolving absorbs heat. It’s endothermic, and ΔH is positive.'}{salt.use}
          {salt.id === 'nacl' && ' The change is small, because separating the particles takes only a little more energy than the new attractions release.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The salt is added to 100 g of water at 20 °C. The solution’s specific heat is taken as 4.18 J/(g·°C), and its mass includes the salt.</p>
    </>
  );
}

export default function CalorimeterLab({ preset = 'metal' }) {
  const [view, setView] = useState(VIEWS.some((v) => v.id === preset) ? preset : 'metal');
  return (
    <SimCard title="Calorimeter">
      <Picker label="Experiment" list={VIEWS} id={view} onPick={setView} />
      {view === 'metal' ? <Metal /> : <Dissolve />}
    </SimCard>
  );
}
