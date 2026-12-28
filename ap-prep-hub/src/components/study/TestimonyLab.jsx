import React, { useState } from 'react';
import { Picker, SimCard } from './plot';

// What a reader can conclude from one, two or three narrators who contradict each other, using
// Ambrose Bierce's "The Moonlit Road" (Project Gutenberg #4366). AP English Literature Unit 7
// (NAR-1.W skill 4.D; LAN-1.K, LAN-1.V skill 7.D). Original to Apex. Quotations are checked against that text.
export const WITNESSES = [
  { id: '1', name: 'The son', who: 'Joel Hetman Jr., called home after the murder' },
  { id: '2', name: 'The drifter', who: '“Caspar Grattan,” who can’t remember his past' },
  { id: '3', name: 'The victim', who: 'Julia Hetman, speaking through a medium' },
];
// say: what each witness offers. so: the conclusion for each set of statements, as [level, text].
// Levels: 0 open, 1 likely, 2 strong.
export const QUESTIONS = {
  killer: {
    label: 'Who killed Julia?',
    say: {
      1: 'No trace of the assassin was ever found. My father came home that night and discovered her.',
      2: 'In what I call a dream, I came home by night to test my wife. “I strangled her till she died!”',
      3: '“No, I have no knowledge of what it was.” It was dark, and I had crouched in a corner.',
    },
    so: {
      1: [0, 'A stranger, it seems. But you only have the father’s story, passed on by his son.'],
      2: [0, 'He confesses to killing a wife. He can’t say who she was, or even who he is.'],
      3: [0, 'She never saw who it was. She can tell you how she died and no more.'],
      12: [2, 'The night return, the figure in the trees and the dark bedroom all match. “Grattan” is the missing father, and he killed her.'],
      13: [1, 'She heard steps leave, come back and attack. The father was in the house. You may suspect him, but no one says it.'],
      23: [2, 'His dream and her memory fit: a dark room, a corner, hands on a throat. He was her husband, and she doesn’t know it.'],
      123: [2, 'Her husband did it. You know more than the son, who never found out, and more than Julia, who still loves him.'],
    },
  },
  figure: {
    label: 'Who was the man outside?',
    say: {
      1: 'My father saw “the figure of a man” vanish among the trees. He supposed it was someone visiting a servant.',
      2: 'I saw a man steal away and was sure it was my wife’s lover. “Sometimes now I cannot even persuade myself that it was a human being.”',
      3: 'Something climbed the stairs, “slow, hesitant, uncertain,” and then went away as if in fear.',
    },
    so: {
      1: [0, 'Someone who came for a servant, perhaps. That is the father’s guess, not a fact.'],
      2: [0, 'He was sure enough to kill, but now he doubts that he saw a person at all.'],
      3: [0, 'Something came to her door. She calls it “the Thing” and never says what it was.'],
      12: [0, 'This looks like two witnesses who agree. It’s one man, because the son only repeats what his father said.'],
      13: [1, 'Now there are two separate witnesses, so someone or something probably was there. Who it was stays open.'],
      23: [1, 'He sees a figure leave, and she hears one. She was afraid of it, so his idea of a lover falls apart.'],
      123: [1, 'It was real, and it wasn’t her lover. No one can say who it was. The story leaves this gap open on purpose.'],
    },
  },
  road: {
    label: 'Why did the father run?',
    say: {
      1: '“Nothing is there.” I felt only a chill, “as if an icy wind had touched my face.” When I looked back he was gone.',
      2: 'My murdered wife stood in the road, with marks on her throat. Her look was not hate. It was “recognition.”',
      3: 'At last he saw me! I moved forward “smiling and consciously beautiful,” to comfort him.',
    },
    so: {
      1: [0, 'He saw something his son couldn’t see. It might be grief, or illness, or guilt.'],
      2: [0, 'He saw his victim. Whether she was really there, you can’t tell from him.'],
      3: [0, 'He ran from a wife who came in love, and she has no idea why.'],
      12: [1, 'The guilty man saw a ghost, and the innocent one saw an empty road. It could all be in his mind.'],
      13: [1, 'She was there, and only he could see her. Why love should terrify him is still a mystery.'],
      23: [2, 'One meeting, read in two ways. She offers forgiveness he doesn’t know about. He sees a judgment she doesn’t mean.'],
      123: [2, 'Guilt made him misread her. Three people stood on that road, and only the reader understands what happened.'],
    },
  },
};
const LEVEL = [['Still open', 'text-warning-400'], ['Likely', 'text-info-400'], ['Strong', 'text-success-400']];
/** The conclusion for the statements read so far; heard is a list of witness ids. */
export const conclude = (q, heard) => QUESTIONS[q].so[[...heard].sort().join('')] || null;

export default function TestimonyLab() {
  const [q, setQ] = useState('killer');
  const [heard, setHeard] = useState(['1']);
  const flip = (w) => setHeard((h) => (h.includes(w) ? h.filter((i) => i !== w) : [...h, w]));
  const answer = conclude(q, heard);
  return (
    <SimCard title="Three narrators, one murder">
      <Picker label="Question" list={Object.entries(QUESTIONS).map(([id, { label }]) => ({ id, label }))} id={q} onPick={setQ} />
      <p className="mt-4 text-body-sm font-semibold text-content-primary">Which statements have you read?</p>
      <ul className="mt-2 grid gap-2 wide:grid-cols-3">
        {WITNESSES.map(({ id, name, who }) => {
          const on = heard.includes(id);
          return (
            <li key={id} className={`rounded-lg border p-3 ${on ? 'border-primary-500 bg-base-800' : 'border-border'}`}>
              <label className="flex cursor-pointer items-start gap-2">
                <input type="checkbox" checked={on} onChange={() => flip(id)} className="mt-1 h-4 w-4 shrink-0 accent-primary-500" />
                <span>
                  <span className="block text-body-sm font-semibold text-content-primary">{name}</span>
                  <span className="block text-caption text-content-muted">{who}</span>
                </span>
              </label>
              {on && <p className="mt-2 text-body-sm text-content-secondary">{QUESTIONS[q].say[id]}</p>}
            </li>
          );
        })}
      </ul>
      <div className="mt-4 rounded-lg bg-base-800 p-4" aria-live="polite">
        {answer ? (
          <>
            <p className="text-body-sm text-content-secondary">The evidence so far: <strong className={LEVEL[answer[0]][1]}>{LEVEL[answer[0]][0]}</strong></p>
            <p className="mt-1 text-body text-content-primary">{answer[1]}</p>
          </>
        ) : <p className="text-body-sm text-content-secondary">Choose at least one statement.</p>}
      </div>
    </SimCard>
  );
}
