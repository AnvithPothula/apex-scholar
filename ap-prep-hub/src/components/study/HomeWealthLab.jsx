import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, curve, makePlot, usePlay } from './plot';
import { mortgage } from './MortgageLab';
import { money, shortMoney } from './PricingLab';

// How a refused home loan becomes a wealth gap (AP African American Studies 4.5). Original to Apex.
// Median value of a U.S. home, not adjusted for inflation: Census Bureau, Historical Census of Housing Tables.
export const VALUES = [[1950, 7354], [1960, 11900], [1970, 17000], [1980, 47200], [1990, 79100], [2000, 119600]];
export const LOAN = { down: 0, rate: 5, years: 30 }; // made up, the same for both families
export const value = (year) => {
  const i = Math.min(Math.max(Math.floor((year - 1950) / 10), 0), VALUES.length - 2);
  const [[a, va], [, vb]] = [VALUES[i], VALUES[i + 1]];
  return va + ((year - a) / 10) * (vb - va);
};
/** What a family owns in `year` if it bought a median home in `buy` (null: never): value minus the loan that is left. */
export function equity(buy, year) {
  if (buy === null || year < buy) return 0;
  const m = mortgage({ price: value(buy), ...LOAN });
  const t = year - buy;
  const paid = m.split.slice(0, Math.floor(t)).reduce((s, y) => s + y.principal, 0) + (m.split[Math.floor(t)]?.principal ?? 0) * (t % 1);
  return value(year) - (m.loan - paid);
}
/** Everything a family pays over the whole loan. */
export const paid = (buy) => mortgage({ price: value(buy), ...LOAN }).payment * 12 * LOAN.years;
const BUY = [{ id: 1950, label: 'in 1950' }, { id: 1960, label: 'in 1960' }, { id: 1970, label: 'in 1970' }, { id: 1980, label: 'in 1980' }, { id: 0, label: 'never' }];
const P = makePlot([1942, 2003], [-16000, 132000], 320, 210);

export default function HomeWealthLab() {
  const [pick, setPick] = useState(1970);
  const [y, setY] = useState(1950);
  const play = usePlay(y, setY, { min: 1950, max: 2000, seconds: 7 });
  const year = Math.round(y);
  const buy = pick || null;
  const a = equity(1950, year);
  const b = equity(buy, year);
  const gap = Math.max(0, a - b); // −0 and rounding would print “−$0”
  const even = buy && buy !== 1950 && year >= buy + LOAN.years; // both loans are paid off
  const pay = (from) => money(mortgage({ price: value(from), ...LOAN }).payment);
  return (
    <SimCard title="What did a refused loan cost?">
      <p className="mb-3 text-body-sm text-content-secondary">Two families have the same income. In 1950, both ask for a loan to buy a typical home. Family A gets one. The bank refuses Family B because its neighborhood is marked red.</p>
      <p className="mb-1 text-body-sm text-content-secondary">Family B can buy a home</p>
      <Picker label="Family B can buy a home" list={BUY} id={pick} onPick={setPick} />
      <Plot p={P} size="max-w-lg" label={`Home wealth in ${year}. Family A: ${money(a)}. Family B: ${money(b)}.`} xName="" yName="wealth in the home" xFmt={(v) => (v < 1950 ? '' : String(v))} yFmt={(v) => (v < 0 ? '' : shortMoney(v))}>
        {year > 1950 && <path d={curve(P, (t) => equity(1950, t), [1950, year], 100)} fill="none" strokeWidth="3" className="stroke-primary-400" />}
        {year > 1950 && <path d={curve(P, (t) => equity(buy, t), [1950, year], 100)} fill="none" strokeWidth="3" className="stroke-warning-400" />}
        <circle cx={P.X(year)} cy={P.Y(a)} r="5" className="fill-primary-400" />
        <circle cx={P.X(year)} cy={P.Y(b)} r="5" className="fill-warning-400" />
      </Plot>
      <Legend items={[['bg-primary-400', 'Family A'], ['bg-warning-400', 'Family B']]} />
      <Slider label="Year" value={year} text={String(year)} play={play} min={1950} max={2000} step={1} onChange={setY} />
      <Readout playing={play.playing} rows={[
        ['Family A owns', money(a)],
        ['Family B owns', money(b)],
        ['Gap', money(gap)],
        ['A’s loan payment', `${pay(1950)} a month`],
        ['B’s loan payment', buy ? `${pay(buy)} a month` : 'pays rent instead'],
      ]}>
        <p>{year === 1950 ? 'Move the year to see what each family owns.'
          : buy === 1950 ? 'With the same loan in the same year, there is no gap.'
            : !buy ? 'Family B pays for a home every month too, but rent never turns into something to pass on.'
              : year < buy ? 'Family B pays rent. Family A’s payments turn into wealth.'
                : even ? `Both homes are paid off, so the gap in home wealth is gone. But Family B paid ${money(paid(buy))} for its loan, and Family A paid ${money(paid(1950))}. Family A has had no payments since 1980.`
                  : 'Family B now builds wealth too. But it started later, and it paid a higher price for the same kind of home.'}</p>
        {year === 2000 && buy !== 1950 && !even && <p>Children can inherit this wealth or borrow against it for college. So the gap reaches the next generation.</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Home prices are real Census medians, not adjusted for inflation. The families and the loan are made up: 5 percent, 30 years, nothing down.</p>
    </SimCard>
  );
}
