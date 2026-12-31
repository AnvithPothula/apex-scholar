import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// Deaths from disease among European soldiers overseas. AP European History 7.6, also AP World History 6. Original.
// Deaths per 1,000 soldiers a year. 1817–1838 (Dutch East Indies 1819–1828, Gold Coast 1824–1826): Curtin 1989 and 1998, as listed in Acemoglu, Johnson
// and Robinson 2001, table A2. India 69 in the 1850s: the Royal Commission of 1863. India 18.7 in 1871: Nightingale, "Life or Death in India", 1874.
export const POSTS = [
  { id: 'cape', label: 'Cape Colony', when: '1818–1836', rate: 15.5, note: 'It has a mild climate and little malaria. Europeans settled here early.' },
  { id: 'madras', label: 'India (Madras)', when: '1829–1838', rate: 48.63, note: 'Fevers, dysentery and cholera killed most. Dirty water helped to spread them.' },
  { id: 'india1', label: 'India, 1850s', when: 'before the reforms', rate: 69, note: 'A royal commission blamed crowded barracks, bad drains and foul water.' },
  { id: 'india2', label: 'India, 1871', when: 'after the reforms', rate: 18.7, note: 'Reformers gave the credit to cleaner water, drains and better barracks. It took public health, not only pills.' },
  { id: 'indies', label: 'Dutch East Indies', when: '1819–1828', rate: 170, note: 'Malaria and dysentery made this one of the deadliest posts in Asia.' },
  { id: 'sierra', label: 'Sierra Leone', when: '1819–1836', rate: 483, note: 'Malaria and yellow fever gave this coast the name “the white man’s grave.”' },
  { id: 'gold', label: 'Gold Coast', when: '1824–1826', rate: 668, note: 'At this rate, no army could hold land far from the sea for long.' },
];
/** Soldiers left out of 100 after some years at a steady death rate, with nobody sent to replace the dead. */
export const alive = (rate, years) => 100 * Math.exp((-rate / 1000) * years);

export default function FeverLab() {
  const [id, setId] = useState('sierra');
  const [years, setYears] = useState(2);
  const post = POSTS.find((p) => p.id === id);
  const left = Math.round(alive(post.rate, years));
  const half = Math.LN2 / (post.rate / 1000);
  return (
    <SimCard title="Could an army survive the posting?">
      <Picker label="Where are the soldiers sent?" list={POSTS} id={id} onPick={setId} />
      <div className="mx-auto grid max-w-xs grid-cols-[repeat(20,minmax(0,1fr))] gap-1" role="img" aria-label={`${left} of 100 soldiers are alive after ${years} ${years === 1 ? 'year' : 'years'}`}>
        {Array.from({ length: 100 }, (_, i) => <span key={i} className={`aspect-square rounded-full transition-colors duration-300 ${i < left ? 'bg-primary-500' : 'border border-border-strong bg-base-800'}`} />)}
      </div>
      <Legend items={[['bg-primary-500', 'alive'], ['border border-border-strong bg-base-800', 'dead from disease']]} />
      <Slider label="Years at the post" value={years} text={`${years} ${years === 1 ? 'year' : 'years'}`} min={0} max={10} step={1} onChange={setYears} />
      <Readout rows={[
        ['Deaths a year', `${num(post.rate, 0)} per 1,000 (${post.when})`],
        ['Alive', `${left} of 100`],
        ['Half dead after', half < 2 ? `${num(half * 12, 0)} months` : `${num(half, 0)} years`],
      ]}>
        <p>{post.note}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">These are deaths from disease, not battle. Each rate counts deaths among the men still at the post, so as the group shrinks, fewer die each month. The model sends no replacements.</p>
    </SimCard>
  );
}
