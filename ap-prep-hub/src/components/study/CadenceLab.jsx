import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';
import { half, solutions } from './PartWritingLab';
import { PLAY, useTones } from './tones';

// Name a cadence by ear, AP Music Theory 4.3 (major) and 5.5 (minor, with the Phrygian half cadence; skill 1.A). Original to Apex. The
// phrases are written by the part-writing rules in PartWritingLab.
const ch = (label, root, bass, size = 3, top) => ({ label, root, bass, size, top, pulls: root === 4 });
const START = [ch('I', 0, -7), ch('ii6', 1, -4), ch('V7', 4, -10, 4)];
export const CADENCES = [
  { id: 'PAC', name: 'Perfect authentic', chords: [...START, ch('I', 0, -7, 3, 0)], why: 'V to I, both in root position, with the tonic on top. It sounds finished.' },
  { id: 'IAC', name: 'Imperfect authentic', chords: [...START, ch('I', 0, -7, 3, 2)], why: 'V to I, but the third of the chord is on top. It comes home, but it sounds less final.' },
  { id: 'HC', name: 'Half', chords: [ch('I', 0, -7), ch('vi', 5, -9), ch('ii6', 1, -4), ch('V', 4, -3)], why: 'It stops on V. It sounds like a question.' },
  { id: 'DC', name: 'Deceptive', chords: [...START, ch('vi', 5, -9)], why: 'V goes to vi. The bass steps up when you expect it to land on the tonic.' },
  { id: 'PC', name: 'Plagal', chords: [ch('I', 0, -7), ch('vi', 5, -9), ch('IV', 3, -11), ch('I', 0, -7)], why: 'IV to I, the “amen” sound. There is no leading tone.' },
];

const V = { sharp: true, pulls: true };
const I = { ...ch('i', 5, -9), from: [7, 2, -2, -9] };
const MINOR_START = [I, ch('ii°6', 6, -6), { ...ch('V7', 2, -5, 4), ...V }];
export const MINOR = [
  { id: 'PAC', name: 'Perfect authentic', chords: [...MINOR_START, ch('i', 5, -9, 3, 5)], why: 'V to i, both in root position, with the tonic on top. It sounds finished.' },
  { id: 'HC', name: 'Half', chords: [I, ch('VI', 3, -11), ch('iv', 1, -13 + 7), { ...ch('V', 2, -5), ...V }], why: 'It stops on V, and the bass steps up to get there.' },
  { id: 'PHC', name: 'Phrygian half', chords: [I, ch('v6', 2, -10), ch('iv6', 1, -11), { ...ch('V', 2, -12), ...V }], why: 'It also stops on V, but the bass sinks a half step, from the sixth scale degree to the fifth.' },
  { id: 'DC', name: 'Deceptive', chords: [...MINOR_START, ch('VI', 3, -4)], why: 'V goes to VI, a major chord. The bass steps up when you expect it to land on the tonic.' },
  { id: 'PC', name: 'Plagal', chords: [I, ch('VI', 3, -11), ch('iv', 1, -6), ch('i', 5, -9)], why: 'iv to i. It sounds finished, and there is no leading tone.' },
];

/** Voices for each chord of a phrase, found by the rules. Exported for tests. */
export function phrase({ chords }, start = [7, 2, -3, -7]) {
  const extend = (voices, i) => {
    if (i === chords.length) return voices;
    for (const w of solutions(voices[i - 1], chords[i - 1], chords[i].bass, chords[i], chords[i].top)) {
      const done = extend([...voices, w], i + 1);
      if (done) return done;
    }
    return null;
  };
  return extend([chords[0].from || start], 1);
}
const voiced = (list) => Object.fromEntries(list.map((c) => [c.id, phrase(c)]));
const SETS = { major: [CADENCES, voiced(CADENCES)], minor: [MINOR, voiced(MINOR)] };

/** A random cadence and key, never the same cadence twice in a row. `rand` is for tests. */
export function pickCadence(last, rand = Math.random, all = CADENCES) {
  const list = all.filter((c) => c.id !== last);
  return { id: list[Math.floor(rand() * list.length)].id, up: Math.floor(rand() * 8) - 3 };
}

export default function CadenceLab({ preset = 'major' }) {
  const [all, voices] = SETS[preset] || SETS.major;
  const [now, setNow] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState([0, 0]);
  const { play } = useTones();
  const right = now && all.find((c) => c.id === now.id);
  const hear = (n) => {
    const { chords } = all.find((c) => c.id === n.id);
    play(voices[n.id].flatMap((notes, k) => notes.map((p, i) => ({ m: half(p, chords[k]) + n.up, t: k * 0.9, d: k === 3 ? 2 : 1, g: i === 0 || i === 3 ? 0.17 : 0.1, id: k }))));
  };
  const next = () => { const n = pickCadence(now?.id, Math.random, all); setNow(n); setAnswer(null); hear(n); };
  const choose = (id) => { if (answer) return; setAnswer(id); setScore(([a, b]) => [a + (id === now.id ? 1 : 0), b + 1]); };
  return (
    <SimCard title={preset === 'minor' ? 'Name the cadence in a minor key' : 'Name the cadence by ear'}>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" className={PLAY} onClick={next}>▶ {now ? 'Next phrase' : 'Play a phrase'}</button>
        {now && <button type="button" className={btn(false)} onClick={() => hear(now)}>Hear it again</button>}
      </div>
      <p className="mb-2 text-body-sm text-content-secondary">{now ? 'You hear four chords. How does the phrase end?' : 'Play a phrase of four chords, then name its ending.'}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {all.map((c) => (
          <button key={c.id} type="button" disabled={!now || Boolean(answer)} onClick={() => choose(c.id)} className={`${btn(answer === c.id)} disabled:cursor-default ${answer && c.id === now.id ? '!border-success-500 !text-success-400' : answer === c.id ? '!border-error-500 !text-error-400' : !now ? 'opacity-60' : ''}`}>{c.name}</button>
        ))}
      </div>
      <Readout rows={[['Score', `${score[0]} of ${score[1]}`], ['Last phrase', answer ? right.chords.map((c) => c.label).join(' ') : 'hidden']]}>
        <p aria-live="polite">{!answer ? 'First ask whether it sounds finished. Then listen to the last two bass notes.' : `${answer === now.id ? 'Yes.' : 'Not this time.'} ${right.name}: ${right.why}`}</p>
      </Readout>
    </SimCard>
  );
}
