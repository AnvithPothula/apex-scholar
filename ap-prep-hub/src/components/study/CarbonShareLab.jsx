import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num, usePlay, useSmooth } from './plot';

// Three ways to count carbon dioxide, 1900–2024. AP World History 9.3. Original.
// Global Carbon Project, processed by Our World in Data, CC BY. Fossil fuels and cement, counted where they are burned.
// year = billion tons in that year, person = tons for each person, total = billion tons since records begin (1750).
export const YEARS = [1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024];
const WORLD = { year: [1.97, 3.06, 3.55, 3.96, 4.9, 5.92, 9.38, 14.69, 19.23, 22.78, 25.51, 33.32, 35.1, 38.65], total: [45, 70, 104, 141, 181, 232, 309, 426, 601, 805, 1044, 1340, 1697, 1848] };
const PLACES = [
  { id: 'china', label: 'China', year: [0.0, 0.03, 0.04, 0.05, 0.09, 0.08, 0.8, 0.8, 1.48, 2.49, 3.66, 8.69, 10.87, 12.4], person: [0, 0.1, 0.1, 0.1, 0.2, 0.1, 1.2, 1.0, 1.5, 2.2, 2.9, 6.4, 7.6, 8.7], total: [0.0, 0.1, 0.4, 0.8, 1.5, 2.3, 5.5, 10.8, 22.9, 43.0, 75.4, 137.0, 238.4, 286.1] },
  { id: 'us', label: 'United States', year: [0.66, 1.28, 1.75, 1.74, 1.87, 2.55, 2.92, 4.21, 4.68, 5.13, 6.02, 5.66, 4.69, 4.91], person: [8.9, 14.2, 16.8, 14.6, 14.5, 16.5, 16.2, 20.3, 20.4, 20.2, 21.4, 18.2, 13.8, 14.2], total: [10.7, 20.7, 35.7, 53.2, 68.8, 92.2, 119.5, 155.1, 200.8, 246.9, 302.1, 361.4, 414.4, 434.3] },
  { id: 'eu', label: 'European Union', year: [0.71, 0.98, 0.86, 1.12, 1.32, 1.28, 2.1, 3.33, 4.06, 3.87, 3.6, 3.42, 2.62, 2.41], person: [2.8, 3.5, 3.1, 3.7, 4.1, 3.9, 5.9, 8.7, 10.0, 9.2, 8.4, 7.8, 5.8, 5.4], total: [15.7, 24.1, 33.5, 43.8, 54.8, 65.8, 83.3, 110.9, 148.8, 187.2, 223.7, 260.0, 290.6, 301.0] },
  { id: 'india', label: 'India', year: [0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.11, 0.19, 0.3, 0.58, 0.96, 1.68, 2.42, 3.18], person: [0.0, 0.1, 0.1, 0.1, 0.1, 0.2, 0.3, 0.3, 0.4, 0.7, 0.9, 1.4, 1.7, 2.2], total: [0.1, 0.3, 0.6, 1.0, 1.5, 2.0, 2.8, 4.4, 6.8, 11.1, 19.1, 31.8, 54.3, 66.0] },
  { id: 'nigeria', label: 'Nigeria', year: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.02, 0.07, 0.04, 0.1, 0.11, 0.13, 0.13], person: [0, 0, 0.0, 0.0, 0.0, 0.1, 0.1, 0.4, 0.9, 0.4, 0.8, 0.7, 0.6, 0.6], total: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.1, 0.2, 0.7, 1.3, 2.0, 3.0, 4.2, 4.7] },
];
export const MEASURES = [
  { id: 'year', label: 'One year', max: 13, unit: 'billion tons', ask: 'Who added the most that year?', says: 'At climate talks today, China argues that it still has to grow, and that many of its goods are made for buyers abroad.' },
  { id: 'person', label: 'Per person', max: 22, unit: 'tons a person', ask: 'Who added the most for each person?', says: 'At climate talks today, India argues that its people should not have to use less than an American does.' },
  { id: 'total', label: 'All years so far', max: 450, unit: 'billion tons', ask: 'Who has added the most since 1750?', says: 'At climate talks today, many developing countries argue that those who polluted first should pay most.' },
];
/** Every place for one measure, the biggest one, and its share of the world (no share for a per-person count). */
export function carbon(measure, i) {
  const rows = PLACES.map((p) => ({ id: p.id, label: p.label, v: p[measure][i] }));
  const top = rows.reduce((a, b) => (b.v > a.v ? b : a));
  const share = (r) => (WORLD[measure] ? Math.round((100 * r.v) / WORLD[measure][i]) : null);
  return { rows: rows.map((r) => ({ ...r, share: share(r) })), top };
}

export default function CarbonShareLab() {
  const [m, setM] = useState('year');
  const [t, setT] = useState(YEARS.length - 1);
  const play = usePlay(t, setT, { min: 0, max: YEARS.length - 1, seconds: 14 });
  const i = Math.round(t);
  const measure = MEASURES.find((x) => x.id === m);
  const { rows, top } = carbon(m, i);
  const show = useSmooth(Object.fromEntries(rows.map((r) => [r.id, r.v / measure.max])));
  const text = (r) => `${r.v < 0.05 ? 'under 0.1' : num(r.v, r.v < 10 ? 1 : 0)}${r.share === null ? '' : ` (${r.share < 1 ? 'under 1' : r.share}%)`}`;
  return (
    <SimCard title="Who put the carbon in the air?">
      <Picker label="How to count" list={MEASURES} id={m} onPick={setM} />
      <p className="mb-3 text-body-sm font-semibold text-content-primary">{measure.ask}</p>
      <ul className="space-y-2">
        {rows.map((r) => (
          <li key={r.id}>
            <div className="mb-0.5 flex justify-between gap-3 text-body-sm">
              <span className={r.id === top.id ? 'font-semibold text-content-primary' : 'text-content-secondary'}>{r.label}</span>
              <span className="tabular-nums text-content-primary">{text(r)}</span>
            </div>
            <div className="h-4 rounded bg-base-800"><div className={`h-full rounded ${r.id === top.id ? 'bg-warning-500' : 'bg-content-muted'}`} style={{ width: `${Math.min(100, 100 * show[r.id])}%` }} /></div>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-caption text-content-secondary">Carbon dioxide in {measure.unit}{m === 'person' ? '' : ', with the share of the world total'}</p>
      <Slider label="Year" value={t} text={String(YEARS[i])} min={0} max={YEARS.length - 1} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[['Highest of these five', top.label]]}>
        <p>{measure.says}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Global Carbon Project, from Our World in Data. Only fossil fuels and cement, counted where they are burned. The European Union means today’s 27 members in every year.</p>
    </SimCard>
  );
}
