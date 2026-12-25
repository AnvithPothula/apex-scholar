import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard } from './plot';

// Where slavery was allowed under each law from 1848 to 1865, AP US History 5.4 and 5.6. Original; a tile map, not to scale.
export const PLACES = {
  oregon: { name: 'Oregon', at: 'col-start-1 row-start-1' },
  nebraska: { name: 'Nebraska', at: 'col-start-2 row-start-1' },
  minnesota: { name: 'Minnesota', at: 'col-start-3 row-start-1' },
  north: { name: 'Northern states', at: 'col-start-4 row-start-1 row-span-2' },
  california: { name: 'California', at: 'col-start-1 row-start-2 row-span-2' },
  utah: { name: 'Utah', at: 'col-start-2 row-start-2' },
  kansas: { name: 'Kansas', at: 'col-start-3 row-start-2' },
  mexico: { name: 'New Mexico', at: 'col-start-2 row-start-3' },
  south: { name: 'Southern states', at: 'col-start-3 row-start-3 col-span-2' },
};
export const STATUS = {
  banned: { label: 'banned', color: 'bg-primary-500' },
  vote: { label: 'settlers decide', color: 'bg-accent-500' },
  open: { label: 'not decided', color: 'bg-content-muted' },
  allowed: { label: 'allowed', color: 'bg-warning-500' },
};
const MC = 'The Missouri Compromise of 1820 banned slavery in this part of the Louisiana Purchase, north of 36°30′.';
const STATE = { north: ['banned', 'These states had ended slavery with their own laws.'], south: ['allowed', 'State law allowed slavery.'] };
const Y1848 = {
  ...STATE,
  oregon: ['banned', 'Congress banned slavery when it organized the Oregon Territory in 1848.'],
  minnesota: ['banned', 'It was covered by earlier bans on slavery in the northern territories.'],
  nebraska: ['banned', MC], kansas: ['banned', MC],
  california: ['open', 'The U.S. has just taken it from Mexico. The Wilmot Proviso would ban slavery here, but the Senate won’t pass it.'],
  utah: ['open', 'The U.S. has just taken it from Mexico, and Congress can’t agree on slavery.'],
  mexico: ['open', 'The U.S. has just taken it from Mexico, and Congress can’t agree on slavery.'],
};
const Y1850 = {
  ...Y1848,
  california: ['banned', 'California joins as a free state. This gives free states a majority in the Senate.'],
  utah: ['vote', 'The Compromise of 1850 leaves it to settlers. This is popular sovereignty.'],
  mexico: ['vote', 'The Compromise of 1850 leaves it to settlers. This is popular sovereignty.'],
};
const KN = 'The Kansas–Nebraska Act repeals the Missouri Compromise ban and lets settlers decide.';
const Y1854 = { ...Y1850, nebraska: ['vote', KN], kansas: ['vote', `${KN} Both sides rush in, and fighting breaks out: “Bleeding Kansas.”`] };
const DS = 'Dred Scott v. Sandford says Congress can’t ban slavery in any territory.';
const Y1857 = { ...Y1854, ...Object.fromEntries(['oregon', 'minnesota', 'nebraska', 'utah', 'kansas', 'mexico'].map((k) => [k, ['allowed', DS]])) };
export const YEARS = {
  1848: { title: 'After the Mexican–American War', map: Y1848 },
  1850: { title: 'The Compromise of 1850', map: Y1850 },
  1854: { title: 'The Kansas–Nebraska Act', map: Y1854 },
  1857: { title: 'Dred Scott v. Sandford', map: Y1857 },
  1865: { title: 'The 13th Amendment', map: Object.fromEntries(Object.keys(PLACES).map((k) => [k, ['banned', 'The 13th Amendment ends slavery everywhere in the United States.']])) },
};
const LIST = Object.keys(YEARS);

/** Places whose status changed since the year before. Exported for tests. */
export function changed(year) {
  const before = YEARS[LIST[LIST.indexOf(String(year)) - 1]];
  return before ? Object.keys(PLACES).filter((k) => before.map[k][0] !== YEARS[year].map[k][0]) : [];
}

export default function TerritoryLab() {
  const [year, setYear] = useState('1848');
  const [place, setPlace] = useState('california');
  const { title, map } = YEARS[year];
  const moved = changed(year);
  const [status, why] = map[place];
  return (
    <SimCard title="Where was slavery allowed?">
      <Picker label="Year" list={LIST.map((id) => ({ id, label: id }))} id={year} onPick={setYear} />
      <p className="mb-2 text-body-sm font-semibold text-content-primary">{year}: {title}</p>
      <div className="mx-auto grid h-64 max-w-md grid-cols-4 grid-rows-3 gap-1" role="radiogroup" aria-label="Places">
        {Object.entries(PLACES).map(([id, p]) => (
          <button key={id} type="button" role="radio" aria-checked={place === id} onClick={() => setPlace(id)}
            aria-label={`${p.name}: ${STATUS[map[id][0]].label}`}
            className={`${p.at} ${STATUS[map[id][0]].color} rounded-md p-1 text-caption font-semibold leading-tight text-base-950 transition-colors duration-300 ${place === id ? 'ring-2 ring-content-primary' : ''}`}>
            {p.name}
          </button>
        ))}
      </div>
      <Legend items={Object.values(STATUS).map((s) => [s.color, s.label])} />
      <Readout rows={[
        [`${PLACES[place].name}, slavery is`, STATUS[status].label],
        ['Changed since the last step', moved.length ? moved.map((k) => PLACES[k].name).join(', ') : 'nothing'],
      ]}>
        <p>{why}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Tap a place to see why. The map isn’t to scale. “Oregon” includes Washington.</p>
    </SimCard>
  );
}
