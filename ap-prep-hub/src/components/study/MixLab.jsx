import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot } from './plot';
import { money, shortMoney } from './PricingLab';
import { roundUp } from './SavingsLab';

// Asset mix and time horizon, AP Business with Personal Finance 5.3.C. Made-up returns. Original to Apex.
export const RETURNS = { stocks: 0.08, savings: 0.03, crash: -0.35 };
/** $10,000 split between a stock fund and insured savings, rebalanced yearly. Stocks fall 35% in year `crash` (0 = never). */
export function grow(stocks, years, crash) {
  const w = stocks / 100;
  const path = [10000];
  for (let y = 1; y <= years; y++) path.push(path[y - 1] * (1 + w * (y === crash ? RETURNS.crash : RETURNS.stocks) + (1 - w) * RETURNS.savings));
  return path;
}

export default function MixLab() {
  const [stocks, setStocks] = useState(60);
  const [years, setYears] = useState(20);
  const [when, setWhen] = useState(3);
  const crash = Math.min(when, years);
  const mine = grow(stocks, years, crash);
  const safe = grow(0, years, 0);
  const end = mine[years];
  const low = Math.min(...mine);
  const top = roundUp(Math.max(end, safe[years], ...mine) * 1.02);
  const p = makePlot([-years * 0.15, years * 1.1], [-top * 0.13, top * 1.12], 320, 200);
  const line = (path) => path.map((v, y) => `${y ? 'L' : 'M'}${p.X(y)},${p.Y(v)}`).join('');
  const gap = end - safe[years];
  return (
    <SimCard title="How much risk can you wait out?">
      <Plot p={p} xName="years" yName="value ($)" yFmt={shortMoney} xFmt={(x) => (Number.isInteger(x) && x > 0 ? String(x) : '')} label={`$10,000 with ${stocks}% in stocks is worth ${money(end)} after ${years} years. In savings only, it is ${money(safe[years])}.`}>
        <path d={line(safe)} fill="none" strokeWidth="2" strokeDasharray="5 4" className="stroke-info-400" />
        <path d={line(mine)} fill="none" strokeWidth="3" className="stroke-success-400" />
        <circle cx={p.X(years)} cy={p.Y(end)} r="5" className="fill-content-primary" />
      </Plot>
      <Legend items={[['bg-success-400', 'your mix'], ['bg-info-400', 'savings only']]} />
      <Slider label="Share in stocks" value={stocks} text={`${stocks}%`} min={0} max={100} step={10} onChange={setStocks} />
      <Slider label="Years until you need the money" value={years} text={String(years)} min={1} max={40} step={1} onChange={setYears} />
      <Slider label="Year stocks fall 35%" value={crash} text={crash ? String(crash) : 'never'} min={0} max={years} step={1} onChange={setWhen} />
      <Readout rows={[
        ['Your mix at the end', money(end)],
        ['Savings only', money(safe[years])],
        ['Lowest value on the way', money(low)],
      ]}>
        <p>{stocks === 0 ? 'No stocks, so a fall in the market doesn’t touch this money. It also grows slowly.'
          : gap >= 0 ? `Your mix ends ${money(gap)} ahead of savings.${!crash ? '' : end >= mine[crash - 1] ? ' There was enough time to recover.' : ' It hasn’t recovered from the fall yet, but earlier growth keeps it ahead.'}`
            : `Your mix ends ${money(-gap)} behind savings. There wasn’t enough time to recover.`}</p>
        {stocks > 0 && end < 10000 && <p>You’d also take out less than you put in.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">A simple model: stocks grow 8% in every other year, and insured savings earn 3%. Real markets are less regular, and no return is promised.</p>
    </SimCard>
  );
}
