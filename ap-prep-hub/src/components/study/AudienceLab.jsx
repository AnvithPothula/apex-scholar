import React, { useState } from 'react';

// One proposal (keep the library open until 9 p.m.) pitched to three audiences.
// Each sentence's fit is [score, why] per audience; a negative score alienates.
export const AUDIENCES = {
  council: { label: 'Town council', values: 'the town budget, public safety, keeping residents happy', worry: '"It costs too much."', main: 'cost' },
  parents: { label: 'Parents', values: "their children's safety and success", worry: '"Is it safe for teens out at night?"', main: 'safe' },
  students: { label: 'Students', values: 'a quiet place to work, free Wi-Fi, independence', worry: '"Why would I go to the library?"', main: 'wifi' },
};

export const LINES = [
  { id: 'cost', text: 'Two part-time evening staff would cost less than the town spends each year repairing after-dark vandalism at the park.',
    fit: { council: [3, 'Answers its main worry, cost, with a comparison it can check.'], parents: [1, 'Parents care more about safety than the town budget.'], students: [0, "Students don't set the budget, so this won't move them."] } },
  { id: 'safe', text: 'The library is lit, staffed, and has a guard at the door until it closes.',
    fit: { council: [2, 'Public safety matters to the council too.'], parents: [3, 'Answers their main worry: is it safe?'], students: [0, "Useful, but it isn't why a student would come."] } },
  { id: 'wifi', text: "Free Wi-Fi, outlets and a quiet table: everything a crowded kitchen table isn't.",
    fit: { council: [0, "Perks don't answer the council's cost question."], parents: [1, "Parents like a place to study, but it isn't their main worry."], students: [3, "Answers what students would ask: what's in it for me?"] } },
  { id: 'supervised', text: 'Teens who study in a supervised space spend fewer evenings with nothing to do.',
    fit: { council: [2, "Fewer idle teens fits the council's interest in safety."], parents: [3, "Speaks to parents' hopes and fears for their kids."], students: [-1, '"Supervised" and "nothing to do" talk down to the readers you want to persuade.'] } },
  { id: 'phones', text: 'Kids today waste their evenings on their phones and need more discipline.',
    fit: { council: [0, "An unsupported opinion that doesn't answer the cost question."], parents: [1, 'Some parents may nod, but it gives no reason to fund later hours.'], students: [-2, 'Insulting your audience makes them stop listening.'] } },
  { id: 'president', text: 'As student body president, I have heard this request from hundreds of classmates.',
    fit: { council: [2, 'Shows real demand from residents and builds credibility (ethos).'], parents: [1, 'Credible, but parents want to know about their own child.'], students: [1, "Shows peers want it, but students still want to know what's in it for them."] } },
];

export const MAX_PICKS = 3;

/** Score up to three sentences for one audience. Exported for tests. */
export function scorePitch(aud, picks) {
  const a = AUDIENCES[aud];
  const chosen = LINES.filter((l) => picks.includes(l.id));
  const score = chosen.reduce((t, l) => t + l.fit[aud][0], 0);
  const max = LINES.map((l) => l.fit[aud][0]).sort((x, y) => y - x).slice(0, MAX_PICKS).reduce((t, v) => t + v, 0);
  const worryMet = picks.includes(a.main);
  const hurts = chosen.filter((l) => l.fit[aud][0] < 0).map((l) => l.id);
  let verdict;
  if (!chosen.length) verdict = `Choose up to ${MAX_PICKS} sentences for your pitch.`;
  else if (hurts.length) verdict = 'Part of this pitch works against you: it insults or talks down to the people you need to persuade.';
  else if (!worryMet) verdict = `You haven't answered this audience's main worry: ${a.worry}`;
  else if (score >= max - 1) verdict = 'Strong pitch: it answers their main worry and speaks to what they value.';
  else verdict = 'Good start: it answers their main worry. Swap a weaker sentence for one that fits what they value.';
  return { score: Math.max(0, score), max, worryMet, hurts, verdict };
}

const btn = 'px-3 py-1.5 rounded border text-body-sm';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';
const tone = (n) => (n < 0 ? 'text-error-400' : n >= 3 ? 'text-success-400' : n > 0 ? 'text-info-400' : 'text-content-muted');

export default function AudienceLab() {
  const [aud, setAud] = useState('council');
  const [picks, setPicks] = useState([]);
  const a = AUDIENCES[aud];
  const r = scorePitch(aud, picks);
  const toggle = (id) => setPicks((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < MAX_PICKS ? [...p, id] : p));

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Pitch to an audience</p>
      <p className="text-body-sm text-content-secondary mb-3">Your proposal: keep the library open until 9 p.m. Pick an audience, then choose up to {MAX_PICKS} sentences for a short pitch.</p>

      <div className="flex flex-wrap gap-2 mb-3" role="radiogroup" aria-label="Audience">
        {Object.entries(AUDIENCES).map(([k, v]) => (
          <button key={k} type="button" role="radio" aria-checked={aud === k} onClick={() => setAud(k)} className={`${btn} ${aud === k ? on : off}`}>{v.label}</button>
        ))}
      </div>
      <div className="rounded bg-base-800 p-3 mb-4 text-body-sm text-content-primary space-y-1">
        <p><span className="font-semibold">They value:</span> {a.values}</p>
        <p><span className="font-semibold">Their main worry:</span> {a.worry}</p>
      </div>

      <ul className="space-y-2 mb-4">
        {LINES.map((l) => {
          const picked = picks.includes(l.id);
          const full = !picked && picks.length >= MAX_PICKS;
          const [n, why] = l.fit[aud];
          return (
            <li key={l.id}>
              <label className={`flex gap-3 items-start rounded border px-3 py-2 ${full ? 'opacity-50' : 'cursor-pointer'} ${picked ? 'border-primary-500 bg-base-800' : 'border-border bg-base-900'}`}>
                <input type="checkbox" checked={picked} disabled={full} onChange={() => toggle(l.id)} className="mt-1 shrink-0" />
                <span className="min-w-0">
                  <span className="block text-body-sm text-content-primary">{l.text}</span>
                  {picked && <span className={`block text-caption font-semibold mt-0.5 ${tone(n)}`}>{why}</span>}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between text-body-sm text-content-secondary mb-1">
          <span>Fit with {a.label.toLowerCase()}</span>
          <span className="font-semibold text-content-primary">{r.score} of {r.max}</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className={`h-full ${r.hurts.length ? 'bg-error-500' : r.worryMet ? 'bg-success-500' : 'bg-warning-500'}`} style={{ width: `${(r.score / r.max) * 100}%` }} />
        </div>
        <p className="text-body-sm text-content-primary">{r.verdict}</p>
      </div>
      <p className="text-caption text-content-muted mt-2">Keep your sentences and switch audiences: the same pitch can win one group and lose another.</p>
    </div>
  );
}
