import React, { useState } from 'react';

// Frame one argument (turn an old rail line into a trail) with an opening and
// a closing, then change who it is for. The same sentences fit one rhetorical
// situation and miss another (RHS-1.I–J, skill 2.A).
export const THESIS = 'The city should turn the abandoned Millbrook rail line into a public walking and biking trail.';

export const SITUATIONS = [
  { id: 'council', label: 'Speech to the city council', who: 'Five council members, three minutes, a vote tonight. They want facts about cost and use.' },
  { id: 'oped', label: 'Op-ed in the local paper', who: 'General readers who will stop after a paragraph if it bores them. You want to change minds before the vote.' },
  { id: 'neighbors', label: 'Letter to neighbors on the line', who: 'People whose backyards face the old tracks. Their worry is privacy and noise.' },
];

// fit: 0 misses, 1 works, 2 fits well, per situation [council, oped, neighbors].
export const OPENINGS = [
  {
    label: 'Anecdote',
    text: 'Last spring my neighbor Ana, who is 74, stopped walking to the pharmacy. The only route is a road with no sidewalk.',
    fit: [1, 2, 2],
    why: [
      'A real story humanizes the issue, but council members hear many; they also need the facts of the proposal.',
      'A person and a problem in two sentences: a general reader keeps going.',
      'Ana is one of them. A neighbor\'s story makes the trail about people they know, not strangers behind their fences.',
    ],
  },
  {
    label: 'Statistic and context',
    text: 'The Millbrook line has sat empty for eleven years. Its 3.2 flat miles pass within a ten-minute walk of four schools.',
    fit: [2, 1, 1],
    why: [
      'Decision-makers get what the vote is about, and why it matters, in two sentences.',
      'Accurate but dry for a reader who hasn\'t decided to care yet.',
      'Useful, but it says nothing to their real worry.',
    ],
  },
  {
    label: 'Scenario',
    text: 'Picture a Saturday morning on the line: a parent pulling a child\'s bike, two runners, a man walking to work, and not one car.',
    fit: [1, 2, 0],
    why: [
      'Vivid, but a scenario is not evidence; the council will ask what it costs and who will use it.',
      'It lets a general reader see the trail before arguing for it.',
      'A busy trail behind their houses is exactly what these readers fear. The scene works against you.',
    ],
  },
  {
    label: 'Question',
    text: 'How many of us have driven a child three blocks because the walk wasn\'t safe?',
    fit: [1, 2, 1],
    why: [
      'It engages, but council members want the proposal stated, not a question to answer.',
      'Most parents can answer "me," so the reader is already on your side.',
      'It engages them, but sidesteps privacy and noise.',
    ],
  },
  {
    label: 'Sweeping generalization',
    text: 'Since the beginning of time, people have always needed places to walk.',
    fit: [0, 0, 0],
    why: [
      'It could open any essay about anything, so it tells this audience nothing.',
      'It could open any essay about anything; a reader skips it.',
      'It could open any essay about anything, and ignores who is reading.',
    ],
  },
];

export const CLOSINGS = [
  {
    label: 'Call to action',
    text: [
      'Tonight\'s vote decides the trail\'s first phase. I\'m asking you to vote yes, so work can begin this summer.',
      'The council votes on the first phase next Tuesday. Go to the meeting, or email your council member, and ask for a yes.',
      'Please sign the enclosed letter of support before the council votes next Tuesday.',
    ],
    fit: [2, 2, 1],
    why: [
      'They are the people who decide, so a clear, specific ask is the right ending.',
      'It tells readers exactly what to do and when.',
      'A direct ask is fine, but it asks for support without answering their worry first.',
    ],
  },
  {
    label: 'Broader significance',
    text: 'A trail is not only a place to exercise. It decides who can get around Millbrook without a car: the kids too young to drive and the neighbors too old to.',
    fit: [1, 2, 1],
    why: [
      'Strong, but it leaves out the one thing the council is there to do: vote.',
      'It shows readers why the issue is bigger than one strip of land.',
      'True, but it doesn\'t touch privacy or noise.',
    ],
  },
  {
    label: 'Propose a solution',
    text: 'The plan already answers the worries: a fence and plantings along every backyard, no lights, and the trail closes at dusk.',
    fit: [1, 1, 2],
    why: [
      'Helpful detail, but it ends on objections instead of the reason to vote yes.',
      'Fine, but most readers don\'t share this worry.',
      'It meets the audience\'s concern head on, which is what will move them.',
    ],
  },
  {
    label: 'Return to the opening',
    text: null, // depends on the opening
    fit: null,
    why: null,
  },
  {
    label: 'Summary of points',
    text: 'In conclusion, the trail would improve safety, health and the local economy.',
    fit: [1, 1, 1],
    why: [
      'Allowed, and a one-line recap can help listeners, but it restates instead of engaging.',
      'Allowed, but it ends flat: the reader just read those points.',
      'Allowed, but it ends flat and skips their worry.',
    ],
  },
  {
    label: 'A new point',
    text: 'Also, the trail could one day host a farmers\' market.',
    fit: [0, 0, 0],
    why: [
      'A conclusion should unify the argument. A new, unsupported claim at the end leaves it loose.',
      'A conclusion should unify the argument. A new, unsupported claim at the end leaves it loose.',
      'A conclusion should unify the argument. A new, unsupported claim at the end leaves it loose.',
    ],
  },
];

// "Return to the opening" only works if the opening gave the reader something to return to.
const RETURN = [
  { text: 'With the trail, Ana\'s walk to the pharmacy would be fifteen minutes on a flat path, with no cars.', fit: 2, why: 'Coming back to Ana ties the essay together and shows the problem solved.' },
  { text: 'Eleven years is long enough.', fit: 1, why: 'It echoes the opening, but a number is a thin image to end on.' },
  { text: 'That Saturday morning doesn\'t have to be imaginary. The ground is already there.', fit: 2, why: 'The scene comes back as something the reader can make real.' },
  { text: 'With the trail, the answer to that question could be "never again."', fit: 1, why: 'It closes the loop, though a question is a weaker frame than a story or image.' },
  { text: 'People have always needed places to walk.', fit: 0, why: 'There is nothing specific to return to, so the ending is as empty as the opening.' },
];

function level(a, b) {
  if (a + b === 4) return 'Both ends are chosen for this audience and purpose.';
  if (a + b === 0) return 'Neither end fits: both the opening and the closing work against this audience or purpose.';
  if (a === 0 || b === 0) return 'One end misses: it ignores this audience or purpose.';
  if (a + b === 2) return 'Works, but generic: both ends are acceptable; neither is chosen for this situation.';
  return 'Close: one end fits this audience well, the other only works.';
}

/**
 * Score an opening and closing against a situation, 0–4 (each end 0–2).
 * Exported for tests.
 * @param {number} s situation index, o opening index, c closing index
 */
export function scoreFrame(s, o, c) {
  const op = OPENINGS[o];
  const cl = CLOSINGS[c];
  const ret = cl.fit === null;
  let closeFit = ret ? RETURN[o].fit : cl.fit[s];
  let closeWhy = ret ? RETURN[o].why : cl.why[s];
  // Returning to a scene the audience fears repeats the mistake.
  if (ret && s === 2 && o === 2) { closeFit = 0; closeWhy = 'It brings back the busy scene these readers fear, so the ending repeats the opening\'s mistake.'; }
  const closingText = ret ? RETURN[o].text : Array.isArray(cl.text) ? cl.text[s] : cl.text;
  const score = op.fit[s] + closeFit;
  return {
    score,
    level: level(op.fit[s], closeFit),
    openFit: op.fit[s],
    closeFit,
    openWhy: op.why[s],
    closeWhy,
    closingText,
  };
}

const btn = 'px-3 py-1.5 rounded border text-body-sm text-left';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';
const FIT = ['misses', 'works', 'fits well'];

function Choice({ label, options, value, onChange }) {
  return (
    <div className="mb-3">
      <p className="text-body-sm font-semibold text-content-primary mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map((x, k) => (
          <button key={x} type="button" role="radio" aria-checked={value === k} onClick={() => onChange(k)} className={`${btn} ${value === k ? on : off}`}>{x}</button>
        ))}
      </div>
    </div>
  );
}

export default function FrameBuilder() {
  const [s, setS] = useState(0);
  const [o, setO] = useState(4);
  const [c, setC] = useState(4);
  const r = scoreFrame(s, o, c);

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Open and close an argument</p>
      <Choice label="1. Rhetorical situation" options={SITUATIONS.map((x) => x.label)} value={s} onChange={setS} />
      <p className="text-body-sm text-content-secondary mb-3 -mt-1">{SITUATIONS[s].who}</p>
      <Choice label="2. Opening" options={OPENINGS.map((x) => x.label)} value={o} onChange={setO} />
      <Choice label="3. Closing" options={CLOSINGS.map((x) => x.label)} value={c} onChange={setC} />

      <div className="rounded border border-border bg-base-900 p-3 mb-3 space-y-2">
        <p className="text-caption text-content-muted uppercase tracking-wide">Your frame</p>
        <p className="text-body-sm text-info-400">{OPENINGS[o].text}</p>
        <p className="text-body-sm text-content-primary"><span className="font-semibold">Thesis:</span> {THESIS}</p>
        <p className="text-caption text-content-muted">[body paragraphs]</p>
        <p className="text-body-sm text-success-400">{r.closingText}</p>
      </div>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between text-body-sm text-content-secondary mb-1">
          <span>Fit with the situation</span>
          <span className="font-semibold text-content-primary">{r.score} of 4</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className={`h-full ${r.score === 4 ? 'bg-success-500' : r.score >= 2 ? 'bg-info-500' : 'bg-warning-500'}`} style={{ width: `${r.score * 25}%` }} />
        </div>
        <p className="text-body-sm text-content-primary font-semibold">{r.level}</p>
        <ul className="list-disc pl-5 mt-1 text-body-sm text-content-secondary space-y-0.5">
          <li><span className="text-info-400">Opening {FIT[r.openFit]}.</span> {r.openWhy}</li>
          <li><span className="text-success-400">Closing {FIT[r.closeFit]}.</span> {r.closeWhy}</li>
        </ul>
      </div>
      <p className="text-caption text-content-muted mt-2">Change only the situation and watch the same sentences gain or lose fit.</p>
    </div>
  );
}
