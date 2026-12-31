import React, { useState } from 'react';
import { Legend, Picker, Plot, Readout, SimCard, Slider, makePlot, usePlay } from './plot';

// Children per woman and life expectancy in six countries, 1950–2023. AP World History 9.1–9.2, also AP Human Geography 2.8. Original.
// Children per woman: UN World Population Prospects. Life expectancy at birth: UN WPP and the Human Mortality Database.
// Both processed by Our World in Data, CC BY.
export const START = 1950;
export const END = 2023;
export const DATA = [
  {
    id: 'china', label: 'China',
    kids: [5.8, 5.7, 6.5, 6, 6.3, 6.3, 5.9, 6.4, 5.7, 4.7, 4.5, 3.9, 6.1, 7.5, 6.7, 6.6, 6.3, 5.8, 6.5, 6.2, 6.1, 5.5, 5.1, 4.7, 4.2, 3.6, 3.2, 2.8, 2.7, 2.7, 2.7, 2.8, 3, 2.6, 2.6, 2.6, 2.7, 2.8, 2.5, 2.5, 2.5, 1.9, 1.8, 1.7, 1.6, 1.6, 1.6, 1.5, 1.5, 1.5, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.6, 1.7, 1.7, 1.7, 1.7, 1.7, 1.8, 1.7, 1.8, 1.7, 1.8, 1.8, 1.5, 1.5, 1.2, 1.1, 1, 1],
    life: [43.8, 44.6, 45.3, 45.9, 46.8, 47.2, 47.8, 48.4, 48.8, 40.2, 33.4, 40.2, 51, 51.7, 52.3, 53, 53.7, 54.4, 55.2, 56, 56.8, 57.7, 58.6, 59.5, 60.2, 61, 61.2, 62.5, 63.1, 63.7, 64.2, 64.8, 65.2, 65.7, 66.1, 66.5, 66.9, 67.3, 67.6, 67.9, 68.2, 68.6, 69.1, 69.5, 69.8, 70.4, 70.8, 71.2, 71.6, 72, 72.3, 72.7, 73, 73.4, 73.7, 74.1, 74.4, 74.8, 74.8, 75.3, 75.7, 75.9, 76.2, 76.5, 76.7, 77, 77.2, 77.2, 77.7, 77.9, 78, 78.1, 78.2, 78],
    notes: [[1950, 'Children per woman and life expectancy are both close to India’s.'], [1959, 'Famine kills tens of millions during the Great Leap Forward.'], [1962, 'The famine is over, and births jump.'], [1970, 'Families start to have fewer children, years before the one-child rule.'], [1980, 'The one-child policy limits most city families to one child.'], [2016, 'The one-child policy has ended, but the birth rate stays low.']],
  },
  {
    id: 'india', label: 'India',
    kids: [5.7, 5.8, 5.8, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 5.9, 6, 6, 6, 5.9, 5.9, 5.8, 5.8, 5.7, 5.6, 5.6, 5.5, 5.4, 5.3, 5.2, 5.1, 5, 4.9, 4.8, 4.8, 4.7, 4.6, 4.6, 4.5, 4.4, 4.4, 4.3, 4.2, 4.1, 4, 4, 3.9, 3.8, 3.7, 3.7, 3.6, 3.5, 3.4, 3.4, 3.4, 3.3, 3.2, 3.1, 3, 3, 2.9, 2.8, 2.7, 2.7, 2.6, 2.5, 2.5, 2.4, 2.3, 2.3, 2.3, 2.2, 2.2, 2.1, 2, 2, 2, 2],
    life: [41.2, 41.6, 42.1, 42.4, 43.2, 43.7, 44.1, 44.4, 44.8, 45.3, 45.6, 45.8, 46.1, 46.5, 46.7, 45.6, 45.9, 46.2, 47.9, 48.3, 48.6, 48.9, 49.2, 49.6, 50.3, 50.8, 51.3, 51.8, 52.4, 53, 53.6, 54.2, 54.7, 55.3, 55.8, 56.3, 56.8, 57.3, 57.7, 58.2, 58.6, 59, 59.4, 59.8, 60.2, 60.6, 61, 61.4, 61.9, 62.3, 62.7, 63.2, 63.6, 64.1, 64.5, 64.9, 65.4, 65.8, 66.2, 66.7, 67.2, 67.6, 68.1, 68.5, 68.9, 69.3, 69.7, 70.1, 70.4, 70.7, 70.2, 67.3, 71.7, 72],
    notes: [[1950, 'Women have almost six children on average, and many children die young.'], [1965, 'New kinds of wheat and rice raise harvests. This is the Green Revolution.'], [1980, 'Vaccines, food and health care help people live longer.'], [2000, 'Smaller families are now common in cities and in many villages.'], [2020, 'COVID-19 shortens lives for two years. Families are about as small as in the U.S. in 1990.']],
  },
  {
    id: 'iran', label: 'Iran',
    kids: [7, 7, 7, 7, 7, 7.2, 7.2, 7.4, 7.5, 7.6, 7.5, 7.5, 7.4, 7.3, 7.2, 7.2, 7.2, 7.2, 7.1, 7, 6.8, 6.5, 6.3, 6.1, 6, 5.9, 6.1, 6.2, 6.3, 6.5, 6.6, 6.6, 6.6, 6.5, 6.4, 6.2, 6, 5.7, 5.4, 5.2, 4.9, 4.6, 4.1, 3.7, 3.2, 2.9, 2.5, 2.3, 2.2, 2.1, 2, 1.9, 1.8, 1.8, 1.8, 1.8, 1.8, 1.7, 1.7, 1.7, 1.7, 1.8, 1.9, 1.9, 2, 2, 2.1, 2, 1.9, 1.8, 1.7, 1.7, 1.7, 1.7],
    life: [38.2, 38.7, 39.2, 39.5, 40, 40.6, 41.1, 41.3, 42.2, 42.8, 43.3, 43.9, 43.8, 45.1, 45.7, 46.4, 47.1, 47.8, 47.9, 49.4, 50.2, 51.1, 51.7, 52.9, 53.9, 54.8, 55.8, 56.7, 56, 58.5, 58.4, 56.6, 57.6, 58.5, 60.9, 61.5, 62.1, 62.7, 63.3, 65.3, 64.1, 66.2, 66.7, 67, 67.5, 67.9, 68.3, 68.6, 69.2, 69.7, 70.2, 70.6, 71.1, 70.5, 72, 72.4, 72.9, 73.3, 73.7, 74, 74.4, 74.7, 75, 75.3, 75.6, 75.9, 76.2, 76.4, 76.6, 76.9, 74.1, 73.8, 76.8, 77.7],
    notes: [[1950, 'Women have about seven children on average.'], [1979, 'A revolution brings a new government, which welcomes large families at first.'], [1989, 'The government now offers free family planning, even in villages.'], [2000, 'One of the fastest falls in family size ever recorded.'], [2020, 'COVID-19 shortens lives for a time.']],
  },
  {
    id: 'nigeria', label: 'Nigeria',
    kids: [6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.3, 6.4, 6.4, 6.4, 6.4, 6.4, 6.4, 6.5, 6.5, 6.6, 6.6, 6.7, 6.8, 6.8, 6.9, 6.9, 6.9, 6.8, 6.8, 6.8, 6.8, 6.7, 6.6, 6.6, 6.5, 6.5, 6.5, 6.5, 6.4, 6.4, 6.4, 6.3, 6.3, 6.2, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6, 6, 6, 5.9, 5.9, 5.8, 5.7, 5.6, 5.5, 5.3, 5.2, 5, 4.9, 4.7, 4.6, 4.6, 4.5],
    life: [35.5, 35.7, 35.9, 36, 36.2, 36.3, 36.5, 36.6, 36.8, 37, 37.2, 37.4, 37.6, 37.8, 38, 38.2, 38.4, 37.5, 38.6, 38.9, 40, 40.6, 41.3, 41.8, 42.5, 43.1, 44.2, 44.8, 45.3, 45.7, 46, 46.3, 46.4, 46.4, 46.3, 46.2, 46, 45.9, 45.8, 45.8, 45.7, 45.5, 45.6, 45.8, 45.7, 45.9, 45.8, 46, 46.1, 46.6, 47.1, 47.5, 48, 48.6, 49.1, 49.5, 49.9, 50.4, 50.7, 51.1, 51.3, 51.5, 51.7, 51.8, 51.9, 51.9, 52.2, 52.4, 52.7, 53, 53.1, 53.5, 54.1, 54.5],
    notes: [[1950, 'Life expectancy is about 36 years.'], [1967, 'Civil war and famine in Biafra.'], [1970, 'The war is over. Women have more than six children on average.'], [1980, 'Women have almost seven children on average, more than in 1950.'], [1990, 'Life expectancy stops rising. Malaria and other diseases of poverty are common.'], [2005, 'Life expectancy rises again, and families slowly get smaller.']],
  },
  {
    id: 'southafrica', label: 'South Africa',
    kids: [6, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6.1, 6, 6, 6, 5.9, 5.9, 5.9, 5.8, 5.7, 5.6, 5.6, 5.5, 5.4, 5.3, 5.2, 5.1, 4.9, 4.9, 4.8, 4.8, 4.7, 4.7, 4.6, 4.6, 4.5, 4.4, 4.4, 4.2, 4, 3.7, 3.6, 3.5, 3.4, 3.3, 3.2, 3, 2.7, 2.6, 2.6, 2.4, 2.4, 2.3, 2.4, 2.4, 2.5, 2.5, 2.5, 2.7, 2.5, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.3, 2.3, 2.3, 2.3, 2.3, 2.2, 2.2, 2.2],
    life: [43.1, 44.1, 45, 46.1, 47.1, 48.2, 49.2, 50.2, 51.1, 51.9, 52.6, 53.1, 53.6, 53.9, 54.2, 54.4, 54.7, 55, 55.2, 55.4, 55.7, 56, 56.4, 56.7, 57.1, 57.6, 58, 58.5, 59, 59.5, 60, 60.4, 60.9, 61.4, 61.8, 62.2, 62.4, 62.7, 62.9, 63, 62.9, 63, 62.8, 62.6, 62.1, 61.6, 61.1, 60.5, 59.9, 59.2, 58.4, 57.2, 55.6, 54.2, 54, 53.9, 54.2, 54.9, 56, 57.4, 58.9, 60.6, 61.7, 62.4, 63.2, 64.1, 64.7, 65.4, 65.7, 66.1, 65.2, 62, 65.5, 66.1],
    notes: [[1950, 'Under apartheid, most health care is for the white minority.'], [1982, 'The first cases of AIDS are found.'], [1994, 'Apartheid ends while HIV spreads fast.'], [2004, 'Public clinics begin to give out AIDS medicine.'], [2010, 'With medicine, people with HIV live much longer.'], [2020, 'COVID-19 shortens lives for a time.']],
  },
  {
    id: 'us', label: 'U.S.',
    kids: [3.1, 3.2, 3.3, 3.4, 3.5, 3.5, 3.6, 3.7, 3.8, 3.7, 3.7, 3.7, 3.5, 3.4, 3.3, 3, 2.8, 2.6, 2.5, 2.5, 2.5, 2.3, 2.1, 1.9, 1.9, 1.8, 1.8, 1.8, 1.8, 1.8, 1.9, 1.8, 1.9, 1.8, 1.8, 1.9, 1.9, 1.9, 1.9, 2, 2.1, 2.1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2.1, 2.1, 2.1, 2, 1.9, 1.9, 1.9, 1.8, 1.8, 1.8, 1.8, 1.8, 1.7, 1.7, 1.6, 1.6, 1.7, 1.6],
    life: [68.1, 68.2, 68.4, 68.7, 69.5, 69.6, 69.6, 69.4, 69.7, 69.9, 69.8, 70.3, 70.1, 69.9, 70.2, 70.2, 70.2, 70.5, 70.2, 70.5, 70.7, 71.1, 71.2, 71.4, 72, 72.5, 72.8, 73.2, 73.4, 73.8, 73.7, 74.1, 74.5, 74.6, 74.7, 74.7, 74.7, 74.9, 74.8, 75.1, 75.4, 75.5, 75.8, 75.6, 75.7, 75.9, 76.2, 76.5, 76.7, 76.7, 76.8, 76.9, 77, 77.1, 77.5, 77.5, 77.8, 78, 78.1, 78.5, 78.7, 78.7, 78.8, 78.8, 78.9, 78.7, 78.7, 78.6, 78.8, 78.9, 77, 76.4, 78, 79.3],
    notes: [[1950, 'The baby boom: women have more than three children on average.'], [1960, 'The birth control pill is approved.'], [1973, 'Families are now smaller than two children on average.'], [1990, 'Most deaths come from diseases of long life, such as heart disease.'], [2020, 'COVID-19 shortens lives for a time.']],
  },
];
/** One country in one year: children per woman, life expectancy and the latest note. */
export function at(id, year) {
  const c = DATA.find((x) => x.id === id);
  const i = year - START;
  return { kids: c.kids[i], life: c.life[i], note: [...c.notes].reverse().find(([y]) => y <= year) };
}
const P = { ...makePlot([-0.7, 8], [17, 90], 320, 240), xt: [0, 2, 4, 6, 8] };

export default function LifespanLab() {
  const [t, setT] = useState(START);
  const [id, setId] = useState('southafrica');
  const play = usePlay(t, setT, { min: START, max: END, seconds: 20 });
  const year = Math.round(t);
  const c = DATA.find((x) => x.id === id);
  const now = at(id, year);
  const first = at(id, START);
  const trail = c.kids.slice(0, year - START + 1).map((k, i) => `${P.X(k).toFixed(1)},${P.Y(c.life[i]).toFixed(1)}`);
  return (
    <SimCard title="Longer lives, smaller families?">
      <Picker label="Country" list={DATA} id={id} onPick={setId} />
      <Plot p={P} size="max-w-lg" xName="children" yName="life expectancy" xFmt={String} yFmt={String} label={`${c.label} in ${year}: ${now.kids} children per woman and a life expectancy of ${now.life} years.`}>
        {DATA.filter((x) => x.id !== id).map((x) => { const o = at(x.id, year); return <circle key={x.id} cx={P.X(o.kids)} cy={P.Y(o.life)} r="5" className="fill-content-muted" opacity="0.6" />; })}
        <path d={`M${trail.join('L')}`} fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-warning-500" />
        <circle cx={P.X(first.kids)} cy={P.Y(first.life)} r="3.5" className="fill-warning-500" />
        <circle cx={P.X(now.kids)} cy={P.Y(now.life)} r="7" className="fill-warning-500" />
      </Plot>
      <Legend items={[['bg-warning-500', `${c.label}, with its path since 1950`], ['bg-content-muted', 'the other five countries']]} />
      <Slider label="Year" value={t} text={String(year)} min={START} max={END} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[
        ['Children per woman', now.kids.toFixed(1)],
        ['Life expectancy', `${now.life.toFixed(1)} years`],
        ['Change in life expectancy since 1950', `${now.life >= first.life ? '+' : '−'}${Math.abs(now.life - first.life).toFixed(1)} years`],
      ]}>
        <p><span className="font-semibold text-content-primary">From {now.note[0]}:</span> {now.note[1]}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">United Nations estimates, from Our World in Data. Early numbers for poorer countries are less certain.</p>
    </SimCard>
  );
}
