import React, { useState } from 'react';
import { Picker, Readout, SimCard, btn } from './plot';

// Change one punctuation mark in a famous line and see how the reading changes. AP English Literature
// Unit 8 (STR-1.AD, skill 3.C) and, with speeches and an essay, AP English Language Unit 7 (STL-1.N–O).
// Original to Apex; the texts are in the public domain.
// Each option: [button, the line in two parts around the mark, pause 0–3, effect]. The printed version comes first.
export const LINES = [
  {
    id: 'donne', label: 'Donne', from: 'John Donne, “Death, be not proud”', printed: 'the 1633 edition',
    options: [
      ['Comma', ['And death shall be no more,', 'death, thou shalt die.'], 1, 'Only a breath stands between the two halves. Death ends as easily as a sentence goes on.'],
      ['Semicolon', ['And death shall be no more;', 'death, thou shalt die.'], 2, 'Many modern editions print this. The stop is heavier, so the last four words sound like a verdict.'],
      ['Period', ['And death shall be no more.', 'Death, thou shalt die.'], 3, 'Now there are two separate statements. The argument seems finished, and then a threat is added.'],
    ],
    note: 'Editors still disagree about this mark, because the choice changes how large the step from life to eternity feels.',
  },
  {
    id: 'shelley', label: 'Shelley', from: 'Percy Bysshe Shelley, “Ozymandias”', printed: 'the poem',
    options: [
      ['Period', ['Nothing beside remains.', 'Round the decay'], 3, 'Three flat words and a full stop. After the king’s shout, the silence answers him.'],
      ['Comma', ['Nothing beside remains,', 'round the decay'], 1, 'The line slides on into the sand. No silence is left for the reader to notice.'],
      ['Exclamation point', ['Nothing beside remains!', 'Round the decay'], 3, 'The traveler seems to laugh at the king. The irony is explained when it could have been felt.'],
    ],
    note: 'The king’s words end with an exclamation point. The traveler’s end with a period. That contrast is part of the irony.',
  },
  {
    id: 'frost', label: 'Frost', from: 'Robert Frost, “The Road Not Taken”', printed: 'the poem',
    options: [
      ['Dash', ['Two roads diverged in a wood, and I—', 'I took the one less traveled by,'], 2, 'He stops and starts again, as if he is choosing what to say. You may begin to doubt the story.'],
      ['Comma', ['Two roads diverged in a wood, and I,', 'I took the one less traveled by,'], 1, 'The repeated “I” sounds proud and sure. The hesitation has gone.'],
      ['No mark', ['Two roads diverged in a wood, and I', 'took the one less traveled by,'], 0, 'This is a plain report. Nothing shows that he is thinking about how to tell it.'],
    ],
    note: 'The dash comes exactly where the speaker turns a choice between two similar roads into a story about himself.',
  },
  {
    id: 'shakespeare', label: 'Shakespeare', from: 'William Shakespeare, Sonnet 73', printed: 'the poem',
    options: [
      ['Commas', ['When yellow leaves, or none, or few,', 'do hang'], 1, 'He keeps correcting himself. In one line the tree is yellow, then bare, then almost bare.'],
      ['No marks', ['When yellow leaves or none or few', 'do hang'], 0, 'It becomes a list of amounts. The mind no longer stumbles.'],
      ['Dashes', ['When yellow leaves—or none—or few—', 'do hang'], 2, 'Each stop is dramatic. The quiet sadness turns into something closer to a cry.'],
    ],
    note: 'The small pauses make you see the leaves fall. The line does what it describes.',
  },
];
export const PROSE = [
  {
    id: 'douglass', label: 'Douglass', from: 'Frederick Douglass, “What to the Slave Is the Fourth of July?” (1852)', printed: 'the printed speech',
    options: [
      ['Comma', ['You may rejoice,', 'I must mourn.'], 1, 'Most teachers would mark this as a comma splice. Here it works: the two lives stand side by side with almost nothing between them.'],
      ['Semicolon', ['You may rejoice;', 'I must mourn.'], 2, 'This is the standard form. It is balanced and calm, and some of the shock is gone.'],
      ['Period', ['You may rejoice.', 'I must mourn.'], 3, 'Now there are two separate facts. The listener has to make the connection.'],
    ],
    note: 'A writer can break a convention on purpose. In a timed essay, use the semicolon.',
  },
  {
    id: 'lincoln', label: 'Lincoln: war', from: 'Abraham Lincoln, Second Inaugural Address (1865)', printed: 'the printed speech',
    options: [
      ['Period', ['… rather than let it perish.', 'And the war came.'], 3, 'After a long, balanced sentence, four short words stand alone. Nobody in the sentence starts the war. It simply comes.'],
      ['Comma', ['… rather than let it perish,', 'and the war came.'], 1, 'The war becomes the tail of a long sentence. A listener could almost miss it.'],
      ['Dash', ['… rather than let it perish—', 'and the war came.'], 2, 'The war arrives as a sudden event. It sounds more dramatic and less solemn.'],
    ],
    note: 'The period makes the shortest sentence in the paragraph carry the heaviest fact.',
  },
  {
    id: 'hope', label: 'Lincoln: hope', from: 'Abraham Lincoln, Second Inaugural Address (1865)', printed: 'the printed speech',
    options: [
      ['Dashes', ['Fondly do we hope—fervently do we pray—', 'that this mighty scourge of war may speedily pass away.'], 2, 'The prayer breaks into the sentence and stands out. It sounds urgent.'],
      ['Commas', ['Fondly do we hope, fervently do we pray,', 'that this mighty scourge of war may speedily pass away.'], 1, 'Hope and prayer run together smoothly. Neither one is stressed.'],
      ['Parentheses', ['Fondly do we hope (fervently do we pray)', 'that this mighty scourge of war may speedily pass away.'], 1, 'Now the prayer sounds like an aside, as if it mattered less.'],
    ],
    note: 'Dashes, commas and parentheses can all set off the same words. They differ in how much attention they ask for.',
  },
  {
    id: 'thoreau', label: 'Thoreau', from: 'Henry David Thoreau, “Walden” (1854)', printed: 'the book',
    options: [
      ['Exclamation point', ['Simplicity, simplicity, simplicity!', 'I say, let your affairs be as two or three …'], 3, 'He sounds like a preacher or a man shouting across a field. The advice that follows is an order.'],
      ['Period', ['Simplicity, simplicity, simplicity.', 'I say, let your affairs be as two or three …'], 3, 'The same words turn quiet. He could be thinking aloud.'],
      ['Colon', ['Simplicity, simplicity, simplicity:', 'I say, let your affairs be as two or three …'], 2, 'The colon promises an explanation. The first words become a heading for the advice.'],
    ],
    note: 'One exclamation point is a choice. Three on every page would be a habit, and readers would stop hearing them.',
  },
];
const PAUSE = ['none', 'a breath', 'a held breath', 'a full stop'];
/** Share of the voice line that is silent, in percent. */
export const silence = (pause) => pause * 9;

export default function PunctuationLab({ lines = LINES }) {
  const [id, setId] = useState(lines[0].id);
  const [k, setK] = useState(0);
  const line = lines.find((l) => l.id === id);
  const [, parts, pause, effect] = line.options[k];
  const share = parts[0].length / (parts[0].length + parts[1].length);
  return (
    <SimCard title="Change the punctuation">
      <p className="mb-3 text-body-sm text-content-secondary">Read the line aloud, change the mark, and read it again.</p>
      <Picker label="Line" list={lines} id={id} onPick={(n) => { setId(n); setK(0); }} />
      <p className="rounded border border-border bg-base-900 px-3 py-5 text-center text-body-lg text-content-primary" aria-live="polite">
        {parts[0]} <span className="block">{parts[1]}</span>
      </p>
      <p className="mt-1 text-center text-caption text-content-muted">{line.from}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Punctuation">
        {line.options.map(([name], i) => <button key={name} type="button" role="radio" aria-checked={k === i} onClick={() => setK(i)} className={btn(k === i)}>{name}</button>)}
      </div>
      <div className="mt-4 flex h-3 items-center" aria-hidden="true">
        <span className="h-3 rounded-sm bg-primary-500 transition-all" style={{ width: `${share * (100 - silence(pause))}%` }} />
        <span className="transition-all" style={{ width: `${silence(pause)}%` }} />
        <span className="h-3 flex-1 rounded-sm bg-primary-500" />
      </div>
      <p className="mt-1 text-caption text-content-muted">The bar is your voice. The gap is the silence.</p>
      <Readout rows={[['Pause', PAUSE[pause]], ['Version', k === 0 ? line.printed : 'a changed line']]}>
        <p>{effect}</p>
        {k === 0 && <p className="mt-2">{line.note}</p>}
      </Readout>
    </SimCard>
  );
}
