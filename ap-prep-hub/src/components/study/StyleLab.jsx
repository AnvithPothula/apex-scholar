import React, { useState } from 'react';
import { Picker, SimCard } from './plot';

// Say one thing in twelve styles and compare how three audiences take it. AP English Language Unit 8
// (RHS-1.L–N, STL-1.Q, skills 1.B and 7.A). Original to Apex; the library is invented.
const DICTION = [{ id: 'plain', label: 'plain words' }, { id: 'formal', label: 'formal words' }, { id: 'loaded', label: 'loaded words' }];
const SYNTAX = [{ id: 'short', label: 'short sentences' }, { id: 'long', label: 'one long sentence' }];
const VOICE = [{ id: 'we', label: 'we' }, { id: 'they', label: 'they' }];
const kids = { we: 'our kids', they: 'local children' };
const TEXT = {
  plain: {
    short: (v) => `The library is open late. ${v === 'we' ? 'Our kids' : 'Local children'} study there. If the hours are cut, ${v === 'we' ? 'we' : 'they'} lose a quiet place to work.`,
    long: (v) => `Because the library is open late, ${kids[v]} have a quiet place to work, and if the hours are cut, ${v === 'we' ? 'we' : 'they'} will lose it.`,
  },
  formal: {
    short: (v) => `Evening attendance rose 12 percent. Students account for most of it. A reduction in hours would remove a resource that ${v === 'we' ? 'our' : 'many'} households cannot replace.`,
    long: (v) => `Since evening attendance rose 12 percent, largely among students, a reduction in hours would remove a resource that ${v === 'we' ? 'our' : 'many'} households cannot replace.`,
  },
  loaded: {
    short: (v) => `This cut is cruel. It robs ${kids[v]}. Only a heartless council would back it.`,
    long: (v) => `Only a heartless council would rob ${kids[v]} of a safe place to study and then pretend that it was saving money.`,
  },
};
const SEEMS = {
  plain: { short: 'direct and practical', long: 'calm and reasonable' },
  formal: { short: 'well informed and brisk', long: 'well informed and careful' },
  loaded: { short: 'furious', long: 'bitter' },
};

/** The passage, how its writer seems, and each audience's response: 0 turned away, 1 unsure, 2 listening. */
export function respond(diction, syntax, voice) {
  const we = voice === 'we';
  return {
    text: TEXT[diction][syntax](voice),
    seems: SEEMS[diction][syntax],
    readers: [
      ['Parents at a rally', diction === 'formal' && !we ? 1 : 2, diction === 'loaded' ? 'It says what they already feel.' : diction === 'plain' ? 'They know the place and the problem.' : we ? 'The numbers are dry, but “our” keeps them close.' : 'It sounds like a report about someone else.'],
      ['The council’s budget committee', diction === 'loaded' ? 0 : diction === 'formal' || syntax === 'long' ? 2 : 1, diction === 'loaded' ? 'The members are the ones being called heartless.' : diction === 'formal' ? 'It gives a figure and a consequence that they can use.' : syntax === 'long' ? '“Because” and “if” show the reasoning.' : 'It is clear, but it lists facts and leaves out the links.'],
      ['A neighbor who hasn’t decided', diction === 'loaded' ? 0 : diction === 'formal' && !we ? 1 : 2, diction === 'loaded' ? 'The insults make this reader wonder what the writer is leaving out.' : diction === 'plain' ? 'It is easy to follow and easy to picture.' : we ? '“Our” invites this reader in.' : 'It is convincing, but it feels far away.'],
    ],
  };
}

const LEVEL = [['Turned away', 'bg-error-500'], ['Unsure', 'bg-warning-500'], ['Listening', 'bg-success-500']];

export default function StyleLab() {
  const [diction, setDiction] = useState('loaded');
  const [syntax, setSyntax] = useState('short');
  const [voice, setVoice] = useState('we');
  const r = respond(diction, syntax, voice);
  return (
    <SimCard title="One message, twelve styles">
      <p className="mb-3 text-body-sm text-content-secondary">The purpose never changes: keep an (invented) town library open in the evening.</p>
      <Picker label="Word choice" list={DICTION} id={diction} onPick={setDiction} />
      <Picker label="Syntax" list={SYNTAX} id={syntax} onPick={setSyntax} />
      <Picker label="Pronouns" list={VOICE} id={voice} onPick={setVoice} />
      <div className="rounded border border-border bg-base-900 px-3 py-4" aria-live="polite">
        <p className="text-body text-content-primary">{r.text}</p>
        <p className="mt-2 text-body-sm text-content-muted">The writer seems {r.seems}.</p>
      </div>
      <ul className="mt-3 space-y-3">
        {r.readers.map(([who, level, why]) => (
          <li key={who}>
            <div className="flex items-baseline justify-between gap-3 text-body-sm">
              <span className="font-semibold text-content-primary">{who}</span>
              <span className="shrink-0 text-content-secondary">{LEVEL[level][0]}</span>
            </div>
            <div className="mt-1 flex gap-1" aria-hidden="true">
              {LEVEL.map((_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= level ? LEVEL[level][1] : 'bg-base-750'}`} />)}
            </div>
            <p className="mt-1 text-body-sm text-content-secondary">{why}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-body-sm text-content-muted">These are likely responses, not rules. Real readers differ.</p>
    </SimCard>
  );
}
