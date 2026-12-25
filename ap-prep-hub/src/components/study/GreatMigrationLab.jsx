import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, spread, usePlay } from './plot';

// Where Black Americans lived, 1900–1970 (AP African American Studies Topic 3.16).
// Counts: Gibson and Jung, "Historical Census Statistics on Population Totals by Race",
// U.S. Census Bureau Working Paper 56 (2002), Tables 1–5 and the state tables. 1960 and 1970 include Alaska and Hawaii.
export const YEARS = [1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970];
export const US = [8833994, 9827763, 10463131, 11891143, 12865518, 15042286, 18871831, 22580289];
export const REGIONS = {
  South: [7922969, 8749427, 8912231, 9361577, 9904619, 10225407, 11311607, 11969961],
  Midwest: [495751, 543498, 793075, 1262234, 1420318, 2227876, 3446037, 4571550],
  Northeast: [385020, 484176, 679234, 1146985, 1369875, 2018182, 3028499, 4344153],
  West: [30254, 50662, 78591, 120347, 170706, 570821, 1085688, 1694625],
};
export const STATES = {
  Mississippi: [907630, 1009487, 935184, 1009718, 1074578, 986494, 915743, 815770],
  Georgia: [1034813, 1176987, 1206365, 1071125, 1084927, 1062762, 1122596, 1187149],
  'South Carolina': [782321, 835843, 864719, 793681, 814164, 822077, 829291, 789041],
  'New York': [99232, 134191, 198483, 412814, 571221, 918191, 1417511, 2168949],
  Illinois: [85078, 109049, 182274, 328972, 387446, 645980, 1037470, 1425674],
  Michigan: [15816, 17115, 60082, 169453, 208345, 442296, 717581, 991066],
  California: [11045, 21645, 38763, 81048, 124306, 462172, 883861, 1400143],
};
/** Percent of Black Americans living in a region that year. Exported for tests. */
export const share = (region, i) => (100 * REGIONS[region][i]) / US[i];
/** How many fewer people lived in the South than if it had kept its 1910 share. */
export const gap = (i) => (US[i] * REGIONS.South[1]) / US[1] - REGIONS.South[i];

const WHY = {
  1900: 'About nine in ten Black Americans live in the South, most of them in the countryside.',
  1910: 'This is the last census before the Great Migration grows.',
  1920: 'The First World War opened factory jobs in the North. The boll weevil and racial violence pushed people out of the South.',
  1930: 'Migration was heavy in the 1920s, and communities such as Harlem grew quickly.',
  1940: 'The Great Depression cut the number of jobs, so migration slowed.',
  1950: 'The Second World War opened jobs in factories and shipyards, many of them on the West Coast.',
  1960: 'Migration continued after the war.',
  1970: 'Nearly half of Black Americans now live outside the South.',
};
const VIEWS = [{ id: 'regions', label: 'Regions' }, { id: 'states', label: 'States' }];
const people = (n) => Math.round(n).toLocaleString('en-US');
const mil = (n) => `${(n / 1e6).toFixed(1)} million`;

export default function GreatMigrationLab() {
  const [view, setView] = useState('regions');
  const [i, setI] = useState(1);
  const [sel, setSel] = useState({ regions: 'South', states: 'Mississippi' });
  const play = usePlay(i, setI, { min: 0, max: 7, seconds: 7 });
  const at = Math.round(i);
  const year = YEARS[at];
  const regions = view === 'regions';
  const names = Object.keys(regions ? REGIONS : STATES);
  const pick = sel[view];
  const value = (name, k) => (regions ? share(name, k) : STATES[name][k] / 1e6);
  const p = makePlot([1898, 1994], regions ? [-12, 104] : [-0.26, 2.3], 320, 220);
  const line = (name) => (x) => { const k = Math.min(Math.floor((x - 1900) / 10), 6); const f = (x - YEARS[k]) / 10; return value(name, k) * (1 - f) + value(name, k + 1) * f; };
  const change = at ? STATES[pick] && STATES[pick][at] - STATES[pick][at - 1] : 0;
  return (
    <SimCard title="The Great Migration in the census">
      <p className="mb-3 text-body-sm text-content-secondary">Census counts of Black Americans. Move the year, then compare {regions ? 'regions' : 'states people left with states they moved to'}.</p>
      <Picker label="Show" list={VIEWS} id={view} onPick={setView} />
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label={regions ? 'Region' : 'State'}>
        {names.map((n) => <button key={n} type="button" aria-pressed={n === pick} onClick={() => setSel((s) => ({ ...s, [view]: n }))} className={btn(n === pick)}>{n}</button>)}
      </div>
      <Plot p={p} size="max-w-lg" label={regions ? `Percent of Black Americans living in each region, 1900 to 1970. ${pick} in ${year}: ${share(pick, at).toFixed(0)} percent` : `Black population of seven states, 1900 to 1970. ${pick} in ${year}: ${people(STATES[pick][at])}`} xName="" yName="" xFmt={(v) => (v > 1970 ? '' : String(v))} yFmt={(v) => (regions ? (v > 100 || v < 0 ? '' : `${v}%`) : v < 0 ? '' : `${v}M`)}>
        <path d={`M${p.X(year)} 0V${p.Y(0)}`} className="stroke-content-muted" strokeDasharray="3 3" />
        {[...names.filter((n) => n !== pick), pick].map((n) => <path key={n} d={curve(p, line(n), [1900, 1970], 140)} fill="none" className={n === pick ? 'stroke-primary-400' : 'stroke-content-muted'} strokeWidth={n === pick ? 3 : 1.5} opacity={n === pick ? 1 : 0.6} />)}
        <circle cx={p.X(year)} cy={p.Y(value(pick, at))} r="5" className="fill-primary-400 stroke-base-850" strokeWidth="1.5" />
        {spread(names.map((n) => [n, p.Y(value(n, 7)) + 4, n === pick ? 'fill-primary-400' : 'fill-content-muted']), 12, p.Y(0), 12).map(([t, y, c]) => <text key={t} x={p.X(1970) + 6} y={y} className={`${c} text-[11px]`}>{t}</text>)}
      </Plot>
      <p className="text-center text-caption text-content-muted">{regions ? 'Share of all Black Americans who lived in each region' : 'Black population, in millions'}</p>
      <Slider label="Census year" value={at} text={String(year)} play={play} min={0} max={7} step={1} onChange={setI} />
      <Readout rows={regions
        ? [[`${pick}, ${year}`, `${share(pick, at).toFixed(1)}%`], ['Number of people', people(REGIONS[pick][at])], ['Living outside the South', mil(US[at] - REGIONS.South[at])], ...(at > 1 ? [['Fewer in the South than at its 1910 share', mil(gap(at))]] : [])]
        : [[`${pick}, ${year}`, people(STATES[pick][at])], ['Change in ten years', at ? `${change < 0 ? '−' : '+'}${people(Math.abs(change))}` : 'no earlier census here'], ['Compared with 1900', `${(STATES[pick][at] / STATES[pick][0]).toFixed(1)} times`]]}>
        <p>{WHY[year]}</p>
        {regions && at > 1 && <p className="mt-1">The last number isn’t a count of migrants. It also includes their children born in other regions.</p>}
      </Readout>
    </SimCard>
  );
}
