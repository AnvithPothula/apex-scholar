import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

// Swap one or two words in a famous line and see what each word suggests (AP Lit FIG-1.L–N). Original to Apex; the poems are in the public domain.
// Each option: [word, what it suggests, attitude from −2 (hostile) to 2 (admiring)]. The poet's word comes first.
export const LINES = [
  {
    id: 'dunbar', label: 'Dunbar', from: 'Paul Laurence Dunbar, “We Wear the Mask”', about: 'the mask', text: 'We wear the mask that [0] and [1]',
    slots: [
      [['grins', 'A grin can be fixed and forced. It shows teeth, and it may not be happy.', -1], ['smiles', 'A smile sounds warm and real, so the mask seems friendly.', 1], ['shines', 'The word is about beauty and says nothing about feeling.', 1]],
      [['lies', 'It accuses the mask of deceiving people. It can also mean to lie over something, like a cover.', -2], ['hides', 'It says that something is covered, but blames no one.', -1], ['helps', 'It makes the mask a friend, and the pain is gone.', 2]],
    ],
    note: 'Together, “grins” and “lies” make a cheerful face sound dishonest. That tension is the whole poem in one line.',
  },
  {
    id: 'whitman', label: 'Whitman', from: 'Walt Whitman, “When I Heard the Learn’d Astronomer”', about: 'the night sky', text: '[0] in [1] silence at the stars',
    slots: [
      [['Look’d up', 'A plain, open action. The speaker simply receives what he sees.', 1], ['Stared', 'It adds shock or effort.', 0], ['Glanced', 'It is quick and careless, as if the stars hardly matter.', -1]],
      [['perfect', 'Nothing is missing. It also answers the lecture: here is something complete without numbers.', 2], ['total', 'It measures the silence but doesn’t praise it.', 0], ['awkward', 'The silence becomes a problem between people.', -2]],
    ],
    note: '“Perfect” is a judgment, not a measurement. After a lecture full of figures, that choice shows what the speaker values.',
  },
  {
    id: 'dickinson', label: 'Dickinson', from: 'Emily Dickinson, “Because I could not stop for Death”', about: 'Death', text: 'He [0] stopped for me',
    slots: [
      [['kindly', 'Death is a polite gentleman. The calm word understates something frightening.', 2], ['suddenly', 'Death becomes a shock, as people usually describe it.', -1], ['finally', 'It suggests that the speaker was waiting and tired.', 0]],
    ],
    note: 'One adverb decides who Death is in this poem. “Kindly” turns an ending into a visit.',
  },
  {
    id: 'donne', label: 'Donne', from: 'John Donne, “The Sun Rising”', about: 'the sun', text: '[0] old fool, [1] Sun',
    slots: [
      [['Busy', 'A busybody pushes into other people’s lives.', -2], ['Bright', 'It is a compliment, so “fool” becomes a joke between friends.', 1], ['Poor', 'It adds pity.', 0]],
      [['unruly', 'It describes a badly behaved child. The speaker talks down to the most powerful thing in the sky.', -2], ['golden', 'This is the usual praise for the sun.', 2], ['tired', 'It makes the sun weak, not rude.', 0]],
    ],
    note: 'The insults are bold and funny because of their target. They show a lover who thinks that his bedroom matters more than the sun.',
  },
];
const SCALE = ['Hostile', 'Critical', 'Neutral', 'Warm', 'Admiring'];

/** The line with the chosen words, what they suggest, and the attitude they add up to. Exported for tests. */
export function read(line, picks) {
  const chosen = line.slots.map((s, i) => s[picks[i]]);
  const mean = chosen.reduce((n, c) => n + c[2], 0) / chosen.length;
  return {
    parts: line.text.split(/\[(\d)\]/).map((t, i) => (i % 2 ? { slot: Number(t), text: chosen[t][0] } : { text: t })).filter((p) => p.text),
    chosen,
    attitude: SCALE[Math.round(mean + 1e-9) + 2],
    original: picks.every((k) => k === 0),
  };
}

export default function WordSwapLab() {
  const [id, setId] = useState('dunbar');
  const [picks, setPicks] = useState([0, 0]);
  const line = LINES.find((l) => l.id === id);
  const now = read(line, picks.slice(0, line.slots.length));
  return (
    <SimCard title="Swap a word">
      <p className="mb-3 text-body-sm text-content-secondary">Change a word and see how the line’s attitude changes. The poet’s own words come first.</p>
      <Picker label="Poem" list={LINES} id={id} onPick={(n) => { setId(n); setPicks([0, 0]); }} />
      <p className="rounded border border-border bg-base-900 px-3 py-5 text-center text-body-lg text-content-primary" aria-live="polite">
        {now.parts.map((p, i) => (p.slot === undefined ? <React.Fragment key={i}>{p.text}</React.Fragment> : <strong key={i} className="text-primary-400">{p.text}</strong>))}
      </p>
      <p className="mt-1 text-center text-caption text-content-muted">{line.from}</p>
      {line.slots.map((s, i) => (
        <div key={`${id}${i}`} className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label={line.slots.length > 1 ? `Word ${i + 1}` : 'Word'}>
          {s.map(([w], k) => <button key={w} type="button" role="radio" aria-checked={picks[i] === k} onClick={() => setPicks(picks.map((v, j) => (j === i ? k : v)))} className={btn(picks[i] === k)}>{w}</button>)}
        </div>
      ))}
      <Readout rows={[[`Attitude toward ${line.about}`, now.attitude], ['Version', now.original ? 'the poet’s line' : 'your line']]}>
        {now.chosen.map(([w, why]) => <p key={w}><strong className="text-content-primary">{w}:</strong> {why}</p>)}
        {now.original && <p>{line.note}</p>}
      </Readout>
    </SimCard>
  );
}
