import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MCQCard from './MCQCard.jsx';

/**
 * Score a finished set and group it by concept, weakest first. `picked` maps
 * question index to the chosen choice. Questions without a topic (sets saved
 * before topics existed) are grouped under "Other".
 */
export function summarizeSet(mcqs, picked) {
  const byTopic = new Map();
  let correct = 0;
  mcqs.forEach((q, i) => {
    const right = picked[i] === q.correctIndex;
    if (right) correct += 1;
    const name = q.topic || 'Other';
    const t = byTopic.get(name) || { name, correct: 0, total: 0, missed: [] };
    t.total += 1;
    if (right) t.correct += 1; else t.missed.push(i);
    byTopic.set(name, t);
  });
  const topics = [...byTopic.values()].sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total);
  return { correct, total: mcqs.length, topics, weak: topics.filter((t) => t.missed.length) };
}

/**
 * A Practice MCQ set, one question at a time, then a results page. Every card
 * stays mounted (only hidden), so going back shows the answer already picked.
 * Answers live in this component only; a reload starts the set fresh.
 */
export default function MCQSet({ mcqs, onSelect, onPractice }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState({});
  const n = mcqs.length;
  const answered = Object.keys(picked).length;
  const done = answered === n;
  const showResults = n > 1 && idx === n;
  const nav = 'inline-flex items-center gap-1 px-3 py-1.5 rounded-sm text-sm border border-border bg-base-800 hover:bg-base-750 text-content-primary disabled:opacity-40 disabled:cursor-default';

  const choose = (i, mcq, choice) => {
    setPicked((p) => ({ ...p, [i]: choice }));
    onSelect?.(mcq, choice);
  };

  return (
    // Fixed width (capped to the bubble), like the tutor's widgets: a chat
    // bubble shrinks to its content, so the results page came out narrow.
    <div className="w-[36rem] max-w-full">
      {mcqs.map((mcq, i) => (
        <div key={i} hidden={i !== idx}>
          <MCQCard mcq={mcq} onSelect={(choice) => choose(i, mcq, choice)} />
        </div>
      ))}
      {showResults && <Results summary={summarizeSet(mcqs, picked)} goTo={setIdx} onPractice={onPractice} />}
      {n > 1 && (
        <div className="mt-2 flex items-center justify-between gap-2">
          <button type="button" className={nav} disabled={idx === 0} onClick={() => setIdx(idx - 1)}>
            <ChevronLeft strokeWidth={1.5} className="w-4 h-4" /> Previous
          </button>
          <span className="text-sm text-content-muted text-center whitespace-nowrap">
            {showResults ? 'Results' : `Question ${idx + 1} of ${n}`}
          </span>
          {showResults ? <span className="w-[88px]" aria-hidden="true" /> : idx < n - 1 ? (
            <button type="button" className={nav} onClick={() => setIdx(idx + 1)}>
              Next <ChevronRight strokeWidth={1.5} className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              className={nav}
              disabled={!done}
              title={done ? undefined : `Answer all ${n} to see your score`}
              onClick={() => setIdx(n)}
            >
              {done ? 'Results' : `${answered}/${n} answered`} <ChevronRight strokeWidth={1.5} className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Results({ summary, goTo, onPractice }) {
  const { correct, total, topics, weak } = summary;
  const pct = Math.round((correct / total) * 100);
  const tone = pct >= 80 ? 'text-success-400' : pct >= 60 ? 'text-warning-400' : 'text-error-400';
  return (
    <div className="p-4 rounded-md border border-border bg-base-850 space-y-4">
      <div>
        <p className="text-sm text-content-muted">Your score</p>
        <p className={`text-h2 font-display ${tone}`}>{correct}/{total} <span className="text-h4">({pct}%)</span></p>
      </div>

      <div>
        <p className="text-sm font-semibold text-content-primary mb-2">By concept</p>
        <ul className="space-y-2">
          {topics.map((t) => (
            <li key={t.name}>
              <div className="flex justify-between text-sm text-content-secondary">
                <span>{t.name}</span>
                <span>{t.correct}/{t.total}</span>
              </div>
              <div className="h-1.5 rounded-full bg-base-800 overflow-hidden">
                <div
                  className={t.correct === t.total ? 'h-full bg-success-500' : 'h-full bg-warning-500'}
                  style={{ width: `${(t.correct / t.total) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {weak.length ? (
        <div>
          <p className="text-sm font-semibold text-content-primary mb-1">Work on</p>
          <ul className="space-y-1 text-sm text-content-secondary">
            {weak.map((t) => (
              <li key={t.name}>
                {t.name}: review{' '}
                {t.missed.map((i, k) => (
                  <React.Fragment key={i}>
                    {k ? ', ' : ''}
                    <button type="button" className="text-primary-400 underline underline-offset-2" onClick={() => goTo(i)}>
                      Q{i + 1}
                    </button>
                  </React.Fragment>
                ))}
              </li>
            ))}
          </ul>
          {onPractice && weak.some((t) => t.name !== 'Other') && (
            <button
              type="button"
              className="mt-3 w-full rounded-sm bg-primary-500 py-2 text-sm font-medium text-base-950"
              onClick={() => onPractice(weak.map((t) => t.name).filter((name) => name !== 'Other'))}
            >
              Practice these concepts
            </button>
          )}
        </div>
      ) : (
        <p className="text-sm text-success-400">Every question right. Try a harder set or a new unit.</p>
      )}
    </div>
  );
}
