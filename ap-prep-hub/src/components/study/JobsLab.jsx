import React, { useState } from 'react';
import { Picker, Plot, Readout, SimCard, Slider, makePlot, num, usePlay } from './plot';

// Unemployment from 1929 to 1945, counted in two ways. AP U.S. History 7.9–7.12. Original.
// Percent of the labor force: Lebergott's estimates (Historical Statistics of the United States, series D 86), which count
// people in New Deal work programs as unemployed, and Darby's (1976), which count them as employed. The programs began
// in 1933, so both views use Lebergott's numbers before that.
export const FIRST = 1929;
export const OUT = [3.2, 8.7, 15.9, 23.6, 24.9, 21.7, 20.1, 16.9, 14.3, 19.0, 17.2, 14.6, 9.9, 4.7, 1.9, 1.2, 1.9];
export const WORKING = [3.2, 8.7, 15.9, 23.6, 20.6, 16.0, 14.2, 9.9, 9.1, 12.5, 11.3, 9.5, 8.0, 4.7, 1.9, 1.2, 1.9];
const EVENTS = {
  1929: 'The stock market crashes in October. Most people still have work.',
  1930: 'Banks begin to fail. Congress passes the Smoot–Hawley Tariff, and trade shrinks.',
  1931: 'More banks fail, and people lose their savings.',
  1932: 'Hoover trusts mostly in voluntary help and loans to business. Voters choose Roosevelt.',
  1933: 'The New Deal begins: a bank holiday, the CCC, the AAA, the TVA and the FDIC.',
  1934: 'Work programs hire millions. The SEC begins to watch the stock market.',
  1935: 'The Second New Deal: the WPA, Social Security and the Wagner Act.',
  1936: 'Voters reelect Roosevelt by a huge margin.',
  1937: 'Roosevelt thinks that the worst is over. He cuts spending, and a new recession starts.',
  1938: 'Unemployment jumps. Spending on relief goes up again.',
  1939: 'War begins in Europe. Unemployment is still far above 1929.',
  1940: 'The country begins to build up its forces and starts a peacetime draft.',
  1941: 'Lend-Lease orders fill the factories. Japan attacks Pearl Harbor in December.',
  1942: 'Car factories build tanks and planes, and millions join the armed forces.',
  1943: 'Factories can’t find enough workers, so more women and minorities are hired.',
  1944: 'Almost everyone who wants a job has one.',
  1945: 'The war ends, and soldiers begin to come home.',
};
const P = { ...makePlot([1928.2, 1947], [-3, 28], 320, 180), xt: [1930, 1935, 1940, 1945] };
const path = (list) => `M${list.map((v, i) => `${P.X(FIRST + i).toFixed(1)},${P.Y(v).toFixed(1)}`).join('L')}`;

export default function JobsLab() {
  const [count, setCount] = useState('out');
  const [t, setT] = useState(1933);
  const play = usePlay(t, setT, { min: FIRST, max: 1945, seconds: 14 });
  const year = Math.round(t);
  const [now, other] = count === 'out' ? [OUT, WORKING] : [WORKING, OUT];
  const v = now[year - FIRST];
  return (
    <SimCard title="What ended the Depression?">
      <Picker label="Count people in New Deal jobs as" id={count} onPick={setCount} list={[{ id: 'out', label: 'New Deal jobs count as unemployed' }, { id: 'working', label: 'New Deal jobs count as work' }]} />
      <Plot p={P} size="max-w-lg" xName="" yName="% unemployed" xFmt={String} label={`Unemployment from 1929 to 1945. In ${year}: ${v} percent.`}>
        <rect x={P.X(1933.2)} width={P.X(1939) - P.X(1933.2)} y="0" height={P.Y(0)} className="fill-info-500" opacity="0.14" />
        <rect x={P.X(1941.9)} width={P.X(1945.6) - P.X(1941.9)} y="0" height={P.Y(0)} className="fill-warning-500" opacity="0.16" />
        <g fontSize="12" textAnchor="middle" className="fill-content-secondary">
          <text x={P.X(1936.1)} y={P.Y(1.6)}>New Deal</text>
          <text x={P.X(1943.75)} y="58">at war</text>
        </g>
        <path d={path(other)} fill="none" strokeWidth="1.5" strokeDasharray="4 4" className="stroke-content-muted" />
        <path d={path(now)} fill="none" strokeWidth="2.5" className="stroke-error-500" />
        <circle cx={P.X(year)} cy={P.Y(v)} r="6" className="fill-content-primary" />
      </Plot>
      <Slider label="Year" value={t} text={String(year)} min={FIRST} max={1945} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[['Out of work', `${num(v, 1)}%`], ['That is about', v >= 2.9 ? `1 worker in ${num(100 / v, 0)}` : `1 worker in ${num(Math.round(100 / v / 10) * 10, 0)}`]]}>
        <p>{EVENTS[year]}</p>
      </Readout>
    </SimCard>
  );
}
