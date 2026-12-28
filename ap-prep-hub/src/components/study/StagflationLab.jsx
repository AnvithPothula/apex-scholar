import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Inflation and unemployment together, 1960–1983. AP U.S. History 8.13, 8.14 and 9.2. Original.
// Yearly averages from the U.S. Bureau of Labor Statistics: the change in the consumer price index (as tabulated by the
// Federal Reserve Bank of Minneapolis), and unemployment.
export const START = 1960;
export const INFLATION = [1.5, 1.1, 1.2, 1.2, 1.3, 1.6, 3.0, 2.8, 4.3, 5.5, 5.8, 4.3, 3.3, 6.2, 11.1, 9.1, 5.7, 6.5, 7.6, 11.3, 13.5, 10.3, 6.1, 3.2];
export const JOBLESS = [5.5, 6.7, 5.5, 5.7, 5.2, 4.5, 3.8, 3.8, 3.6, 3.5, 4.9, 5.9, 5.6, 4.9, 5.6, 8.5, 7.7, 7.1, 6.1, 5.8, 7.1, 7.6, 9.7, 9.6];
const EVENTS = [
  [1960, 'Prices are steady. The worry is jobs.'],
  [1964, 'Johnson cuts taxes and starts the Great Society. Jobs grow.'],
  [1966, 'Spending on Vietnam and new programs pushes prices up, but almost everyone has work.'],
  [1970, 'Prices and unemployment rise together.'],
  [1971, 'Nixon freezes wages and prices for 90 days.'],
  [1973, 'Arab oil producers stop selling oil to the U.S. in October, because it helped Israel.'],
  [1974, 'Oil costs about four times as much. Drivers wait in line for gas, and Nixon resigns.'],
  [1975, 'Factories cut jobs. This is the worst unemployment since before World War II.'],
  [1976, 'Prices rise more slowly, but many people still have no job.'],
  [1977, 'Carter asks Americans to save energy and creates a Department of Energy.'],
  [1979, 'A revolution in Iran cuts the oil supply again.'],
  [1980, 'The highest inflation of these years. Carter loses the election to Reagan.'],
  [1981, 'The Federal Reserve keeps interest rates very high to stop inflation.'],
  [1982, 'High interest rates slow prices down, but millions lose their jobs.'],
  [1983, 'Inflation is low again, and the economy starts to recover.'],
];
/** High means above 5% inflation and above 5.5% unemployment, a limit chosen for this simulation. */
export function state(year) {
  const [p, u] = [INFLATION[year - START], JOBLESS[year - START]];
  return { p, u, stag: p > 5 && u > 5.5 };
}
const P = { ...makePlot([1958.2, 1984.6], [-1.6, 15.5], 320, 190), xt: [1960, 1965, 1970, 1975, 1980] };
const path = (list) => `M${list.map((v, i) => `${P.X(START + i).toFixed(1)},${P.Y(v).toFixed(1)}`).join('L')}`;

export default function StagflationLab() {
  const [t, setT] = useState(1974);
  const play = usePlay(t, setT, { min: START, max: 1983, seconds: 18 });
  const year = Math.round(t);
  const s = state(year);
  const event = [...EVENTS].reverse().find(([y]) => y <= year)[1];
  return (
    <SimCard title="Why the 1970s economy felt broken">
      <Plot p={P} size="max-w-lg" xName="" yName="%" xFmt={String} label={`In ${year} inflation was ${s.p} percent and unemployment was ${s.u} percent.`}>
        {INFLATION.map((_, i) => state(START + i).stag && <rect key={i} x={P.X(START + i - 0.5)} width={P.X(1) - P.X(0) + 0.3} y="0" height={P.Y(0)} className="fill-error-500" opacity="0.13" />)}
        <path d={path(JOBLESS)} fill="none" strokeWidth="2.5" className="stroke-info-500" />
        <path d={path(INFLATION)} fill="none" strokeWidth="2.5" className="stroke-warning-500" />
        <line x1={P.X(year)} x2={P.X(year)} y1="0" y2={P.Y(0)} strokeDasharray="3 3" className="stroke-content-muted" />
        <circle cx={P.X(year)} cy={P.Y(s.u)} r="5.5" className="fill-info-500" />
        <circle cx={P.X(year)} cy={P.Y(s.p)} r="5.5" className="fill-warning-500" />
      </Plot>
      <Legend items={[['bg-warning-500', 'inflation'], ['bg-info-500', 'unemployment'], ['bg-error-500/30', 'both high']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={1983} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[['Inflation', `${num(s.p, 1)}%`], ['Unemployment', `${num(s.u, 1)}%`], ['Stagflation', s.stag ? 'yes' : 'no']]}>
        <p>{event}</p>
        {s.stag && <p>Spending more would create jobs, but it would push prices up. Raising interest rates would slow prices, but it would cost jobs. Many people stopped trusting that government could fix it.</p>}
      </Readout>
    </SimCard>
  );
}
