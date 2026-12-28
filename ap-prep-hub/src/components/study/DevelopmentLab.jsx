import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, makePlot, num, spread } from './plot';
import { DATA, FIRST } from './developmentData';

// World Bank numbers for the six AP Comparative Government course countries (Topics 5.4, 5.8 and 5.9). Original to Apex.
export const NAMES = { uk: 'United Kingdom', mexico: 'Mexico', nigeria: 'Nigeria', russia: 'Russia', iran: 'Iran', china: 'China' };
const MEASURES = {
  gdp: { label: 'GDP per person', name: 'thousands of $', top: 58, show: (v) => `$${num(v * 1000, 0)}`, limit: 'This is an average. It can rise while most people gain little.' },
  gini: { label: 'Inequality (Gini)', name: 'Gini index', top: 58, show: (v) => num(v, 1), limit: '0 means everyone has the same, and 100 means one person has everything. It comes from surveys that aren’t held every year, and the richest people are hard to survey.' },
  life: { label: 'Life expectancy', name: 'years', top: 92, show: (v) => `${num(v, 1)} years`, limit: 'This is one part of the Human Development Index. A national average hides gaps between regions.' },
  urban: { label: 'Living in cities', name: '% of people', top: 92, show: (v) => `${num(v, 1)}%`, limit: 'Each country has its own definition of a city.' },
  old: { label: 'Aged 65 or over', name: '% of people', top: 22, show: (v) => `${num(v, 1)}%`, limit: 'This doesn’t say how many older people still work or pay taxes.' },
  births: { label: 'Births per woman', name: 'births', top: 7, show: (v) => num(v, 2), limit: 'About 2.1 keeps a population steady without migration. The number doesn’t say why families choose to be smaller.' },
  oil: { label: 'Oil rents', name: '% of GDP', top: 40, show: (v) => `${num(v, 1)}%`, limit: 'This is the value of oil minus the cost of getting it, as a share of the economy. It isn’t the share of the government’s budget. The World Bank’s series ends in 2021.' },
};
const GROUPS = { growth: ['gdp', 'gini', 'life'], people: ['urban', 'births', 'old'], oil: ['oil', 'gdp'] };
const START = { growth: ['china', 'mexico'], people: ['china', 'uk'], oil: ['iran', 'uk'] };
const TITLE = { growth: 'Compare development', people: 'Compare populations', oil: 'Who depends on oil?' };

/** The latest number in or before a year, with the year it is from; null if there is none yet. */
export function latest(m, id, year) {
  for (let i = year - FIRST; i >= 0; i--) if (DATA[m][id][i] !== null && DATA[m][id][i] !== undefined) return { v: DATA[m][id][i], year: FIRST + i };
  return null;
}
const LINE = [['stroke-primary-400', 'fill-primary-400'], ['stroke-accent-400', 'fill-accent-400']];

export default function DevelopmentLab({ preset }) {
  const group = GROUPS[preset] ? preset : 'growth';
  const [m, setM] = useState(GROUPS[group][0]);
  const [sel, setSel] = useState(START[group]);
  const [year, setYear] = useState(2025);
  const q = MEASURES[m];
  // The space to the right of 2025 holds the country names.
  const p = makePlot([1985.5, 2036], [-0.13 * q.top, q.top], 320, 230);
  const ids = Object.keys(NAMES);
  const points = (id) => DATA[m][id].map((v, i) => [FIRST + i, v]).filter(([, v]) => v !== null);
  const pick = (id) => setSel((now) => (now.includes(id) ? (now.length > 1 ? now.filter((k) => k !== id) : now) : [...now, id].slice(-2)));
  const tone = (id, k) => (sel.includes(id) ? LINE[sel.indexOf(id)][k] : ['stroke-content-muted', 'fill-content-muted'][k]);
  const rows = sel.flatMap((id) => {
    const now = latest(m, id, year);
    const [y0, v0] = points(id)[0];
    if (!now) return [[`${NAMES[id]}`, `no data before ${y0}`]];
    return [[`${NAMES[id]}${now.year === year ? '' : ` (${now.year})`}`, q.show(now.v)], ...(now.year > y0 ? [[`${NAMES[id]} in ${y0}`, q.show(v0)]] : [])];
  });
  return (
    <SimCard title={TITLE[group]}>
      <Picker label="Measure" list={GROUPS[group].map((id) => ({ id, label: MEASURES[id].label }))} id={m} onPick={setM} />
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Countries, up to two">
        {ids.map((id) => <button key={id} type="button" aria-pressed={sel.includes(id)} onClick={() => pick(id)} className={btn(sel.includes(id))}>{NAMES[id]}</button>)}
      </div>
      <Plot p={p} size="max-w-lg" label={`${q.label} in six countries from 1990, with ${sel.map((id) => NAMES[id]).join(' and ')} highlighted`} xName="" yName={q.name} xFmt={() => ''}>
        {[1990, 2000, 2010, 2020].map((y) => <text key={y} x={p.X(y)} y={p.h - 5} textAnchor="middle" className="fill-content-muted text-[11px]">{y}</text>)}
        <path d={`M${p.X(year)} 14V${p.Y(0)}`} className="stroke-content-muted" strokeDasharray="3 3" />
        {[...ids.filter((id) => !sel.includes(id)), ...sel].map((id) => <path key={id} d={points(id).map(([x, v], i) => `${i ? 'L' : 'M'}${p.X(x)} ${p.Y(v)}`).join('')} fill="none" className={tone(id, 0)} strokeWidth={sel.includes(id) ? 3 : 1.5} opacity={sel.includes(id) ? 1 : 0.6} />)}
        {sel.map((id) => { const now = latest(m, id, year); return now && <circle key={id} cx={p.X(now.year)} cy={p.Y(now.v)} r="4.5" className={`${tone(id, 1)} stroke-base-850`} strokeWidth="1.5" />; })}
        {spread(ids.map((id) => [id === 'uk' ? 'UK' : NAMES[id], p.Y(points(id).pop()[1]) + 4, tone(id, 1)]), 12, p.h - 18, 12).map(([t, y, c]) => <text key={t} x={p.X(2025) + 7} y={y} className={`${c} text-[12px]`}>{t}</text>)}
      </Plot>
      <Slider label="Year" value={year} text={String(year)} min={FIRST} max={2025} step={1} onChange={setYear} />
      <Readout rows={rows}><p><span className="font-semibold text-content-primary">Limits of this number:</span> {q.limit}</p></Readout>
      <p className="mt-2 text-caption text-content-muted">Source: World Bank, World Development Indicators, December 2026 (CC BY 4.0).{m === 'gdp' && ' Dollars are adjusted for prices and inflation.'}</p>
    </SimCard>
  );
}
