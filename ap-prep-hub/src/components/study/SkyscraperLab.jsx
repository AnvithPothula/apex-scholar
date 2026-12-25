import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider, btn, useSmooth } from './plot';

// Why tall buildings needed steel, AP Art History 4.3: walls that carry the
// weight get thicker as floors are added; a frame carries it instead. The wall
// rule is a straight line through the Monadnock Building in Chicago (16 floors,
// walls 1.5 ft thick at the top and 6 ft at the ground). The 60 ft lot is made up.

export const LOT = 60; // feet
const SKIN = 1; // a wall that only keeps the weather out, in feet
export const KINDS = [{ id: 'walls', label: 'Walls carry the weight' }, { id: 'frame', label: 'Steel frame carries it' }];

/** Wall thickness in feet, `below` floors under the top one. */
export const wallAt = (kind, below) => (kind === 'frame' ? SKIN : 1.5 + 0.3 * below);
/** Ground-floor wall thickness and the share of the ground floor left to use. Exported for tests. */
export function tower({ kind, floors }) {
  const wall = wallAt(kind, floors - 1);
  return { wall, open: ((LOT - 2 * wall) / LOT) ** 2 };
}

const PRESETS = [['Carson, Pirie, Scott, 12 floors', 12], ['Seagram Building, 38 floors', 38]];
const [BASE, FLOOR, FT, LEFT] = [236, 5.6, 2.2, 16]; // drawing: ground line, height of a floor, units per foot, left edge

export default function SkyscraperLab() {
  const [kind, setKind] = useState('walls');
  const [floors, setFloors] = useState(8);
  const m = tower({ kind, floors });
  const g = useSmooth({ floors, wall: m.wall, top: wallAt(kind, 0) }, 8);
  const W = LOT * FT;
  const top = BASE - g.floors * FLOOR;
  const frame = kind === 'frame';
  const levels = Array.from({ length: Math.round(g.floors) }, (_, i) => BASE - (i + 1) * FLOOR);
  const [t, u] = [g.wall * FT, g.top * FT];
  const plan = { x: 200, y: 124, s: 100 };
  const w = (g.wall / LOT) * plan.s;
  return (
    <SimCard title="How tall can walls go?">
      <Picker label="What holds the building up?" list={KINDS} id={kind} onPick={setKind} />
      <Slider label="Floors" value={floors} text={String(floors)} onChange={setFloors} min={2} max={40} step={1} />
      <div className="flex flex-wrap gap-2 mt-2">
        {PRESETS.map(([label, n]) => <button key={n} type="button" className={btn(frame && floors === n)} onClick={() => { setKind('frame'); setFloors(n); }}>{label}</button>)}
      </div>
      <svg viewBox="0 0 320 256" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`A ${floors}-floor building with ground-floor walls ${m.wall.toFixed(1)} feet thick. ${Math.round(m.open * 100)} percent of the ground floor is open.`}>
        <rect x={LEFT} y={top} width={W} height={BASE - top} className="fill-base-800" />
        {levels.map((y) => <line key={y} x1={LEFT} x2={LEFT + W} y1={y} y2={y} className={frame ? 'stroke-info-400' : 'stroke-content-muted'} strokeWidth={frame ? 1.2 : 0.7} opacity={frame ? 0.9 : 0.5} />)}
        {frame && [1, 2, 3].map((k) => <line key={k} x1={LEFT + (W * k) / 4} x2={LEFT + (W * k) / 4} y1={top} y2={BASE} className="stroke-info-400" strokeWidth="2" />)}
        <polygon points={`${LEFT},${top} ${LEFT + u},${top} ${LEFT + t},${BASE} ${LEFT},${BASE}`} className={frame ? 'fill-info-400' : 'fill-warning-500'} />
        <polygon points={`${LEFT + W},${top} ${LEFT + W - u},${top} ${LEFT + W - t},${BASE} ${LEFT + W},${BASE}`} className={frame ? 'fill-info-400' : 'fill-warning-500'} />
        <line x1="4" x2="164" y1={BASE} y2={BASE} className="stroke-content-muted" strokeWidth="1.5" />
        <text x={LEFT + W / 2} y="250" textAnchor="middle" className="fill-content-muted text-[11px]">Cut open from the side</text>
        <rect x={plan.x} y={plan.y} width={plan.s} height={plan.s} className={frame ? 'fill-info-400' : 'fill-warning-500'} />
        <rect x={plan.x + w} y={plan.y + w} width={plan.s - 2 * w} height={plan.s - 2 * w} className="fill-base-800" />
        {frame && [0.25, 0.5, 0.75].flatMap((a) => [0.25, 0.5, 0.75].map((b) => <rect key={`${a}${b}`} x={plan.x + a * plan.s - 1.5} y={plan.y + b * plan.s - 1.5} width="3" height="3" className="fill-info-400" />))}
        <text x={plan.x + plan.s / 2} y="250" textAnchor="middle" className="fill-content-muted text-[11px]">Ground floor from above</text>
      </svg>
      <Readout rows={[
        ['Wall thickness at the ground', `${m.wall.toFixed(1)} feet`],
        ['Ground floor left to use', `${Math.round(m.open * 100)}%`],
      ]}>
        <p>{frame
          ? 'Columns and beams carry every floor, so the outer wall only keeps out the weather. It can be thin, and it can be glass. Architects call it a curtain wall.'
          : floors > 16
            ? 'Every new floor adds weight, so the walls below must be thicker. Here they take the space people would pay to use, and big windows would weaken them.'
            : 'The walls hold up every floor above them. They are thickest at the ground, and windows must stay small.'}</p>
      </Readout>
    </SimCard>
  );
}
