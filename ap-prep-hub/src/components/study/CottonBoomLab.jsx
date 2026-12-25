import React, { useState } from 'react';
import { Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

/**
 * What a one-crop export economy risks (AP World 6.4, 6.5). Original to Apex.
 * Prices are real: yearly average for middling upland cotton in Liverpool, pence a pound, from James Watkins,
 * "Production and Price of Cotton for One Hundred Years" (USDA, 1895). The Egyptian farm is made up.
 */
export const PRICES = {
  1860: 5.97, 1861: 8.5, 1862: 18.37, 1863: 22.46, 1864: 27.17, 1865: 19.11, 1866: 15.3, 1867: 10.98, 1868: 10.52, 1869: 12.12,
  1870: 9.89, 1871: 8.55, 1872: 10.78, 1873: 9.65, 1874: 8.36, 1875: 7.67, 1876: 6.61,
};
const LAND = 5; // acres
const NEED = 3; // acres of grain that feed the family
const TAX = 3; // pounds

/** One year on the farm, in pounds. Half the Liverpool price reaches the farmer; an acre gives 200 lb of cotton. */
export function season(year, cotton) {
  const grain = LAND - cotton;
  const crop = (cotton * 200 * PRICES[year]) / 2 / 240;
  const sold = Math.max(0, grain - NEED) * 2;
  const food = Math.max(0, NEED - grain) * 3;
  const costs = cotton; // seed and water, £1 an acre
  return { crop, sold, food, costs, left: crop + sold - food - costs - TAX };
}

const pounds = (v) => `${v < -0.05 ? '−' : ''}£${num(Math.abs(v), 1)}`;

export default function CottonBoomLab() {
  const [year, setYear] = useState(1860);
  const [cotton, setCotton] = useState(2);
  const now = season(year, cotton);
  const p = makePlot([1859, 1879.5], [-3, 31], 320, 190);
  const years = Object.keys(PRICES).map(Number);
  const say = () => {
    if (now.left < -0.05) return 'The harvest doesn’t cover food and tax. The family has to borrow, and it could lose the land.';
    if (year === 1860) return 'Before the boom, cotton and grain pay about the same. Move the year to 1864.';
    if (year <= 1866) return cotton >= 4 ? 'The American Civil War has cut off the South’s cotton, so the price soars. It pays to grow only cotton and buy food.' : 'Cotton is paying far more than usual. Farms that plant more of it are getting rich.';
    if (cotton > 2) return 'American cotton is back, and the price is falling. This farm still has to buy food every year.';
    return 'This farm feeds itself, so a low cotton price hurts it much less.';
  };
  return (
    <SimCard title="Betting on cotton">
      <p className="mb-3 text-body-sm text-content-secondary">A family in Egypt has 5 acres. It needs 3 acres of grain to eat, or it must buy food. The prices are real, and the farm is made up.</p>
      <Plot p={p} label={`Price of cotton in Liverpool from 1860 to 1876. In ${year} it was ${num(PRICES[year], 1)} pence a pound.`} xName="" yName="pence a pound" xFmt={(v) => String(v)} yFmt={(v) => (v < 0 ? '' : num(v))}>
        <rect x={p.X(1861)} y={p.Y(31)} width={p.X(1865) - p.X(1861)} height={p.Y(0) - p.Y(31)} className="fill-error-500" opacity="0.15" />
        <text x={p.X(1865.4)} y={p.Y(26)} className="fill-error-400 text-[12px]">U.S. Civil War</text>
        <path d={years.map((y, i) => `${i ? 'L' : 'M'}${p.X(y).toFixed(1)},${p.Y(PRICES[y]).toFixed(1)}`).join('')} fill="none" strokeWidth="2.5" className="stroke-warning-500" />
        <circle cx={p.X(year)} cy={p.Y(PRICES[year])} r="5.5" className="fill-content-primary" />
      </Plot>
      <Slider label="Year" value={year} text={String(year)} min={1860} max={1876} step={1} onChange={setYear} />
      <Slider label="Land planted with cotton" value={cotton} text={`${cotton} of 5 acres`} min={0} max={5} step={1} onChange={setCotton} />
      <div className="mt-4 grid grid-cols-5 gap-1.5" role="img" aria-label={`${cotton} acres of cotton and ${LAND - cotton} acres of grain`}>
        {Array.from({ length: LAND }, (_, i) => (
          <span key={i} className={`flex h-10 items-center justify-center rounded-md text-caption font-semibold text-base-950 ${i < cotton ? 'bg-primary-500' : 'bg-warning-500'}`}>{i < cotton ? 'cotton' : 'grain'}</span>
        ))}
      </div>
      <Readout rows={[
        ['Cotton sells for', pounds(now.crop)],
        now.sold ? ['Extra grain sells for', pounds(now.sold)] : ['Food to buy', pounds(now.food)],
        ['Seed, water and tax', pounds(now.costs + TAX)],
        ['Left at the end of the year', pounds(now.left)],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
