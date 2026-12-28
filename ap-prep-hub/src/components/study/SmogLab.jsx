import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, usePlay } from './plot';

// How photochemical smog builds over one day. AP Environmental Science 7.2. Original to Apex.
// A teaching model with relative amounts, not a forecast. It leaves out that in some cities, where
// VOCs are scarce, cutting a little NOx can raise ozone; the course guide teaches that cutting either one helps.
const SUN = { summer: { rise: 5.5, set: 20.5, peak: 1 }, winter: { rise: 7.5, set: 17, peak: 0.4 } };
export const sun = (t, season) => {
  const { rise, set, peak } = SUN[season];
  return t > rise && t < set ? peak * Math.sin((Math.PI * (t - rise)) / (set - rise)) : 0;
};
const bump = (t, at, w) => Math.exp(-(((t - at) / w) ** 2));
export const traffic = (t) => 0.06 + bump(t, 8, 1.4) + 0.25 * bump(t, 13, 3) + 0.8 * bump(t, 17.5, 1.6);
export const STEP = 0.1;

/** One day in 0.1-hour steps: [{ t, no, no2, o3 }]. `cars` and `voc` run from 0 to 100. */
export function smogDay({ season, cars, voc }) {
  let no = 0; let no2 = 0; let o3 = 0;
  const day = [];
  for (let i = 0; i <= 480; i++) { // two days, so that the one shown starts from a real night
    const t = (i * STEP) % 24;
    if (i >= 240) day.push({ t: (i - 240) * STEP, no, no2, o3 });
    const s = sun(t, season);
    const turn = no * (0.3 + 1.6 * s * (voc / 100)); // NO becomes NO2, faster with sunlight and VOCs
    const make = 0.4 * s * no2 * (voc / 100); // sunlight splits NO2, and the free oxygen atom makes ozone
    no += STEP * (0.7 * cars * traffic(t) - turn - 0.15 * no);
    no2 += STEP * (turn - 0.3 * no2 - 0.2 * make);
    o3 += STEP * (make - 0.2 * o3);
  }
  return day;
}
export const peak = (day, key) => day.reduce((a, b) => (b[key] > a[key] ? b : a));
export const ALERT = 60;
export const clock = (t) => { const h = Math.floor(t) % 24; return `${h % 12 || 12} ${h < 12 ? 'a.m.' : 'p.m.'}`; };

const LINES = [['no', 'stroke-info-400'], ['no2', 'stroke-warning-500'], ['o3', 'stroke-error-500']];
const P = { ...makePlot([0, 24], [0, 120], 320, 190), xt: [6, 12, 18] };
const NOTE = (t, season) => {
  if (sun(t, season) === 0) return 'No sunlight, so no new ozone. What is left slowly breaks down.';
  if (t < 10) return 'Morning traffic fills the air with nitrogen oxide. The Sun is still low, so there is little ozone.';
  if (t < 17) return 'Strong sunlight splits nitrogen dioxide. The free oxygen atoms join oxygen gas and make ozone.';
  return 'The Sun is going down, so ozone falls even though the evening traffic is heavy.';
};

export default function SmogLab() {
  const [season, setSeason] = useState('summer');
  const [cars, setCars] = useState(100);
  const [voc, setVoc] = useState(100);
  const [t, setT] = useState(8);
  const play = usePlay(t, setT, { min: 0, max: 24, seconds: 12 });
  const day = smogDay({ season, cars, voc });
  const top = peak(day, 'o3');
  const now = day[Math.round(t / STEP)];
  return (
    <SimCard title="A day of smog">
      <Picker label="Season" list={[{ id: 'summer', label: 'Summer' }, { id: 'winter', label: 'Winter' }]} id={season} onPick={setSeason} />
      <Plot p={P} xName="" yName="amount" xFmt={clock} yFmt={() => ''} label={`Nitrogen oxide, nitrogen dioxide and ozone over one ${season} day. Ozone ${top.o3 < 1 ? 'does not form' : `peaks at ${clock(top.t)}`}`}>
        <path d={`M0,190${Array.from({ length: 97 }, (_, i) => `L${P.X(i / 4)},${190 - 60 * sun(i / 4, season)}`).join('')}L320,190Z`} className="fill-warning-500" opacity="0.13" />
        <line x1="0" x2="320" y1={P.Y(ALERT)} y2={P.Y(ALERT)} strokeDasharray="5 4" className="stroke-error-400" />
        <text x="5" y={P.Y(ALERT) - 5} fontSize="12" className="fill-error-400">ozone alert</text>
        {LINES.map(([k, c]) => <path key={k} d={`M${day.map((d) => `${P.X(d.t).toFixed(1)},${P.Y(d[k]).toFixed(1)}`).join('L')}`} fill="none" strokeWidth="2.5" className={c} />)}
        <line x1={P.X(t)} x2={P.X(t)} y1="0" y2="190" className="stroke-content-primary" strokeWidth="1.5" />
        {LINES.map(([k, c]) => <circle key={k} cx={P.X(t)} cy={P.Y(now[k])} r="4" className={`fill-base-850 ${c}`} strokeWidth="2.5" />)}
      </Plot>
      <Legend items={[['bg-info-400', 'nitrogen oxide (NO)'], ['bg-warning-500', 'nitrogen dioxide'], ['bg-error-500', 'ozone'], ['bg-warning-500/30', 'sunlight']]} />
      <Slider label="Time" value={t} text={clock(t)} min={0} max={24} step={0.1} onChange={setT} play={play} />
      <Slider label="Cars and trucks" value={cars} text={`${cars}%`} min={0} max={100} step={5} onChange={setCars} />
      <Slider label="VOCs (fuel vapor, paint, trees)" value={voc} text={`${voc}%`} min={0} max={100} step={5} onChange={setVoc} />
      <Readout playing={play.playing} rows={[['Ozone is highest at', top.o3 < 1 ? 'no ozone forms' : clock(top.t)], ['Ozone alert today?', top.o3 > ALERT ? 'Yes' : 'No']]}>
        <p>{top.o3 < 1 ? 'Ozone needs nitrogen oxides, VOCs and sunlight. One of them is missing.' : NOTE(t, season)}</p>
      </Readout>
    </SimCard>
  );
}
