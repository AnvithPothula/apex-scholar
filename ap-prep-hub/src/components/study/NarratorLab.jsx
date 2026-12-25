import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

// One event, four narrators, two attitudes (AP Lit NAR-1.J–O): what changes
// when the distance or the tone changes. Words in [brackets] carry the attitude.

export const NARRATORS = [
  {
    id: 'child', label: 'The child, now',
    rows: ['Right beside him', 'As it happens', 'His grandchild', 'Strong'],
    warm: 'Grandpa turns the key [gently], twice, the way he always does. The [dear old] bell gives one last ring. Then he puts the key in my hand and [smiles].',
    cold: 'Grandpa [jerks] the key around, twice, the way he always does. The [stupid] bell gives one last clank. Then he [dumps] the key in my hand.',
    note: 'This narrator is a character who describes events as they occur. A child can tell us what happens but may not see what it means.',
  },
  {
    id: 'later', label: 'The child, 40 years on',
    rows: ['Was beside him', 'Forty years later', 'His grandchild', 'Strong, with time to reflect'],
    warm: 'I was nine the evening my grandfather closed the shop, and I did not understand. He locked the door as [tenderly] as he would have closed a book. The key he gave me is on my desk now, my most [treasured] possession.',
    cold: 'I was nine the evening my grandfather closed the shop, and I did not understand. He locked the door as [coldly] as he did everything. The [worthless] key he gave me has sat in a drawer ever since.',
    note: 'This narrator is a character who recalls events. Distance in time lets the narrator judge the past, and memory may have changed it.',
  },
  {
    id: 'stranger', label: 'A stranger outside',
    rows: ['Across the street', 'As it happens', 'None', 'Slight'],
    warm: 'An old man locks the door of a [charming] little shop. He bends down, [patiently], and gives something to the child beside him. They walk away.',
    cold: 'An old man locks the door of a [shabby] little shop. He bends down, [stiffly], and [thrusts] something at the child beside him. They walk away.',
    note: 'This narrator can report only what is visible from outside: not that the man is the child’s grandfather, nor that the shop is closing for good.',
  },
  {
    id: 'mind', label: 'Inside the child’s mind',
    rows: ['Inside a thought', 'As it happens', 'His grandchild', 'Strong and unsorted'],
    warm: 'the key, twice, always twice, and the bell, [sweet silly] bell, who will hear it now, and his hand, [warm], smelling of oranges, the Saturday oranges, will there be Saturdays, and now the key in my palm [like a secret]',
    cold: 'the key, twice, why twice, he takes so long, and that [horrible] bell, good, no more bell, and his hand, [rough], like that day at the station, I said I was sorry, and now the key, [heavy], I never asked for it',
    note: 'This is stream of consciousness: thoughts run on without a pause, and one leads to the next by association. We learn about oranges or a day at the station that no other narrator mentions.',
  },
];
export const TONES = [{ id: 'warm', label: 'Warm' }, { id: 'cold', label: 'Cold' }];
const ROWS = ['Physical distance', 'Distance in time', 'Relationship', 'Emotional investment'];

/** The passage split into plain and tone-carrying parts. Exported for tests. */
export function passage(who, tone) {
  const text = NARRATORS.find((n) => n.id === who)[tone];
  return text.split(/[[\]]/).map((t, i) => ({ text: t, tone: i % 2 === 1 })).filter((p) => p.text);
}

export default function NarratorLab() {
  const [who, setWho] = useState('child');
  const [tone, setTone] = useState('warm');
  const [show, setShow] = useState(false);
  const n = NARRATORS.find((x) => x.id === who);
  return (
    <SimCard title="Who tells the story?">
      <p className="text-body-sm text-content-secondary mb-3">The event never changes: an old man locks his shop for the last time and gives a child the key.</p>
      <Picker label="Narrator" list={NARRATORS} id={who} onPick={setWho} />
      <p className="text-body-sm text-content-secondary mt-3 mb-1.5">Attitude</p>
      <Picker label="Attitude" list={TONES} id={tone} onPick={setTone} />
      <p className="mt-3 p-3 rounded border border-border bg-base-900 text-body text-content-primary min-h-[9rem]" aria-live="polite">
        {passage(who, tone).map((p) => (p.tone && show
          ? <mark key={p.text} className="bg-warning-900/60 text-warning-400 rounded px-0.5">{p.text}</mark>
          : <React.Fragment key={p.text}>{p.text}</React.Fragment>))}
      </p>
      <button type="button" aria-pressed={show} onClick={() => setShow((s) => !s)} className={`${btn(show)} mt-3`}>{show ? 'Hide the tone words' : 'Show the tone words'}</button>
      <Readout rows={ROWS.map((r, i) => [r, n.rows[i]])}><p>{n.note}</p></Readout>
    </SimCard>
  );
}
