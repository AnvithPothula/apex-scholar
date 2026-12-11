import React, { useState } from 'react';

// Shakespeare's Sonnets 18 and 130 (1609), public domain. Line indexes are 0-based.
export const POEMS = {
  s18: {
    title: 'Sonnet 18',
    lines: [
      "Shall I compare thee to a summer's day?",
      'Thou art more lovely and more temperate:',
      'Rough winds do shake the darling buds of May,',
      "And summer's lease hath all too short a date;",
      'Sometime too hot the eye of heaven shines,',
      'And often is his gold complexion dimm\'d;',
      'And every fair from fair sometime declines,',
      "By chance or nature's changing course untrimm'd;",
      'But thy eternal summer shall not fade,',
      "Nor lose possession of that fair thou ow'st;",
      "Nor shall death brag thou wander'st in his shade,",
      "When in eternal lines to time thou grow'st:",
      'So long as men can breathe or eyes can see,',
      'So long lives this, and this gives life to thee.',
    ],
    shift: 8,
    signal: 'The word "But", at the start of line 9, where a sonnet often turns (a structural signal too).',
    before: 'Lines 1–8: real summer falls short. It is windy, too short, too hot or clouded, and every beautiful thing fades.',
    after: 'Lines 9–14: the beloved\'s "eternal summer shall not fade," because this poem will keep it alive.',
    near: { 12: 'The closing couplet explains how the promise works (the poem lasts as long as readers do), but the turn to that promise comes earlier.' },
  },
  s130: {
    title: 'Sonnet 130',
    lines: [
      "My mistress' eyes are nothing like the sun;",
      "Coral is far more red than her lips' red;",
      'If snow be white, why then her breasts are dun;',
      'If hairs be wires, black wires grow on her head.',
      "I have seen roses damask'd, red and white,",
      'But no such roses see I in her cheeks;',
      'And in some perfumes is there more delight',
      'Than in the breath that from my mistress reeks.',
      'I love to hear her speak, yet well I know',
      'That music hath a far more pleasing sound;',
      'I grant I never saw a goddess go;',
      'My mistress, when she walks, treads on the ground:',
      'And yet, by heaven, I think my love as rare',
      'As any she belied with false compare.',
    ],
    shift: 12,
    signal: 'The words "And yet", opening the final couplet (a structural signal too).',
    before: 'Lines 1–12: one by one, her eyes, lips, skin, hair, breath, voice and walk fail to match the usual poetic comparisons.',
    after: 'Lines 13–14: he loves her as much as any woman flattered with false comparisons. The list was mocking the clichés, not her.',
    near: {
      5: '"But" here continues the pattern: roses are lovelier than her cheeks. It\'s a contrast inside the list, not a turn away from it.',
      8: '"yet" here is a small contrast inside the pattern: he loves her voice, but music sounds better. The big turn is still to come.',
    },
  },
};

/** 'shift' for the turning line, 'near' for a tempting decoy, otherwise 'none'. Exported for tests. */
export const judge = (poem, i) => (i === poem.shift ? 'shift' : poem.near[i] ? 'near' : 'none');

const btn = 'px-3 py-1.5 rounded border text-body-sm';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';

export default function ShiftFinder() {
  const [key, setKey] = useState('s18');
  const [pick, setPick] = useState(null);
  const poem = POEMS[key];
  const result = pick === null ? null : judge(poem, pick);
  const found = result === 'shift';

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Find the shift</p>
      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Poem">
        {Object.entries(POEMS).map(([k, p]) => (
          <button key={k} type="button" role="radio" aria-checked={key === k} onClick={() => { setKey(k); setPick(null); }}
            className={`${btn} ${key === k ? on : off}`}>{p.title}</button>
        ))}
      </div>
      <p className="text-body-sm text-content-secondary mb-3">Tap the line where the poem turns: where its focus or attitude changes direction.</p>

      <ol className="space-y-1 mb-3">
        {poem.lines.map((l, i) => {
          const tone = i === pick
            ? (found ? 'border-success-500 bg-success-900/30' : 'border-warning-500 bg-warning-900/30')
            : found && i > poem.shift ? 'border-transparent bg-primary-900/20' : 'border-transparent hover:bg-base-800';
          return (
            <li key={i}>
              {found && i === poem.shift && <div className="border-t-2 border-dashed border-primary-500 my-1" aria-hidden="true" />}
              <button type="button" onClick={() => setPick(i)} aria-pressed={i === pick}
                className={`w-full text-left flex gap-3 rounded border px-2 py-1 ${tone}`}>
                <span className="font-mono text-caption text-content-muted w-5 shrink-0 pt-0.5 text-right">{i + 1}</span>
                <span className="font-serif text-body-sm text-content-primary">{l}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="text-caption text-content-muted mb-3">William Shakespeare, {poem.title} (1609).</p>

      <div aria-live="polite">
        {result === 'shift' && (
          <div className="rounded border border-success-500 bg-success-900/30 p-3 text-body-sm text-content-primary space-y-1">
            <p className="font-semibold">Yes: the turn comes at line {poem.shift + 1}.</p>
            <p><span className="font-semibold">Signal:</span> {poem.signal}</p>
            <p><span className="font-semibold">Before:</span> {poem.before}</p>
            <p><span className="font-semibold">After:</span> {poem.after}</p>
          </div>
        )}
        {result === 'near' && (
          <p className="rounded border border-warning-500 bg-warning-900/30 p-3 text-body-sm text-content-primary">Close, but not the main turn. {poem.near[pick]}</p>
        )}
        {result === 'none' && (
          <p className="rounded border border-warning-500 bg-warning-900/30 p-3 text-body-sm text-content-primary">
            No turn here: line {pick + 1} continues what came before it. Look for a word ("but", "yet"), punctuation or a structural break that starts something new.
          </p>
        )}
      </div>
    </div>
  );
}
