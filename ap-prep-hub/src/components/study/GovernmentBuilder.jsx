import React, { useState } from 'react';

// Give the national government powers the Articles of Confederation lacked
// and see which crises of the 1780s each one solves and which Anti-Federalist
// objections it raises (APUSH KC-3.2.II.B–E; AP Gov 1.4–1.5).
export const POWERS = [
  { id: 'tax', label: 'Levy taxes directly', articles: 'Congress could only request money from the states.' },
  { id: 'commerce', label: 'Regulate interstate and foreign trade', articles: 'Each state set its own trade rules.' },
  { id: 'army', label: 'Raise an army without the states', articles: 'Congress had to ask the states for troops.' },
  { id: 'executive', label: 'An executive to enforce laws', articles: 'There was no executive branch.' },
  { id: 'courts', label: 'National courts', articles: 'There were no national courts.' },
  { id: 'majority', label: 'Pass laws by majority vote', articles: 'Major laws needed 9 of 13 states.' },
  { id: 'amend', label: 'Amend without unanimous consent', articles: 'Amendments needed all 13 states.' },
];

export const PROBLEMS = [
  { label: 'War debts unpaid; soldiers and foreign lenders go unpaid', needs: ['tax'] },
  { label: 'States tax each other\'s goods, and Britain restricts U.S. trade with no national response', needs: ['commerce'] },
  { label: 'Shays\' Rebellion (1786–87): Congress cannot put down an armed uprising', needs: ['army', 'executive'] },
  { label: 'States ignore the 1783 peace treaty, and nothing can make them comply', needs: ['courts'] },
  { label: 'Congress cannot act when fewer than nine states agree or show up', needs: ['majority'] },
  { label: 'Reform is blocked: Rhode Island alone defeated a national import tax in 1782', needs: ['amend'] },
];

// Anti-Federalist objections, each raised by a power.
export const FEARS = [
  { power: 'tax', text: 'A distant government with unlimited taxing power could drain the states and their people.' },
  { power: 'army', text: 'A standing army in peacetime is a tool of tyranny.' },
  { power: 'executive', text: 'A strong single executive could become a king by another name.' },
  { power: 'courts', text: 'National courts will swallow the state courts.' },
  { power: 'commerce', text: 'A northern majority could pass trade laws that hurt southern exporters.' },
];

export const PRESETS = [
  { label: 'Articles (1781)', on: [], rights: false },
  { label: 'Constitution (1787)', on: POWERS.map((p) => p.id), rights: false },
  { label: 'With Bill of Rights (1791)', on: POWERS.map((p) => p.id), rights: true },
];

/**
 * Evaluate a design: which problems are solved and which objections raised.
 * Exported for tests.
 * @param {string[]} on ids of powers granted
 * @param {boolean} rights whether a bill of rights limits the national government
 */
export function evaluate(on, rights) {
  const has = (id) => on.includes(id);
  const solved = PROBLEMS.map((p) => p.needs.every(has));
  const fears = FEARS.filter((f) => has(f.power)).map((f) => f.text);
  if (on.length && !rights) fears.push('No bill of rights protects speech, press, religion or trial by jury from the new government.');
  const n = solved.filter(Boolean).length;
  let level;
  if (n === 0) level = 'The Articles: the states keep their power, and every crisis of the 1780s goes unsolved.';
  else if (n === PROBLEMS.length && rights) level = 'The Constitution plus the Bill of Rights (1791). Federalists promised the amendments to win ratification.';
  else if (n === PROBLEMS.length) level = 'Roughly the Constitution as drafted in 1787: every crisis has a remedy, and Anti-Federalists have plenty to object to.';
  else level = 'A partial fix: some crises are solved, others still are not.';
  return { solved, n, fears, level };
}

const btn = 'px-3 py-1.5 rounded border text-body-sm text-left';
const on = 'border-primary-500 bg-primary-900/40 text-primary-400 font-semibold';
const off = 'border-border-strong bg-base-800 text-content-secondary';

export default function GovernmentBuilder() {
  const [powers, setPowers] = useState([]);
  const [rights, setRights] = useState(false);
  const r = evaluate(powers, rights);
  const toggle = (id) => setPowers((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const preset = (p) => { setPowers(p.on); setRights(p.rights); };

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · Build a national government</p>
      <div className="flex flex-wrap gap-2 mb-3">
        {PRESETS.map((p) => (
          <button key={p.label} type="button" onClick={() => preset(p)} className={`${btn} ${off}`}>{p.label}</button>
        ))}
      </div>
      <p className="text-body-sm font-semibold text-content-primary">Powers of the national government</p>
      <p className="text-caption text-content-muted mb-1.5">Solved {r.n} of {PROBLEMS.length} crises · {r.fears.length} objection{r.fears.length === 1 ? '' : 's'}</p>
      <ul className="space-y-1.5 mb-3">
        {POWERS.map((p) => (
          <li key={p.id}>
            <button type="button" role="switch" aria-checked={powers.includes(p.id)} onClick={() => toggle(p.id)} className={`${btn} w-full ${powers.includes(p.id) ? on : off}`}>
              {powers.includes(p.id) ? '✓ ' : ''}{p.label}
              <span className="block text-caption font-normal text-content-muted">Articles: {p.articles}</span>
            </button>
          </li>
        ))}
        <li>
          <button type="button" role="switch" aria-checked={rights} onClick={() => setRights(!rights)} className={`${btn} w-full ${rights ? on : off}`}>
            {rights ? '✓ ' : ''}Add a bill of rights
            <span className="block text-caption font-normal text-content-muted">Limits on the national government itself</span>
          </button>
        </li>
      </ul>

      <div className="rounded bg-base-800 p-3" aria-live="polite">
        <div className="flex justify-between gap-3 text-body-sm text-content-secondary mb-1">
          <span>Crises of the 1780s solved</span>
          <span className="font-semibold text-content-primary whitespace-nowrap">{r.n} of {PROBLEMS.length}</span>
        </div>
        <div className="h-2 rounded bg-base-950 overflow-hidden mb-2" aria-hidden="true">
          <div className="h-full bg-success-500" style={{ width: `${(r.n / PROBLEMS.length) * 100}%` }} />
        </div>
        <ul className="text-body-sm space-y-0.5 mb-3">
          {PROBLEMS.map((p, i) => (
            <li key={p.label} className={r.solved[i] ? 'text-success-400' : 'text-content-muted'}>{r.solved[i] ? '✓' : '✗'} {p.label}</li>
          ))}
        </ul>
        <p className="text-body-sm text-content-primary font-semibold mb-1">Anti-Federalist objections: {r.fears.length}</p>
        {r.fears.length ? (
          <ul className="list-disc pl-5 text-body-sm text-warning-400 space-y-0.5 mb-2">
            {r.fears.map((f) => <li key={f}>{f}</li>)}
          </ul>
        ) : <p className="text-body-sm text-content-muted mb-2">None: a government this weak threatens no one.</p>}
        <p className="text-body-sm text-content-primary">{r.level}</p>
      </div>
      <p className="text-caption text-content-muted mt-2">Every power that solves a problem also gives critics something to fear. That trade-off is the ratification debate.</p>
    </div>
  );
}
