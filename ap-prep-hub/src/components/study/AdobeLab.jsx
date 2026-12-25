import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num, usePlay } from './plot';

// Why thick mud-brick walls stay cool (AP Art History 6.1, Great Mosque of Djenné). Original to Apex.
// The daily heat wave in a thick wall: it shrinks by e and falls 1 radian behind every `DEPTH` cm.
// Adobe: conductivity 0.55 W/mK, density about 1,700 kg/m³, heat capacity about 1,000 J/kgK, so DEPTH = √(αP/π) ≈ 9.4 cm.
export const DEPTH = 100 * Math.sqrt(((0.55 / (1700 * 1000)) * 86400) / Math.PI);
export const DAY = { low: 25, high: 40, peak: 15 }; // a usual April day in Djenné, in °C, hottest at 3 p.m.
const MEAN = (DAY.low + DAY.high) / 2;
/** Temperature `cm` deep in the wall at `hour`. */
export const inWall = (cm, hour) => MEAN + ((DAY.high - DAY.low) / 2) * Math.exp(-cm / DEPTH) * Math.cos((2 * Math.PI * (hour - DAY.peak)) / 24 - cm / DEPTH);
/** What the inside face of a wall does in a day: lowest, highest, and how many hours later than outside it peaks. */
export const inside = (cm) => {
  const half = ((DAY.high - DAY.low) / 2) * Math.exp(-cm / DEPTH);
  return { low: MEAN - half, high: MEAN + half, lag: (cm / DEPTH) * (24 / (2 * Math.PI)) };
};
const clock = (h) => `${Math.floor(h) % 12 || 12} ${h % 24 < 12 ? 'a.m.' : 'p.m.'}`;
const P = { ...makePlot([-2.6, 27], [21.5, 43], 320, 220), xt: [0, 6, 12, 18, 24] };

export default function AdobeLab() {
  const [cm, setCm] = useState(10);
  const play = usePlay(cm, setCm, { min: 5, max: 100, seconds: 8 });
  const w = Math.round(cm);
  const r = inside(w);
  const swing = r.high - r.low;
  const deg = (v) => `${num(v, 1)} °C`;
  return (
    <SimCard title="Why mud walls stay cool">
      <p className="mb-3 text-body-sm text-content-secondary">This is a hot April day in Djenné. Make the mud-brick wall thicker, and watch the temperature of its inside face.</p>
      <Plot p={P} size="max-w-lg" label={`Outside: ${DAY.low} to ${DAY.high} degrees. Inside face of a ${w} centimeter wall: ${num(r.low, 1)} to ${num(r.high, 1)} degrees.`} xName="" yName="temperature (°C)" xFmt={() => ''} yFmt={(v) => (v < 22 ? '' : num(v, 0))}>
        {[[0, 'midnight'], [6, '6 a.m.'], [12, 'noon'], [18, '6 p.m.'], [24, 'midnight']].map(([h, t]) => <text key={h} x={P.X(h) + (h ? 0 : 4)} y={P.h - 3} textAnchor={h ? 'middle' : 'start'} className="text-[11px] fill-content-muted">{t}</text>)}
        <path d={curve(P, (h) => inWall(0, h), [0, 24], 96)} fill="none" strokeWidth="3" className="stroke-warning-400" />
        <path d={curve(P, (h) => inWall(w, h), [0, 24], 96)} fill="none" strokeWidth="3" className="stroke-primary-400" />
      </Plot>
      <Legend items={[['bg-warning-400', 'outside'], ['bg-primary-400', 'inside face']]} />
      <Slider label="Wall thickness" value={w} text={`${w} cm`} play={play} min={5} max={100} step={5} onChange={setCm} />
      <Readout playing={play.playing} rows={[
        ['Outside', `${DAY.low} to ${DAY.high} °C`],
        ['Inside face', swing < 0.2 ? `about ${deg(MEAN)} all day` : `${num(r.low, 1)} to ${deg(r.high)}`],
        ['Hottest inside', swing < 1 ? 'no clear peak' : `about ${clock(DAY.peak + r.lag)}`],
      ]}>
        <p>{swing > 6 ? 'A thin wall lets the afternoon heat through, only a little late.'
          : swing >= 1 ? `The heat arrives weaker and about ${Math.round(r.lag)} hours late.${r.lag >= 6 ? ' By then the air outside is already cooler.' : ''}`
            : w < 100 ? 'The day’s heat fades before it gets through. The inside stays near the average of day and night.'
              : 'The prayer wall of the Great Mosque is about this thick. The day’s heat never gets through.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">This model follows heat through the wall only. It leaves out direct sun, doors, the roof and the people inside.</p>
    </SimCard>
  );
}
