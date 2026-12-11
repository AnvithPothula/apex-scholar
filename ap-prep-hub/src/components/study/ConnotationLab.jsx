import React, { useState } from 'react';

// One sentence about one event. Each slot offers words with the same
// denotation and different connotations; the writer's situation decides which
// fit (STL-1.A–C, skills 7.A, 8.A).
export const SITUATIONS = [
  { label: 'News report', target: 0, who: 'Readers expect the facts. The reporter\'s opinion should stay out of the words.' },
  { label: 'Student-paper editorial', target: 1, who: 'You support the students and want readers to admire them.' },
  { label: 'Board member\'s complaint', target: -1, who: 'You found the meeting disruptive and want to limit public comment.' },
];

// The facts: forty students came and spoke for two hours.
export const COUNT = [
  { w: 'Forty', ok: true, why: 'Precise and true: the reader can picture it.' },
  { w: 'Some', ok: false, why: '"Some" is vague: forty is a lot, and the reader can\'t tell how many.' },
  { w: 'Hundreds of', ok: false, why: 'False: forty came. Exaggeration costs credibility, even with readers who agree.' },
];

export const SLOTS = [
  { label: 'The group', options: [{ w: 'delegation', c: 1 }, { w: 'group', c: 0 }, { w: 'mob', c: -1 }] },
  { label: 'What they did', options: [{ w: 'urging', c: 1 }, { w: 'asking for', c: 0 }, { w: 'demanding', c: -1 }] },
  { label: 'What they said', options: [{ w: 'heartfelt speeches', c: 1 }, { w: 'speeches', c: 0 }, { w: 'rants', c: -1 }] },
];

const TONE = { 1: 'favorable', 0: 'neutral', '-1': 'hostile' };

export function sentence(n, picks) {
  const [g, v, sp] = picks.map((p, i) => SLOTS[i].options[p].w);
  return `${COUNT[n].w} students came to Tuesday's school board meeting as a ${g}, ${v} a later start time and giving ${sp} for two hours.`;
}

/**
 * Score word choices against a situation, 0–4: one point per slot whose
 * connotation matches the writer's purpose, one for a precise, true number.
 * lean is the average connotation, -1 (against the students) to 1 (for them).
 * Exported for tests.
 */
export function scoreWords(s, n, picks) {
  const target = SITUATIONS[s].target;
  const cs = picks.map((p, i) => SLOTS[i].options[p].c);
  const notes = cs.map((c, i) => {
    const w = SLOTS[i].options[picks[i]].w;
    return { ok: c === target, text: `"${w}" is ${TONE[c]}; ${c === target ? 'it fits this purpose.' : `this writer needs a ${TONE[target]} word.`}` };
  });
  const matches = notes.filter((x) => x.ok).length;
  const score = matches + (COUNT[n].ok ? 1 : 0);
  const mixed = cs.includes(1) && cs.includes(-1);
  let level;
  if (score === 4) level = 'Consistent and precise: every word points the reader the same way.';
  else if (mixed) level = 'Mixed signals: some words favor the students and others attack them, so the reader can\'t tell the writer\'s perspective.';
  else if (matches === 3) level = 'The tone fits, but the number lets it down.';
  else level = 'The tone is off for this writer: some words don\'t match the perspective this purpose calls for.';
  return { score, lean: cs.reduce((a, b) => a + b, 0) / 3, mixed, level, notes, countWhy: COUNT[n].why, countOk: COUNT[n].ok };
}

const btn = 'px-3 py-1.5 rounded border text-body-sm text-left';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';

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

export default function ConnotationLab() {
  const [s, setS] = useState(0);
  const [n, setN] = useState(1);
  const [picks, setPicks] = useState([2, 1, 0]);
  const r = scoreWords(s, n, picks);
  const set = (i, k) => setPicks((p) => p.map((x, j) => (j === i ? k : x)));
  const pct = ((r.lean + 1) / 2) * 100;

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Word choice and tone</p>
      <Choice label="1. Who is writing" options={SITUATIONS.map((x) => x.label)} value={s} onChange={setS} />
      <p className="text-body-sm text-content-secondary mb-3 -mt-1">{SITUATIONS[s].who}</p>
      <div className="rounded border border-border bg-base-900 p-3 mb-3">
        <p className="text-caption text-content-muted uppercase tracking-wide mb-1">Your sentence</p>
        <p className="text-body-sm text-content-primary">{sentence(n, picks)}</p>
      </div>

      <Choice label="2. How many came (the fact: forty)" options={COUNT.map((x) => x.w)} value={n} onChange={setN} />
      {SLOTS.map((sl, i) => (
        <Choice key={sl.label} label={`${i + 3}. ${sl.label}`} options={sl.options.map((x) => x.w)} value={picks[i]} onChange={(k) => set(i, k)} />
      ))}

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <p className="text-body-sm text-content-secondary mb-1">What the words tell the reader</p>
        <div className="relative h-2 rounded bg-base-950 mb-1" aria-hidden="true">
          <div className="absolute top-1/2 w-3 h-3 -mt-1.5 -ml-1.5 rounded-full bg-primary-500" style={{ left: `${pct}%` }} />
        </div>
        <div className="flex justify-between text-caption text-content-muted mb-3">
          <span>Against the students</span><span>Neutral</span><span>For the students</span>
        </div>
        <div className="flex justify-between text-body-sm text-content-secondary mb-1">
          <span>Fit with the writer's purpose</span>
          <span className="font-semibold text-content-primary whitespace-nowrap">{r.score} of 4</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className={`h-full ${r.score === 4 ? 'bg-success-500' : r.mixed ? 'bg-warning-500' : 'bg-info-500'}`} style={{ width: `${r.score * 25}%` }} />
        </div>
        <p className="text-body-sm text-content-primary font-semibold">{r.level}</p>
        <ul className="list-disc pl-5 mt-1 text-body-sm text-content-secondary space-y-0.5">
          <li><span className={r.countOk ? 'text-success-400' : 'text-warning-400'}>Number:</span> {r.countWhy}</li>
          {r.notes.map((x, i) => (
            <li key={SLOTS[i].label}><span className={x.ok ? 'text-success-400' : 'text-warning-400'}>{SLOTS[i].label}:</span> {x.text}</li>
          ))}
        </ul>
      </div>
      <p className="text-caption text-content-muted mt-2">"Delegation," "group" and "mob" all mean several people together (denotation). What they suggest about those people (connotation) is the writer's choice.</p>
    </div>
  );
}
