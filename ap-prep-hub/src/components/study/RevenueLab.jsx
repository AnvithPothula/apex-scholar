import React, { useState } from 'react';

/**
 * How land-based empires raised revenue, 1450–1750 (AP World History 3.2,
 * KC-4.3.I.D): one district's harvest under four of the CED's examples. Drag
 * the harvest and each system's own control to see who is paid first, who
 * carries the risk of a bad year, and how much the villagers keep.
 *
 * A simple model with made-up round numbers. A normal harvest is 100 loads
 * of grain; every amount is in loads.
 */
export const SYSTEMS = {
  farm: {
    name: 'Ottoman tax farming',
    knob: { label: "Tax farmer's rate", min: 20, max: 60, step: 5, value: 40, unit: '% of the harvest' },
    about: 'The sultan auctions the right to tax the district. The winning tax farmer pays 30 loads up front, then collects what he can.',
  },
  zamindar: {
    name: 'Mughal zamindars',
    knob: { label: "Zamindar's cut", min: 5, max: 25, step: 5, value: 10, unit: '% of the tax' },
    about: 'The state sets the tax at a third of an average harvest (33 loads). Local zamindars collect it and keep a cut.',
  },
  tribute: {
    name: 'Mexica tribute',
    knob: { label: 'Tribute on the list', min: 10, max: 40, step: 5, value: 25, unit: ' loads of goods' },
    about: 'A conquered city-state keeps its own ruler but sends the goods on its tribute list (cloth, cacao, feathers) to Tenochtitlan.',
  },
  silver: {
    name: 'Ming taxes in silver',
    knob: { label: 'Grain to buy 1 tael of silver', min: 2, max: 4.5, step: 0.5, value: 3, unit: ' loads' },
    about: 'The tax is 10 taels of silver. Villagers sell grain to get the silver, and salaried officials collect it.',
  },
};

const NORMAL = 100;
const FARM_BID = 30;
const DEMAND = 33;
const SILVER_TAX = 10;

/** Split one district's harvest. harvestPct: 50–150 (% of normal). */
export function revenue(system, harvestPct, knob) {
  const harvest = Math.round((NORMAL * harvestPct) / 100);
  let taken;
  let state;
  let collector = 0;
  if (system === 'farm') {
    taken = Math.round((harvest * knob) / 100);
    state = FARM_BID;
    collector = taken - FARM_BID;
  } else if (system === 'zamindar') {
    taken = DEMAND;
    collector = Math.round((DEMAND * knob) / 100);
    state = DEMAND - collector;
  } else if (system === 'tribute') {
    taken = knob;
    state = knob;
  } else {
    taken = Math.round(SILVER_TAX * knob);
    state = taken;
  }
  const kept = harvest - taken;
  return { harvest, taken, state, collector, kept, hungry: kept < 40 };
}

/** One sentence on who carries the risk at this setting. */
export function riskNote(system, r, harvestPct) {
  const bad = harvestPct < 100;
  if (system === 'farm') {
    if (r.collector < 0) return `The farmer loses ${-r.collector} loads: he paid 30 before the harvest came in. Next time he will bid less or squeeze harder. The sultan still got all 30.`;
    return bad
      ? 'Even in a poor year the sultan has his 30 loads, paid in advance. The farmer carries the risk, which pushes him to raise his rate.'
      : `The farmer clears ${r.collector} loads. The state gets cash early with no tax officials of its own, but has no say over how hard villagers are squeezed.`;
  }
  if (system === 'zamindar') {
    return bad
      ? 'The tax was set from an average harvest, so in a poor year the villagers still owe 33 loads. The zamindar and the state are paid first.'
      : `The zamindar keeps ${r.collector} loads for collecting. The state relies on these local elites, which ties them to Mughal rule but gives them power of their own.`;
  }
  if (system === 'tribute') {
    return bad
      ? 'The tribute list does not shrink in a poor year, so the conquered villagers carry the risk. Heavy tribute bred resentment of the Mexica.'
      : 'Tenochtitlan takes the listed goods without governing the city-state directly. Its rulers stay loyal only as long as the threat of force lasts.';
  }
  return r.taken > 30
    ? `When silver is scarce, the same 10 taels cost ${r.taken} loads of grain. Historians link this squeeze to the unrest before the Ming fell in 1644.`
    : 'Silver taxes are simple to collect and count, but the villagers must sell grain at market prices to pay them.';
}

const BAR_MAX = 150;

function Bar({ label, value, tone }) {
  const w = Math.max(0, Math.min(100, (value / BAR_MAX) * 100));
  return (
    <div className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-2 text-body-sm">
      <span className="text-content-secondary">{label}</span>
      <span className="h-3 rounded bg-base-800 overflow-hidden">
        <span className={`block h-full ${tone}`} style={{ width: `${w}%` }} />
      </span>
      <span className={`text-right font-semibold ${value < 0 ? 'text-error-400' : 'text-content-primary'}`}>{value < 0 ? `−${-value}` : value}</span>
    </div>
  );
}

export default function RevenueLab() {
  const [system, setSystem] = useState('farm');
  const [harvestPct, setHarvestPct] = useState(100);
  const [knobs, setKnobs] = useState(() => Object.fromEntries(Object.entries(SYSTEMS).map(([k, s]) => [k, s.knob.value])));
  const s = SYSTEMS[system];
  const knob = knobs[system];
  const r = revenue(system, harvestPct, knob);
  const collectorLabel = system === 'farm' ? 'Tax farmer' : 'Zamindar';

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · how empires raised revenue</p>
      <div className="grid grid-cols-2 gap-2 mb-3" role="group" aria-label="Tax system">
        {Object.entries(SYSTEMS).map(([id, x]) => (
          <button key={id} type="button" onClick={() => setSystem(id)} aria-pressed={system === id}
            className={`px-3 py-2 rounded-md text-body-sm border ${system === id ? 'border-primary-500 text-content-primary bg-base-800' : 'border-border-strong text-content-secondary hover:border-primary-500'}`}>
            {x.name}
          </button>
        ))}
      </div>
      <p className="text-body-sm text-content-secondary mb-3">{s.about}</p>
      <label className="block text-body-sm text-content-secondary mb-2">
        Harvest: <span className="font-semibold text-content-primary">{harvestPct}% of normal ({r.harvest} loads)</span>
        <input type="range" min="50" max="150" step="10" value={harvestPct} aria-label="Harvest"
          onChange={(e) => setHarvestPct(Number(e.target.value))} className="w-full accent-primary-500" />
      </label>
      <label className="block text-body-sm text-content-secondary mb-3">
        {s.knob.label}: <span className="font-semibold text-content-primary">{knob}{s.knob.unit}</span>
        <input type="range" min={s.knob.min} max={s.knob.max} step={s.knob.step} value={knob} aria-label={s.knob.label}
          onChange={(e) => setKnobs({ ...knobs, [system]: Number(e.target.value) })} className="w-full accent-primary-500" />
      </label>
      <div className="rounded bg-base-800 p-3 space-y-2" aria-live="polite">
        <Bar label="State's treasury" value={r.state} tone="bg-primary-500" />
        {(system === 'farm' || system === 'zamindar') && <Bar label={collectorLabel} value={r.collector} tone="bg-accent-500" />}
        <Bar label="Villagers keep" value={r.kept} tone={r.hungry ? 'bg-error-500' : 'bg-success-500'} />
        <p className="text-body-sm text-content-secondary pt-1">
          Villagers paid {r.taken} of {r.harvest} loads.{r.hungry ? ' They keep under 40, too little to live on in this model: flight from the land and revolts followed squeezes like this.' : ''}
        </p>
        <p className="text-body-sm text-content-primary">{riskNote(system, r, harvestPct)}</p>
      </div>
      <p className="text-caption text-content-muted mt-2">A simplified model with round numbers, in loads of grain. Real rates varied by place and reign.</p>
    </div>
  );
}
