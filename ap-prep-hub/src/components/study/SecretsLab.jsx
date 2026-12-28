import React, { useState } from 'react';
import { Picker, Readout, SimCard, Slider } from './plot';

// Suspense in "Hamlet" as a gap in knowledge: what the audience knows and a character doesn't.
// AP English Literature Unit 9 (STR-1.AJ–AK, skills 3.E–3.F). Original to Apex; scenes checked against
// the play's text (Project Gutenberg #1524).
export const SCENES = [
  ['1.5', 'The Ghost names the killer. Hamlet warns Horatio that he may act mad.'],
  ['3.3', 'After the play, the King tries to pray. Hamlet sees him kneeling and puts off his revenge.'],
  ['3.4', 'Hamlet kills Polonius. He tells his mother that he is only “mad in craft.”'],
  ['4.3', 'Alone, the King tells us that his letters to England order Hamlet’s death.'],
  ['4.7', 'The King and Laertes plan a fencing match with a sharp, poisoned sword and a poisoned cup.'],
  ['5.2', 'Hamlet is back. He tells Horatio how he found the King’s letter at sea.'],
  ['The end', 'The Queen drinks, and both men are cut. Laertes tells Hamlet everything.'],
];
export const PEOPLE = [
  { id: 'hamlet', label: 'Hamlet' }, { id: 'gertrude', label: 'The Queen' }, { id: 'horatio', label: 'Horatio' },
  { id: 'laertes', label: 'Laertes' }, { id: 'claudius', label: 'The King' },
];
// Index of the scene by which each one knows. Missing: never, as far as the play shows.
export const SECRETS = [
  { text: 'The King murdered his brother.', you: 0, claudius: 0, hamlet: 0, horatio: 1 },
  { text: 'Hamlet’s madness is an act.', you: 0, hamlet: 0, horatio: 0, gertrude: 2 },
  { text: 'The King couldn’t really pray.', you: 1, claudius: 1 },
  { text: 'The letter to England orders Hamlet’s death.', you: 3, claudius: 3, hamlet: 5, horatio: 5 },
  { text: 'Laertes’s sword is poisoned.', you: 4, claudius: 4, laertes: 4, hamlet: 6, horatio: 6 },
  { text: 'The King’s cup is poisoned.', you: 4, claudius: 4, laertes: 4, gertrude: 6, hamlet: 6, horatio: 6 },
];
export const knows = (secret, who, scene) => secret[who] !== undefined && secret[who] <= scene;
/** How many secrets the audience knows by this scene that the character doesn't. */
export const gap = (who, scene) => SECRETS.filter((s) => knows(s, 'you', scene) && !knows(s, who, scene)).length;

const NOTE = {
  hamlet: [
    'You learn the secret when he does. Nothing separates you yet.',
    'He spares the King because he thinks that the prayer is real. You heard that it wasn’t.',
    'He meant to kill the King and killed the wrong man. Now the King has a reason to act first.',
    'Now you know that he is sailing toward his own death.',
    'This is the peak. He is on his way home, and a poisoned sword and a poisoned cup are waiting for him.',
    'He escaped the letter by himself. He still knows nothing about the sword or the cup.',
    'The gap closes in a few lines. That sudden release is the catharsis. He never learns about the prayer.',
  ],
};

export default function SecretsLab() {
  const [scene, setScene] = useState(0);
  const [who, setWho] = useState('hamlet');
  const Name = PEOPLE.find((p) => p.id === who).label;
  const name = Name.replace(/^The /, 'the ');
  const n = gap(who, scene);
  const known = SECRETS.filter((s) => knows(s, 'you', scene));
  const change = scene === 0 ? 0 : n - gap(who, scene - 1);
  return (
    <SimCard title="Who knows the secret?">
      <Slider label="Scene" value={scene} text={SCENES[scene][0]} min={0} max={SCENES.length - 1} step={1} onChange={setScene} />
      <Picker label="Compare yourself with" list={PEOPLE} id={who} onPick={setWho} />
      <p className="mt-3 text-body-sm text-content-primary" aria-live="polite">{SCENES[scene][1]}</p>
      <svg viewBox="0 0 340 158" className="w-full max-w-lg mx-auto block mt-2" role="img" aria-label={`Secrets you know that ${name} doesn’t, scene by scene. Now ${n}.`}>
        <text x="6" y="12" fontSize="12" className="fill-content-muted">{`Secrets you know and ${name} doesn’t`}</text>
        <line x1="6" x2="334" y1="138" y2="138" className="stroke-border-strong" />
        {SCENES.map(([label], i) => {
          const g = gap(who, i);
          const x = 12 + i * 46.5;
          return (
            <g key={label}>
              {i <= scene && <rect x={x} y={138 - g * 20 - 2} width="37" height={g * 20 + 2} rx="2" className={i === scene ? 'fill-warning-500' : 'fill-content-disabled'} />}
              {i <= scene && <text x={x + 18.5} y={138 - g * 20 - 7} fontSize="12" textAnchor="middle" className="fill-content-primary">{g}</text>}
              <text x={x + 18.5} y="153" fontSize="11.5" textAnchor="middle" className={i === scene ? 'fill-content-primary' : 'fill-content-muted'}>{label}</text>
            </g>
          );
        })}
      </svg>
      <table className="mt-2 w-full text-left text-body-sm text-content-secondary">
        <thead><tr><th scope="col" className="py-1 font-semibold text-content-primary">What you know so far</th><th scope="col" className="w-24 py-1 text-right font-semibold text-content-primary">{Name}</th></tr></thead>
        <tbody>
          {known.map((s) => {
            const k = knows(s, who, scene);
            return <tr key={s.text} className="border-t border-border"><td className="py-1.5 pr-2">{s.text}</td><td className={`py-1.5 text-right ${k ? 'text-content-muted' : 'font-semibold text-warning-400'}`}>{k ? 'knows' : 'doesn’t'}</td></tr>;
          })}
        </tbody>
      </table>
      <p className="mt-1 text-caption text-content-muted">“Doesn’t” means as far as the play has shown you by this scene.</p>
      <Readout rows={[['The gap', n], ['Since the last scene', scene === 0 ? 'first scene' : change > 0 ? `${change} wider` : change < 0 ? `${-change} narrower` : 'no change']]}>
        <p>{NOTE[who] ? NOTE[who][scene] : n === 0 ? 'You and this character share every secret so far.' : 'Everything marked “doesn’t” is something that you may want to call out to the stage.'}</p>
      </Readout>
    </SimCard>
  );
}
