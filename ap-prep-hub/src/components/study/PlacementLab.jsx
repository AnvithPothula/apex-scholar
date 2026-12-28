import React, { useState } from 'react';
import { Picker, Readout, SimCard } from './plot';

// Move one modifier through a sentence and see which facts the new sentence still allows. AP English
// Language Unit 8 (STL-1.S, skill 7.B). Original to Apex.
// `words` is the sentence without the modifier. A slot is [the index it goes before, what it modifies, meaning].
// `facts` pairs a fact with the slots whose sentence it would make false.
export const SENTENCES = [
  {
    id: 'only', label: 'only', modifier: 'only', words: ['the mayor', 'sent', 'letters', 'to the teachers'],
    slots: [
      [0, 'the mayor', 'Nobody but the mayor sent letters to the teachers.'],
      [1, 'sent', 'The mayor sent the letters and did nothing else with them.'],
      [2, 'letters', 'The mayor sent the teachers letters and nothing else.'],
      [3, 'to the teachers', 'The teachers were the only people who got letters.'],
    ],
    facts: [['The principal sent the teachers letters too.', [0]], ['The mayor also read the letters aloud to the teachers.', [1]], ['The mayor sent the teachers flowers too.', [2]], ['The mayor sent letters to the parents too.', [3]]],
  },
  {
    id: 'nearly', label: 'nearly', modifier: 'nearly', words: ['the team', 'lost', 'every game'],
    slots: [
      [1, 'lost', 'They came close to losing each game, but they didn’t lose.'],
      [2, 'every game', 'They lost almost all of their games.'],
    ],
    facts: [['The team won all ten games by one point.', [1]], ['The team lost nine games out of ten.', [0]]],
  },
  {
    id: 'leg', label: 'with a broken leg', modifier: 'with a broken leg', words: ['the vet', 'carried', 'the dog', 'to the car'],
    slots: [
      [1, 'the vet', 'The vet has the broken leg.'],
      [3, 'the dog', 'The dog has the broken leg.'],
      [4, 'to the car', 'Now it sounds as if the car has a broken leg. Readers will guess what you meant, but they have to stop.'],
    ],
    facts: [['The dog is healthy.', [1]], ['The vet can walk normally.', [0]]],
  },
];

/** The sentence with its modifier in one slot, as [text, role] parts, and whether each fact can still be true. */
export function place(s, slot) {
  const [at, target, meaning] = s.slots[slot];
  const parts = s.words.map((w) => [w, w === target ? 'target' : '']);
  parts.splice(at, 0, [s.modifier, 'modifier']);
  parts[0] = [parts[0][0][0].toUpperCase() + parts[0][0].slice(1), parts[0][1]];
  return { parts, target, meaning, facts: s.facts.map(([fact, not]) => [fact, !not.includes(slot)]) };
}

const ROLE = { target: 'border-b-2 border-accent-400 text-content-primary', modifier: 'rounded bg-primary-500 px-1.5 py-0.5 font-semibold text-base-950' };

export default function PlacementLab() {
  const [id, setId] = useState('only');
  const [slot, setSlot] = useState(0);
  const s = SENTENCES.find((x) => x.id === id);
  const p = place(s, slot);
  return (
    <SimCard title="Move the modifier">
      <Picker label="Modifier" list={SENTENCES} id={id} onPick={(k) => { setId(k); setSlot(0); }} />
      <p className="mb-2 text-body-sm text-content-secondary">Put it next to:</p>
      <Picker label="Place" list={s.slots.map(([, target], i) => ({ id: i, label: target }))} id={slot} onPick={setSlot} />
      <p className="rounded border border-border bg-base-900 px-3 py-4 text-center text-body leading-loose text-content-secondary" aria-live="polite">
        {p.parts.map(([w, role], i) => <React.Fragment key={i}>{i ? ' ' : ''}<span className={ROLE[role]}>{w}</span></React.Fragment>)}.
      </p>
      <Readout rows={p.facts.map(([fact, ok]) => [fact, ok ? 'Possible' : 'Ruled out'])}>
        <p>{p.meaning}</p>
        {id === 'only' && <p className="mt-2 text-content-muted">When you speak, your voice can stress the right word. On the page, the position has to do that.</p>}
      </Readout>
    </SimCard>
  );
}
