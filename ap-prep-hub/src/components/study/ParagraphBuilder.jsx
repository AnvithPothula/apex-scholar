import React, { useState } from 'react';

// Build one body paragraph for "start school at 8:30" and see how an AP reader
// would judge its evidence and commentary. Each piece of evidence carries its
// own three commentary options (restate, summarize, explain), and three ways to
// introduce it (named source, no attribution, "studies show").
export const CLAIM = 'Our high school should move its start time from 7:30 to 8:30 a.m.';
export const TOPIC = 'A later start would protect students\' health.';

export const INTROS = ['Name the source and why it is credible', 'No attribution', '"Studies show…"'];

export const EVIDENCE = [
  {
    id: 'aap', label: 'Pediatricians\' recommendation', quality: 2,
    intro: [
      'The American Academy of Pediatrics, the national association of children\'s doctors, recommended in 2014 that middle and high schools start at 8:30 a.m. or later.',
      'Middle and high schools should start at 8:30 a.m. or later.',
      'Studies show that schools should start at 8:30 a.m. or later.',
    ],
    commentary: [
      'This proves that our school should start later.',
      'In other words, the country\'s pediatricians want high schools to start at 8:30 or later.',
      'Doctors draw that line because the body clock shifts later in puberty, so most teenagers cannot fall asleep much before 11 p.m.; a 7:30 bell guarantees too little sleep. Moving the start time is a health measure, not a favor to students who stay up late.',
    ],
  },
  {
    id: 'cousin', label: 'A cousin\'s experience', quality: 1,
    intro: [
      'My cousin, a junior at a school that switched to a 9:00 start last year, says she finally feels awake in first period.',
      'She finally feels awake in first period now that school starts at 9:00.',
      'Studies show students feel more awake when school starts at 9:00.',
    ],
    commentary: [
      'This shows that a later start is better.',
      'So my cousin likes her school\'s later start time.',
      'Her experience suggests what the change could feel like from a student\'s desk: the hour she gained went to sleep, not to a later bedtime. One student is not proof, though, so this needs support from wider evidence.',
    ],
  },
  {
    id: 'screens', label: 'Screen time', quality: 0,
    intro: [
      'A national survey by Common Sense Media found that teenagers spend more than eight hours a day on screens for entertainment.',
      'Teenagers spend more than eight hours a day on screens for entertainment.',
      'Studies show teenagers spend more than eight hours a day on screens.',
    ],
    commentary: [
      'This shows school should start later.',
      'That means teenagers use their phones and computers a lot.',
      'If students lose that much time to screens, they may stay up late, which could explain why they are tired in the morning.',
    ],
  },
];

const LEVELS = [
  '',
  'Restates or drifts: the commentary repeats the claim, or the evidence does not support it.',
  'Mostly summarizes: the commentary says what the evidence says but not why it supports the claim.',
  'Explains, with a gap: the commentary explains, but the evidence or its introduction is weak.',
  'Explains how the evidence supports the claim and connects it to the line of reasoning.',
];

/**
 * Score a paragraph 1–4, like the rubric's Evidence and Commentary row
 * (which really judges a whole essay). Exported for tests.
 * @param {number} e evidence index, i intro index, c commentary index (0 restate, 1 summary, 2 explain)
 */
export function scoreParagraph(e, i, c) {
  const ev = EVIDENCE[e];
  const notes = [];
  if (ev.quality === 0) notes.push('The evidence is about screen time, not school start times or sleep, so no commentary can make it support this claim (the explanation is a guess about cause and effect).');
  else if (ev.quality === 1) notes.push('One person\'s story is weak support for a school-wide change; it works best next to stronger evidence.');
  if (i === 1) notes.push('With no attribution the reader cannot tell this is a source, or judge whether to trust it.');
  if (i === 2) notes.push('"Studies show" hides the source, so the reader cannot judge its credibility.');
  if (c === 0) notes.push('The commentary only restates the claim.');
  if (c === 1) notes.push('The commentary repeats the evidence in other words instead of explaining why it matters.');
  let score;
  if (ev.quality === 0 || c === 0) score = 1;
  else if (c === 1) score = 2;
  else score = ev.quality === 2 && i === 0 ? 4 : 3;
  return { score, level: LEVELS[score], notes };
}

const btn = 'px-3 py-1.5 rounded border text-body-sm text-left';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';
const C_LABELS = ['Restate the claim', 'Summarize the evidence', 'Explain how it supports the claim'];

function Choice({ label, options, value, onChange }) {
  return (
    <div className="mb-3">
      <p className="text-body-sm font-semibold text-content-primary mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={label}>
        {options.map((o, k) => (
          <button key={o} type="button" role="radio" aria-checked={value === k} onClick={() => onChange(k)} className={`${btn} ${value === k ? on : off}`}>{o}</button>
        ))}
      </div>
    </div>
  );
}

export default function ParagraphBuilder() {
  const [e, setE] = useState(0);
  const [i, setI] = useState(1);
  const [c, setC] = useState(1);
  const ev = EVIDENCE[e];
  const r = scoreParagraph(e, i, c);

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Build a body paragraph</p>
      <p className="text-body-sm text-content-secondary mb-3"><span className="font-semibold text-content-primary">Thesis:</span> {CLAIM}</p>
      <Choice label="1. Evidence" options={EVIDENCE.map((x) => x.label)} value={e} onChange={setE} />
      <Choice label="2. How you introduce it" options={INTROS} value={i} onChange={setI} />
      <Choice label="3. Commentary" options={C_LABELS} value={c} onChange={setC} />

      <div className="rounded border border-border bg-base-900 p-3 mb-3">
        <p className="text-caption text-content-muted uppercase tracking-wide mb-1">Your paragraph</p>
        <p className="text-body-sm text-content-primary">
          {TOPIC} <span className="text-info-400">{ev.intro[i]}</span> <span className="text-success-400">{ev.commentary[c]}</span>
        </p>
        <p className="text-caption text-content-muted mt-2"><span className="text-info-400">Blue</span>: evidence. <span className="text-success-400">Green</span>: commentary.</p>
      </div>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between text-body-sm text-content-secondary mb-1">
          <span>Evidence and commentary</span>
          <span className="font-semibold text-content-primary">{r.score} of 4</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className={`h-full ${r.score === 4 ? 'bg-success-500' : r.score === 3 ? 'bg-info-500' : 'bg-warning-500'}`} style={{ width: `${r.score * 25}%` }} />
        </div>
        <p className="text-body-sm text-content-primary font-semibold">{r.level}</p>
        {r.notes.length > 0 && (
          <ul className="list-disc pl-5 mt-1 text-body-sm text-content-secondary space-y-0.5">
            {r.notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        )}
      </div>
      <p className="text-caption text-content-muted mt-2">On the exam this row scores the whole essay, not one paragraph; the score here shows which way each choice pushes it.</p>
    </div>
  );
}
