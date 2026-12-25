import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, num } from './plot';

/**
 * Why falling prices hurt farmers who owed money (AP US History 6.2, 6.13). Original to Apex.
 * Prices are real: cents a bushel on December 1, United States, from USDA Bulletin 514 (1917), "Wheat, Yields per
 * Acre and Prices, by States, 50 Years, 1866-1915". The farm, its loan and its costs are made up.
 */
export const PRICES = {
  1866: 152.7, 1867: 145.2, 1868: 108.5, 1869: 76.5, 1870: 94.4, 1871: 114.5, 1872: 111.4, 1873: 106.9, 1874: 86.3, 1875: 89.5,
  1876: 97.0, 1877: 105.7, 1878: 77.6, 1879: 110.8, 1880: 95.1, 1881: 119.2, 1882: 88.4, 1883: 91.1, 1884: 64.5, 1885: 77.1,
  1886: 68.7, 1887: 68.1, 1888: 92.6, 1889: 69.8, 1890: 83.8, 1891: 83.9, 1892: 62.4, 1893: 53.8, 1894: 49.1, 1895: 50.9,
  1896: 72.6, 1897: 80.8, 1898: 58.2,
};
const LOAN = 1000;
const INTEREST = 80; // 8% a year
const COSTS = 400; // seed, freight, tools, food
const START = 1881;

/** One year on the farm. `hold` keeps the price where it was when the farmer borrowed. */
export function harvest(year, bushels, hold) {
  const price = PRICES[hold ? START : year] / 100;
  const crop = price * bushels;
  return { price, crop, left: crop - INTEREST - COSTS, interest: INTEREST / price, loan: LOAN / price };
}

const dollars = (v) => `${v < 0 ? '−' : ''}$${num(Math.abs(v), 0)}`;

export default function WheatDebtLab() {
  const [year, setYear] = useState(START);
  const [bushels, setBushels] = useState(1000);
  const [mode, setMode] = useState('real');
  const hold = mode === 'hold';
  const now = harvest(year, bushels, hold);
  const p = makePlot([1864, 1903], [-18, 172], 320, 190);
  const years = Object.keys(PRICES).map(Number);
  const parts = [['interest', INTEREST, 'bg-error-500'], ['costs', COSTS, 'bg-warning-500'], ['left', Math.max(0, now.left), 'bg-success-500']];
  const whole = Math.max(now.crop, INTEREST + COSTS);
  const say = () => {
    if (now.left < 0) return `The crop doesn’t cover the bills. The farmer is ${dollars(-now.left)} short and may lose the land.`;
    if (hold) return 'This is what people who wanted free silver hoped for: more money in use, so prices stop falling. No one can know if it would have worked.';
    if (year === START) return 'A good year. Move the year forward. The loan stays the same, but the wheat doesn’t.';
    if (bushels > 1000) return 'Growing more helps one farmer. When every farmer does it, there is more wheat to sell and the price falls again.';
    if (now.price < 0.7) return 'The farmer owes the same dollars, but each dollar now takes far more wheat to earn.';
    return 'The price is lower than when the farmer borrowed. Keep going to the 1890s.';
  };
  return (
    <SimCard title="Same loan, cheaper wheat">
      <p className="mb-3 text-body-sm text-content-secondary">A farmer borrowed $1,000 in 1881 at 8% interest. The prices are real, and the farm is made up.</p>
      <Picker label="Wheat price" list={[{ id: 'real', label: 'Real prices' }, { id: 'hold', label: 'If prices had held' }]} id={mode} onPick={setMode} />
      <Plot p={p} label={`Wheat price from 1866 to 1898. In ${year} it was ${num(PRICES[year], 0)} cents a bushel.`} xName="" yName="cents a bushel" xFmt={(v) => String(v)} yFmt={(v) => (v < 0 ? '' : num(v))}>
        <path d={years.map((y, i) => `${i ? 'L' : 'M'}${p.X(y).toFixed(1)},${p.Y(PRICES[y]).toFixed(1)}`).join('')} fill="none" strokeWidth="2.5" className="stroke-warning-500" opacity={hold ? 0.35 : 1} />
        {hold && <path d={`M${p.X(START)},${p.Y(PRICES[START])}H${p.X(1898)}`} strokeWidth="2.5" strokeDasharray="6 4" className="stroke-primary-500" />}
        <circle cx={p.X(year)} cy={p.Y(now.price * 100)} r="5.5" className="fill-content-primary" />
      </Plot>
      <Slider label="Year" value={year} text={String(year)} min={START} max={1898} step={1} onChange={setYear} />
      <Slider label="Wheat grown" value={bushels} text={`${num(bushels)} bushels`} min={600} max={1600} step={100} onChange={setBushels} />
      <p className="mt-4 mb-1 text-body-sm text-content-secondary">Where the year’s bills come out of the crop</p>
      <div className="flex h-7 overflow-hidden rounded-md bg-base-750" aria-hidden="true">
        {parts.map(([k, v, c]) => <div key={k} className={`transition-all duration-300 ${c}`} style={{ width: `${(100 * v) / whole}%` }} />)}
      </div>
      <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-caption text-content-secondary">
        {[['bg-error-500', 'interest $80'], ['bg-warning-500', 'costs $400'], ['bg-success-500', 'left for the family']].map(([c, t]) => <span key={t}><span className={`inline-block h-2.5 w-2.5 rounded-full mr-1.5 ${c}`} />{t}</span>)}
      </p>
      <Readout rows={[
        ['Price of a bushel', `$${now.price.toFixed(2)}`],
        ['The crop sells for', dollars(now.crop)],
        ['Wheat needed for the interest', `${num(now.interest, 0)} bushels`],
        ['Wheat needed to repay the loan', `${num(now.loan, 0)} bushels`],
        ['Left for the family', dollars(now.left)],
      ]}><p>{say()}</p></Readout>
    </SimCard>
  );
}
