import React, { useState } from 'react';
import { btn, curve, makePlot, Readout, SimCard, Slider, usePlay } from './plot';

export const STAGES = [
  { id: 'Introduction', from: 0, sales: 'Low', rivals: 'Few or none', focus: 'Raise brand awareness so the first customers try it.' },
  { id: 'Growth', from: 20, sales: 'Growing faster and faster', rivals: 'Entering the market', focus: 'Differentiate the product, improve its quality, and advertise.' },
  { id: 'Maturity', from: 52, sales: 'Flattening out', rivals: 'Many: the market is saturated', focus: 'Keep market share: build loyalty, keep differentiating, lower prices, innovate.' },
  { id: 'Decline', from: 75, sales: 'Falling', rivals: 'Newer substitutes win customers', focus: 'Cut costs or redesign the product. Some products are discontinued.' },
];
export const REDESIGNED = { ...STAGES[2], id: 'Maturity, extended', sales: 'Rising a little again', focus: 'The redesign gives customers a new reason to buy, so decline is put off.' };

/** Sales (100 = a strong mature product) at time t, 0 to 100. A redesign at t = 75 puts off the decline. */
export function sales(t, redesign) {
  const base = 100 / (1 + Math.exp(-(t - 45) / 7));
  if (t <= 75) return base;
  return base * (redesign ? 1 + 0.22 * (1 - Math.exp(-(t - 75) / 8)) : Math.exp(-(((t - 75) / 18) ** 2)));
}

export const stageAt = (t, redesign) => (redesign && t >= 75 ? REDESIGNED : [...STAGES].reverse().find((s) => t >= s.from));

/** A product from launch to decline: how sales, rivals and the marketing focus change. */
export default function LifeCycleLab() {
  const [t, setT] = useState(8);
  const [redesign, setRedesign] = useState(false);
  const play = usePlay(t, setT, { min: 0, max: 100, seconds: 12 });
  const now = stageAt(t, redesign);
  const p = makePlot([0, 100], [0, 135], 320, 210);
  return (
    <SimCard title="Product life cycle">
      <svg viewBox="0 0 320 210" className="w-full max-w-md mx-auto block" role="img" aria-label={`Sales over a product's life. Now in: ${now.id}.`}>
        {STAGES.map((s, i) => {
          const end = STAGES[i + 1]?.from ?? 100;
          const on = t >= s.from && (t < end || end === 100);
          return (
            <g key={s.id}>
              <rect x={p.X(s.from)} width={p.X(end) - p.X(s.from)} y="0" height={p.h} className={on ? 'fill-primary-500' : i % 2 ? 'fill-base-800' : 'fill-base-850'} opacity={on ? 0.16 : 1} />
              <text x={(p.X(s.from) + p.X(end)) / 2} y="16" textAnchor="middle" fontSize="12" className={on ? 'fill-content-primary font-semibold' : 'fill-content-muted'}>{redesign && i === 3 ? 'Redesigned' : s.id}</text>
            </g>
          );
        })}
        {redesign && <path d={curve(p, (v) => sales(v, false), [75, 100])} fill="none" strokeWidth="2" strokeDasharray="4 4" className="stroke-content-muted" />}
        <path d={curve(p, (v) => sales(v, redesign))} fill="none" strokeWidth="2.5" className="stroke-info-400" />
        <circle cx={Math.max(6, Math.min(314, p.X(t)))} cy={Math.min(204, p.Y(sales(t, redesign)))} r="6" className="fill-info-400" />
        <line x1="0" x2="320" y1="209.5" y2="209.5" className="stroke-content-muted" />
      </svg>
      <p className="flex justify-between text-caption text-content-muted mt-1"><span>Launch</span><span>Sales over time</span></p>
      <Slider label="Time" value={t} text={now.id} play={play} min={0} max={100} step={1} onChange={setT} />
      <button type="button" className={`${btn(redesign)} mt-3`} aria-pressed={redesign} onClick={() => setRedesign(!redesign)}>Redesign it before decline</button>
      <Readout playing={play.playing} rows={[['Stage', now.id], ['Sales', now.sales], ['Rivals', now.rivals]]}>
        <p><span className="font-semibold text-content-primary">Marketing focus:</span> {now.focus}</p>
      </Readout>
    </SimCard>
  );
}
