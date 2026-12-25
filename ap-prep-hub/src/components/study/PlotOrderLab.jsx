import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider } from './plot';

// The order events happen against the order a novel tells them, and the questions each order raises.
// AP English Literature Unit 6 (STR-1.X–Y, skills 3.A and 3.B). Original to Apex.
// parts are in page order; `when` is the part's place in time order, 1 = earliest.
const TELLERS = {
  Walton: ['fill-accent-500', 'bg-accent-500'], Victor: ['fill-primary-500', 'bg-primary-500'], 'the creature': ['fill-warning-500', 'bg-warning-500'],
  Nick: ['fill-primary-500', 'bg-primary-500'], Jordan: ['fill-accent-500', 'bg-accent-500'], 'Gatsby, through Nick': ['fill-warning-500', 'bg-warning-500'],
};
export const BOOKS = {
  frankenstein: {
    label: 'Frankenstein',
    parts: [
      { when: 10, by: 'Walton', name: 'A stranger on the ice', note: 'In medias res: the book opens near the end of the action.' },
      { when: 1, by: 'Victor', name: 'Victor’s childhood', note: 'A flashback begins. It will last for most of the book.' },
      { when: 2, by: 'Victor', name: 'The creature wakes', note: 'Victor runs away, so the reader loses sight of the creature too.' },
      { when: 6, by: 'Victor', name: 'William dies, Justine hangs', note: 'Victor suspects the creature, but nobody has seen the crime.' },
      { when: 3, by: 'the creature', name: 'The creature learns to speak', note: 'A flashback inside the flashback. The story jumps back to its first days.' },
      { when: 4, by: 'the creature', name: 'The cottagers drive him out', note: 'You already know a child will die. That makes this kindness and rejection tense.' },
      { when: 5, by: 'the creature', name: 'He meets William', note: 'The same murder again, now from the one who did it.' },
      { when: 7, by: 'Victor', name: 'He asks for a companion', note: 'The jump is over. From here the plot moves forward.' },
      { when: 8, by: 'Victor', name: 'Clerval and Elizabeth die', note: 'The creature’s threat about the wedding night foreshadows this.' },
      { when: 9, by: 'Victor', name: 'The chase north', note: 'Victor’s story catches up with the opening scene.' },
      { when: 11, by: 'Walton', name: 'Victor dies on the ship', note: 'Back in the frame. Walton now has to judge what he heard.' },
    ],
    questions: [
      { q: 'Why is this man out on the ice?', from: 0, to: 9 },
      { q: 'What became of the creature?', from: 2, to: 4 },
      { q: 'Who hid the picture in Justine’s dress?', from: 3, to: 6 },
      { q: 'Will Victor make a companion for him?', from: 7, to: 8 },
    ],
  },
  gatsby: {
    label: 'The Great Gatsby',
    parts: [
      { when: 9, by: 'Nick', name: 'Nick looks back', note: 'He is home, and it is all over. His hints about Gatsby foreshadow the end.' },
      { when: 3, by: 'Nick', name: 'A man reaches for a green light', note: 'The story of the summer starts with something Nick can’t explain.' },
      { when: 4, by: 'Nick', name: 'Parties and rumors', note: 'Guests guess that Gatsby is a killer or a spy. Nick lets the rumors stand.' },
      { when: 2, by: 'Jordan', name: 'Daisy and an officer, 1917', note: 'Flashback, told by Jordan. It changes what the green light meant.' },
      { when: 5, by: 'Nick', name: 'Daisy comes to tea', note: 'You now know how long Gatsby has waited, so an awkward tea is full of tension.' },
      { when: 1, by: 'Gatsby, through Nick', name: 'James Gatz renames himself', note: 'Flashback to the earliest event. Nick says he heard it “very much later” and moved it here.' },
      { when: 6, by: 'Nick', name: 'The hotel and the car', note: 'The plot runs forward without a break. The pace speeds up.' },
      { when: 7, by: 'Nick', name: 'Gatsby is shot', note: 'The ending that the first chapter hinted at.' },
      { when: 8, by: 'Nick', name: 'The funeral', note: 'Almost nobody comes. Then Nick goes home, to where the book began.' },
    ],
    questions: [
      { q: 'What happened to Gatsby?', from: 0, to: 7 },
      { q: 'What was he reaching for?', from: 1, to: 3 },
      { q: 'Who is Gatsby, really?', from: 2, to: 5 },
      { q: 'Can he win Daisy back?', from: 4, to: 6 },
    ],
  },
};
/** Part indexes in the order they are read: as printed, or by time. */
export const reading = (book, byTime) => {
  const idx = book.parts.map((_, i) => i);
  return byTime ? idx.sort((a, b) => book.parts[a].when - book.parts[b].when) : idx;
};
/** A question's state at each step: '' not raised, 'open', 'answered', or 'known' when the answer comes first. */
export const states = ({ from, to }, order) => {
  const [r, a] = [order.indexOf(from), order.indexOf(to)];
  return order.map((_, k) => (a < r ? (k >= a ? 'known' : '') : k < r ? '' : k < a ? 'open' : 'answered'));
};
const LOOK = { '': 'bg-base-750', open: 'bg-warning-500', answered: 'bg-success-500', known: 'bg-info-500' };
const SAY = { '': 'not raised yet', open: 'open', answered: 'answered', known: 'known in advance' };

export default function PlotOrderLab({ preset = 'frankenstein' }) {
  const [id, setId] = useState(BOOKS[preset] ? preset : 'frankenstein');
  const [mode, setMode] = useState('page');
  const [k, setK] = useState(0);
  const book = BOOKS[id];
  const order = reading(book, mode === 'time');
  const last = order.length - 1;
  const part = book.parts[order[k]];
  const x = (i) => 30 + (i * 276) / last;
  const y = (i) => 150 - ((book.parts[order[i]].when - 1) * 124) / last;
  const pts = order.map((_, i) => `${x(i)},${y(i)}`);
  const rows = book.questions.map((q) => ({ q: q.q, s: states(q, order) }));
  const open = rows.filter(({ s }) => s[k] === 'open').length;
  const spoiled = rows.filter(({ s }) => s[k] === 'known' && s[k - 1] !== 'known');
  const note = mode === 'page' ? part.note
    : spoiled.length ? `In time order you learn this before you have a reason to ask “${spoiled[0].q}”`
      : k === last ? `Read in time order, ${rows.filter(({ s }) => s[last] === 'known').length} of the ${rows.length} questions never came up. The events are the same.`
        : 'In time order, nothing here points forward or back.';
  return (
    <SimCard title="Told out of order">
      <Picker label="Novel" list={Object.entries(BOOKS).map(([b, { label }]) => ({ id: b, label }))} id={id} onPick={(b) => { setId(b); setK(0); }} />
      <Picker label="Order" list={[{ id: 'page', label: 'As the book tells it' }, { id: 'time', label: 'In time order' }]} id={mode} onPick={(m) => { setMode(m); setK(0); }} />
      <Slider label={`Part ${k + 1} of ${order.length}`} value={k} text={part.name} min={0} max={last} step={1} onChange={setK} />
      <svg viewBox="0 0 320 196" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`Part ${k + 1}, ${part.name}, is number ${part.when} of ${order.length} in time order.`}>
        <line x1="18" x2="314" y1="176" y2="176" className="stroke-border-strong" />
        <line x1="18" x2="18" y1="14" y2="176" className="stroke-border-strong" />
        <text x="22" y="12" fontSize="11" className="fill-content-muted">happens later</text>
        <text x="22" y="173" fontSize="11" className="fill-content-muted">earlier</text>
        <text x="314" y="191" fontSize="11" textAnchor="end" className="fill-content-muted">{mode === 'page' ? 'order in the book' : 'order it happened'}</text>
        <polyline points={pts.join(' ')} fill="none" strokeDasharray="3 4" className="stroke-border-strong" />
        <polyline points={pts.slice(0, k + 1).join(' ')} fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-content-secondary" />
        {order.map((p, i) => (
          <circle key={p} cx={x(i)} cy={y(i)} r={i === k ? 8 : 5} strokeWidth="2" className={`${TELLERS[book.parts[p].by][0]} ${i === k ? 'stroke-content-primary' : 'stroke-base-850'} ${i > k ? 'opacity-30' : ''}`} />
        ))}
      </svg>
      <Legend items={[...new Set(book.parts.map((p) => p.by))].map((b) => [TELLERS[b][1], `told by ${b}`])} />
      <p className="mt-4 text-body-sm font-semibold text-content-primary">What the reader is wondering</p>
      <ul className="mt-2 space-y-3">
        {rows.map(({ q, s }) => (
          <li key={q}>
            <p className="flex justify-between gap-3 text-body-sm text-content-secondary"><span>{q}</span><span className="shrink-0 text-content-primary">{SAY[s[k]]}</span></p>
            <div className="mt-1 flex gap-1" aria-hidden="true">
              {s.map((v, i) => <span key={i} className={`h-2.5 flex-1 rounded-sm ${LOOK[i > k ? '' : v]}`} />)}
            </div>
          </li>
        ))}
      </ul>
      <Readout rows={[['Place in the book', mode === 'page' ? `${k + 1} of ${order.length}` : `${order[k] + 1} of ${order.length}`], ['Place in time', `${part.when} of ${order.length}`], ['Open questions', open]]}>
        <p aria-live="polite">{note}</p>
      </Readout>
    </SimCard>
  );
}
