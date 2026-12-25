import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, usePlay } from './plot';

// The U.S. census, 1790–1860: where enslaved people were held, and how many (AP African American Studies
// Topics 2.5 and 2.16). Counts: Gibson and Jung, "Historical Census Statistics on Population Totals by Race",
// U.S. Census Bureau Working Paper 56 (2002). Virginia excludes the counties that became West Virginia.
// The two groups of states are the CED's upper and lower South; Maryland, Delaware and North Carolina are in neither.
export const YEARS = [1790, 1800, 1810, 1820, 1830, 1840, 1850, 1860];
const n = null; // not in the U.S. census that year
export const STATES = {
  upper: {
    Virginia: [287959, 339796, 383521, 411886, 453698, 431873, 452028, 472494],
    Tennessee: [3417, 13584, 44535, 80107, 141603, 183059, 239459, 275719],
    Kentucky: [12430, 40343, 80561, 126732, 165213, 182258, 210981, 225483],
    Missouri: [n, n, 2875, 10222, 25091, 58240, 87422, 114931],
    Arkansas: [n, n, 136, 1617, 4576, 19935, 47100, 111115],
  },
  lower: {
    Georgia: [29264, 59406, 105158, 149656, 217531, 280944, 381682, 462198],
    Mississippi: [n, 2995, 14523, 32814, 65659, 195211, 309878, 436631],
    Alabama: [n, 494, 2565, 41879, 117549, 253532, 342844, 435080],
    'South Carolina': [107094, 146151, 196365, 258475, 315401, 327038, 384984, 402406],
    Louisiana: [n, n, 34660, 69064, 109588, 168452, 244809, 331726],
    Texas: [n, n, n, n, n, n, 58161, 182566],
    Florida: [n, n, n, n, 15501, 25717, 39310, 61745],
  },
};
export const ENSLAVED = [697681, 893602, 1191362, 1538022, 2009043, 2487355, 3204313, 3953760];
export const FREE = [59527, 108435, 186446, 233634, 319599, 386293, 434495, 488070];

export const total = (group, i) => Object.values(STATES[group]).reduce((sum, row) => sum + (row[i] || 0), 0);

const full = (v) => v.toLocaleString('en-US');
const big = (v) => (v >= 999500 ? `${(v / 1e6).toFixed(2)} million` : full(Math.round(v / 1000) * 1000));
const VIEWS = [{ id: 'cotton', label: 'State by state' }, { id: 'growth', label: 'Whole country' }];
const GROUPS = [['lower', 'Lower South', 'bg-primary-500'], ['upper', 'Upper South', 'bg-accent-500']];

// What to notice in each census.
const SHIFT = [
  'Virginia holds more enslaved people than any other state. The cotton gin has not been invented yet.',
  'The cotton gin (1793) has made cotton pay. Georgia’s count has doubled in ten years.',
  'The slave trade from Africa was banned in 1808. From now on, planters buy people from other states.',
  'The upper South still holds more people, but Alabama has gone from 2,565 to 41,879 in ten years.',
  'The lower South passes the upper South for the first time.',
  'Mississippi’s count has tripled in ten years. Virginia’s has fallen: families there were sold and marched south.',
  'Texas joins the count. Alabama and Mississippi together now hold far more people than Virginia.',
  'The lower South holds almost twice as many people as the upper South.',
];

const plot = makePlot([1786, 1864], [-0.4, 4.4], 320, 210);
const line = (row, upTo) => row.slice(0, upTo + 1).map((v, i) => `${i ? 'L' : 'M'}${plot.X(YEARS[i]).toFixed(1)},${plot.Y(v / 1e6).toFixed(1)}`).join('');

function Growth({ i }) {
  return (
    <>
      <Plot p={plot} label={`Line graph of the U.S. census, 1790 to ${YEARS[i]}. Enslaved: ${big(ENSLAVED[i])}. Free Black: ${big(FREE[i])}.`} xName="year" yName="millions of people" xFmt={String}>
        <line x1={plot.X(1808)} x2={plot.X(1808)} y1="20" y2={plot.h} className="stroke-warning-400" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x={plot.X(1808) + 5} y="34" className="fill-warning-400 text-[12px]">1808: ban on imports</text>
        {[[ENSLAVED, 'primary'], [FREE, 'accent']].map(([row, c]) => (
          <g key={c}>
            <path d={line(row, i)} fill="none" strokeWidth="2.5" className={c === 'primary' ? 'stroke-primary-400' : 'stroke-accent-400'} />
            {row.slice(0, i + 1).map((v, k) => <circle key={YEARS[k]} cx={plot.X(YEARS[k])} cy={plot.Y(v / 1e6)} r={k === i ? 5 : 3} className={c === 'primary' ? 'fill-primary-400' : 'fill-accent-400'} />)}
          </g>
        ))}
      </Plot>
      <Legend items={[['bg-primary-400', 'Enslaved'], ['bg-accent-400', 'Free Black']]} />
    </>
  );
}

function States({ i }) {
  return GROUPS.map(([g, name, color]) => (
    <div key={g} className="mt-4">
      <p className="flex justify-between gap-2 text-body-sm font-semibold text-content-primary mb-1"><span>{name}</span><span>{full(total(g, i))}</span></p>
      <ul className="space-y-1">
        {Object.entries(STATES[g]).map(([s, row]) => (
          <li key={s} className="grid grid-cols-[6.75rem_1fr_4.25rem] items-center gap-2 text-caption text-content-secondary">
            <span>{s}</span>
            <span className="h-3 rounded-sm bg-base-800 overflow-hidden" aria-hidden="true">
              <span className={`block h-full rounded-sm ${color} transition-[width] duration-300 motion-reduce:transition-none`} style={{ width: `${((row[i] || 0) / 480000) * 100}%` }} />
            </span>
            <span className="text-right tabular-nums">{row[i] === null ? 'no count' : full(row[i])}</span>
          </li>
        ))}
      </ul>
    </div>
  ));
}

export default function CensusLab({ preset = 'cotton' }) {
  const [view, setView] = useState(preset === 'growth' ? 'growth' : 'cotton');
  const [year, setYear] = useState(1790);
  const play = usePlay(year, setYear, { min: 1790, max: 1860, seconds: 9 });
  const i = Math.min(7, Math.floor((year - 1790) / 10 + 1e-9));
  const states = view === 'cotton';
  const [low, up] = [total('lower', i), total('upper', i)];
  return (
    <SimCard title="Reading the census, 1790–1860">
      <Picker label="View" list={VIEWS} id={view} onPick={setView} />
      <Slider label="Census year" value={YEARS[i]} text={String(YEARS[i])} play={play} onChange={setYear} min={1790} max={1860} step={10} />
      <div className="mt-3">{states ? <States i={i} /> : <Growth i={i} />}</div>
      {states ? (
        <Readout playing={play.playing} rows={[['Enslaved in the lower South', big(low)], ['Enslaved in the upper South', big(up)]]}>
          <p>{SHIFT[i]}</p>
        </Readout>
      ) : (
        <Readout playing={play.playing} rows={[
          ['Enslaved', big(ENSLAVED[i])],
          ['Free Black', big(FREE[i])],
          ['Free share of the Black population', `${((FREE[i] / (FREE[i] + ENSLAVED[i])) * 100).toFixed(1)}%`],
          ...(i ? [['Enslaved, change since the last census', `+${Math.round((ENSLAVED[i] / ENSLAVED[i - 1] - 1) * 100)}%`]] : []),
        ]}>
          <p>{i < 2 ? 'Ships are still bringing captives from Africa. Congress bans that trade from 1808.' : 'The trade from Africa is banned, but the number keeps rising. Children of enslaved mothers were enslaved from birth.'}</p>
        </Readout>
      )}
    </SimCard>
  );
}
