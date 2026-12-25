import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, btn, curve, makePlot, spread } from './plot';

// Freedom House scores for the six AP Comparative Government course countries (Topic 3.7).
// Source: the country pages of Freedom in the World, editions 2017–2026
// (freedomhouse.org/country/<country>/freedom-world/<year>), read in December 2026.
// Each edition covers the year before it. China's political rights score is negative because
// points are taken off for deliberately changing the ethnic composition of a region.
export const YEARS = [2017, 2026];
export const SCORES = {
  uk: { name: 'United Kingdom', short: 'UK', status: 'Free', pr: [40, 40, 39, 39, 39, 39, 39, 38, 39, 39], cl: [55, 54, 54, 55, 54, 54, 54, 53, 53, 53], note: 'The changes are small. The 2024 edition noted new limits on protests.' },
  mexico: { name: 'Mexico', short: 'Mexico', status: 'Partly Free', pr: [28, 26, 27, 27, 27, 27, 27, 27, 26, 26], cl: [37, 36, 36, 35, 34, 33, 33, 33, 33, 32], note: 'A slow decline, a point or two at a time.' },
  nigeria: { name: 'Nigeria', short: 'Nigeria', status: 'Partly Free', pr: [25, 25, 25, 22, 21, 20, 20, 20, 20, 20], cl: [25, 25, 25, 25, 24, 23, 23, 24, 24, 24], note: 'Political rights dropped by three points in the 2020 edition, after a violent election in 2019.' },
  russia: { name: 'Russia', short: 'Russia', status: 'Not Free', pr: [5, 5, 5, 5, 5, 5, 5, 4, 4, 4], cl: [15, 15, 15, 15, 15, 14, 11, 9, 8, 8], note: 'Civil liberties fell from 14 to 8 in the editions after the 2022 invasion of Ukraine, as the government punished dissent.' },
  iran: { name: 'Iran', short: 'Iran', status: 'Not Free', pr: [7, 7, 7, 7, 6, 4, 4, 4, 4, 4], cl: [10, 11, 11, 10, 10, 10, 8, 7, 7, 6], note: 'Civil liberties fell again in the 2023 edition, after a violent crackdown on mass protests in 2022.' },
  china: { name: 'China', short: 'China', status: 'Not Free', pr: [1, 0, -1, -1, -2, -2, -2, -2, -2, -2], cl: [14, 14, 12, 11, 11, 11, 11, 11, 11, 11], note: 'The political rights score is below zero because Freedom House takes points off for policies that change the ethnic makeup of regions such as Xinjiang and Tibet.' },
};
export const MEASURES = {
  cl: { label: 'Civil liberties', max: 60 },
  pr: { label: 'Political rights', max: 40 },
  both: { label: 'Total', max: 100 },
};
/** A country's score in one edition. Exported for tests. */
export const score = (id, m, year) => {
  const [c, i] = [SCORES[id], year - YEARS[0]];
  return m === 'both' ? c.pr[i] + c.cl[i] : c[m][i];
};
const minus = (v) => String(v).replace('-', '−');
const change = (v) => (v > 0 ? `+${v}` : minus(v));
const LINE = [['stroke-primary-400', 'fill-primary-400', 'bg-primary-500'], ['stroke-accent-400', 'fill-accent-400', 'bg-accent-500']];

export default function FreedomLab() {
  const [m, setM] = useState('cl');
  const [year, setYear] = useState(2026);
  const [sel, setSel] = useState(['russia', 'uk']);
  const { label, max } = MEASURES[m];
  // The space to the right of 2026 holds the country names.
  const p = makePlot([2016.6, 2028.6], [-0.16 * max, max * 1.04], 320, 230);
  const at = (id) => (x) => { const i = Math.min(Math.floor(x), 2025); return score(id, m, i) + (x - i) * (score(id, m, i + 1) - score(id, m, i)); };
  const pick = (id) => setSel((now) => (now.includes(id) ? (now.length > 1 ? now.filter((k) => k !== id) : now) : [...now, id].slice(-2)));
  const tone = (id, k) => (sel.includes(id) ? LINE[sel.indexOf(id)][k] : ['stroke-content-muted', 'fill-content-muted'][k]);
  const ids = Object.keys(SCORES);
  const gap = (y) => Math.abs(score(sel[0], m, y) - score(sel[1] || sel[0], m, y));
  const [now, then] = [gap(year), gap(2017)];
  const trend = now > then ? 'grew' : 'shrank';
  return (
    <SimCard title="Which way is each country moving?">
      <p className="text-body-sm text-content-secondary mb-3">Scores from Freedom House, an independent organization. Higher means freer. Pick one or two countries, then move the year.</p>
      <Picker label="Measure" list={Object.entries(MEASURES).map(([id, v]) => ({ id, label: `${v.label} (of ${v.max})` }))} id={m} onPick={setM} />
      <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Countries, up to two">
        {ids.map((id) => <button key={id} type="button" aria-pressed={sel.includes(id)} onClick={() => pick(id)} className={btn(sel.includes(id))}>{SCORES[id].name}</button>)}
      </div>
      <Plot p={p} size="max-w-lg" label={`${label} scores for six countries, 2017 to 2026, with ${sel.map((id) => SCORES[id].name).join(' and ')} highlighted`} xName="" yName="" xFmt={() => ''} yFmt={minus}>
        {/* Years go along the bottom edge: China’s line runs just below zero, where the axis would put them. */}
        {[2018, 2020, 2022, 2024, 2026].map((y) => <text key={y} x={p.X(y)} y={p.h - 5} textAnchor="middle" className="fill-content-muted text-[11px]">{y}</text>)}
        <path d={`M${p.X(year)} 0V${p.Y(0)}`} className="stroke-content-muted" strokeDasharray="3 3" />
        {[...ids.filter((id) => !sel.includes(id)), ...sel].map((id) => <path key={id} d={curve(p, at(id), [2017, 2026], 180)} fill="none" className={tone(id, 0)} strokeWidth={sel.includes(id) ? 3 : 1.5} opacity={sel.includes(id) ? 1 : 0.6} />)}
        {sel.map((id) => <circle key={id} cx={p.X(year)} cy={p.Y(score(id, m, year))} r="4.5" className={`${tone(id, 1)} stroke-base-850`} strokeWidth="1.5" />)}
        {spread(ids.map((id) => [SCORES[id].short, p.Y(score(id, m, 2026)) + 4, tone(id, 1)]), 12, p.h - 18, 12).map(([t, y, c]) => <text key={t} x={p.X(2026) + 7} y={y} className={`${c} text-[12px]`}>{t}</text>)}
      </Plot>
      <Slider label="Edition (covers the year before)" value={year} text={String(year)} min={2017} max={2026} step={1} onChange={setYear} />
      <Readout rows={[...sel.flatMap((id) => [[`${SCORES[id].name} (${SCORES[id].status})`, `${minus(score(id, m, year))} of ${max}`], ['Change since 2017', change(score(id, m, year) - score(id, m, 2017))]]), ...(sel[1] ? [['Gap between them', now]] : [])]}>
        {sel[1] && year > 2017 && <p>{now === then ? `The gap is the same as in 2017: ${now} points.` : `The gap ${trend} from ${then} to ${now} points.`}</p>}
        {sel.map((id) => <p key={id} className="mt-1"><span className="font-semibold text-content-primary">{SCORES[id].name}:</span> {SCORES[id].note}</p>)}
      </Readout>
    </SimCard>
  );
}
