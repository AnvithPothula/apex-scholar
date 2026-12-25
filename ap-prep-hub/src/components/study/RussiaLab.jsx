import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, usePlay } from './plot';

// Napoleon's main army in Russia, 1812, AP European History 5.6 (KC-2.1.V.B–C). Drawn from the numbers on Charles
// Minard's 1869 map (public domain), which are estimates. Two side columns (82,000 men) are left out, except the
// 30,000 who rejoined at the Berezina. The road is a sketch: the way back is moved down a little so that both show.
// [longitude, latitude, thousands of men]
const OUT = [[24, 54.9, 340], [25.5, 54.6, 340], [26, 54.7, 320], [27, 54.8, 300], [28, 54.9, 280], [28.5, 55, 240], [29, 55.1, 210], [30, 55.2, 180], [30.3, 55.3, 175], [32, 54.8, 145], [33.2, 54.9, 140], [34.4, 55.5, 127], [35.5, 55.45, 100], [37.6, 55.8, 100]];
const BACK = [[37.6, 55.6, 100], [37, 54.95, 97], [35.4, 55.05, 87], [34.3, 55, 55], [33.3, 54.6, 37], [32, 54.4, 24], [30.4, 54.25, 20], [29.2, 54.15, 20], [29.1, 54.15, 50], [28.3, 54.1, 48], [26.8, 54.15, 12], [25, 54.2, 8], [24.1, 54.2, 4]];
const ROAD = [...OUT, ...BACK];

/** Stops: place, date, index on the road, temperature in °F (Minard's Réaumur readings) and what happened. Exported for tests. */
export const STOPS = [
  { place: 'Niemen River', date: 'June 24', at: 0, note: 'The main army crosses into Russia. It is the largest army Europe has seen, with soldiers from many conquered lands.' },
  { place: 'Vitebsk', date: 'late July', at: 8, note: 'No big battle yet, but heat, hunger, typhus and desertion have already cut the army. The Russians burn food and fields as they go back.' },
  { place: 'Smolensk', date: 'mid-August', at: 9, note: 'The Russians fight, then burn the city and leave. Supply wagons can’t keep up.' },
  { place: 'Before Borodino', date: 'early September', at: 11, note: 'The bloodiest day of the campaign is near. Napoleon wins at Borodino, but the Russian army escapes.' },
  { place: 'Moscow', date: 'September 14', at: 13, note: 'The city is nearly empty, and soon it burns. The tsar doesn’t answer Napoleon’s offers of peace.' },
  { place: 'Leaving Moscow', date: 'October 19', at: 14, temp: 32, note: 'Napoleon has waited five weeks. Now he must go back along a road with no food.' },
  { place: 'Vyazma', date: 'early November', at: 17, note: 'Cossacks attack the long line of tired men. There has been no hard frost yet.' },
  { place: 'Dorogobuzh', date: 'November 9', at: 18, temp: 12, note: 'The first hard frost. Most of the army was gone before it came.' },
  { place: 'Smolensk again', date: 'November 14', at: 19, temp: -15, note: 'The men hoped for food here, but the stores soon run out. Horses die, and the guns are left behind.' },
  { place: 'Berezina River', date: 'November 28', at: 23, temp: -13, note: 'About 30,000 fresh men have joined. They cross on two bridges while the Russians fire. Thousands die.' },
  { place: 'Smorgon', date: 'December 6', at: 24, temp: -35, note: 'Now the cold kills. Napoleon has just left for Paris.' },
  { place: 'Near Vilna', date: 'December 7', at: 25, temp: -26, note: 'The army is falling apart. Vilna has food, but the Russians are close behind.' },
  { place: 'Niemen River', date: 'mid-December', at: 26, note: 'With another 6,000 from a side column, about 10,000 men come back across the river.' },
];

/** Men left (thousands) at a stop, and the share of the June army that is gone. Exported for tests. */
export const left = (i) => { const men = ROAD[STOPS[i].at][2]; return { men, gone: Math.round(100 * (1 - men / ROAD[0][2])) }; };

const X = (lon) => 18 + (lon - 24) * 20.6;
const Y = (lat) => 30 + (55.9 - lat) * 74;
const NAMES = [['Niemen', 24, 55.42, 'start'], ['Vitebsk', 30.2, 55.68, 'middle'], ['Smolensk', 32.4, 54.1, 'middle'], ['Moscow', 37.5, 56.1, 'end'], ['Berezina', 28.4, 53.84, 'middle']];

export default function RussiaLab() {
  const [step, setStep] = useState(0);
  const play = usePlay(step, setStep, { min: 0, max: STOPS.length - 1, seconds: 20 });
  const i = Math.round(step);
  const s = STOPS[i];
  const { men, gone } = left(i);
  const [lon, lat] = ROAD[s.at];
  return (
    <SimCard title="What destroyed Napoleon’s army in Russia?">
      <Slider label="Follow the main army" value={step} text={s.date} play={play} onChange={(v) => { play.stop(); setStep(v); }} min={0} max={STOPS.length - 1} step={1} />
      <svg viewBox="0 0 320 196" className="mx-auto mt-2 block w-full max-w-xl" role="img" aria-label={`${s.place}, ${s.date}: ${men},000 men are left in the main army.`}>
        {ROAD.slice(1).map(([x, y, n], k) => {
          const [x0, y0] = ROAD[k];
          const done = k < s.at;
          return <line key={k} x1={X(x0)} y1={Y(y0)} x2={X(x)} y2={Y(y)} strokeWidth={Math.max(1.5, n * 0.13)} strokeLinecap="round" className={!done ? 'stroke-base-750' : k < OUT.length ? 'stroke-info-500' : 'stroke-warning-500'} />;
        })}
        {NAMES.map(([n, x, y, anchor]) => <text key={n} x={anchor === 'start' ? 2 : X(x)} y={Y(y)} textAnchor={anchor} className="fill-content-secondary text-[11px]">{n}</text>)}
        <circle cx={X(lon)} cy={Y(lat)} r="5.5" className="fill-content-primary stroke-base-900" strokeWidth="2" />
      </svg>
      <Legend items={[['bg-info-500', 'Way to Moscow'], ['bg-warning-500', 'Way back']]} />
      <Readout playing={play.playing} rows={[
        ['Place', s.place],
        ['Main army', `${men},000 men`],
        ['Gone since June', `${gone}%`],
        ['Temperature', s.temp === undefined ? (i < 7 ? 'no hard frost' : 'far below freezing') : `${String(s.temp).replace('-', '−')} °F`],
      ]}>
        <p>{s.note}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The thicker the line, the more men. Numbers come from Charles Minard’s map of 1869 and are estimates. “Gone” means dead, captured, deserted, sick or left behind as guards.</p>
    </SimCard>
  );
}
