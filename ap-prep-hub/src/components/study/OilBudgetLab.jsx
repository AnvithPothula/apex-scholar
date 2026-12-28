import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// What real oil prices do to a government that lives on oil (AP Comparative Government 5.9). Original to Apex.
/** Average Brent price in dollars a barrel, 2010–2025: U.S. EIA, through FRED (DCOILBRENTEU), read in December 2026. */
export const PRICES = [79.61, 111.26, 111.57, 108.56, 99.02, 52.32, 43.64, 54.12, 71.34, 64.30, 41.96, 70.86, 100.93, 82.49, 80.52, 69.14];
const START = 2010;
/**
 * A made-up government that takes in 100 in 2010, `share` percent of it from oil. Its other income never changes.
 * 'spend': it spends all it earns, but can cut spending by at most 10% a year. 'save': it spends 100 every year.
 * Each year has revenue, spending, the balance, and the savings or debt so far. Exported for tests.
 */
export function budget(share, plan) {
  let [spending, net] = [100, 0];
  return PRICES.map((price, i) => {
    const revenue = 100 - share + (share * price) / PRICES[0];
    if (plan === 'spend') spending = Math.max(revenue, i ? spending * 0.9 : 100);
    const balance = revenue - spending;
    net += balance;
    return { year: START + i, price, revenue, spending, balance, savings: Math.max(net, 0), debt: Math.max(-net, 0) };
  });
}

const PLANS = [{ id: 'spend', label: 'Spend it all' }, { id: 'save', label: 'Save in good years' }];
const p1 = makePlot([2007.6, 2025.8], [-18, 135], 320, 130);
const p2 = makePlot([2007.6, 2025.8], [-70, 66], 320, 170);

export default function OilBudgetLab() {
  const [share, setShare] = useState(60);
  const [plan, setPlan] = useState('spend');
  const [t, setT] = useState(2025);
  const play = usePlay(t, setT, { min: START, max: 2025, seconds: 8 });
  const year = Math.floor(t);
  const all = budget(share, plan);
  const now = all[year - START];
  const before = all[year - START - 1];
  const last = all[all.length - 1];
  const years = (p) => [2010, 2015, 2020, 2025].map((y) => <text key={y} x={p.X(y)} y={p.h - 4} textAnchor="middle" className="fill-content-muted text-[11px]">{y}</text>);
  const fell = before && now.price < before.price * 0.85;
  return (
    <SimCard title="Run a budget on oil">
      <Picker label="Plan" list={PLANS} id={plan} onPick={setPlan} />
      <Slider label="Share of 2010 income from oil" value={share} text={`${share}%`} min={0} max={80} step={5} onChange={setShare} />
      <Slider label="Year" value={t} text={String(year)} play={play} min={START} max={2025} step={1} onChange={setT} />
      <div className="mt-3"><Plot p={p1} label="The real price of oil, 2010 to 2025" xName="" yName="Oil price ($ a barrel)" xFmt={() => ''}>
        <path d={PRICES.map((v, i) => `${i ? 'L' : 'M'}${p1.X(START + i)} ${p1.Y(v)}`).join('')} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
        <circle cx={p1.X(year)} cy={p1.Y(now.price)} r="5" className="fill-warning-400" />
        {years(p1)}
      </Plot></div>
      <div className="mt-3">
        <Plot p={p2} label="Money left over or missing each year" xName="" yName="Left over or missing" xFmt={() => ''}>
          {all.slice(0, year - START + 1).map((r) => <rect key={r.year} x={p2.X(r.year) - 6.5} width="13" y={Math.min(p2.Y(0), p2.Y(r.balance))} height={Math.max(Math.abs(p2.Y(r.balance) - p2.Y(0)), 0.5)} className={r.balance < 0 ? 'fill-error-500' : 'fill-success-500'} opacity={r.year === year ? 1 : 0.65} />)}
          {years(p2)}
        </Plot>
      </div>
      <Readout playing={play.playing} rows={[
        ['Oil price', `$${num(now.price, 0)} a barrel`], ['Income (2010 = 100)', num(now.revenue, 0)], ['Spending', num(now.spending, 0)],
        [now.debt > 0 ? 'Borrowed so far' : 'Saved so far', num(now.debt || now.savings, 0)],
      ]}>
        <p>{share === 0 ? 'With no oil income, the price of oil doesn’t touch this budget.'
          : fell ? (plan === 'spend' ? 'The price fell hard. Income dropped with it, but schools, pay and subsidies can’t be cut as fast, so the government borrows.' : now.savings > 0 ? 'The price fell hard. The savings from the good years cover the gap.' : 'The price fell hard, and the savings are gone.')
            : now.balance > 1 ? (plan === 'save' ? 'A good year. The extra goes into savings.' : 'A good year.') : plan === 'spend' && now.balance > -1 ? 'All the income is spent, so nothing is saved for a bad year.' : 'Income doesn’t cover spending this year.'}</p>
        {year === 2025 && share > 0 && <p>{`By 2025 this plan has ${last.debt > 0.5 ? `a debt of ${num(last.debt, 0)}` : `${num(last.savings, 0)} in savings`}. The other plan has ${(() => { const o = budget(share, plan === 'spend' ? 'save' : 'spend').pop(); return o.debt > 0.5 ? `a debt of ${num(o.debt, 0)}` : `${num(o.savings, 0)} in savings`; })()}.`}</p>}
      </Readout>
      <p className="mt-2 text-caption text-content-muted">The prices are real (Brent, U.S. Energy Information Administration). The government is made up, and its other income never changes.</p>
    </SimCard>
  );
}
