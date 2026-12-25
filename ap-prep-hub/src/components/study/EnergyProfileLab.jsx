import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

// Reaction energy profiles, AP Chemistry 5.6, 5.10 and 5.11. The catalyst view is rebuilt from Dan McCreary's
// "Catalyzed vs. Uncatalyzed Energy Profile" MicroSim (CC BY-NC-SA 4.0).
const VIEWS = [{ id: 'one', label: 'One step' }, { id: 'two', label: 'Two steps' }, { id: 'catalyst', label: 'Add a catalyst' }];
const MIDDLE = 15; // energy of the intermediate in the two-step view, kJ/mol above the reactants

/** Energies of reactants, transition states, intermediates and products, in order (reactants = 0). Exported for tests. */
export function levels(view, { ea, first, second, dE }) {
  if (view === 'two') return [0, first, MIDDLE, MIDDLE + second, dE];
  const top = Math.round(ea * 0.55);
  return view === 'catalyst' ? [0, top, top - 15, top - 5, dE] : [0, ea, dE];
}

/** A smooth path through the levels for x in 0–100, flat at both ends. Exported for tests. */
export function profile(list, x) {
  const t = Math.min(1, Math.max(0, (x - 12) / 76)) * (list.length - 1);
  const i = Math.min(list.length - 2, Math.floor(t));
  return list[i] + ((list[i + 1] - list[i]) * (1 - Math.cos(Math.PI * (t - i)))) / 2;
}

const p = makePlot([-4, 104], [-52, 118], 320, 220);
const at = (list, i) => 12 + (76 * i) / (list.length - 1);
const kJ = (v) => `${num(v)} kJ/mol`;

function Arrow({ x, from, to, tone }) {
  const [a, b] = [p.Y(from), p.Y(to)];
  const s = b < a ? 1 : -1;
  return (
    <g className={tone}>
      <line x1={p.X(x)} x2={p.X(x)} y1={a} y2={b + 5 * s} strokeWidth="2.5" />
      <path d={`M${p.X(x) - 5} ${b + 7 * s} L${p.X(x)} ${b} L${p.X(x) + 5} ${b + 7 * s} Z`} strokeWidth="0" />
    </g>
  );
}

export default function EnergyProfileLab({ preset = 'one' }) {
  const [view, setView] = useState(VIEWS.some((v) => v.id === preset) ? preset : 'one');
  const [ea, setEa] = useState(70);
  const [first, setFirst] = useState(75);
  const [second, setSecond] = useState(35);
  const [dE, setDE] = useState(-25);
  const list = levels(view, { ea, first, second, dE });
  const top = list[1];
  const heat = dE < 0 ? 'The products have less energy, so energy is released.' : dE > 0 ? 'The products have more energy, so energy is absorbed.' : 'The products and reactants have the same energy.';
  return (
    <SimCard title="reaction energy profile">
      <Picker label="Reaction" list={VIEWS} id={view} onPick={setView} />
      <Plot p={p} xName="" yName="energy" xFmt={() => ''} yFmt={() => ''} label={`Energy profile with ${view === 'one' ? 'one peak' : 'two peaks'}`}>
        <line x1={p.X(0)} x2={p.X(100)} y1={p.Y(0)} y2={p.Y(0)} strokeDasharray="3 4" className="stroke-content-muted" />
        {view === 'catalyst' && <path d={curve(p, (x) => profile([0, ea, dE], x), [0, 100])} fill="none" strokeWidth="2" strokeDasharray="6 4" className="stroke-content-secondary" />}
        <path d={curve(p, (x) => profile(list, x), [0, 100])} fill="none" strokeWidth="2.75" className="stroke-primary-400" />
        <Arrow x={at(list, 1)} from={0} to={top} tone="stroke-warning-400 fill-warning-400" />
        {view === 'two' && <Arrow x={at(list, 3)} from={MIDDLE} to={list[3]} tone="stroke-warning-400 fill-warning-400" />}
        {dE !== 0 && <Arrow x={96} from={0} to={dE} tone="stroke-info-400 fill-info-400" />}
      </Plot>
      <Legend items={[['bg-primary-400', view === 'catalyst' ? 'with catalyst' : 'energy'], ...(view === 'catalyst' ? [['bg-content-secondary', 'without']] : []), ['bg-warning-400', 'activation energy'], ['bg-info-400', 'overall change']]} />
      {view === 'two' ? (
        <>
          <Slider label="Activation energy, step 1" value={first} text={kJ(first)} min={25} max={90} step={5} onChange={setFirst} />
          <Slider label="Activation energy, step 2" value={second} text={kJ(second)} min={20} max={90} step={5} onChange={setSecond} />
        </>
      ) : <Slider label={view === 'catalyst' ? 'Activation energy without catalyst' : 'Activation energy'} value={ea} text={kJ(ea)} min={50} max={100} step={5} onChange={setEa} />}
      <Slider label="Overall energy change" value={dE} text={kJ(dE)} min={-40} max={20} step={5} onChange={setDE} />
      {view === 'one' && (
        <Readout rows={[['Forward activation energy', kJ(ea)], ['Reverse activation energy', kJ(ea - dE)]]}>
          <p>{heat} The reverse reaction climbs from the products to the same peak.</p>
        </Readout>
      )}
      {view === 'two' && (
        <Readout rows={[['Peaks', '2, so 2 steps'], ['Slow step', first === second ? 'about equal' : first > second ? 'step 1' : 'step 2']]}>
          <p>{first === second ? 'The steps have equal activation energies.' : `Step ${first > second ? 1 : 2} has the larger activation energy, so it is the rate-limiting step.`} The dip between the peaks is the intermediate.</p>
        </Readout>
      )}
      {view === 'catalyst' && (
        <Readout rows={[['Without a catalyst', kJ(ea)], ['With a catalyst', kJ(top)], ['Overall energy change', `${kJ(dE)} for both`]]}>
          <p>The catalyst gives a different path with a lower peak. The reactants, the products and the overall energy change stay the same.</p>
        </Readout>
      )}
    </SimCard>
  );
}
