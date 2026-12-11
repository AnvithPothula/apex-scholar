import React, { useState } from 'react';

// One argument (later library hours) at four sizes. `need` is the support a
// claim that big requires; each piece of evidence has a strength per claim
// (0 doesn't support it, 1 weak, 2 solid, 3 strong). The biggest claim can't
// be carried by anything here, on purpose: narrowing is the lesson.
export const CLAIMS = [
  { text: 'Some students at our school want the library open after 5 p.m.', need: 2 },
  { text: 'Most students at our school would use the library if it stayed open until 9 p.m.', need: 4 },
  { text: 'Staying open until 9 p.m. would raise grades at our school.', need: 5 },
  { text: 'Later library hours would raise graduation rates across the country.', need: 6 },
];

export const EVIDENCE = [
  { id: 'maya', kind: 'Anecdote', text: 'My friend Maya finished her science project at the library at 8:55 p.m., the one night it stayed open late.', s: [1, 1, 1, 0] },
  { id: 'count', kind: 'Observation', text: 'I counted 30 or more students waiting outside when the doors locked at 5 p.m., three nights in a row.', s: [2, 1, 0, 0] },
  { id: 'survey', kind: 'Survey', text: 'In a survey of 400 students at our school, 62% said they would use the library after 5 p.m.', s: [3, 3, 0, 0] },
  { id: 'trial', kind: 'Trial data', text: 'During a two-month trial of late hours, homework completion rose 12% among students who came in the evening.', s: [2, 1, 2, 0] },
  { id: 'principal', kind: 'Expert opinion', text: 'Our principal: "A quiet place to study is the biggest gap I see for our students."', s: [1, 1, 1, 0] },
  { id: 'study', kind: 'Study', text: 'A study of 1,200 U.S. school districts found that students with evening library access graduated at higher rates.', s: [0, 0, 1, 3] },
  { id: 'researcher', kind: 'Expert opinion', text: 'An education researcher who compared all 50 states calls quiet study space "a strong predictor of graduation."', s: [0, 0, 1, 2] },
  { id: 'trivia', kind: 'Fact', text: 'Libraries have existed since ancient Alexandria.', s: [0, 0, 0, 0] },
];

export const STRENGTH = ["Doesn't support this claim", 'Weak for this claim', 'Solid for this claim', 'Strong for this claim'];

/** Support for claim `c` from the chosen evidence ids. Exported for tests. */
export function assess(c, chosen) {
  const picked = EVIDENCE.filter((e) => chosen.includes(e.id));
  const support = picked.reduce((t, e) => t + e.s[c], 0);
  const max = EVIDENCE.reduce((t, e) => t + e.s[c], 0);
  const { need } = CLAIMS[c];
  const offTopic = picked.filter((e) => e.s[c] === 0);
  const sufficient = support >= need;
  let verdict;
  if (!picked.length) verdict = 'Choose the evidence you would use for this claim.';
  else if (!sufficient && max < need) verdict = "Even all of this evidence can't carry a claim this big. Narrow the claim, or find evidence on the same scale as the claim.";
  else if (!sufficient) verdict = 'Not enough yet. Add stronger evidence, or narrow the claim to fit what you have.';
  else if (offTopic.length) verdict = `Enough support, but ${offTopic.length === 1 ? 'one piece doesn\'t' : `${offTopic.length} pieces don't`} support this claim. Cutting ${offTopic.length === 1 ? 'it' : 'them'} shows a careful writer and builds credibility.`;
  else verdict = 'Sufficient: the quantity and quality of the evidence fit the size of the claim.';
  return { support, need, max, sufficient, offTopic: offTopic.map((e) => e.id), verdict };
}

const btn = 'w-full text-left px-3 py-2 rounded border text-body-sm';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';
const TAG = ['text-warning-400', 'text-content-muted', 'text-info-400', 'text-success-400'];

export default function EvidenceLab() {
  const [claim, setClaim] = useState(1);
  const [chosen, setChosen] = useState([]);
  const r = assess(claim, chosen);
  const toggle = (id) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Is the evidence sufficient?</p>

      <p className="text-body-sm font-semibold text-content-primary mb-2">1. Pick a claim (smallest to biggest)</p>
      <div className="space-y-2 mb-4" role="radiogroup" aria-label="Claim">
        {CLAIMS.map((c, i) => (
          <button key={i} type="button" role="radio" aria-checked={claim === i} onClick={() => setClaim(i)} className={`${btn} ${claim === i ? on : off}`}>
            {c.text}
          </button>
        ))}
      </div>

      <p className="text-body-sm font-semibold text-content-primary mb-2">2. Choose your evidence</p>
      <ul className="space-y-2 mb-4">
        {EVIDENCE.map((e) => {
          const picked = chosen.includes(e.id);
          return (
            <li key={e.id}>
              <label className={`flex gap-3 items-start rounded border px-3 py-2 cursor-pointer ${picked ? 'border-primary-500 bg-base-800' : 'border-border bg-base-900'}`}>
                <input type="checkbox" checked={picked} onChange={() => toggle(e.id)} className="mt-1 shrink-0" />
                <span className="min-w-0">
                  <span className="text-caption text-content-muted uppercase tracking-wide">{e.kind}</span>
                  <span className="block text-body-sm text-content-primary">{e.text}</span>
                  {picked && <span className={`block text-caption font-semibold mt-0.5 ${TAG[e.s[claim]]}`}>{STRENGTH[e.s[claim]]}</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between text-body-sm text-content-secondary mb-1">
          <span>Support</span>
          <span className="font-semibold text-content-primary">{r.support} of {r.need} needed</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className={`h-full ${r.sufficient ? 'bg-success-500' : 'bg-warning-500'}`} style={{ width: `${Math.min(100, (r.support / r.need) * 100)}%` }} />
        </div>
        <p className="text-body-sm text-content-primary">{r.verdict}</p>
      </div>
      <p className="text-caption text-content-muted mt-2">All the evidence here is made up for practice. Switch claims to see how the same evidence gets weaker as the claim gets bigger.</p>
    </div>
  );
}
