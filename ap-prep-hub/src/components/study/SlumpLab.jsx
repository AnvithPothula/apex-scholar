import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, usePlay } from './plot';

// Income per person in six countries, 1929–1940, with what each government did. AP World History 7.4, also AP European History 8.5. Original.
// GDP per capita: Maddison Project Database 2023 (Bolt and van Zanden), processed by Our World in Data, CC BY. International dollars at 2011 prices.
export const START = 1929;
export const END = 1940;
export const LANDS = [
  { id: 'us', label: 'United States', income: [11954, 10695, 9931, 8381, 8048, 8667, 9681, 10568, 11295, 10526, 11171, 12005], did: [[1929, 'The stock market crashes in October.'], [1930, 'High tariffs cut trade, and banks begin to fail.'], [1933, 'The New Deal begins: public jobs, bank rules and aid to farmers.'], [1935, 'Social Security is created. Workers win the right to join unions.'], [1938, 'Spending was cut in 1937, and the economy fell again.'], [1940, 'Orders for weapons start to end the Depression.']] },
  { id: 'germany', label: 'Germany', income: [6457, 6333, 5821, 5359, 5668, 6150, 6567, 7095, 7468, 7960, 8617, 8612], did: [[1929, 'Germany depends on American loans.'], [1931, 'American loans stop, and big banks fail.'], [1932, 'About 6 million people have no job. The Nazis become the largest party.'], [1933, 'Hitler takes power, bans unions and pays for public works.'], [1935, 'Money pours into weapons and the army.'], [1939, 'Growth has been built on preparing for war.']] },
  { id: 'ussr', label: 'Soviet Union', income: [2209, 2308, 2330, 2294, 2380, 2598, 2971, 3174, 3437, 3427, 3566, 3417], did: [[1929, 'The first Five-Year Plan is under way. The state plans all industry and takes over farms.'], [1932, 'Famine kills millions, above all in Ukraine. The average income hides this.'], [1934, 'Steel and machines grow quickly, but goods for families are scarce.'], [1937, 'Stalin’s police arrest and kill hundreds of thousands of people.'], [1940, 'Factories turn to weapons.']] },
  { id: 'japan', label: 'Japan', income: [3665, 3334, 3321, 3529, 3787, 3756, 3825, 3986, 4075, 4257, 4804, 4882], did: [[1929, 'Japan lives by exports such as silk.'], [1930, 'Americans buy much less silk, and farmers suffer.'], [1931, 'The army takes Manchuria for its coal, iron and land.'], [1932, 'The government spends more, above all on the military, and makes exports cheaper.'], [1937, 'Full war with China begins.']] },
  { id: 'brazil', label: 'Brazil', income: [1465, 1350, 1294, 1312, 1387, 1471, 1482, 1591, 1610, 1643, 1627, 1610], did: [[1929, 'Brazil depends on selling coffee, and its price collapses.'], [1930, 'Getúlio Vargas takes power.'], [1931, 'The government buys and burns coffee to hold up its price.'], [1934, 'Vargas supports new factories, so Brazil imports less.'], [1937, 'Vargas rules as a dictator. He gives workers some rights and controls their unions.']] },
  { id: 'mexico', label: 'Mexico', income: [2424, 2233, 2268, 1890, 2071, 2176, 2299, 2444, 2482, 2479, 2570, 2560], did: [[1929, 'Mexico sells oil and metals abroad.'], [1932, 'Exports collapse, and workers return from the United States.'], [1934, 'Lázaro Cárdenas becomes president. He gives land to hundreds of thousands of farming families.'], [1938, 'Cárdenas takes over the foreign oil companies for the nation.']] },
];
/** Income in a year as a percent of 1929, the lowest point, and the first year back at 1929 (null if it never fell). */
export function slump(id, year) {
  const { income } = LANDS.find((l) => l.id === id);
  const index = income.map((v) => Math.round((100 * v) / income[0]));
  const low = Math.min(...income);
  const at = income.indexOf(low);
  return { index: index[year - START], low: index[at], lowYear: START + at, back: at === 0 ? null : START + income.findIndex((v, i) => i > at && v >= income[0]) };
}
const P = { ...makePlot([1928.2, 1940.6], [58, 168], 320, 200), xt: [1930, 1932, 1934, 1936, 1938] };
const path = (l) => `M${l.income.map((v, i) => `${P.X(START + i).toFixed(1)},${P.Y((100 * v) / l.income[0]).toFixed(1)}`).join('L')}`;

export default function SlumpLab() {
  const [id, setId] = useState('us');
  const [t, setT] = useState(1933);
  const play = usePlay(t, setT, { min: START, max: END, seconds: 16 });
  const year = Math.round(t);
  const land = LANDS.find((l) => l.id === id);
  const s = slump(id, year);
  const did = [...land.did].reverse().find(([y]) => y <= year);
  return (
    <SimCard title="Who fell, and who recovered?">
      <Picker label="Country" list={LANDS} id={id} onPick={setId} />
      <Plot p={P} size="max-w-lg" xName="" yName="income per person, 1929 = 100" xFmt={String} label={`${land.label} in ${year}: income per person is ${s.index} percent of 1929.`}>
        <line x1="0" x2={P.w} y1={P.Y(100)} y2={P.Y(100)} strokeDasharray="4 4" className="stroke-content-muted" />
        {LANDS.filter((l) => l.id !== id).map((l) => <path key={l.id} d={path(l)} fill="none" strokeWidth="1.5" className="stroke-content-muted" opacity="0.5" />)}
        <path d={path(land)} fill="none" strokeWidth="3" className="stroke-warning-500" />
        <circle cx={P.X(year)} cy={P.Y((100 * land.income[year - START]) / land.income[0])} r="6" className="fill-warning-500" />
      </Plot>
      <Legend items={[['bg-warning-500', land.label], ['bg-content-muted/50', 'the other five']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={END} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[
        ['Compared with 1929', `${s.index}%`],
        ['Lowest point', `${s.low}% in ${s.lowYear}`],
        ['Back at the 1929 level', s.back ? String(s.back) : 'never fell'],
      ]}>
        <p><span className="font-semibold text-content-primary">{did[0]}:</span> {did[1]}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Averages hide who suffered, and older figures are estimates. Source: Maddison Project Database 2023.</p>
    </SimCard>
  );
}
