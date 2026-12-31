import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Federal spending and taxes as a share of the economy, 1976–2001. AP U.S. History 9.2. Original.
// Office of Management and Budget (spending and taxes, fiscal years; national debt), Internal Revenue Service (top rate) and Bureau of
// Economic Analysis (defense, Social Security and Medicare), from the St. Louis Fed's FRED database, December 2026. Percent of GDP.
export const START = 1976;
export const END = 2001;
export const SPENT = [19.8, 19.7, 19.5, 19.2, 20.7, 21.1, 22.3, 22.2, 21.1, 21.8, 21.6, 20.7, 20.3, 20.3, 21.0, 21.5, 21.2, 20.5, 20.1, 19.8, 19.3, 18.7, 18.2, 17.7, 17.5, 17.6];
export const TAXES = [15.9, 17.1, 17.0, 17.6, 18.1, 18.7, 18.5, 16.5, 16.5, 16.9, 16.8, 17.6, 17.4, 17.6, 17.3, 17.1, 16.7, 16.8, 17.3, 17.7, 18.0, 18.4, 19.0, 19.0, 19.8, 18.8];
export const DEFENSE = [6.7, 6.5, 6.2, 6.1, 6.4, 6.7, 7.3, 7.5, 7.4, 7.6, 7.7, 7.7, 7.3, 6.9, 6.8, 6.7, 6.2, 5.7, 5.2, 4.9, 4.7, 4.3, 4.1, 4.0, 3.8, 3.9];
export const OLDER = [5.0, 5.1, 5.0, 5.0, 5.4, 5.7, 6.1, 6.1, 5.9, 5.8, 5.9, 5.8, 5.7, 5.8, 5.9, 6.2, 6.4, 6.5, 6.5, 6.7, 6.7, 6.6, 6.3, 6.1, 6.1, 6.3];
export const DEBT = [33, 33, 32, 31, 31, 31, 33, 37, 38, 42, 46, 48, 49, 50, 54, 59, 62, 64, 64, 65, 64, 63, 61, 59, 56, 55];
export const topRate = (y) => (y <= 1980 ? 70 : y === 1981 ? 69.1 : y <= 1986 ? 50 : y === 1987 ? 38.5 : y <= 1990 ? 28 : y <= 1992 ? 31 : y <= 2000 ? 39.6 : 39.1);
const EVENTS = [
  [1976, 'Before Reagan: spending is already higher than taxes in most years.'],
  [1980, 'Reagan wins the election. He promises lower taxes, a stronger military and a smaller government.'],
  [1981, 'Congress passes Reagan’s first big tax cut.'],
  [1982, 'A deep recession. Fewer people pay taxes, and more need help.'],
  [1983, 'Congress saves Social Security with small changes instead of deep cuts. It is too popular to cut.'],
  [1984, 'The economy grows again, and Reagan wins 49 states.'],
  [1986, 'The Tax Reform Act lowers the top rate again and closes many loopholes.'],
  [1988, 'Reagan’s last full year. Spending is about the same share of the economy as in 1980.'],
  [1989, 'George H. W. Bush takes office after promising “no new taxes.”'],
  [1990, 'Bush agrees to raise taxes to cut the deficit. Many conservatives are angry.'],
  [1992, 'Bill Clinton, a more moderate Democrat, wins the election.'],
  [1993, 'Clinton raises the top tax rate.'],
  [1995, 'The new Republican Congress and Clinton fight over the budget, and the government partly shuts down.'],
  [1998, 'Taxes from a booming economy are higher than spending. Defense has shrunk since the Cold War ended.'],
  [2001, 'George W. Bush signs a new tax cut. This is the last surplus.'],
];
/** What the government spent, took in and had left over (or borrowed) in a year. */
export function budget(year) {
  const i = year - START;
  return { spent: SPENT[i], taxes: TAXES[i], gap: Math.round((TAXES[i] - SPENT[i]) * 10) / 10, defense: DEFENSE[i], older: OLDER[i], debt: DEBT[i], top: topRate(year) };
}
const P = { ...makePlot([1973.6, 2002.2], [13.4, 24.4], 320, 190), xt: [1980, 1985, 1990, 1995, 2000] };
const path = (list) => `M${list.map((v, i) => `${P.X(START + i).toFixed(1)},${P.Y(v).toFixed(1)}`).join('L')}`;
const pc = (v) => `${num(v, 1)}%`;

export default function ReaganBudgetLab() {
  const [t, setT] = useState(1980);
  const play = usePlay(t, setT, { min: START, max: END, seconds: 20 });
  const year = Math.round(t);
  const b = budget(year);
  const event = [...EVENTS].reverse().find(([y]) => y <= year)[1];
  return (
    <SimCard title="Did government shrink?">
      <Plot p={P} size="max-w-lg" xName="" yName="% of the economy" xFmt={String} label={`In ${year} the federal government spent ${pc(b.spent)} of the economy and took in ${pc(b.taxes)}.`}>
        <rect x={P.X(1981)} width={P.X(1989) - P.X(1981)} y="0" height={P.h} className="fill-content-muted" opacity="0.12" />
        {SPENT.map((s, i) => <rect key={i} x={P.X(START + i) - 4} width="8" y={P.Y(Math.max(s, TAXES[i]))} height={Math.abs(P.Y(s) - P.Y(TAXES[i]))} className={s > TAXES[i] ? 'fill-error-500' : 'fill-success-500'} opacity={START + i === year ? 0.75 : 0.3} />)}
        <path d={path(TAXES)} fill="none" strokeWidth="2.5" className="stroke-info-500" />
        <path d={path(SPENT)} fill="none" strokeWidth="2.5" className="stroke-warning-500" />
        <circle cx={P.X(year)} cy={P.Y(b.taxes)} r="5.5" className="fill-info-500" />
        <circle cx={P.X(year)} cy={P.Y(b.spent)} r="5.5" className="fill-warning-500" />
        <text x={P.X(1985)} y={P.h - 24} textAnchor="middle" fontSize="12" className="fill-content-secondary">Reagan</text>
      </Plot>
      <Legend items={[['bg-warning-500', 'spending'], ['bg-info-500', 'taxes'], ['bg-error-500/50', 'deficit'], ['bg-success-500/50', 'surplus']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={END} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[
        [b.gap < 0 ? 'Deficit (borrowed)' : 'Surplus (left over)', pc(Math.abs(b.gap))],
        ['Defense', pc(b.defense)],
        ['Social Security and Medicare', pc(b.older)],
        ['National debt', `${b.debt}%`],
        ['Top income tax rate', pc(b.top)],
      ]}>
        <p>{event}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Everything except the tax rate is a share of the whole economy (GDP).</p>
    </SimCard>
  );
}
