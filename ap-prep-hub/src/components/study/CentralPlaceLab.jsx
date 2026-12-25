import React, { useId, useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// Christaller's central place theory: threshold and range decide which places offer a service. AP Human Geography 6.4.
// Original to Apex. Villages stand 10 km apart on a triangular grid. Every third one is a town, and every ninth a city.
export const LEVELS = [
  { id: 'village', label: 'every village, town and city', spacing: 10 },
  { id: 'town', label: 'every town and city', spacing: 10 * Math.sqrt(3) },
  { id: 'city', label: 'cities only', spacing: 30 },
];
export const SERVICES = [
  { id: 'bakery', label: 'Bakery', threshold: 4000, range: 8 },
  { id: 'supermarket', label: 'Supermarket', threshold: 12000, range: 15 },
  { id: 'hospital', label: 'Hospital', threshold: 40000, range: 40 },
];

/** People in the hexagon that a place serves, and the distance to its farthest corner. */
export const market = (level, density) => ({ people: ((Math.sqrt(3) / 2) * LEVELS[level].spacing ** 2) * density, reach: LEVELS[level].spacing / Math.sqrt(3) });

/** The lowest level of place where a service finds enough customers (-1 if none), and whether everybody is near enough. */
export function serve(id, density) {
  const s = SERVICES.find((x) => x.id === id);
  const level = LEVELS.findIndex((_, i) => market(i, density).people >= s.threshold);
  if (level < 0) return { level, all: false, ...market(2, density) };
  const m = market(level, density);
  return { level, all: s.range >= m.reach, ...m };
}

const K = 5; // pixels per km
const [W, H] = [320, 250];
// Places on the map as [x, y, level].
const PLACES = [];
for (let i = -12; i <= 12; i++) {
  for (let j = -8; j <= 8; j++) {
    const [x, y] = [W / 2 + (i + j / 2) * 10 * K, H / 2 + j * 5 * Math.sqrt(3) * K];
    const level = i % 3 === 0 && j % 3 === 0 ? 2 : (((i - j) % 3) + 3) % 3 === 0 ? 1 : 0;
    if (x > -160 && x < W + 160 && y > -160 && y < H + 160) PLACES.push([x, y, level]);
  }
}
/** Hexagon around a place. Towns' neighbours stand at other angles than those of villages and cities, so theirs is turned. */
const hexagon = (x, y, level) => Array.from({ length: 6 }, (_, n) => {
  const a = (Math.PI / 3) * n + (level === 1 ? 0 : Math.PI / 6);
  const r = (LEVELS[level].spacing / Math.sqrt(3)) * K;
  return `${num(x + r * Math.cos(a), 1)},${num(y + r * Math.sin(a), 1)}`;
}).join(' ');

export default function CentralPlaceLab() {
  const [id, setId] = useState('bakery');
  const [density, setDensity] = useState(60);
  const clip = useId();
  const s = SERVICES.find((x) => x.id === id);
  const r = serve(id, density);
  const has = r.level < 0 ? [] : PLACES.filter(([, , l]) => l >= r.level);
  return (
    <SimCard title="Which towns get which services?">
      <Picker label="Service" list={SERVICES} id={id} onPick={setId} />
      <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto mt-3 block w-full max-w-lg rounded border border-border-strong" role="img" aria-label={r.level < 0 ? `No place has a ${id}` : `A ${id} in ${LEVELS[r.level].label}`}>
        <defs><clipPath id={clip}><rect width={W} height={H} /></clipPath></defs>
        <rect width={W} height={H} className="fill-warning-900" />
        <g clipPath={`url(#${clip})`}>
          {has.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={Math.min(s.range * K, 400)} className="fill-info-900" />)}
          {has.map(([x, y]) => <polygon key={`${x} ${y}`} points={hexagon(x, y, r.level)} fill="none" strokeWidth="1.5" className="stroke-info-400" />)}
          {PLACES.map(([x, y, l]) => {
            const on = r.level >= 0 && l >= r.level;
            const size = [4, 7, 11][l];
            return <circle key={`${x} ${y}`} cx={x} cy={y} r={size} strokeWidth="2" className={on ? 'fill-primary-400 stroke-base-900' : 'fill-base-900 stroke-content-secondary'} />;
          })}
        </g>
      </svg>
      <Legend items={[['bg-primary-400 rounded-full', `has a ${id}`], ['bg-content-secondary rounded-full', 'has none'], ...(r.all ? [] : [['bg-warning-900 border border-border-strong', 'too far away']])]} />
      <p className="mt-1 text-center text-caption text-content-muted">Small dots are villages, middle dots are towns, and big dots are cities. The lines are market areas.</p>
      <Slider label="People per square km" value={density} text={String(density)} min={10} max={160} step={10} onChange={setDensity} />
      <Readout rows={[
        ['Threshold (customers needed)', s.threshold.toLocaleString('en-US')],
        ['Range (farthest trip)', `${s.range} km`],
        ['People in one market area', Math.round(r.people).toLocaleString('en-US')],
        ['Farthest corner', `${num(r.reach, 1)} km away`],
      ]}>
        <p>{r.level < 0
          ? `Even a city’s market area has too few people for a ${id}. The threshold isn’t reached anywhere.`
          : `You find a ${id} in ${LEVELS[r.level].label}. ${r.level ? 'The market area of a smaller place has too few people.' : 'Even a village has enough customers.'}`}
        {r.level >= 0 && !r.all && ' The corners of each market area are outside the range, so some people go without.'}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The thresholds and ranges are made up to show the pattern.</p>
    </SimCard>
  );
}
