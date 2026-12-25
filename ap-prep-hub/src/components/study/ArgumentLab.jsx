import React, { useState } from 'react';
import { SimTitle } from './plot';
import { Choice } from './ParagraphBuilder';

// Plan a Literary Argument essay (AP English Literature free-response
// question 3) on A Doll's House and see how each choice moves the rubric's
// thesis and evidence-and-commentary rows. The prompt is ours, in the exam's
// stable wording. Quotations: R. Farquharson Sharp's public-domain translation.
export const THESES = [
  { label: 'Repeat the prompt', text: 'In A Doll\'s House, Nora keeps a secret, and her secret contributes to the meaning of the play.', note: 'This only restates the prompt. Nothing in it needs defending.' },
  { label: 'Retell the plot', text: 'Nora secretly borrows money, and when her husband finds out, she leaves him.', note: 'This is a fact about the plot. No reader could disagree with it.' },
  { label: 'Interpret the play', text: 'Nora\'s secret keeps her marriage looking happy only by hiding who she is; once it comes out, Ibsen shows that a marriage built on performance cannot survive the truth.', note: 'A reader could disagree with this, and the play has evidence for it. It also hints at the line of reasoning.' },
];

// The first three build on one another in this order. The last is true but
// has nothing to do with the thesis.
export const CLAIMS = [
  {
    claim: 'Keeping the secret forces Nora to act helpless, although paying the debt has made her capable.',
    evidence: ['Nora hides many things from Torvald.', 'She plays Torvald\'s "little squirrel," yet she copied papers "until quite late at night" to pay the debt and found it "like being a man."'],
    commentary: ['So she lies to him and she works at night.', 'The helpless wife Torvald loves is a part she plays, and the part depends on the secret staying hidden.'],
  },
  {
    claim: 'As discovery nears, the secret becomes a test of whether Torvald loves her more than his name.',
    evidence: ['Nora gets more and more nervous.', 'She tells Mrs. Linde "a wonderful thing is going to happen," but also that "it mustn\'t happen, not for all the world."'],
    commentary: ['So she is hoping for something and dreading it.', 'She hopes because his taking the blame would prove his love, and dreads it because it would ruin him. She still believes in the marriage she has been performing.'],
  },
  {
    claim: 'When the truth comes out, Torvald protects his reputation, and Nora sees that the marriage was a performance.',
    evidence: ['Torvald is very angry when he finds out.', 'He calls her "a hypocrite, a liar"; when the bond comes back he shouts, "I am saved!" and Nora has to ask, "And I?"'],
    commentary: ['So Torvald is angry and then relieved.', 'His fear was for himself. The loving husband was a part too, so Nora has nothing left to protect by staying.'],
  },
  {
    claim: 'Doctor Rank is dying of an illness he blames on his father.',
    evidence: ['Doctor Rank is sick.', 'He expects to be dead "within a month."'],
    commentary: ['So he does not have long to live.', 'This is sad for Nora, who is fond of him.'],
  },
];

const HOW_MANY = [0, 1, 3]; // how many paragraphs have specific evidence, or real explanation

/**
 * Score the plan on the exam's rubric rows. Exported for tests.
 * @param {number} thesis index into THESES
 * @param {number[]} order indexes into CLAIMS, in paragraph order (up to 3)
 * @param {number} evidence 0 general, 1 specific in one paragraph, 2 specific in all
 * @param {number} commentary 0 summary, 1 explains one, 2 explains all
 */
export function scoreEssay({ thesis, order, evidence, commentary }) {
  const a = thesis === 2 ? 1 : 0;
  const notes = [THESES[thesis].note];
  const line = order.join() === '0,1,2';
  if (!order.length) return { a, b: 0, notes: [...notes, 'The essay has no body paragraphs yet.'] };
  if (order.includes(3)) notes.push('The paragraph on Doctor Rank is true, but it has nothing to do with the secret, so it breaks the line of reasoning.');
  else if (order.length < 3) notes.push('The argument is incomplete: the thesis covers the secret from hiding to discovery, and these paragraphs do not.');
  else if (!line) notes.push('Each claim fits the thesis, but in this order they do not build: one paragraph depends on a point the essay has not made yet.');
  else notes.push('The claims build: what the secret hides, what it tests, what it exposes. That is a line of reasoning.');
  if (evidence === 0) notes.push('The evidence is general. Name moments and quote or closely paraphrase words.');
  if (evidence === 1) notes.push('Only the first paragraph has specific evidence. Every claim needs its own.');
  if (commentary === 0) notes.push('The commentary retells the evidence instead of saying how it supports the claim.');
  if (commentary === 1) notes.push('Only the first paragraph explains its evidence. The others leave the reader to work it out.');

  let b;
  if (evidence === 0 || commentary === 0) b = 1;
  else if (!line || evidence === 1) b = 2;
  else if (commentary === 1) b = 3;
  else b = 4;
  if (b === 4 && !a) { b = 3; notes.push('The fourth point needs an interpretation of the work as a whole, and this thesis does not offer one.'); }
  return { a, b, notes };
}

export default function ArgumentLab() {
  const [thesis, setThesis] = useState(1);
  const [order, setOrder] = useState([0, 3]);
  const [evidence, setEvidence] = useState(1);
  const [commentary, setCommentary] = useState(0);
  const r = scoreEssay({ thesis, order, evidence, commentary });
  const toggle = (i) => setOrder((o) => (o.includes(i) ? o.filter((x) => x !== i) : o.length < 3 ? [...o, i] : o));

  return (
    <div className="sim-card my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <SimTitle>Plan a literary argument</SimTitle>
      <p className="text-body-sm text-content-secondary mb-3">
        <span className="font-semibold text-content-primary">Prompt:</span> Choose a work of fiction in which a character keeps a secret. Then, in a well-written essay, analyze how the secret contributes to an interpretation of the work as a whole. Do not merely summarize the plot.
      </p>
      <Choice label="1. Thesis" options={THESES.map((t) => t.label)} value={thesis} onChange={setThesis} />
      <p className="text-body-sm font-semibold text-content-primary mb-1.5">2. Body paragraphs: tap up to three claims, in order</p>
      <div className="space-y-2 mb-3" role="group" aria-label="Body paragraph claims">
        {CLAIMS.map((c, i) => {
          const at = order.indexOf(i);
          return (
            <button key={c.claim} type="button" aria-pressed={at >= 0} disabled={at < 0 && order.length === 3} onClick={() => toggle(i)}
              className={`w-full flex gap-3 items-start text-left px-3 py-2 rounded border text-body-sm disabled:text-content-disabled ${at >= 0 ? 'border-primary-500 bg-primary-900/40 text-content-primary' : 'border-border-strong bg-base-800 text-content-secondary'}`}>
              <span className={`shrink-0 w-6 h-6 rounded-full grid place-items-center font-semibold ${at >= 0 ? 'bg-primary-500 text-base-950' : 'border border-border-strong'}`}>{at >= 0 ? at + 1 : ''}</span>
              {c.claim}
            </button>
          );
        })}
      </div>
      <Choice label="3. Evidence" options={['General', 'Specific in one paragraph', 'Specific in every paragraph']} value={evidence} onChange={setEvidence} />
      <Choice label="4. Commentary" options={['Retells the evidence', 'Explains in one paragraph', 'Explains in every paragraph']} value={commentary} onChange={setCommentary} />

      <div className="rounded border border-border bg-base-900 p-3 mb-3 text-body-sm text-content-primary space-y-2">
        <p className="text-caption text-content-muted">Your essay plan</p>
        <p>{THESES[thesis].text}</p>
        {order.map((i, k) => (
          <p key={i}>
            <span className="font-semibold">{k + 1}.</span> {CLAIMS[i].claim}{' '}
            <span className="text-info-400">{CLAIMS[i].evidence[k < HOW_MANY[evidence] ? 1 : 0]}</span>{' '}
            <span className="text-success-400">{CLAIMS[i].commentary[k < HOW_MANY[commentary] ? 1 : 0]}</span>
          </p>
        ))}
        <p className="text-caption text-content-muted"><span className="text-info-400">Blue</span>: evidence. <span className="text-success-400">Green</span>: commentary.</p>
      </div>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        {[['Thesis', r.a, 1], ['Evidence and commentary', r.b, 4]].map(([label, v, max]) => (
          <div key={label} className="mb-2">
            <div className="flex justify-between text-body-sm text-content-secondary mb-1">
              <span>{label}</span>
              <span className="font-semibold text-content-primary">{v} of {max}</span>
            </div>
            <div className="h-2 rounded bg-base-950 overflow-hidden" aria-hidden="true">
              <div className={`h-full ${v === max ? 'bg-success-500' : 'bg-warning-500'}`} style={{ width: `${(v / max) * 100}%` }} />
            </div>
          </div>
        ))}
        <ul className="list-disc pl-5 text-body-sm text-content-secondary space-y-0.5">
          {r.notes.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </div>
      <p className="text-caption text-content-muted mt-2">The sixth point, for sophistication, depends on the whole finished essay, so it is not scored here. Real readers score full paragraphs, not outlines.</p>
    </div>
  );
}
