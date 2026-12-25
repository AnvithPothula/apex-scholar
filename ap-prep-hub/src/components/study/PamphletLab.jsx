import React, { useState } from 'react';
import { Legend, Readout, SimCard, Slider, usePlay } from './plot';

// One pamphlet spreading from town to town, AP European History 2.3 (KC-1.1.II.B, KC-1.2.II). Made-up map. Original to Apex.
const frac = (v) => v - Math.floor(v);
/** Sixty towns on a loose grid; the first is in the middle. `press` and `ruler` say how soon a slider reaches the town. */
export const TOWNS = Array.from({ length: 60 }, (_, i) => ({
  x: 22 + (i % 10) * 31 + (frac(Math.sin(i * 12.9898) * 43758.5453) - 0.5) * 20,
  y: 20 + Math.floor(i / 10) * 34 + (frac(Math.sin(i * 78.233) * 12543.123) - 0.5) * 20,
  press: ((i * 37) % 60) / 60,
  ruler: ((i * 23 + 11) % 60) / 60,
}));
export const START = 34;
export const WEEKS = 26;
const REACH = 52; // how far a bundle or a letter travels in one step
const near = TOWNS.map((a) => TOWNS.map((b, j) => [Math.hypot(a.x - b.x, a.y - b.y), j]).filter(([d]) => d > 0 && d <= REACH).sort((p, q) => p[0] - q[0]).map(([, j]) => j));

export const hasPress = (i, press) => i === START || TOWNS[i].press < press / 100;
export const isBanned = (i, ban) => i !== START && TOWNS[i].ruler < ban / 100;

/**
 * The week the pamphlet reaches each town (Infinity: not in half a year). A town with a press prints it and
 * supplies every town nearby two weeks later. A town without one copies it by hand for one more town every six weeks.
 * Where the ruler bans it, a copy can arrive but nobody passes it on. `press` and `ban` are percentages.
 */
export function spread(press, ban, startPrints = true) {
  const at = TOWNS.map(() => Infinity);
  at[START] = 0;
  for (let w = 1; w <= WEEKS; w++) {
    const now = [];
    at.forEach((t, i) => {
      if (t >= w || isBanned(i, ban)) return;
      const age = w - t;
      const prints = i === START ? startPrints : hasPress(i, press);
      if (prints && age === 2) now.push(...near[i]);
      if (!prints && age % 6 === 0) { const j = near[i].find((k) => at[k] === Infinity && !now.includes(k)); if (j !== undefined) now.push(j); }
    });
    now.forEach((j) => { at[j] = Math.min(at[j], w); });
  }
  return at;
}

export default function PamphletLab() {
  const [press, setPress] = useState(30);
  const [ban, setBan] = useState(0);
  const [week, setWeek] = useState(0);
  const play = usePlay(week, setWeek, { min: 0, max: WEEKS, seconds: 7 });
  const w = Math.floor(week);
  const at = spread(press, ban, press > 0);
  const got = at.filter((t) => t <= w).length;
  const end = at.filter((t) => t <= WEEKS).length;
  const free = spread(press, 0, press > 0).filter((t) => t <= WEEKS).length;
  const printers = at.filter((t, i) => t <= w && !isBanned(i, ban) && press > 0 && hasPress(i, press)).length;
  return (
    <SimCard title="How did one pamphlet cross Germany?">
      <svg viewBox="0 0 320 215" className="mx-auto block w-full max-w-lg rounded bg-base-900" role="img" aria-label={`After ${w} weeks the pamphlet has reached ${got} of 60 towns.`}>
        {TOWNS.map((t, i) => at[i] <= w && !isBanned(i, ban) && near[i].filter((j) => at[j] <= w && at[j] > at[i]).map((j) => (
          <line key={`${i}-${j}`} x1={t.x} y1={t.y} x2={TOWNS[j].x} y2={TOWNS[j].y} strokeWidth="1" opacity="0.35" className="stroke-warning-400" />
        )))}
        {TOWNS.map((t, i) => {
          const on = at[i] <= w;
          const c = `${on ? 'fill-warning-400' : 'fill-base-750'} ${isBanned(i, ban) ? 'stroke-error-400' : 'stroke-content-muted'}`;
          const line = isBanned(i, ban) ? 2.5 : 1;
          return press > 0 && hasPress(i, press)
            ? <rect key={i} x={t.x - 5} y={t.y - 5} width="10" height="10" strokeWidth={line} className={c} />
            : <circle key={i} cx={t.x} cy={t.y} r="4.5" strokeWidth={line} className={c} />;
        })}
      </svg>
      <Legend items={[['bg-warning-400', 'has the pamphlet'], ['bg-error-400', 'ruler bans it']]} />
      <p className="text-center text-caption text-content-muted">Squares are towns with a printing press. Circles have none.</p>
      <Slider label="Towns with a press" value={press} text={press ? `${press}%` : 'none'} min={0} max={60} step={10} onChange={setPress} />
      <Slider label="Towns where the ruler bans it" value={ban} text={ban ? `${ban}%` : 'none'} min={0} max={80} step={10} onChange={setBan} />
      <Slider label="Time" value={week} text={w === 1 ? '1 week' : `${w} weeks`} play={play} min={0} max={WEEKS} step={1} onChange={setWeek} />
      <Readout playing={play.playing} rows={[['Towns reached', `${got} of 60`], ['Presses printing it', printers], ['Towns reached by week 26', end]]}>
        <p>{!press
          ? 'With no presses, each copy is written by hand. News moves one town at a time, and a church court could still stop it.'
          : ban && end < free - 3
            ? 'Banned towns don’t pass it on, so it reaches fewer places. Luther’s ideas lasted where rulers protected them.'
            : ban ? 'There are so many presses that this ban can’t stop it. The text goes around the banned towns.'
              : press < 20 ? 'A few presses already help. Each one supplies all the towns around it at once.'
                : 'Every press that gets a copy prints more and supplies its neighbors. By the time anyone reacts, the text is everywhere.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A made-up map and simple rules: a press supplies all nearby towns in two weeks, and a scribe makes one copy in six.</p>
    </SimCard>
  );
}
