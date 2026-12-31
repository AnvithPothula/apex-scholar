import React, { useState } from 'react';
import { Legend, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Output per hour against pay, factory jobs and unions, 1983–2025. AP U.S. History 9.4. Original.
// U.S. Bureau of Labor Statistics, yearly averages read in December 2026: output per hour (nonfarm business), hourly pay of production and
// nonsupervisory workers divided by the consumer price index, manufacturing's share of payroll jobs, and union members as a share
// of employees. The union survey begins in 1983, so everything does. Pay leaves out benefits such as health insurance.
export const START = 1983;
export const END = 2025;
export const OUTPUT = [100, 102, 104, 107, 108, 109, 110, 112, 114, 119, 119, 120, 121, 124, 126, 131, 136, 140, 143, 150, 155, 160, 163, 165, 167, 170, 177, 182, 182, 184, 185, 187, 189, 190, 193, 196, 200, 211, 215, 212, 217, 223, 229];
export const PAY = [100, 99, 99, 99, 98, 97, 96, 95, 94, 93, 93, 93, 93, 93, 95, 97, 98, 99, 100, 101, 101, 101, 100, 101, 102, 102, 105, 106, 105, 104, 105, 106, 108, 109, 109, 110, 112, 116, 116, 114, 115, 117, 118];
export const FACTORY = [18.9, 19.0, 18.3, 17.6, 17.2, 17.0, 16.6, 16.2, 15.7, 15.4, 15.1, 14.9, 14.7, 14.4, 14.2, 13.9, 13.4, 13.1, 12.4, 11.7, 11.1, 10.9, 10.6, 10.4, 10.1, 9.8, 9.0, 8.8, 8.9, 8.9, 8.8, 8.8, 8.7, 8.5, 8.5, 8.5, 8.5, 8.5, 8.4, 8.4, 8.3, 8.1, 8.0];
export const UNION = [20.1, 18.8, 18.0, 17.5, 17.0, 16.8, 16.4, 16.0, 16.0, 15.7, 15.7, 15.5, 14.9, 14.5, 14.1, 13.9, 13.9, 13.4, 13.3, 13.3, 12.9, 12.5, 12.5, 12.0, 12.1, 12.4, 12.3, 11.9, 11.8, 11.3, 11.3, 11.1, 11.1, 10.7, 10.7, 10.5, 10.3, 10.8, 10.3, 10.1, 10.0, 9.9, 10.0];
const EVENTS = [
  [1983, 'Offices begin to buy personal computers. Steel and car plants in the Midwest are closing.'],
  [1987, 'Prices rise a little faster than pay, so an hour of work buys less.'],
  [1993, 'The World Wide Web opens to everyone. Congress approves NAFTA, a free-trade deal with Canada and Mexico.'],
  [1995, 'The dot-com boom begins. Investors rush to buy shares in internet companies.'],
  [2001, 'The dot-com bubble has burst. China joins the World Trade Organization, and imports grow.'],
  [2004, 'Companies move more factory and call-center work abroad.'],
  [2007, 'Apple sells the first iPhone. A housing bubble bursts, and the Great Recession begins.'],
  [2009, 'Millions lose their jobs. Prices stop rising, so hourly pay buys a little more for those who still work.'],
  [2012, 'Jobs return slowly, mostly in services.'],
  [2015, 'Health care, restaurants and delivery add far more jobs than factories do.'],
  [2020, 'Covid-19 closes workplaces. Many low-paid workers lose their jobs, and that alone raises the average pay.'],
  [2022, 'Prices jump, so pay buys less than the year before.'],
  [2023, 'Pay grows a little faster than prices again.'],
];
/** One year's four numbers. Output and pay are 100 in 1983. */
export const work = (year) => { const i = year - START; return { output: OUTPUT[i], pay: PAY[i], factory: FACTORY[i], union: UNION[i] }; };
const P = { ...makePlot([1976.5, 2027], [70, 245], 320, 180), xt: [1990, 2000, 2010, 2020] };
const path = (list) => `M${list.map((v, i) => `${P.X(START + i).toFixed(1)},${P.Y(v).toFixed(1)}`).join('L')}`;
const Bar = ({ label, value, color }) => (
  <div className="text-body-sm">
    <p className="flex justify-between gap-2 text-content-secondary"><span>{label}</span><span className="font-semibold text-content-primary">{num(value, 1)}%</span></p>
    <div className="mt-1 h-2.5 rounded-full bg-base-750"><div className={`h-full rounded-full ${color}`} style={{ width: `${(value / 25) * 100}%` }} /></div>
  </div>
);

export default function ServiceEconomyLab() {
  const [t, setT] = useState(1983);
  const play = usePlay(t, setT, { min: START, max: END, seconds: 22 });
  const year = Math.round(t);
  const w = work(year);
  const event = [...EVENTS].reverse().find(([y]) => y <= year)[1];
  return (
    <SimCard title="Who gained from growth?">
      <Plot p={P} size="max-w-lg" xName="" yName="1983 = 100" xFmt={String} label={`In ${year}, output per hour was ${w.output} and pay after inflation was ${w.pay}, where 1983 is 100.`}>
        <path d={path(OUTPUT)} fill="none" strokeWidth="2.5" className="stroke-info-500" />
        <path d={path(PAY)} fill="none" strokeWidth="2.5" className="stroke-warning-500" />
        <line x1={P.X(year)} x2={P.X(year)} y1={P.Y(w.output)} y2={P.Y(w.pay)} strokeDasharray="3 3" className="stroke-content-muted" />
        <circle cx={P.X(year)} cy={P.Y(w.output)} r="5.5" className="fill-info-500" />
        <circle cx={P.X(year)} cy={P.Y(w.pay)} r="5.5" className="fill-warning-500" />
      </Plot>
      <Legend items={[['bg-info-500', 'what an hour of work makes'], ['bg-warning-500', 'what an hour’s pay buys']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={END} step={1} onChange={setT} play={play} />
      <div className="mt-3 grid gap-3 wide:grid-cols-2">
        <Bar label="Jobs in manufacturing" value={w.factory} color="bg-accent-500" />
        <Bar label="Workers in a union" value={w.union} color="bg-primary-500" />
      </div>
      <Readout playing={play.playing} rows={[['Output per hour since 1983', `${w.output > 100 ? '+' : ''}${w.output - 100}%`], ['Pay after inflation since 1983', `${w.pay > 100 ? '+' : w.pay < 100 ? '−' : ''}${Math.abs(w.pay - 100)}%`]]}>
        <p>{event}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Pay is for workers who aren’t managers. It leaves out benefits such as health insurance.</p>
    </SimCard>
  );
}
