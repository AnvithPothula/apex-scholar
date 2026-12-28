import React, { useState } from 'react';
import { Readout, SimCard, Slider, num, usePlay, useSmooth } from './plot';

// Warm air above cool air is a lid. AP Environmental Science 7.3. Starts from Dan McCreary's Thermal
// Inversion Simulator (temperature profile, particles, emissions); here the student sets the temperature above.
export const GROUND = 15; // °C at street level
export const NORMAL = 12; // °C at 500 m on an average day (air cools about 6.5 °C per km)
/** How high smoke mixes, in meters. The steeper the cooling, the higher it rises. */
export const mixTop = (up) => { const d = GROUND - up; return d >= 0 ? 300 + (Math.min(d, 5) / 5) * 1200 : 300 + d * 20; };
/** Street-level pollution compared with a normal day with the same emissions: the same smoke in less space. */
export const timesNormal = (up) => mixTop(NORMAL) / mixTop(up);

const Y = (m) => 196 - m * 0.112; // meters to svg
const TX = (c) => 14 + (c + 2) * 3.1; // °C to svg
// A fixed scatter, so that dots move only when the student changes something.
const scatter = (n) => { const v = Math.sin(n) * 43758.5453; return v - Math.floor(v); };
const DOTS = Array.from({ length: 150 }, (_, i) => [scatter(i * 12.9898 + 1), scatter(i * 78.233 + 2)]);

export default function InversionLab() {
  const [up, setUp] = useState(NORMAL);
  const [smoke, setSmoke] = useState(5);
  const [hours, setHours] = useState(8);
  const play = usePlay(hours, setHours, { min: 0, max: 12, seconds: 8 });
  const lid = up > GROUND;
  const s = useSmooth({ up, top: mixTop(up) });
  const count = Math.round(smoke * hours * 1.25);
  const level = timesNormal(up) * (smoke / 5); // a normal day is 50% smoke with 12 °C above
  return (
    <SimCard title="A lid of warm air">
      <svg viewBox="0 0 320 216" className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`Air is ${GROUND} °C at the ground and ${up} °C at 500 meters. ${lid ? 'Smoke is trapped' : 'Smoke mixes'} below about ${num(mixTop(up), 0)} meters.`}>
        <rect x="100" y="0" width="220" height="196" rx="4" className="fill-base-900" />
        <rect x="100" y={Y(s.top)} width="220" height={196 - Y(s.top)} className="fill-content-muted" opacity={Math.min(0.45, (count / s.top) * 1.1)} />
        {lid && <rect x="100" y={Y(s.top) - 34} width="220" height="34" className="fill-warning-500" opacity="0.35" />}
        {lid && <text x="210" y={Y(s.top) - 41} textAnchor="middle" fontSize="13" fontWeight="600" className="fill-content-primary">warmer air: a lid</text>}
        {DOTS.slice(0, count).map(([a, b], i) => <circle key={i} cx={104 + a * 212} cy={Y(b * s.top) - 2} r="2" className="fill-content-secondary" />)}
        <path d="M100,196h220M128,196v-18h16v18M148,196v-30h14v30M168,196v-14h18v14M236,196v-24h10v-16h7v40M262,196v-20h20v20" className="fill-base-750 stroke-content-muted" />
        <text x="312" y="211" textAnchor="end" fontSize="12" className="fill-content-muted">city</text>
        <rect x="0" y="0" width="92" height="196" rx="4" className="fill-base-800" />
        {[500, 1000, 1500].map((m) => <g key={m}><line x1="0" x2="92" y1={Y(m)} y2={Y(m)} className="stroke-border-strong" /></g>)}
        <path d={`M${TX(GROUND)},196L${TX(s.up)},${Y(500)}L${TX(s.up - 6.5)},${Y(1500)}`} fill="none" strokeWidth="3" strokeLinejoin="round" className={lid ? 'stroke-warning-500' : 'stroke-info-400'} />
        {[500, 1000, 1500].map((m) => <text key={m} x="4" y={Y(m) - 3} fontSize="11" style={{ paintOrder: 'stroke', strokeWidth: 3 }} className="fill-content-muted stroke-base-800">{num(m, 0)} m</text>)}
        <text x="46" y="211" textAnchor="middle" fontSize="12" className="fill-content-muted">cold → warm</text>
      </svg>
      <Slider label="Air temperature 500 m up" value={up} text={`${up} °C`} min={9} max={22} step={1} onChange={setUp} />
      <Slider label="Cars and chimneys" value={smoke} text={smoke === 0 ? 'none' : `${smoke * 10}%`} min={0} max={10} step={1} onChange={setSmoke} />
      <Slider label="Hours since dawn" value={hours} text={`${num(hours, 0)} h`} min={0} max={12} step={0.1} onChange={setHours} play={play} />
      <Readout playing={play.playing} rows={[
        ['Air at the ground', `${GROUND} °C`],
        ['Thermal inversion?', lid ? 'Yes: warmer above' : up === GROUND ? 'Almost: the same above' : 'No: cooler above'],
        ['Smoke rises to about', `${num(mixTop(up), 0)} m`],
        ['Pollution at street level', smoke === 0 ? 'None' : Math.abs(level - 1) < 0.05 ? 'A normal day' : `${num(level, 1)} × a normal day`],
      ]}>
        <p>{smoke === 0 ? 'There is nothing to trap. An inversion doesn’t make pollution.'
          : lid ? 'Smoke rises while it is warmer than the air around it. It stops at the warm layer, so the same smoke fills a much smaller space.'
            : up === GROUND ? 'Air that doesn’t cool with height already holds smoke low.' : 'The air gets cooler with height, so warm smoke keeps rising and spreads out.'}</p>
      </Readout>
    </SimCard>
  );
}
