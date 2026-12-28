import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, btn, makePlot, num, usePlay } from './plot';

// Eutrophication, day by day. AP Environmental Science 8.5. Starts from Dan McCreary's Eutrophication Cascade
// (a lake cross section with an oxygen graph); the model, the drawing and the strip of plants are new.
// Oxygen is in mg/L. Algae and dead matter are relative amounts. The lake is invented.
export const RAIN = 10; // the day when fertilizer washes in
const DT = 0.25;
/** 120 days: [{ algae, dead, o2 }]. `load` is the fertilizer that reaches the water, 0 to 100. */
export function season(load) {
  let n = 4; let algae = 4; let dead = 2; let o2 = 8.4;
  const days = [];
  for (let i = 0; i <= 480; i++) {
    const t = i * DT;
    if (i % 4 === 0) days.push({ algae, dead, o2 });
    const inflow = 0.35 + (t >= RAIN && t < RAIN + 5 ? load / 5 : 0);
    const grow = (0.45 * algae * n) / (n + 15);
    const die = 0.1 * algae * (n < 3 ? 2 : 1);
    n += DT * (inflow - 0.5 * grow - 0.02 * n);
    algae += DT * (grow - die);
    dead += DT * (die - 0.12 * dead);
    o2 += DT * (0.35 * (9 - o2) - (0.09 * dead * o2) / (o2 + 1.5)); // from the air; to the bacteria
  }
  return days;
}
export const FISH = 3; // mg/L; below this, most fish die
export const reaching = (fertilizer, strip) => (strip ? fertilizer * 0.4 : fertilizer);

const P = { ...makePlot([0, 120], [0, 130], 320, 150), xt: [30, 60, 90] };
const spots = Array.from({ length: 90 }, (_, i) => [12 + ((i * 47) % 296), ((i * 31) % 17) / 17]);
const FISHES = [[70, 74], [150, 88], [232, 68], [272, 94]];

const stage = (day, d, peak, low, load) => {
  if (day < RAIN) return 'Before the rain. Few nutrients, few algae, plenty of oxygen: an oligotrophic lake.';
  if (load < 8) return 'Few nutrients reach the water, so the lake hardly changes.';
  if (day < peak) return 'Algal bloom. The extra nutrients feed the algae, and they block light from the plants below.';
  if (day <= low) return 'The algae run out of nutrients and die. Bacteria digest them and use up the oxygen.';
  return d.o2 < 7 ? 'The bacteria are running out of dead algae, so oxygen slowly returns from the air.' : 'Oxygen is back to normal. The next rain can start it again.';
};

export default function LakeBloomLab() {
  const [fertilizer, setFertilizer] = useState(80);
  const [strip, setStrip] = useState(false);
  const [t, setT] = useState(0);
  const play = usePlay(t, setT, { min: 0, max: 120, seconds: 14 });
  const load = reaching(fertilizer, strip);
  const days = season(load);
  const day = Math.round(t);
  const d = days[day];
  const best = (key, sign) => days.reduce((a, x, i) => (sign * x[key] > sign * days[a][key] ? i : a), 0);
  const low = best('o2', -1);
  const dead = days.slice(0, day + 1).some((x) => x.o2 < FISH);
  const line = (f) => `M${days.map((x, i) => `${P.X(i).toFixed(1)},${P.Y(f(x)).toFixed(1)}`).join('L')}`;
  return (
    <SimCard title="A lake after the rain">
      <svg viewBox="0 0 320 130" className="w-full max-w-lg mx-auto block" role="img"
        aria-label={`Day ${day}. Algae ${num(d.algae, 0)}, oxygen ${num(d.o2, 1)} mg/L. The fish are ${dead ? 'dead' : 'alive'}.`}>
        <rect y="22" width="320" height="100" rx="4" className="fill-info-500" opacity="0.45" />
        <rect y="22" width="320" height="100" rx="4" className="fill-base-950" opacity={Math.min(0.65, d.algae / 150)} />
        <rect y="20" width="320" height={3 + Math.min(16, d.algae / 6)} rx="2" className="fill-success-500" opacity={Math.min(1, 0.25 + d.algae / 60)} />
        {spots.slice(0, Math.round(d.dead * 1.6)).map(([x, y], i) => <circle key={i} cx={x} cy={118 - y * 10} r="2.2" className="fill-warning-500" />)}
        {FISHES.map(([x, y], i) => (
          <g key={i} transform={dead ? `translate(${x} 34) scale(1 -1)` : `translate(${x} ${y})`} className={dead ? 'fill-content-muted' : 'fill-content-primary'}>
            <ellipse rx="11" ry="5" /><path d="M-9,0l-8,-5v10z" /><circle cx="6" cy="-1.5" r="1.1" className="fill-base-950" />
          </g>
        ))}
        {strip && [4, 12, 20, 28, 36].map((x) => <path key={x} d={`M${x},22q-3,-10 0,-20M${x},22q4,-8 3,-15`} fill="none" strokeWidth="2" className="stroke-success-500" />)}
        {t >= RAIN && t < RAIN + 5 && <text x="312" y="14" textAnchor="end" fontSize="12" className="fill-info-400">rain washes fertilizer in</text>}
      </svg>
      <div className="mt-3">
        <Plot p={P} size="max-w-lg" xName="day" yName="" yFmt={() => ''} label="Algae and oxygen over 120 days">
          <line x1="0" x2="320" y1={P.Y(FISH * 12)} y2={P.Y(FISH * 12)} strokeDasharray="5 4" className="stroke-error-400" />
          <text x="316" y={P.Y(FISH * 12) + 14} textAnchor="end" fontSize="12" className="fill-error-400">most fish die</text>
          <path d={line((x) => x.algae)} fill="none" strokeWidth="2.5" className="stroke-success-500" />
          <path d={line((x) => x.o2 * 12)} fill="none" strokeWidth="2.5" className="stroke-info-400" />
          <line x1={P.X(t)} x2={P.X(t)} y1="0" y2="150" strokeWidth="1.5" className="stroke-content-primary" />
        </Plot>
      </div>
      <Legend items={[['bg-success-500', 'algae'], ['bg-info-400', 'oxygen'], ['bg-warning-500', 'dead algae and bacteria']]} />
      <Slider label="Day" value={t} text={String(day)} min={0} max={120} step={0.5} onChange={setT} play={play} />
      <Slider label="Fertilizer on the fields" value={fertilizer} text={fertilizer === 0 ? 'none' : `${fertilizer}%`} min={0} max={100} step={10} onChange={setFertilizer} />
      <button type="button" aria-pressed={strip} onClick={() => setStrip(!strip)} className={`${btn(strip)} mt-3`}>Plants along the shore</button>
      <Readout playing={play.playing} rows={[['Oxygen today', `${num(d.o2, 1)} mg/L`], ['Lowest oxygen', `${num(days[low].o2, 1)} mg/L on day ${low}`], ['Fish', dead ? 'Dead' : 'Alive']]}>
        <p>{stage(day, d, best('algae', 1), low, load)}</p>
      </Readout>
    </SimCard>
  );
}
