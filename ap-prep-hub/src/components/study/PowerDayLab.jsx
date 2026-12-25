import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, Stats, makePlot, num } from './plot';

/**
 * A city's electricity over one day: solar stops at sunset, wind comes and goes, and a plant that burns fuel fills
 * what is left. AP Environmental Science 6.8, 6.12. It starts from "Global Energy Mix Scenario Explorer" in Dan
 * McCreary's "Ecology: Systems Thinking for a Changing Planet" (CC BY-NC-SA 4.0), rebuilt as an hourly model.
 */
export const DEMAND = [62, 58, 56, 55, 57, 63, 72, 80, 82, 80, 78, 78, 79, 78, 78, 80, 86, 94, 100, 99, 94, 86, 76, 68]; // MW
const WIND = [0.5, 0.52, 0.5, 0.46, 0.42, 0.36, 0.3, 0.25, 0.22, 0.2, 0.22, 0.25, 0.28, 0.3, 0.33, 0.36, 0.4, 0.44, 0.46, 0.45, 0.44, 0.46, 0.48, 0.5];
const sun = (h) => Math.max(0, Math.sin((Math.PI * (h + 0.5 - 6)) / 12)) ** 1.2; // hour h runs from h to h + 1
// Median life-cycle emissions, g CO2-equivalent per kWh (IPCC 2014, Annex III).
export const GRAMS = { coal: 820, gas: 490, solar: 48, wind: 11, nuclear: 12 };
const TOTAL = DEMAND.reduce((a, b) => a + b);

/**
 * solar, wind and nuclear in MW of plant, battery in MWh. Runs three days so the battery settles; reports the last.
 * ponytail: a perfect battery with no loss or charging limit; add a round-trip factor if the lesson needs one.
 */
export function day({ solar, wind, nuclear, battery, backup }) {
  let stored = 0;
  const hours = [...DEMAND, ...DEMAND, ...DEMAND].map((need, i) => {
    const h = i % 24;
    const made = { nuclear, wind: wind * WIND[h], solar: solar * sun(h) };
    let gap = need;
    const used = {};
    ['nuclear', 'wind', 'solar'].forEach((k) => { used[k] = Math.min(gap, made[k]); gap -= used[k]; });
    const extra = made.nuclear + made.wind + made.solar - (need - gap);
    const charge = Math.min(extra, battery - stored);
    used.battery = Math.min(gap, stored);
    stored += charge - used.battery;
    used.backup = gap - used.battery;
    return { ...used, made, wasted: extra - charge };
  }).slice(-24);
  const sum = (f) => hours.reduce((a, x) => a + f(x), 0);
  const fuel = sum((x) => x.backup);
  const grams = fuel * GRAMS[backup] + ['solar', 'wind', 'nuclear'].reduce((a, k) => a + sum((x) => x.made[k]) * GRAMS[k], 0);
  return { hours, fuel: fuel / TOTAL, wasted: sum((x) => x.wasted), grams: grams / TOTAL };
}

const LAYERS = [['nuclear', 'accent'], ['wind', 'info'], ['solar', 'warning'], ['battery', 'success'], ['backup', 'muted']];
const FILL = { accent: 'fill-accent-500', info: 'fill-info-500', warning: 'fill-warning-500', success: 'fill-success-500', muted: 'fill-content-muted' };

export default function PowerDayLab() {
  const [solar, setSolar] = useState(0);
  const [wind, setWind] = useState(0);
  const [nuclear, setNuclear] = useState(0);
  const [battery, setBattery] = useState(0);
  const [backup, setBackup] = useState('gas');
  const now = day({ solar, wind, nuclear, battery, backup });
  const p = { ...makePlot([-2.6, 24.4], [-12, 118], 320, 210), xt: [6, 12, 18] };
  const say = () => {
    if (now.fuel > 0.995) return `Everything runs on ${backup}. Add some solar panels.`;
    if (now.fuel < 0.005) return 'No fuel burned today. Is anything being wasted? Could you do it with fewer panels or turbines?';
    if (now.wasted > 50 && battery < 100) return 'You make more than the city can use at some hours and burn fuel at others. A battery moves the extra to the evening.';
    if (solar > 0 && !wind && !nuclear) return 'Solar helps at midday. Demand peaks near 6 pm, when the sun is almost down.';
    return `Fuel still covers ${num(100 * now.fuel, 0)}% of the day. Look at which hours are gray.`;
  };
  return (
    <SimCard title="Can the city run without fuel for a day?">
      <Picker label="Plant that fills the gaps" list={[{ id: 'gas', label: 'Gas fills the gaps' }, { id: 'coal', label: 'Coal fills the gaps' }]} id={backup} onPick={setBackup} />
      <Plot p={p} label={`Electricity over one day. ${num(100 * now.fuel, 0)} percent comes from ${backup}.`} xName="" yName="MW" xFmt={() => ''} yFmt={(v) => (v < 0 ? '' : num(v))}>
        {now.hours.map((x, h) => {
          let base = 0;
          return LAYERS.map(([k, c]) => {
            const y = base;
            base += x[k];
            return x[k] > 0.05 && <rect key={k + h} x={p.X(h)} width={p.X(1) - p.X(0) + 0.4} y={p.Y(base)} height={p.Y(y) - p.Y(base) + 0.3} className={FILL[c]} opacity={k === 'backup' ? 0.55 : 0.9} />;
          });
        })}
        <path d={DEMAND.map((v, h) => `${h ? 'L' : 'M'}${p.X(h)},${p.Y(v)}H${p.X(h + 1)}`).join('')} fill="none" strokeWidth="2" className="stroke-content-primary" />
        {[[6, '6 am'], [12, 'noon'], [18, '6 pm']].map(([h, t]) => <text key={t} x={p.X(h)} y={p.Y(-9.5)} textAnchor="middle" fontSize="12" className="fill-content-muted">{t}</text>)}
      </Plot>
      <Legend items={[['bg-content-primary', 'demand'], ['bg-accent-500', 'nuclear'], ['bg-info-500', 'wind'], ['bg-warning-500', 'solar'], ['bg-success-500', 'battery'], ['bg-content-muted', backup]]} />
      <Slider label="Solar panels" value={solar} text={`${solar} MW`} min={0} max={400} step={20} onChange={setSolar} />
      <Slider label="Wind turbines" value={wind} text={`${wind} MW`} min={0} max={300} step={20} onChange={setWind} />
      <Slider label="Nuclear" value={nuclear} text={`${nuclear} MW`} min={0} max={50} step={10} onChange={setNuclear} />
      <Slider label="Battery" value={battery} text={`${battery} MWh`} min={0} max={1000} step={50} onChange={setBattery} />
      <Stats items={[[`from ${backup}`, `${num(100 * now.fuel, 0)}%`], ['g CO₂ per kWh', num(now.grams, 0)], ['MWh wasted', num(now.wasted, 0)]]} />
      <Readout rows={[]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
