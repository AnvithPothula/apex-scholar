import React, { useState } from 'react';
import { DAILY, DEATHS, PUMPS, STREETS } from './snowMap';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// John Snow's cholera map, 1854 (AP European History 6.9, public health; also Human Geography). Original to Apex, real data.
const MAP = { x: (x) => (x - 3.2) * 19, y: (y) => (18.9 - y) * 19 + 4 };
/** Index of the pump nearest to a place, in a straight line. */
export const nearest = ([x, y]) => PUMPS.reduce((best, [, px, py], i) => (Math.hypot(px - x, py - y) < Math.hypot(PUMPS[best][1] - x, PUMPS[best][2] - y) ? i : best), 0);
const OWNER = DEATHS.map(nearest);
export const near = (pump) => OWNER.filter((o) => o === pump).length;
const BROAD = PUMPS.findIndex(([n]) => n === 'Broad Street');
export const HANDLE = 11; // September 8, counted from August 28
export const sum = (list) => list.reduce((a, b) => a + b, 0);
const date = (i) => (i < 4 ? `August ${28 + i}` : `September ${i - 3}`);
const VIEWS = [{ id: 'map', label: 'The map' }, { id: 'days', label: 'Day by day' }];
const P = { ...makePlot([-3.2, 27], [-14, 142], 320, 210), xt: [0, HANDLE, HANDLE + 12] };

function MapView() {
  const [pump, setPump] = useState(0);
  const n = near(pump);
  const share = (100 * n) / DEATHS.length;
  return (
    <>
      <svg viewBox="0 0 320 306" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`Map of Soho with 578 deaths and 13 pumps. ${n} deaths are nearest to the ${PUMPS[pump][0]} pump.`}>
        <path d={STREETS} fill="none" strokeWidth="1" className="stroke-border-strong" />
        {DEATHS.map(([x, y], i) => <circle key={i} cx={MAP.x(x)} cy={MAP.y(y)} r="2.2" className={OWNER[i] === pump ? 'fill-warning-400' : 'fill-content-muted'} />)}
        {PUMPS.map(([name, x, y], i) => (
          <g key={name} onClick={() => setPump(i)} className="cursor-pointer">
            <circle cx={MAP.x(x)} cy={MAP.y(y)} r="16" fill="transparent" />
            <circle cx={MAP.x(x)} cy={MAP.y(y)} r="8.5" strokeWidth="1.5" className={i === pump ? 'fill-primary-500 stroke-base-950' : 'fill-base-950 stroke-primary-400'} />
            <text x={MAP.x(x)} y={MAP.y(y) + 4} textAnchor="middle" className={`text-[11px] font-semibold ${i === pump ? 'fill-base-950' : 'fill-primary-400'}`}>{i + 1}</text>
          </g>
        ))}
      </svg>
      <Legend items={[['bg-primary-500', 'pump'], ['bg-warning-400', 'nearest to this pump'], ['bg-content-muted', 'other deaths']]} />
      <p className="mt-3 mb-1 text-body-sm text-content-secondary">Pump</p>
      <Picker label="Pump" list={PUMPS.map((_, i) => ({ id: i, label: String(i + 1) }))} id={pump} onPick={setPump} />
      <Readout rows={[['Pump', PUMPS[pump][0]], ['Deaths nearest to it', String(n)], ['Share of all 578', `${num(share, 0)}%`]]}>
        <p>{pump === BROAD
          ? 'Most of the dead lived nearest to this pump. Snow then asked their families, and nearly all of them drank its water. Now look at the days.'
          : n > 30 ? 'Some people died near this pump too. Look where they lived: many of them are on the side of one other pump.'
            : 'Very few of the dead lived nearest to this pump. Try another one.'}</p>
      </Readout>
    </>
  );
}

function DayView() {
  const [d, setD] = useState(0);
  const play = usePlay(d, setD, { min: 0, max: DAILY.length - 1, seconds: 8 });
  const day = Math.round(d);
  return (
    <>
      <Plot p={P} size="max-w-lg" label={`Deaths on ${date(day)}: ${DAILY[day]}.`} xName="" yName="deaths on each day" xFmt={() => ''} yFmt={(v) => (v < 0 ? '' : num(v, 0))}>
        {DAILY.map((v, i) => <rect key={i} x={P.X(i) - 3.6} width="7.2" y={P.Y(v)} height={P.Y(0) - P.Y(v)} className={i === day ? 'fill-warning-400' : 'fill-content-muted'} />)}
        <path d={`M${P.X(HANDLE)} ${P.Y(100)}V${P.Y(DAILY[HANDLE]) - 4}`} strokeWidth="2" className="stroke-primary-400" />
        <text x={P.X(HANDLE)} y={P.Y(106)} className="text-[11px] fill-primary-400">pump handle removed</text>
        {[[0, 'Aug 28'], [HANDLE, 'Sep 8'], [HANDLE + 12, 'Sep 20']].map(([i, t]) => <text key={t} x={P.X(i) + (i ? 0 : 4)} y={P.Y(0) + 15} textAnchor={i ? 'middle' : 'start'} className="text-[11px] fill-content-muted">{t}</text>)}
      </Plot>
      <Slider label="Day" value={day} text={date(day)} play={play} min={0} max={DAILY.length - 1} step={1} onChange={setD} />
      <Readout playing={play.playing} rows={[['Deaths on this day', String(DAILY[day])], ['Deaths since August 28', String(sum(DAILY.slice(0, day + 1)))]]}>
        <p>{day < 3 ? 'The outbreak hasn’t started yet.'
          : day < 6 ? 'In three days, the number explodes. People share one source.'
            : day < HANDLE ? 'The number is already falling. Many families have fled.'
              : 'The handle came off when the outbreak was already fading. So the map points to the source, but it doesn’t prove that taking off the handle ended the outbreak.'}</p>
      </Readout>
    </>
  );
}

export default function PumpLab() {
  const [view, setView] = useState('map');
  return (
    <SimCard title="Find the source of the cholera">
      <p className="mb-3 text-body-sm text-content-secondary">London, 1854. Each dot is a person who died of cholera in Soho. Doctor John Snow thought that the water was to blame. {view === 'map' ? 'Tap the pumps. Which one is it?' : 'Did it help to take the handle off the pump?'}</p>
      <Picker label="View" list={VIEWS} id={view} onPick={setView} />
      {view === 'map' ? <MapView /> : <DayView />}
      <p className="mt-2 text-caption text-content-muted">Real data from Snow’s map and tables, digitized by Rusty Dodson and Waldo Tobler. “Nearest” is measured in a straight line, not along the streets.</p>
    </SimCard>
  );
}
