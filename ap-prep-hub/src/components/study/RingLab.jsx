import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

// Von Thünen's model and bid-rent, AP Human Geography 5.6 and 5.8. Original to Apex; the prices are made up.
// rent = what an acre can pay at the market; perKm = how much of that is lost per km of transport.
export const USES = [
  { id: 'dairy', label: 'Dairy and vegetables', rent: 100, perKm: 10, fill: 'fill-info-400', stroke: 'stroke-info-400', bg: 'bg-info-400', why: 'Milk and vegetables spoil quickly, so they must be close to the market.' },
  { id: 'forest', label: 'Forest', rent: 70, perKm: 5, fill: 'fill-success-400', stroke: 'stroke-success-400', bg: 'bg-success-400', why: 'Wood is heavy, so moving it far costs a lot.' },
  { id: 'grain', label: 'Grain', rent: 45, perKm: 2.2, fill: 'fill-warning-400', stroke: 'stroke-warning-400', bg: 'bg-warning-400', why: 'Grain doesn’t spoil quickly, and it’s light for its price, so it can travel farther.' },
  { id: 'ranch', label: 'Ranching', rent: 25, perKm: 0.8, fill: 'fill-error-400', stroke: 'stroke-error-400', bg: 'bg-error-400', why: 'Animals can walk to the market, and ranches need a lot of cheap land.' },
];
export const MAPS = [{ id: 'plain', label: 'Flat, empty plain' }, { id: 'river', label: 'Add a river' }, { id: 'town', label: 'Add a small town' }];
const RIVER = 0.35; // moving goods by water costs this share of moving them by land
const TOWN = { x: 24, y: 12, lower: 4 }; // the small town's rings are 4 km narrower (at normal cost), because it buys less
const RANGE = 40;

const paid = (u, km, cost) => u.rent - u.perKm * cost * km;
/** The use that can pay the most rent at a distance, or null when none can pay. Exported for tests. */
export function bestUse(km, cost) {
  const top = USES.reduce((a, b) => (paid(b, km, cost) > paid(a, km, cost) + 1e-9 ? b : a));
  return paid(top, km, cost) > 0 ? top : null;
}
/** Outer edge of each use, in km. Each use's line crosses the next one's. Exported for tests. */
export function edges(cost) {
  return USES.map((u, i) => {
    const next = USES[i + 1];
    return (next ? (u.rent - next.rent) / (u.perKm - next.perKm) : u.rent / u.perKm) / cost;
  });
}
/** Cost distance per km in direction `angle` when goods can go to the river and then along it. Exported for tests. */
export function riverFactor(angle) {
  const [c, s] = [Math.abs(Math.cos(angle)), Math.abs(Math.sin(angle))];
  return c * Math.sqrt(1 - RIVER * RIVER) > s * RIVER ? c * RIVER + s * Math.sqrt(1 - RIVER * RIVER) : 1;
}

const SIZE = 240;
const px = (km) => (km / RANGE) * (SIZE / 2);
const riverPath = (edge) => {
  let d = '';
  for (let i = 0; i <= 180; i++) {
    const a = (i / 180) * 2 * Math.PI;
    const r = px(edge / riverFactor(a));
    d += `${i ? 'L' : 'M'}${(SIZE / 2 + r * Math.cos(a)).toFixed(1)},${(SIZE / 2 - r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
};
const p = makePlot([-2, RANGE], [-8, 112], 320, 180);

export default function RingLab() {
  const [map, setMap] = useState('plain');
  const [cost, setCost] = useState(1);
  const [km, setKm] = useState(4);
  const rings = edges(cost);
  const use = bestUse(km, cost);
  const mid = SIZE / 2;
  const [tx, ty] = [mid + px(TOWN.x), mid - px(TOWN.y)];
  return (
    <SimCard title="What grows where?">
      <Picker label="Land" list={MAPS} id={map} onPick={setMap} />
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto w-full max-w-[17rem] rounded border border-border bg-base-900" role="img"
        aria-label={`Land use around a city: ${USES.map((u, i) => `${u.label} to ${num(rings[i], 0)} km`).join(', ')}`}>
        {[...USES].reverse().map((u) => {
          const edge = rings[USES.indexOf(u)];
          return (
            <g key={u.id} className={u.fill}>
              {map === 'river' ? <path d={riverPath(edge)} /> : <circle cx={mid} cy={mid} r={px(edge)} />}
              {map === 'town' && <circle cx={tx} cy={ty} r={px(edge - TOWN.lower / cost)} />}
            </g>
          );
        })}
        {map === 'river' && <line x1="0" x2={SIZE} y1={mid} y2={mid} strokeWidth="4" className="stroke-base-950" />}
        {map === 'plain' && <line x1={mid} x2={mid + px(km)} y1={mid} y2={mid} strokeWidth="2" strokeDasharray="4 3" className="stroke-base-950" />}
        {map === 'plain' && <circle cx={mid + px(km)} cy={mid} r="5" strokeWidth="2" className="fill-base-950 stroke-content-primary" />}
        <rect x={mid - 6} y={mid - 6} width="12" height="12" strokeWidth="2" className="fill-content-primary stroke-base-950" />
        {map === 'town' && <rect x={tx - 4} y={ty - 4} width="8" height="8" strokeWidth="2" className="fill-content-primary stroke-base-950" />}
      </svg>
      <Legend items={[...USES.map((u) => [u.bg, u.label.toLowerCase()]), ['bg-content-primary', map === 'town' ? 'city and town' : 'city']]} />
      <Slider label="Cost of moving goods" value={cost} text={cost === 1 ? 'normal' : `${num(cost, 1)} × normal`} min={0.8} max={2} step={0.1} onChange={setCost} />
      <p className="mt-4 text-body-sm text-content-secondary">Rent each use can pay, by distance from the city</p>
      <Plot p={p} xName="distance (km)" yName="rent" yFmt={() => ''} label="Rent that each land use can pay, falling with distance">
        {USES.map((u) => <line key={u.id} x1={p.X(0)} y1={p.Y(u.rent)} x2={p.X(u.rent / (u.perKm * cost))} y2={p.Y(0)} strokeWidth="2.5" className={u.stroke} />)}
        <line x1={p.X(km)} x2={p.X(km)} y1={p.Y(0)} y2={p.Y(use ? paid(use, km, cost) : 0)} strokeWidth="2" strokeDasharray="4 3" className="stroke-content-primary" />
        {use && <circle cx={p.X(km)} cy={p.Y(paid(use, km, cost))} r="5" className={use.fill} />}
      </Plot>
      <Slider label="Distance from the city" value={km} text={`${km} km`} min={0} max={RANGE} step={1} onChange={setKm} />
      <Readout rows={[
        ['Highest bidder here', use ? use.label : 'nobody'],
        ['Rent it can pay', use ? `$${num(paid(use, km, cost), 0)} per acre` : '$0'],
        ['Farming ends at', `${num(rings[3], 0)} km`],
      ]}>
        <p>{use ? use.why : 'Moving goods from here costs more than they sell for, so nobody farms this land for the market.'}</p>
        <p>{{
          plain: 'The land is the same everywhere, so only distance matters. That makes perfect circles.',
          river: 'Moving goods by water is cheap, so land along the river acts as if it’s closer to the city. The rings stretch.',
          town: 'The town is a second, smaller market, so it gets smaller rings of its own.',
        }[map]}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The prices and distances are made up to show the pattern.{map !== 'plain' && ' The distance slider follows a road straight to the city, away from the river and the town.'}</p>
    </SimCard>
  );
}
