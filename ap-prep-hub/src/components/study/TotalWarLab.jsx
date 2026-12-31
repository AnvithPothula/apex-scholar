import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, num } from './plot';

// How much of each economy went to World War II, and how many aircraft it built, 1940–1944. AP World History 7.7. Original.
// Mark Harrison, "The economics of World War II: an overview" (1998), tables 1-8 and 1-6. Shares are at current prices, except the
// Soviet Union's (constant prices). Aircraft in thousands, combat types. null: no figure in the table.
export const YEARS = [1940, 1941, 1942, 1943, 1944];
export const POWERS = [
  { id: 'us', name: 'United States', side: 'Allies', share: [2, 11, 31, 42, 42], planes: [null, 1.4, 24.9, 54.1, 74.1] },
  { id: 'uk', name: 'Britain', side: 'Allies', share: [44, 53, 52, 55, 53], planes: [8.6, 13.2, 17.7, 21.2, 22.7] },
  { id: 'ussr', name: 'Soviet Union', side: 'Allies', share: [17, 28, 61, 61, 53], planes: [null, 8.2, 21.7, 29.9, 33.2] },
  { id: 'germany', name: 'Germany', side: 'Axis', share: [40, 52, 64, 70, null], planes: [6.6, 8.4, 11.6, 19.3, 34.1] },
  { id: 'japan', name: 'Japan', side: 'Axis', share: [22, 27, 33, 43, 76], planes: [2.2, 3.2, 6.3, 13.4, 21.0] },
  { id: 'italy', name: 'Italy', side: 'Axis', share: [12, 23, 22, 21, null], planes: [3.3, 3.5, 2.8, 2.0, null] },
];
/** Thousands of aircraft each side built in a year. */
export const built = (year, side) => Math.round(10 * POWERS.filter((p) => p.side === side).reduce((n, p) => n + (p.planes[YEARS.indexOf(year)] || 0), 0)) / 10;
const VIEWS = [{ id: 'share', label: 'Share of the economy' }, { id: 'planes', label: 'Aircraft built' }];
const NOTES = {
  1940: 'Germany has conquered France, and Britain fights on. The United States and the Soviet Union are not at war yet.',
  1941: 'Germany invades the Soviet Union in June. Japan attacks Pearl Harbor in December. Their aircraft counts start when they enter the war.',
  1942: 'The Soviet Union has moved whole factories east, and most of its economy serves the war. American factories switch from cars to weapons.',
  1943: 'Germany calls for total war. Italy surrenders in September.',
  1944: 'Japan spends three quarters of its economy on the war and still can’t keep up. The table has no share for Germany. Its author thinks it was also about three quarters.',
};

export default function TotalWarLab() {
  const [view, setView] = useState('share');
  const [year, setYear] = useState(1940);
  const i = YEARS.indexOf(year);
  const max = view === 'share' ? 100 : 80;
  const show = (v) => (v === null ? 'no figure' : view === 'share' ? `${v}%` : num(v * 1000, 0));
  return (
    <SimCard title="How total was total war?">
      <Picker label="What to compare" list={VIEWS} id={view} onPick={setView} />
      {['Allies', 'Axis'].map((side) => (
        <div key={side} className="mb-3">
          <p className="mb-1 text-body-sm font-semibold text-content-primary">{side}</p>
          {POWERS.filter((p) => p.side === side).map((p) => (
            <div key={p.id} className="mb-1.5 grid grid-cols-[6.5rem_1fr_4.5rem] items-center gap-2 text-body-sm">
              <span className="text-content-secondary">{p.name}</span>
              <span className="h-4 overflow-hidden rounded bg-base-800" aria-hidden="true"><span className={`block h-full rounded transition-all duration-300 ${side === 'Allies' ? 'bg-info-500' : 'bg-warning-500'}`} style={{ width: `${((p[view][i] || 0) / max) * 100}%` }} /></span>
              <span className={`text-right ${p[view][i] === null ? 'text-content-muted' : 'font-semibold text-content-primary'}`}>{show(p[view][i])}</span>
            </div>
          ))}
        </div>
      ))}
      <Slider label="Year" value={year} text={String(year)} min={1940} max={1944} step={1} onChange={setYear} />
      <Readout rows={[['Aircraft built by the Allies', num(built(year, 'Allies') * 1000, 0)], ['Aircraft built by the Axis', num(built(year, 'Axis') * 1000, 0)]]}>
        <p>{NOTES[year]}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Share of the economy means the part of national income spent on the military. Source: Mark Harrison, 1998.</p>
    </SimCard>
  );
}
