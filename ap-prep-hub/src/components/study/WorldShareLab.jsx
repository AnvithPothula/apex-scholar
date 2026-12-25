import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Who made the world's manufactured goods, 1750–1900, AP World 5.4. Original.
// Shares: Bairoch 1982, as printed in Paul Kennedy, The Rise and Fall of the Great Powers, p. 149.
const YEARS = [1750, 1800, 1860, 1880, 1900];
export const REGIONS = [
  { id: 'rest', name: 'Rest of the world', data: [73.0, 67.7, 36.6, 20.9, 11.0], fill: 'fill-warning-500', dot: 'bg-warning-500' },
  { id: 'japan', name: 'Japan', data: [3.8, 3.5, 2.6, 2.4, 2.4], fill: 'fill-content-muted', dot: 'bg-content-muted' },
  { id: 'us', name: 'United States', data: [0.1, 0.8, 7.2, 14.7, 23.6], fill: 'fill-accent-500', dot: 'bg-accent-500' },
  { id: 'europe', name: 'Europe', data: [23.2, 28.1, 53.2, 61.3, 62.0], fill: 'fill-primary-500', dot: 'bg-primary-500' },
];

/** Percent shares in a year (straight lines between the table's years). Exported for tests. */
export function shares(year) {
  const i = Math.min(YEARS.length - 2, Math.max(0, YEARS.findIndex((y) => y >= year) - 1));
  const t = (year - YEARS[i]) / (YEARS[i + 1] - YEARS[i]);
  const at = (d) => d[i] + t * (d[i + 1] - d[i]);
  const total = REGIONS.reduce((s, r) => s + at(r.data), 0); // the table adds to 99–100 after rounding
  return Object.fromEntries(REGIONS.map((r) => [r.id, (100 * at(r.data)) / total]));
}

/** A region's output compared with its own output in 1750, if world output is `growth` times 1750's. */
export const output = (id, year, growth) => (shares(year)[id] / shares(1750)[id]) * growth;

const p = makePlot([1722, 1932], [-13, 114], 320, 240);
const BANDS = REGIONS.map((r, i) => {
  const edge = (n) => YEARS.map((y) => [y, REGIONS.slice(0, n).reduce((s, q) => s + shares(y)[q.id], 0)]);
  return [...edge(i), ...edge(i + 1).reverse()].map(([y, v]) => `${p.X(y)},${p.Y(v)}`).join(' ');
});
const pct = (v) => `${num(v, 1)}%`;

export default function WorldShareLab() {
  const [year, setYear] = useState(1750);
  const [growth, setGrowth] = useState(4);
  const play = usePlay(year, setYear, { min: 1750, max: 1900, seconds: 6 });
  const y = Math.round(year);
  const s = shares(y);
  // World growth is reached in 1900, so it builds up evenly from 1 in 1750.
  const made = output('rest', y, 1 + ((growth - 1) * (y - 1750)) / 150);
  const same = Math.abs(made - 1) < 0.05;
  return (
    <SimCard title="Who made the world’s goods?">
      <Plot p={p} size="max-w-lg" xName="year" yName="% of goods" xFmt={(v) => String(v)} label={`Shares of world manufacturing in ${y}: ${REGIONS.map((r) => `${r.name} ${pct(s[r.id])}`).join(', ')}`}>
        {BANDS.map((pts, i) => <polygon key={REGIONS[i].id} points={pts} className={REGIONS[i].fill} opacity="0.85" />)}
        <line x1={p.X(y)} x2={p.X(y)} y1={p.Y(0)} y2={p.Y(100)} strokeWidth="2.5" className="stroke-content-primary" />
      </Plot>
      <Legend items={REGIONS.map((r) => [r.dot, r.name]).reverse()} />
      <Slider label="Year" value={y} text={String(y)} play={play} onChange={setYear} min={1750} max={1900} step={1} />
      <Slider label="Suppose world output in 1900 is" value={growth} text={`${growth} times 1750’s`} onChange={setGrowth} min={1} max={8} step={1} />
      <Readout playing={play.playing} rows={[
        ...[...REGIONS].reverse().map((r) => [r.name, pct(s[r.id])]),
        ['Rest of the world makes', y === 1750 ? 'its 1750 amount' : `${num(made, 2)} × its 1750 amount`],
      ]}>
        <p>{y === 1750
          ? 'In 1750, most manufactured goods came from Asia, above all China and India. Move the year forward.'
          : same
            ? 'The rest of the world makes about as much as before, but its share is smaller because Europe and the U.S. grew.'
            : made > 1
              ? 'The rest of the world makes more than before, and its share still fell, because Europe and the U.S. grew faster.'
              : 'At this rate of world growth, the rest of the world makes less than it did in 1750, as well as a smaller share.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Shares are estimates by the historian Paul Bairoch for 1750, 1800, 1860, 1880 and 1900. Years between are filled in. World growth is yours to choose.</p>
    </SimCard>
  );
}
