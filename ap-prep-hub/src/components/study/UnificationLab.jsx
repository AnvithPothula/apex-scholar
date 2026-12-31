import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num, usePlay } from './plot';

// How Italy and Germany were put together, 1858–1871. AP European History 7.3. Original.
// People in millions. Germany: census of 1871 (Aubin and Zorn, in German History in Documents). Italy: the last counts before unification, 1852–1860
// (Castiglioni 1862; Austrian census of 1857; Papal census of 1853), and the 1871 census for Rome, which is taken out of the Papal lands.
// how: s = the state that led, w = taken in a war, v = joined by a vote or a treaty. at = column, row, columns, rows.
export const NATIONS = {
  italy: {
    label: 'Italy', leader: 'Sardinia', cols: 6, states: [
      ['sardinia', 'Sardinia-Piedmont', 5.045, 1858, 's', [1, 1, 2, 2], 'Its king was Victor Emmanuel II, and its prime minister was Cavour. In 1860 it gave Savoy and Nice to France as the price of French help.'],
      ['lombardy', 'Lombardy', 2.835, 1859, 'w', [3, 1, 2, 1], 'France and Sardinia beat Austria in 1859. Cavour had won Napoleon III as an ally the year before.'],
      ['venetia', 'Venetia', 2.307, 1866, 'w', [5, 1, 2, 1], 'Italy sided with Prussia against Austria. Italy lost its own battles, but Prussia won the war, and Italy got Venetia.'],
      ['parma', 'Parma', 0.501, 1860, 'v', [3, 2, 1, 1], 'People drove out their duke in 1859 and voted to join Sardinia in March 1860.'],
      ['modena', 'Modena', 0.605, 1860, 'v', [4, 2, 1, 1], 'People drove out their duke in 1859 and voted to join Sardinia in March 1860.'],
      ['tuscany', 'Tuscany', 1.815, 1860, 'v', [3, 3, 1, 2], 'The grand duke fled in 1859, and Tuscany voted to join Sardinia in March 1860.'],
      ['papal', 'Papal lands', 2.288, 1860, 'w', [4, 3, 3, 1], 'The Romagna voted to join in March 1860. In September, Sardinia’s army took Umbria and the Marches, partly to reach the south before Garibaldi could march on Rome.'],
      ['rome', 'Rome', 0.837, 1870, 'w', [4, 4, 1, 1], 'French soldiers guarded the pope. They left when France went to war with Prussia, and Italy took the city in September 1870.'],
      ['sicilies', 'Two Sicilies', 9.035, 1860, 'w', [5, 4, 2, 2], 'Garibaldi landed in Sicily with about a thousand volunteers and beat the Bourbon king. He then handed the south to Victor Emmanuel II.'],
    ],
    events: { 1858: 'Italy is a set of separate states, and Austria holds the richest part of the north.', 1859: 'France and Sardinia beat Austria. Sardinia gains Lombardy.', 1860: 'Central Italy votes to join. Garibaldi’s volunteers take the south.', 1861: 'Victor Emmanuel II becomes king of Italy. Venetia and Rome are still outside.', 1866: 'Austria loses to Prussia, and Italy gets Venetia.', 1870: 'France calls its soldiers home, and Italy takes Rome.', 1871: 'Rome becomes the capital.' },
  },
  germany: {
    label: 'Germany', leader: 'Prussia', cols: 6, states: [
      ['prussia', 'Prussia', 20.283, 1858, 's', [3, 1, 4, 2], 'Its king was William I. Bismarck led its government from 1862. The states that it annexed in 1866 count as part of Prussia after that. It also held the Rhineland in the west, which this sketch leaves out.'],
      ['schleswig', 'Schleswig-Holstein', 1.045, 1866, 'w', [1, 1, 2, 1], 'Prussia and Austria took it from Denmark in 1864 and ran it together. Quarrels over it helped start the war of 1866, and then Prussia kept it all.'],
      ['hanover', 'Hanover', 1.961, 1866, 'w', [1, 2, 2, 1], 'It sided with Austria in 1866. Prussia won and removed its king.'],
      ['hessenassau', 'Hesse-Nassau', 1.4, 1866, 'w', [1, 3, 2, 1], 'Prussia made this province from Hesse-Kassel, Nassau and Frankfurt, which had all sided with Austria.'],
      ['small', 'Small states', 3.215, 1867, 'v', [3, 3, 2, 1], 'The small northern states and port cities joined Prussia’s North German Confederation in 1867.'],
      ['saxony', 'Saxony', 2.556, 1867, 'v', [5, 3, 2, 1], 'It fought for Austria in 1866. It kept its king but had to join the North German Confederation.'],
      ['alsace', 'Alsace-Lorraine', 1.55, 1871, 'w', [1, 4, 1, 2], 'Germany took it from France in 1871. France never accepted the loss.'],
      ['baden', 'Baden and Hesse', 2.315, 1871, 'v', [2, 4, 1, 2], 'They signed treaties to join during the war with France.'],
      ['wurttemberg', 'Württem-berg', 1.819, 1871, 'v', [3, 4, 1, 2], 'It signed a treaty to join during the war with France.'],
      ['bavaria', 'Bavaria', 4.915, 1871, 'v', [4, 4, 3, 2], 'It was large, Catholic and wary of Prussia. The war with France brought it in, and it kept some special rights.'],
    ],
    events: { 1858: 'The German Confederation joins the states loosely, with Austria at its head.', 1862: 'Bismarck becomes prime minister of Prussia.', 1864: 'Prussia and Austria beat Denmark.', 1866: 'Prussia beats Austria in seven weeks and annexes much of the north.', 1867: 'The North German Confederation begins, led by Prussia.', 1870: 'France declares war after Bismarck shortens and publishes the Ems telegram.', 1871: 'The German Empire is proclaimed at Versailles, without Austria.' },
  },
};
Object.values(NATIONS).forEach((n) => { n.states = n.states.map(([id, name, people, year, how, at, note]) => ({ id, name, people, year, how, at, note })); });

/** People joined by the end of a year (millions), the leader's share of them, and the share of all the people who end up inside. Prussia annexed its 1866 gains, so they count as Prussia. */
export function joined(nation, year) {
  const { states } = NATIONS[nation];
  const sum = (list) => list.reduce((a, s) => a + s.people, 0);
  const inside = states.filter((s) => s.year <= year);
  return { people: sum(inside), done: sum(inside) / sum(states), leader: sum(inside.filter((s) => s.how === 's' || (nation === 'germany' && s.year === 1866))) / sum(inside), now: inside.filter((s) => s.year === year && s.how !== 's') };
}
export const eventOf = (nation, year) => {
  const { events } = NATIONS[nation];
  const last = Math.max(...Object.keys(events).map(Number).filter((y) => y <= year));
  return { year: last, text: events[last] };
};
const FILL = { s: 'bg-primary-500 text-base-950', w: 'bg-warning-500 text-base-950', v: 'bg-info-500 text-base-950' };
const HOW = { w: 'joined after a war', v: 'joined by a vote or treaty' };
const pct = (x) => `${Math.round(x * 100)}%`;

export default function UnificationLab() {
  const [nation, setNation] = useState('italy');
  const [pick, setPick] = useState('sicilies');
  const [t, setT] = useState(1860);
  const play = usePlay(t, setT, { min: 1858, max: 1871, seconds: 16 });
  const year = Math.round(t);
  const n = NATIONS[nation];
  const now = joined(nation, year);
  const event = eventOf(nation, year);
  const x = n.states.find((s) => s.id === pick) || n.states[0];
  const status = (s) => (s.how === 's' ? 'led the unification' : year >= s.year ? `${HOW[s.how]}, ${s.year}` : 'still outside');
  return (
    <SimCard title="How were Italy and Germany put together?">
      <Picker label="Country" list={Object.entries(NATIONS).map(([id, k]) => ({ id, label: k.label }))} id={nation} onPick={(id) => { setNation(id); setPick(id === 'italy' ? 'sicilies' : 'bavaria'); }} />
      <div className="mx-auto grid max-w-md auto-rows-[3.25rem] grid-cols-6 gap-1" role="radiogroup" aria-label="States">
        {n.states.map((s) => (
          <button key={s.id} type="button" role="radio" aria-checked={x.id === s.id} onClick={() => setPick(s.id)} aria-label={`${s.name}: ${status(s)}`}
            style={{ gridColumn: `${s.at[0]} / span ${s.at[2]}`, gridRow: `${s.at[1]} / span ${s.at[3]}` }}
            className={`${year >= s.year ? FILL[s.how] : 'border border-border-strong bg-base-800 text-content-secondary'} min-w-0 rounded-md px-0.5 text-[11px] font-semibold leading-tight transition-colors duration-300 wide:text-xs ${x.id === s.id ? 'ring-2 ring-content-primary' : ''}`}>
            {s.name}
          </button>
        ))}
      </div>
      <Legend items={[['bg-primary-500', `${n.leader}, the leader`], ['bg-warning-500', 'joined after a war'], ['bg-info-500', 'joined by a vote or treaty'], ['border border-border-strong bg-base-800', 'still outside']]} />
      <Slider label="Year" value={t} text={String(year)} min={1858} max={1871} step={1} onChange={setT} play={play} />
      <Readout playing={play.playing} rows={[
        ['People inside', `${num(now.people, 1)} million`],
        [`Share of ${n.label}’s people`, pct(now.done)],
        [`${n.leader}’s share of those inside`, pct(now.leader)],
        [`People in ${x.name.replace('m-b', 'mb')}`, `${num(x.people, 1)} million`],
      ]}>
        <p><span className="font-semibold text-content-primary">{event.year}:</span> {event.text}</p>
        <p><span className="font-semibold text-content-primary">{x.name.replace('m-b', 'mb')}</span> ({status(x)}): {x.note}</p>
      </Readout>
      <p className="mt-2 text-caption text-content-muted">Tap a state. The map is a simple sketch, not to scale. Italy’s numbers are from counts between 1852 and 1871, and Germany’s are from the 1871 census.</p>
    </SimCard>
  );
}
