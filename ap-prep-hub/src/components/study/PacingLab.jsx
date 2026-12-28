import React, { useState } from 'react';
import { Legend, Picker, Readout, SimCard, Slider, num } from './plot';

// How many words a story spends on each stretch of story time. AP English Literature Unit 7
// (STR-1.AA–AB, skills 3.A and 3.B). Original to Apex. Word counts are from the Project Gutenberg
// texts (Dubliners #2814, #1429, #375). `min` is story time in minutes: `said` when the text gives it,
// an estimate otherwise. `bridge` is the same scene on the clock outside the character's mind.
export const TALES = {
  araby: {
    label: 'Araby',
    parts: [
      { name: 'Watching her door', words: 906, min: 80640, time: 'about 8 weeks', note: 'Summary. “This happened morning after morning” covers weeks in five words.' },
      { name: 'She speaks to him', words: 190, min: 3, time: 'about 3 minutes', note: 'Scene. The story slows down for the first conversation, even for the bracelet she turns on her wrist.' },
      { name: 'Waiting for Saturday', words: 162, min: 5760, time: 'about 4 days', note: 'Summary again. He wishes to “annihilate” these days, and the telling nearly does.' },
      { name: 'Saturday, waiting for his uncle', words: 349, min: 780, time: 'about 13 hours', note: 'The pace drags: a ticking clock, tea, a visitor who talks. You wait with him.' },
      { name: 'Nine o’clock to ten to ten', words: 333, min: 50, time: '50 minutes', said: true, note: 'The story gives you the clock times. Every delay now counts.' },
      { name: 'Inside the bazaar', words: 381, min: 10, time: 'about 10 minutes', note: 'Small, dull details, one by one: coins, vases, a few lines of small talk.' },
      { name: 'The last sentence', words: 24, min: 0.1, time: 'a moment', note: 'Weeks of hoping took 906 words. The epiphany takes one sentence, and the story stops there.' },
    ],
  },
  garden: {
    label: 'The Garden Party',
    parts: [
      { name: 'Getting ready', words: 2468, min: 240, time: 'about 4 hours', note: 'Nearly half the story is flowers, sandwiches and hats. It feels light and busy.' },
      { name: 'News of the death', words: 1131, min: 30, time: 'about 30 minutes', note: 'The pace slows for the argument: Laura, then her sister, then her mother.' },
      { name: 'Lunch until the band is ready', words: 167, min: 60, time: '1 hour', said: true, note: '“Lunch was over by half-past one.” The hard question has been put off, and time hurries on.' },
      { name: 'The party itself', words: 188, min: 210, time: 'about 3½ hours', note: 'The event in the title gets under 4% of the words. That tells you it isn’t what the story is about.' },
      { name: 'The leftovers', words: 426, min: 15, time: 'about 15 minutes', note: 'A slow, awkward talk in the empty tent, and then the idea of the basket.' },
      { name: 'Down to the cottages', words: 729, min: 15, time: 'about 15 minutes', note: 'A short walk gets almost four times the words of the party. Each step is uncomfortable.' },
      { name: 'Beside the dead man', words: 150, min: 1, time: 'about a minute', note: 'The slowest moment in the story. The sentences repeat and go quiet.' },
      { name: 'Meeting Laurie', words: 140, min: 2, time: 'about 2 minutes', note: 'It ends on a sentence that Laura can’t finish.' },
    ],
  },
  owl: {
    label: 'Owl Creek Bridge',
    parts: [
      { name: 'Soldiers on the bridge', words: 777, min: 5, time: 'about 5 minutes', note: 'Almost nothing moves. Exact positions and ranks make it cold and formal.' },
      { name: 'The ticking', words: 292, min: 1, time: 'about a minute', note: 'His mind stretches time. His own watch sounds as slow as “the tolling of a death knell.”' },
      { name: 'An earlier evening', words: 485, min: 10, time: 'an earlier evening', bridge: 0, note: 'Flashback, right after the sergeant steps aside. You have to wait to learn what happened.' },
      { name: 'He falls, and rises', words: 607, min: 2, time: 'about 2 minutes', bridge: 0, note: '“Ages later, it seemed to him” is a warning about whose time this is.' },
      { name: 'Under fire in the water', words: 861, min: 10, time: 'about 10 minutes', bridge: 0, note: 'He sees each leaf and the insects on it. No one could, and that is a clue.' },
      { name: 'Whirled to the shore', words: 270, min: 5, time: 'about 5 minutes', bridge: 0, note: 'Quick clauses spin past, and then everything stops on the sand.' },
      { name: 'The walk home', words: 287, min: 720, time: 'all day', bridge: 0, note: 'A whole day in 287 words. The pace jumps, as it does in a dream.' },
      { name: 'His wife at the gate', words: 165, min: 600, time: 'a night, skipped', bridge: 0, note: 'The tense changes: “now he sees another scene.” The night has vanished.' },
      { name: 'The last sentence', words: 24, min: 0.1, time: 'a moment', note: 'One plain sentence starts the clock again and changes everything you read before it.' },
    ],
  },
};
/** Words per minute of story time. Infinity when the outside clock has stopped. */
export const pace = ({ words, min, bridge }, outside) => words / (outside && bridge !== undefined ? bridge : min);
export const total = (tale) => tale.parts.reduce((s, p) => s + p.words, 0);
const [LO, HI, TOP, BASE, LEFT, RIGHT] = [-2, 3, 22, 158, 14, 290];
/** Height on a log scale, 0 to 1. */
export const height = (v) => (v === Infinity ? 1 : Math.min(1, Math.max(0, (Math.log10(v) - LO) / (HI - LO))));

export default function PacingLab({ preset = 'araby' }) {
  const [id, setId] = useState(TALES[preset] ? preset : 'araby');
  const [clock, setClock] = useState('mind');
  const [k, setK] = useState(0);
  const { parts } = TALES[id];
  const all = total(TALES[id]);
  const outside = id === 'owl' && clock === 'bridge';
  const part = parts[k];
  const v = pace(part, outside);
  const stopped = v === Infinity;
  let at = 0;
  const bars = parts.map((p) => {
    const x = LEFT + (at / all) * (RIGHT - LEFT);
    at += p.words;
    return { x, w: Math.max(3, (p.words / all) * (RIGHT - LEFT) - 1.5), h: Math.max(4, height(pace(p, outside)) * (BASE - TOP)), s: pace(p, outside) === Infinity };
  });
  const share = (part.words / all) * 100;
  return (
    <SimCard title="Where the words go">
      <Picker label="Story" list={Object.entries(TALES).map(([t, { label }]) => ({ id: t, label }))} id={id} onPick={(t) => { setId(t); setK(0); }} />
      {id === 'owl' && <Picker label="Whose clock?" list={[{ id: 'mind', label: 'In Farquhar’s mind' }, { id: 'bridge', label: 'On the bridge' }]} id={clock} onPick={setClock} />}
      <Slider label={`Scene ${k + 1} of ${parts.length}`} value={k} text={part.name} min={0} max={parts.length - 1} step={1} onChange={setK} />
      <svg viewBox="0 0 320 180" className="w-full max-w-lg mx-auto block mt-3" role="img" aria-label={`${part.name}: ${part.words} words for ${stopped ? 'no time on the bridge' : part.time}.`}>
        <text x={LEFT} y="12" fontSize="11" className="fill-content-muted">taller = slower pace</text>
        <text x="316" y="12" fontSize="11" textAnchor="end" className="fill-content-muted">words per minute of story</text>
        {[0.1, 1, 10, 100].map((t) => {
          const y = BASE - height(t) * (BASE - TOP);
          return <g key={t}><line x1={LEFT} x2={RIGHT} y1={y} y2={y} className="stroke-border" /><text x="316" y={y + 4} fontSize="11" textAnchor="end" className="fill-content-muted">{t}</text></g>;
        })}
        {bars.map(({ x, w, h, s }, i) => (
          <rect key={parts[i].name} x={x} y={BASE - h} width={w} height={h} rx="2" className={`${s ? 'fill-warning-500' : 'fill-primary-500'} ${i === k ? '' : 'opacity-40'}`} />
        ))}
        <line x1={LEFT} x2={RIGHT} y1={BASE} y2={BASE} className="stroke-border-strong" />
        <text x={LEFT} y="174" fontSize="11" className="fill-content-muted">first word</text>
        <text x={RIGHT} y="174" fontSize="11" textAnchor="end" className="fill-content-muted">last word</text>
      </svg>
      <Legend items={[['bg-primary-500', 'width = number of words'], ...(outside ? [['bg-warning-500', 'the clock has stopped']] : [])]} />
      <Readout rows={[
        ['Words', `${num(part.words)} (${num(share, share < 10 ? 1 : 0)}%)`],
        ['Story time', stopped ? 'none on the bridge' : part.time],
        ['Words per minute of story', stopped ? 'no limit' : v < 1 ? 'under 1' : num(v, 0)],
      ]}>
        <p aria-live="polite">{outside && stopped ? 'On the bridge no time passes here. From the fall to the last sentence, all of it fits into the moment he dies.' : part.note}</p>
        <p className="mt-2 text-content-muted">{stopped ? '' : part.said ? 'The story gives these times itself.' : 'Story time is an estimate from the text.'}</p>
      </Readout>
    </SimCard>
  );
}
