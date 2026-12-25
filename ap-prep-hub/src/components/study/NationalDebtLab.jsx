import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, curve, makePlot, num } from './plot';

/** Deficits, debt and interest over 30 years (AP Macro 5.4). Original to Apex; the country and its numbers are invented. */
const YEARS = 30;
/** Amounts in $ billions. GDP starts at 1,000 and debt at 600; tax and spending are percentages of GDP. */
export function debtPath({ tax, spend, rate, growth }) {
  let [gdp, debt] = [1000, 600];
  const path = [];
  for (let y = 0; y <= YEARS; y += 1) {
    const interest = (debt * rate) / 100;
    const revenue = (gdp * tax) / 100;
    const deficit = (gdp * spend) / 100 + interest - revenue;
    path.push({ y, gdp, debt, interest, revenue, deficit, ratio: (100 * debt) / gdp, share: (100 * interest) / revenue });
    debt = Math.max(0, debt + deficit); // once it is paid off, a surplus is saved or spent
    gdp *= 1 + growth / 100;
  }
  return path;
}
const p = makePlot([0, 34], [-20, 210], 320, 230);

export default function NationalDebtLab() {
  const [tax, setTax] = useState(20);
  const [spend, setSpend] = useState(21);
  const [rate, setRate] = useState(4);
  const [growth, setGrowth] = useState(3);
  const [year, setYear] = useState(30);
  const path = debtPath({ tax, spend, rate, growth });
  const s = path[year];
  const at = (key) => (t) => { const i = Math.min(YEARS - 1, Math.floor(t)); return path[i][key] + (path[i + 1][key] - path[i][key]) * (t - i); };
  const money = (v) => `${v < 0 ? '−' : ''}$${Math.round(Math.abs(v)).toLocaleString('en-US')} billion`;
  return (
    <SimCard title="Run a budget for 30 years">
      <div className="grid gap-x-6 wide:grid-cols-2">
        <Slider label="Tax revenue" value={tax} text={`${tax}% of GDP`} min={16} max={26} step={1} onChange={setTax} />
        <Slider label="Spending before interest" value={spend} text={`${spend}% of GDP`} min={16} max={26} step={1} onChange={setSpend} />
        <Slider label="Interest rate on the debt" value={rate} text={`${rate}%`} min={0} max={8} step={1} onChange={setRate} />
        <Slider label="Growth of GDP" value={growth} text={`${growth}% a year`} min={0} max={6} step={1} onChange={setGrowth} />
      </div>
      <Plot p={p} label={`After ${year} years, debt is ${num(s.ratio, 0)} percent of GDP and interest takes ${num(s.share, 0)} percent of tax revenue.`} xName="Year" yName="Percent" yFmt={(v) => (v < 0 ? '' : String(v))}>
        <defs><clipPath id="national-debt-view"><rect x="0" y="0" width={p.w} height={p.h} /></clipPath></defs>
        <g clipPath="url(#national-debt-view)">
          <path d={curve(p, at('ratio'), [0, YEARS], 60)} fill="none" strokeWidth="2.5" className="stroke-error-400" />
          <path d={curve(p, at('share'), [0, YEARS], 60)} fill="none" strokeWidth="2.5" className="stroke-warning-400" />
          <line x1={p.X(year)} x2={p.X(year)} y1={p.Y(0)} y2={p.Y(205)} strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
          <circle cx={p.X(year)} cy={p.Y(s.ratio)} r="5" className="fill-error-400" />
          <circle cx={p.X(year)} cy={p.Y(s.share)} r="5" className="fill-warning-400" />
        </g>
      </Plot>
      <Legend items={[['bg-error-400', 'debt, % of GDP'], ['bg-warning-400', 'interest, % of tax revenue']]} />
      <Slider label="Look at year" value={year} text={String(year)} min={0} max={YEARS} step={1} onChange={setYear} />
      <Readout rows={[
        [s.deficit >= 0 ? 'Deficit in this year' : 'Surplus in this year', money(Math.abs(s.deficit))],
        ['National debt', money(s.debt)], ['Interest in this year', money(s.interest)],
        ['Interest, share of taxes', `${num(s.share, 0)}%`],
      ]}>
        <p>{s.deficit > 0 ? 'Each deficit is added to the debt. More debt means more interest, and interest makes the next deficit larger. That money can’t be used for schools or roads.'
          : s.debt > 0 ? 'A surplus pays off part of the debt, so there is less interest to pay next year.' : 'The debt has been paid off.'}
        {s.deficit > 0 && s.ratio < 60 ? ' The debt still shrank compared with GDP, because GDP grew faster.' : ''}</p>
      </Readout>
    </SimCard>
  );
}
