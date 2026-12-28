import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, btn, makePlot, num, usePlay } from './plot';

// Two positive feedback loops in the Arctic: ice that reflects sunlight, and tundra that holds methane.
// AP Environmental Science 9.5. Starts from Dan McCreary's Climate Feedback Loops (a loop diagram); the 100-year
// model, the graph and the drawing are new. Ice reflects about 60% of sunlight and open water about 6%.
// The temperatures are for an invented coast. The shape of the curves is the point.
export const START_ICE = 0.9;
/** 101 years of { t: °C of warming, ice: share of the sea covered, gas: methane released, 0 to 1 }. */
export function arctic({ melts, thaws }) {
  const years = [];
  let t = 0;
  for (let y = 0; y <= 100; y++) {
    const ice = melts ? Math.max(0, START_ICE - 0.16 * t) : START_ICE;
    years.push({ t, ice, gas: thaws ? Math.min(1, t / 7) : 0 });
    // Each year people add the same warming. The loops add more: the more ice is gone and tundra has thawed, the more they add.
    t += 0.025 + 0.056 * (START_ICE - ice) + (thaws ? 0.006 * t : 0);
  }
  return years;
}
export const reflected = (ice) => 0.6 * ice + 0.06 * (1 - ice);

const P = { ...makePlot([-3, 103], [-0.75, 7], 320, 170), xt: [25, 50, 75] };
const ALONE = arctic({ melts: false, thaws: false });
const path = (list) => `M${list.map((d, i) => `${P.X(i).toFixed(1)},${P.Y(d.t).toFixed(1)}`).join('L')}`;

export default function ArcticLab() {
  const [melts, setMelts] = useState(true);
  const [thaws, setThaws] = useState(false);
  const [year, setYear] = useState(0);
  const play = usePlay(year, setYear, { min: 0, max: 100, seconds: 9 });
  const years = arctic({ melts, thaws });
  const i = Math.round(year);
  const d = years[i];
  const back = reflected(d.ice);
  const loops = melts + thaws;
  return (
    <SimCard title="Why the Arctic warms fastest">
      <svg viewBox="0 0 320 120" className="w-full max-w-lg mx-auto block" role="img" aria-label={`Year ${i}. Ice covers ${num(d.ice * 100, 0)}% of the sea and ${num(back * 100, 0)}% of sunlight is reflected.`}>
        <rect y="70" width="210" height="50" className="fill-info-500" opacity="0.55" />
        <rect y="66" width={210 * d.ice} height="13" rx="3" className="fill-white stroke-content-muted" strokeWidth={d.ice > 0 ? 1 : 0} />
        <path d="M210,120V60Q240,52 320,54V120z" className="fill-warning-900" />
        <path d="M210,62Q240,52 320,54" fill="none" strokeWidth="4" className="stroke-success-500" />
        {Array.from({ length: Math.round(d.gas * 16) }, (_, k) => <circle key={k} cx={222 + ((k * 37) % 90)} cy={46 - ((k * 23) % 40)} r="3" className="fill-error-500" />)}
        <path d="M30,6L74,62m-3,-12l3,12l-11,-6" fill="none" strokeWidth="5" className="stroke-warning-500" />
        <path d="M80,62L124,6m-11,6l11,-6l-3,12" fill="none" strokeWidth={0.8 + 7 * back} className="stroke-warning-500" />
        <g fontSize="12" className="fill-content-primary">
          <text x="4" y="16" className="fill-warning-400">Sun</text>
          <text x="130" y="18">{num(back * 100, 0)}% goes back</text>
          <text x="105" y="104" textAnchor="middle">sea</text>
          <text x="266" y="92" textAnchor="middle">{d.gas > 0.03 ? 'releasing methane' : 'frozen tundra'}</text>
        </g>
      </svg>
      <p className="mt-3 mb-2 text-body-sm text-content-secondary">Let these happen:</p>
      <div className="flex flex-wrap gap-2 mb-3">
        <button type="button" aria-pressed={melts} onClick={() => setMelts(!melts)} className={btn(melts)}>{melts ? '✓ ' : ''}Ice melts</button>
        <button type="button" aria-pressed={thaws} onClick={() => setThaws(!thaws)} className={btn(thaws)}>{thaws ? '✓ ' : ''}Tundra thaws</button>
      </div>
      <Plot p={P} size="max-w-lg" xName="years" yName="°C warmer" label={`Warming over 100 years. In year ${i} it is ${num(d.t, 1)} °C.`}>
        <path d={path(ALONE)} fill="none" strokeWidth="2.5" strokeDasharray="6 4" className="stroke-content-muted" />
        <path d={path(years)} fill="none" strokeWidth="2.5" className="stroke-error-500" />
        <line x1={P.X(year)} x2={P.X(year)} y1="0" y2={P.Y(0)} strokeWidth="1.5" className="stroke-content-primary" />
      </Plot>
      <Legend items={[['bg-error-500', 'your Arctic'], ['bg-content-muted', 'no feedback loops']]} />
      <Slider label="Year" value={year} text={String(i)} min={0} max={100} step={1} onChange={setYear} play={play} />
      <Readout playing={play.playing} rows={[['Warmer by', `${num(d.t, 1)} °C`], ['Without the loops', `${num(ALONE[i].t, 1)} °C`], ['Sea covered by ice', `${num(d.ice * 100, 0)}%`]]}>
        <p>{loops === 0 ? 'Greenhouse gases from people add the same warming each year, so the line is straight.'
          : melts && d.ice === 0 ? 'The ice is gone, so that loop can’t get any stronger. The dark sea keeps absorbing sunlight.'
            : [melts && 'Less ice, so less sunlight is reflected. The dark sea absorbs it and warms, and more ice melts.', thaws && 'Tundra thaws, bacteria digest the old plants in it, and methane escapes. Methane warms the air, and more tundra thaws.'].filter(Boolean).join(' ')}</p>
      </Readout>
    </SimCard>
  );
}
